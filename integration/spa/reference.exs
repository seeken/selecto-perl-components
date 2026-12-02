# Run with a compiled native Elixir Selecto/SQLite/PostgreSQL runtime on -pa.
# Compiles the read-only reference SPA source into this VM, never its checkout.
[reference, input, output] = System.argv()
{:ok, _, _} = Kernel.ParallelCompiler.compile(Path.wildcard(Path.join(reference, "lib/**/*.ex")))
for app <- [:crypto, :exqlite, :postgrex, :selecto], do: Application.ensure_all_started(app)
x = input |> File.read!() |> JSON.decode!()
backend = x["backend"]
{adapter, conn, execute} =
  if backend == "sqlite" do
    {:ok, c} = SelectoDBSQLite.Adapter.connect(database: ":memory:")
    {SelectoDBSQLite.Adapter, c, fn sql -> :ok = Exqlite.Sqlite3.execute(c, sql) end}
  else
    {:ok, c} = Postgrex.start_link(hostname: "127.0.0.1", port: System.get_env("SELECTO_SPA_PG_PORT", "55512") |> String.to_integer(), database: "selecto_perf", username: System.fetch_env!("USER"))
    %{rows: [["ram"]]} = Postgrex.query!(c, "SELECT current_setting('selecto.perf_storage', true)", [])
    {SelectoDBPostgreSQL.Adapter, c, fn sql -> Postgrex.query!(c, sql, []) end}
  end
execute.("CREATE TEMP TABLE spa_products (id INTEGER PRIMARY KEY, tenant_id INTEGER, name TEXT, status TEXT, stock INTEGER, unit_price DECIMAL(12,2), secret TEXT)")
names = ["Aurora Pendant", "Aurora Floor Lamp", "Tide Counter Stool", "Pear Basket", "Plum Basket", "Quince Basket"]
for i <- 1..36 do
  name = Enum.at(names, rem(i - 1, length(names))) <> if(i > 6, do: " #{i}", else: "")
  status = if rem(i, 3) == 0, do: "retired", else: "active"
  execute.("INSERT INTO spa_products VALUES (#{i}, 7, '#{name}', '#{status}', #{i * 2}, #{i * 1.25}, 'synthetic-private')")
end
execute.("INSERT INTO spa_products VALUES (999, 8, 'Private row', 'active', 3, 99, 'synthetic-private')")
domain = %{name: "Products", source: %{source_table: "spa_products", primary_key: :id, tenant_field: :tenant_id,
  fields: [:id, :tenant_id, :name, :status, :stock, :unit_price, :secret], associations: %{},
  columns: %{id: %{type: :integer}, tenant_id: %{type: :integer, internal: true}, name: %{type: :string}, status: %{type: :string},
    stock: %{type: :integer}, unit_price: %{type: :decimal}, secret: %{type: :string, internal: true}}}, schemas: %{}, joins: %{}}
source = fn _ -> domain |> Selecto.configure(conn, adapter: adapter, validate: false) |> Selecto.with_tenant(7) end
registry = SelectoSpaApi.Registry.new(%{"products" => %{id: "products", descriptor: x["descriptor"], domain: domain,
  capabilities: [:detail, :aggregate, :graph, :aggregate_grid], executor: SelectoSpaApi.SelectoExecutor.executor(source)}})
responses = Enum.map(x["requests"], fn request ->
  case SelectoSpaApi.Handler.execute_query(registry, request) do
    {:ok, result} -> %{status: 200, json: result}
    {:error, status, error} -> %{status: status, json: error}
  end
end)
File.write!(output, JSON.encode!(responses))
IO.puts("#{length(responses)} #{backend} reference probes captured")
