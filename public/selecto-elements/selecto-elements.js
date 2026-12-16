//#region \0rolldown/runtime.js
var e = Object.defineProperty, t = (t, n) => {
	let r = {};
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n || e(r, Symbol.toStringTag, { value: "Module" }), r;
};
//#endregion
//#region node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function n(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var r = {}, i = [], a = () => {}, o = () => !1, s = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), c = (e) => e.startsWith("onUpdate:"), l = Object.assign, u = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, d = Object.prototype.hasOwnProperty, f = (e, t) => d.call(e, t), p = Array.isArray, m = (e) => w(e) === "[object Map]", h = (e) => w(e) === "[object Set]", g = (e) => w(e) === "[object Date]", _ = (e) => w(e) === "[object RegExp]", v = (e) => typeof e == "function", y = (e) => typeof e == "string", b = (e) => typeof e == "symbol", x = (e) => typeof e == "object" && !!e, S = (e) => (x(e) || v(e)) && v(e.then) && v(e.catch), C = Object.prototype.toString, w = (e) => C.call(e), ee = (e) => w(e).slice(8, -1), te = (e) => w(e) === "[object Object]", T = (e) => y(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ne = /* @__PURE__ */ n(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), re = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, ie = /-\w/g, ae = re((e) => e.replace(ie, (e) => e.slice(1).toUpperCase())), oe = /\B([A-Z])/g, se = re((e) => e.replace(oe, "-$1").toLowerCase()), E = re((e) => e.charAt(0).toUpperCase() + e.slice(1)), D = re((e) => e ? `on${E(e)}` : ""), O = (e, t) => !Object.is(e, t), k = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ce = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, le = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ue = (e) => {
	let t = y(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, de, fe = () => de ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function pe(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = y(r) ? _e(r) : pe(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (y(e) || x(e)) return e;
}
var me = /;(?![^(]*\))/g, he = /:([^]+)/, ge = /\/\*[^]*?\*\//g;
function _e(e) {
	let t = {};
	return e.replace(ge, "").split(me).forEach((e) => {
		if (e) {
			let n = e.split(he);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function A(e) {
	let t = "";
	if (y(e)) t = e;
	else if (p(e)) for (let n = 0; n < e.length; n++) {
		let r = A(e[n]);
		r && (t += r + " ");
	}
	else if (x(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var ve = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", ye = /* @__PURE__ */ n(ve);
ve + "";
function be(e) {
	return !!e || e === "";
}
function xe(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = Se(e[r], t[r]);
	return n;
}
function Se(e, t) {
	if (e === t) return !0;
	let n = g(e), r = g(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = b(e), r = b(t), n || r) return e === t;
	if (n = p(e), r = p(t), n || r) return n && r ? xe(e, t) : !1;
	if (n = x(e), r = x(t), n || r) {
		if (!n || !r || Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !Se(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
function Ce(e, t) {
	return e.findIndex((e) => Se(e, t));
}
var we = (e) => !!(e && e.__v_isRef === !0), j = (e) => y(e) ? e : e == null ? "" : p(e) || x(e) && (e.toString === C || !v(e.toString)) ? we(e) ? j(e.value) : JSON.stringify(e, Te, 2) : String(e), Te = (e, t) => we(t) ? Te(e, t.value) : m(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Ee(t, r) + " =>"] = n, e), {}) } : h(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Ee(e)) } : b(t) ? Ee(t) : x(t) && !p(t) && !te(t) ? String(t) : t, Ee = (e, t = "") => b(e) ? `Symbol(${e.description ?? t})` : e, M, De = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.__v_skip = !0, this.parent = M, !e && M && (this.index = (M.scopes || (M.scopes = [])).push(this) - 1);
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) for (e = 0, t = this.scopes.length; e < t; e++) this.scopes[e].pause();
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) for (e = 0, t = this.scopes.length; e < t; e++) this.scopes[e].resume();
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = M;
			try {
				return M = this, e();
			} finally {
				M = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = M, M = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (M === this) M = this.prevScope;
			else {
				let e = M;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function N() {
	return M;
}
function Oe(e, t = !1) {
	M && M.cleanups.push(e);
}
var ke, Ae = /* @__PURE__ */ new WeakSet(), je = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, M && M.active && M.effects.push(this);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Ae.has(this) && (Ae.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Pe(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, qe(this), Le(this);
		let e = ke, t = Ue;
		ke = this, Ue = !0;
		try {
			return this.fn();
		} finally {
			Re(this), ke = e, Ue = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ve(e);
			this.deps = this.depsTail = void 0, qe(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Ae.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		ze(this) && this.run();
	}
	get dirty() {
		return ze(this);
	}
}, Me = 0, P, Ne;
function Pe(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = Ne, Ne = e;
		return;
	}
	e.next = P, P = e;
}
function Fe() {
	Me++;
}
function Ie() {
	if (--Me > 0) return;
	if (Ne) {
		let e = Ne;
		for (Ne = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; P;) {
		let t = P;
		for (P = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Le(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Re(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ve(r), He(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function ze(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Be(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Be(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Je) || (e.globalVersion = Je, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ze(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = ke, r = Ue;
	ke = e, Ue = !0;
	try {
		Le(e);
		let n = e.fn(e._value);
		(t.version === 0 || O(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		ke = n, Ue = r, Re(e), e.flags &= -3;
	}
}
function Ve(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ve(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function He(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Ue = !0, We = [];
function Ge() {
	We.push(Ue), Ue = !1;
}
function Ke() {
	let e = We.pop();
	Ue = e === void 0 || e;
}
function qe(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = ke;
		ke = void 0;
		try {
			t();
		} finally {
			ke = e;
		}
	}
}
var Je = 0, Ye = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Xe = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!ke || !Ue || ke === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== ke) t = this.activeLink = new Ye(ke, this), ke.deps ? (t.prevDep = ke.depsTail, ke.depsTail.nextDep = t, ke.depsTail = t) : ke.deps = ke.depsTail = t, Ze(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = ke.depsTail, t.nextDep = void 0, ke.depsTail.nextDep = t, ke.depsTail = t, ke.deps === t && (ke.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Je++, this.notify(e);
	}
	notify(e) {
		Fe();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Ie();
		}
	}
};
function Ze(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Ze(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Qe = /* @__PURE__ */ new WeakMap(), $e = /* @__PURE__ */ Symbol(""), et = /* @__PURE__ */ Symbol(""), tt = /* @__PURE__ */ Symbol("");
function nt(e, t, n) {
	if (Ue && ke) {
		let t = Qe.get(e);
		t || Qe.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Xe()), r.map = t, r.key = n), r.track();
	}
}
function rt(e, t, n, r, i, a) {
	let o = Qe.get(e);
	if (!o) {
		Je++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Fe(), t === "clear") o.forEach(s);
	else {
		let i = p(e), a = i && T(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === tt || !b(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(tt)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get($e)), m(e) && s(o.get(et)));
				break;
			case "delete":
				i || (s(o.get($e)), m(e) && s(o.get(et)));
				break;
			case "set": m(e) && s(o.get($e));
		}
	}
	Ie();
}
function it(e) {
	let t = /* @__PURE__ */ Kt(e);
	return t === e ? t : (nt(t, "iterate", tt), /* @__PURE__ */ Wt(e) ? t : t.map(Jt));
}
function at(e) {
	return nt(e = /* @__PURE__ */ Kt(e), "iterate", tt), e;
}
function ot(e, t) {
	return /* @__PURE__ */ Ut(e) ? Yt(/* @__PURE__ */ Ht(e) ? Jt(t) : t) : Jt(t);
}
var st = {
	__proto__: null,
	[Symbol.iterator]() {
		return ct(this, Symbol.iterator, (e) => ot(this, e));
	},
	concat(...e) {
		return it(this).concat(...e.map((e) => p(e) ? it(e) : e));
	},
	entries() {
		return ct(this, "entries", (e) => (e[1] = ot(this, e[1]), e));
	},
	every(e, t) {
		return ut(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return ut(this, "filter", e, t, (e) => e.map((e) => ot(this, e)), arguments);
	},
	find(e, t) {
		return ut(this, "find", e, t, (e) => ot(this, e), arguments);
	},
	findIndex(e, t) {
		return ut(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return ut(this, "findLast", e, t, (e) => ot(this, e), arguments);
	},
	findLastIndex(e, t) {
		return ut(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return ut(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return ft(this, "includes", e);
	},
	indexOf(...e) {
		return ft(this, "indexOf", e);
	},
	join(e) {
		return it(this).join(e);
	},
	lastIndexOf(...e) {
		return ft(this, "lastIndexOf", e);
	},
	map(e, t) {
		return ut(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return pt(this, "pop");
	},
	push(...e) {
		return pt(this, "push", e);
	},
	reduce(e, ...t) {
		return dt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return dt(this, "reduceRight", e, t);
	},
	shift() {
		return pt(this, "shift");
	},
	some(e, t) {
		return ut(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return pt(this, "splice", e);
	},
	toReversed() {
		return it(this).toReversed();
	},
	toSorted(e) {
		return it(this).toSorted(e);
	},
	toSpliced(...e) {
		return it(this).toSpliced(...e);
	},
	unshift(...e) {
		return pt(this, "unshift", e);
	},
	values() {
		return ct(this, "values", (e) => ot(this, e));
	}
};
function ct(e, t, n) {
	let r = at(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ Wt(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var lt = Array.prototype;
function ut(e, t, n, r, i, a) {
	let o = at(e), s = o !== e && !/* @__PURE__ */ Wt(e), c = o[t];
	if (c !== lt[t]) {
		let t = c.apply(e, a);
		return s ? Jt(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, ot(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function dt(e, t, n, r) {
	let i = at(e), a = i !== e && !/* @__PURE__ */ Wt(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = ot(e, t)), n.call(this, t, ot(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? ot(e, c) : c;
}
function ft(e, t, n) {
	let r = /* @__PURE__ */ Kt(e);
	nt(r, "iterate", tt);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Gt(n[0]) ? (n[0] = /* @__PURE__ */ Kt(n[0]), r[t](...n)) : i;
}
function pt(e, t, n = []) {
	Ge(), Fe();
	let r = (/* @__PURE__ */ Kt(e))[t].apply(e, n);
	return Ie(), Ke(), r;
}
var mt = /* @__PURE__ */ n("__proto__,__v_isRef,__isVue"), ht = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(b));
function gt(e) {
	b(e) || (e = String(e));
	let t = /* @__PURE__ */ Kt(this);
	return nt(t, "has", e), t.hasOwnProperty(e);
}
var _t = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Ft : Pt : i ? Nt : Mt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = p(e);
		if (!r) {
			let e;
			if (a && (e = st[t])) return e;
			if (t === "hasOwnProperty") return gt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ Xt(e) ? e : n);
		if ((b(t) ? ht.has(t) : mt(t)) || (r || nt(e, "get", t), i)) return o;
		if (/* @__PURE__ */ Xt(o)) {
			let e = a && T(t) ? o : o.value;
			return r && x(e) ? /* @__PURE__ */ Bt(e) : e;
		}
		return x(o) ? r ? /* @__PURE__ */ Bt(o) : /* @__PURE__ */ Rt(o) : o;
	}
}, vt = class extends _t {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = p(e) && T(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Ut(i);
			if (!/* @__PURE__ */ Wt(n) && !/* @__PURE__ */ Ut(n) && (i = /* @__PURE__ */ Kt(i), n = /* @__PURE__ */ Kt(n)), !a && /* @__PURE__ */ Xt(i) && !/* @__PURE__ */ Xt(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : f(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ Xt(e) ? e : r);
		return e === /* @__PURE__ */ Kt(r) && (o ? O(n, i) && rt(e, "set", t, n, i) : rt(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = f(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && rt(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!b(t) || !ht.has(t)) && nt(e, "has", t), n;
	}
	ownKeys(e) {
		return nt(e, "iterate", p(e) ? "length" : $e), Reflect.ownKeys(e);
	}
}, yt = class extends _t {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, bt = /* @__PURE__ */ new vt(), xt = /* @__PURE__ */ new yt(), St = /* @__PURE__ */ new vt(!0), Ct = (e) => e, wt = (e) => Reflect.getPrototypeOf(e);
function Tt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ Kt(i), o = m(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, u = i[e](...r), d = n ? Ct : t ? Yt : Jt;
		return !t && nt(a, "iterate", c ? et : $e), l(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: s ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function Et(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Dt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ Kt(r), a = /* @__PURE__ */ Kt(n);
			e || (O(n, a) && nt(i, "get", n), nt(i, "get", a));
			let { has: o } = wt(i), s = t ? Ct : e ? Yt : Jt;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && nt(/* @__PURE__ */ Kt(t), "iterate", $e), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ Kt(n), i = /* @__PURE__ */ Kt(t);
			return e || (O(t, i) && nt(r, "has", t), nt(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ Kt(a), s = t ? Ct : e ? Yt : Jt;
			return !e && nt(o, "iterate", $e), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return l(n, e ? {
		add: Et("add"),
		set: Et("set"),
		delete: Et("delete"),
		clear: Et("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ Kt(this), r = wt(n), i = /* @__PURE__ */ Kt(e), a = !t && !/* @__PURE__ */ Wt(e) && !/* @__PURE__ */ Ut(e) ? i : e;
			return r.has.call(n, a) || O(e, a) && r.has.call(n, e) || O(i, a) && r.has.call(n, i) || (n.add(a), rt(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ Wt(n) && !/* @__PURE__ */ Ut(n) && (n = /* @__PURE__ */ Kt(n));
			let r = /* @__PURE__ */ Kt(this), { has: i, get: a } = wt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ Kt(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? O(n, s) && rt(r, "set", e, n, s) : rt(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ Kt(this), { has: n, get: r } = wt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ Kt(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && rt(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ Kt(this), t = e.size !== 0, n = e.clear();
			return t && rt(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Tt(r, e, t);
	}), n;
}
function Ot(e, t) {
	let n = Dt(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(f(n, r) && r in t ? n : t, r, i);
}
var kt = { get: /* @__PURE__ */ Ot(!1, !1) }, At = { get: /* @__PURE__ */ Ot(!1, !0) }, jt = { get: /* @__PURE__ */ Ot(!0, !1) }, Mt = /* @__PURE__ */ new WeakMap(), Nt = /* @__PURE__ */ new WeakMap(), Pt = /* @__PURE__ */ new WeakMap(), Ft = /* @__PURE__ */ new WeakMap();
function It(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
function Lt(e) {
	return e.__v_skip || !Object.isExtensible(e) ? 0 : It(ee(e));
}
// @__NO_SIDE_EFFECTS__
function Rt(e) {
	return /* @__PURE__ */ Ut(e) ? e : Vt(e, !1, bt, kt, Mt);
}
// @__NO_SIDE_EFFECTS__
function zt(e) {
	return Vt(e, !1, St, At, Nt);
}
// @__NO_SIDE_EFFECTS__
function Bt(e) {
	return Vt(e, !0, xt, jt, Pt);
}
function Vt(e, t, n, r, i) {
	if (!x(e) || e.__v_raw && !(t && e.__v_isReactive)) return e;
	let a = Lt(e);
	if (a === 0) return e;
	let o = i.get(e);
	if (o) return o;
	let s = new Proxy(e, a === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
	return /* @__PURE__ */ Ut(e) ? /* @__PURE__ */ Ht(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Ut(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Wt(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ Kt(t) : e;
}
function qt(e) {
	return !f(e, "__v_skip") && Object.isExtensible(e) && ce(e, "__v_skip", !0), e;
}
var Jt = (e) => x(e) ? /* @__PURE__ */ Rt(e) : e, Yt = (e) => x(e) ? /* @__PURE__ */ Bt(e) : e;
// @__NO_SIDE_EFFECTS__
function Xt(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function F(e) {
	return Qt(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Zt(e) {
	return Qt(e, !0);
}
function Qt(e, t) {
	return /* @__PURE__ */ Xt(e) ? e : new $t(e, t);
}
var $t = class {
	constructor(e, t) {
		this.dep = new Xe(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ Kt(e), this._value = t ? e : Jt(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Wt(e) || /* @__PURE__ */ Ut(e);
		e = n ? e : /* @__PURE__ */ Kt(e), O(e, t) && (this._rawValue = e, this._value = n ? e : Jt(e), this.dep.trigger());
	}
};
function I(e) {
	return /* @__PURE__ */ Xt(e) ? e.value : e;
}
var en = {
	get: (e, t, n) => t === "__v_raw" ? e : I(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ Xt(i) && !/* @__PURE__ */ Xt(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function tn(e) {
	return /* @__PURE__ */ Ht(e) ? e : new Proxy(e, en);
}
var nn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Xe(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Je - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && ke !== this) return Pe(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Be(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function rn(e, t, n = !1) {
	let r, i;
	return v(e) ? r = e : (r = e.get, i = e.set), new nn(r, i, n);
}
var an = {}, on = /* @__PURE__ */ new WeakMap(), sn = void 0;
function cn(e, t = !1, n = sn) {
	if (n) {
		let t = on.get(n);
		t || on.set(n, t = []), t.push(e);
	}
}
function ln(e, t, n = r) {
	let { immediate: i, deep: o, once: s, scheduler: c, augmentJob: l, call: d } = n, f = (e) => o ? e : /* @__PURE__ */ Wt(e) || o === !1 || o === 0 ? un(e, 1) : un(e), m, h, g, _, y = !1, b = !1;
	if (/* @__PURE__ */ Xt(e) ? (h = () => e.value, y = /* @__PURE__ */ Wt(e)) : /* @__PURE__ */ Ht(e) ? (h = () => f(e), y = !0) : p(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Ht(e) || /* @__PURE__ */ Wt(e)), h = () => e.map((e) => {
		if (/* @__PURE__ */ Xt(e)) return e.value;
		if (/* @__PURE__ */ Ht(e)) return f(e);
		if (v(e)) return d ? d(e, 2) : e();
	})) : h = v(e) ? t ? d ? () => d(e, 2) : e : () => {
		if (g) {
			Ge();
			try {
				g();
			} finally {
				Ke();
			}
		}
		let t = sn;
		sn = m;
		try {
			return d ? d(e, 3, [_]) : e(_);
		} finally {
			sn = t;
		}
	} : a, t && o) {
		let e = h, t = o === !0 ? Infinity : o;
		h = () => un(e(), t);
	}
	let x = N(), S = () => {
		m.stop(), x && x.active && u(x.effects, m);
	};
	if (s && t) {
		let e = t;
		t = (...t) => {
			e(...t), S();
		};
	}
	let C = b ? Array(e.length).fill(an) : an, w = (e) => {
		if (!(!(m.flags & 1) || !m.dirty && !e)) {
			if (t) {
				let e = m.run();
				if (o || y || (b ? e.some((e, t) => O(e, C[t])) : O(e, C))) {
					g && g();
					let n = sn;
					sn = m;
					try {
						let n = [
							e,
							C === an ? void 0 : b && C[0] === an ? [] : C,
							_
						];
						C = e, d ? d(t, 3, n) : t(...n);
					} finally {
						sn = n;
					}
				}
			} else m.run();
		}
	};
	return l && l(w), m = new je(h), m.scheduler = c ? () => c(w, !1) : w, _ = (e) => cn(e, !1, m), g = m.onStop = () => {
		let e = on.get(m);
		if (e) {
			if (d) d(e, 4);
			else for (let t of e) t();
			on.delete(m);
		}
	}, t ? i ? w(!0) : C = m.run() : c ? c(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function un(e, t = Infinity, n) {
	if (t <= 0 || !x(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ Xt(e)) un(e.value, t, n);
	else if (p(e)) for (let r = 0; r < e.length; r++) un(e[r], t, n);
	else if (h(e) || m(e)) e.forEach((e) => {
		un(e, t, n);
	});
	else if (te(e)) {
		for (let r in e) un(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && un(e[r], t, n);
	}
	return e;
}
//#endregion
//#region node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function dn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		pn(e, t, n);
	}
}
function fn(e, t, n, r) {
	if (v(e)) {
		let i = dn(e, t, n, r);
		return i && S(i) && i.catch((e) => {
			pn(e, t, n);
		}), i;
	}
	if (p(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(fn(e[a], t, n, r));
		return i;
	}
}
function pn(e, t, n, i = !0) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || r;
	if (t) {
		let r = t.parent, i = t.proxy, a = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t) {
				for (let n = 0; n < t.length; n++) if (t[n](e, i, a) === !1) return;
			}
			r = r.parent;
		}
		if (o) {
			Ge(), dn(o, null, 10, [
				e,
				i,
				a
			]), Ke();
			return;
		}
	}
	mn(e, n, a, i, s);
}
function mn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var hn = [], gn = -1, _n = [], vn = null, yn = 0, bn = /* @__PURE__ */ Promise.resolve(), xn = null;
function Sn(e) {
	let t = xn || bn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Cn(e) {
	let t = gn + 1, n = hn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = hn[r], a = kn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function wn(e) {
	if (!(e.flags & 1)) {
		let t = kn(e), n = hn[hn.length - 1];
		!n || !(e.flags & 2) && t >= kn(n) ? hn.push(e) : hn.splice(Cn(t), 0, e), e.flags |= 1, Tn();
	}
}
function Tn() {
	xn ||= bn.then(An);
}
function En(e) {
	p(e) ? _n.push(...e) : vn && e.id === -1 ? vn.splice(yn + 1, 0, e) : e.flags & 1 || (_n.push(e), e.flags |= 1), Tn();
}
function Dn(e, t, n = gn + 1) {
	for (; n < hn.length; n++) {
		let t = hn[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			hn.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function On(e) {
	if (_n.length) {
		let e = [...new Set(_n)].sort((e, t) => kn(e) - kn(t));
		if (_n.length = 0, vn) {
			vn.push(...e);
			return;
		}
		for (vn = e, yn = 0; yn < vn.length; yn++) {
			let e = vn[yn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		vn = null, yn = 0;
	}
}
var kn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function An(e) {
	try {
		for (gn = 0; gn < hn.length; gn++) {
			let e = hn[gn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), dn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; gn < hn.length; gn++) {
			let e = hn[gn];
			e && (e.flags &= -2);
		}
		gn = -1, hn.length = 0, On(e), xn = null, (hn.length || _n.length) && An(e);
	}
}
var jn = null, Mn = null;
function Nn(e) {
	let t = jn;
	return jn = e, Mn = e && e.type.__scopeId || null, t;
}
function Pn(e, t = jn, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && da(-1);
		let i = Nn(t), a;
		try {
			a = e(...n);
		} finally {
			Nn(i), r._d && da(1);
		}
		return a;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Fn(e, t) {
	if (jn === null) return e;
	let n = Ha(jn), i = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [a, o, s, c = r] = t[e];
		a && (v(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && un(o), i.push({
			dir: a,
			instance: n,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function In(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (Ge(), fn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Ke());
	}
}
function Ln(e, t) {
	if (Oa) {
		let n = Oa.provides, r = Oa.parent && Oa.parent.provides;
		r === n && (n = Oa.provides = Object.create(r)), n[e] = t;
	}
}
function Rn(e, t, n = !1) {
	let r = ka();
	if (r || mi) {
		let i = mi ? mi._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && v(t) ? t.call(r && r.proxy) : t;
	}
}
var zn = /* @__PURE__ */ Symbol.for("v-scx"), Bn = () => Rn(zn);
function Vn(e, t) {
	return Un(e, null, t);
}
function Hn(e, t, n) {
	return Un(e, t, n);
}
function Un(e, t, n = r) {
	let { immediate: i, deep: o, flush: s, once: c } = n, u = l({}, n), d = t && i || !t && s !== "post", f;
	if (Fa) {
		if (s === "sync") {
			let e = Bn();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = a, e.resume = a, e.pause = a, e;
		}
	}
	let p = Oa;
	u.call = (e, t, n) => fn(e, p, t, n);
	let m = !1;
	s === "post" ? u.scheduler = (e) => {
		Gi(e, p && p.suspense);
	} : s !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : wn(e);
	}), u.augmentJob = (e) => {
		t && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = ln(e, t, u);
	return Fa && (f ? f.push(h) : d && h()), h;
}
function Wn(e, t, n) {
	let r = this.proxy, i = y(e) ? e.includes(".") ? Gn(r, e) : () => r[e] : e.bind(r, r), a;
	v(t) ? a = t : (a = t.handler, n = t);
	let o = Ma(this), s = Un(i, a.bind(r), n);
	return o(), s;
}
function Gn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Kn = /* @__PURE__ */ new WeakMap(), qn = /* @__PURE__ */ Symbol("_vte"), Jn = (e) => e.__isTeleport, Yn = (e) => e && (e.disabled || e.disabled === ""), Xn = (e) => e && (e.defer || e.defer === ""), Zn = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Qn = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, $n = (e, t) => {
	let n = e && e.to;
	return y(n) ? t ? t(n) : null : n;
}, er = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g, parentNode: _ } } = l, v = Yn(t.props), { dynamicChildren: y } = t, b = (e, t, n) => {
			e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
		}, x = (e = t) => {
			let n = Yn(e.props), r = e.target = $n(e.props, m), a = ar(r, e, h, p);
			r && (o !== "svg" && Zn(r) ? o = "svg" : o !== "mathml" && Qn(r) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r), n || (b(e, r, a), ir(e, !1)));
		}, S = (e) => {
			let t = () => {
				if (Kn.get(e) === t) {
					if (Kn.delete(e), Yn(e.props)) {
						let t = _(e.el) || n;
						b(e, t, e.anchor), ir(e, !0);
					}
					x(e);
				}
			};
			Kn.set(e, t), Gi(t, a);
		};
		if (e == null) {
			let e = t.el = h(""), i = t.anchor = h("");
			if (p(e, n, r), p(i, n, r), Xn(t.props) || a && a.pendingBranch) {
				S(t);
				return;
			}
			v && (b(t, n, i), ir(t, !0)), x();
		} else {
			t.el = e.el;
			let r = t.anchor = e.anchor, u = Kn.get(e);
			if (u) {
				u.flags |= 8, Kn.delete(e), S(t);
				return;
			}
			t.targetStart = e.targetStart;
			let p = t.target = e.target, h = t.targetAnchor = e.targetAnchor, g = Yn(e.props), _ = g ? n : p, b = g ? r : h;
			if (o === "svg" || Zn(p) ? o = "svg" : (o === "mathml" || Qn(p)) && (o = "mathml"), y ? (f(e.dynamicChildren, y, _, i, a, o, s), Zi(e, t, !0)) : c || d(e, t, _, b, i, a, o, s, !1), v) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : tr(t, n, r, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = t.target = $n(t.props, m);
				e && tr(t, e, null, l, 0);
			} else g && tr(t, p, h, l, 1);
			ir(t, v);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e, p = a || !Yn(f), m = Kn.get(e);
		if (m && (m.flags |= 8, Kn.delete(e), p = !1), d && (i(l), i(u)), a && i(c), o & 16) for (let e = 0; e < s.length; e++) {
			let i = s[e];
			r(i, t, n, p, !!i.dynamicChildren);
		}
	},
	move: tr,
	hydrate: nr
};
function tr(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && r(e.targetAnchor, t, n);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), !Kn.has(e) && (!d || Yn(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function nr(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
	function f(e, n) {
		let r = n;
		for (; r;) {
			if (r && r.nodeType === 8) {
				if (r.data === "teleport start anchor") t.targetStart = r;
				else if (r.data === "teleport anchor") {
					t.targetAnchor = r, e._lpa = t.targetAnchor && o(t.targetAnchor);
					break;
				}
			}
			r = o(r);
		}
	}
	function p(e, t) {
		t.anchor = d(o(e), t, s(e), n, r, i, a);
	}
	let m = t.target = $n(t.props, c), h = Yn(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (p(e, t), f(m, c), t.targetAnchor || ar(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || ar(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), ir(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var rr = er;
function ir(e, t) {
	let n = e.ctx;
	if (n && n.ut) {
		let r, i;
		for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i;) r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
		n.ut();
	}
}
function ar(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[qn] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var or = /* @__PURE__ */ Symbol("_leaveCb");
function sr(e, t) {
	e.shapeFlag & 6 && e.component ? (e.transition = t, sr(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function cr(e, t) {
	return v(e) ? /* @__PURE__ */ l({ name: e.name }, t, { setup: e }) : e;
}
function lr() {
	let e = ka();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ur(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function dr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var fr = /* @__PURE__ */ new WeakMap();
function pr(e, t, n, i, a = !1) {
	if (p(e)) {
		e.forEach((e, r) => pr(e, t && (p(t) ? t[r] : t), n, i, a));
		return;
	}
	if (hr(i) && !a) {
		i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && pr(e, t, n, i.component.subTree);
		return;
	}
	let s = i.shapeFlag & 4 ? Ha(i.component) : i.el, c = a ? null : s, { i: l, r: d } = e, m = t && t.r, h = l.refs === r ? l.refs = {} : l.refs, g = l.setupState, _ = /* @__PURE__ */ Kt(g), b = g === r ? o : (e) => !dr(h, e) && f(_, e), x = (e, t) => !(t && dr(h, t));
	if (m != null && m !== d) {
		if (mr(t), y(m)) h[m] = null, b(m) && (g[m] = null);
		else if (/* @__PURE__ */ Xt(m)) {
			let e = t;
			x(m, e.k) && (m.value = null), e.k && (h[e.k] = null);
		}
	}
	if (v(d)) dn(d, l, 12, [c, h]);
	else {
		let t = y(d), r = /* @__PURE__ */ Xt(d);
		if (t || r) {
			let i = () => {
				if (e.f) {
					let n = t ? b(d) ? g[d] : h[d] : x(d) || !e.k ? d.value : h[e.k];
					if (a) p(n) && u(n, s);
					else if (p(n)) n.includes(s) || n.push(s);
					else if (t) h[d] = [s], b(d) && (g[d] = h[d]);
					else {
						let t = [s];
						x(d, e.k) && (d.value = t), e.k && (h[e.k] = t);
					}
				} else t ? (h[d] = c, b(d) && (g[d] = c)) : r && (x(d, e.k) && (d.value = c), e.k && (h[e.k] = c));
			};
			if (c) {
				let t = () => {
					i(), fr.delete(e);
				};
				t.id = -1, fr.set(e, t), Gi(t, n);
			} else mr(e), i();
		}
	}
}
function mr(e) {
	let t = fr.get(e);
	t && (t.flags |= 8, fr.delete(e));
}
fe().requestIdleCallback, fe().cancelIdleCallback;
var hr = (e) => !!e.type.__asyncLoader, gr = (e) => e.type.__isKeepAlive, _r = {
	name: "KeepAlive",
	__isKeepAlive: !0,
	props: {
		include: [
			String,
			RegExp,
			Array
		],
		exclude: [
			String,
			RegExp,
			Array
		],
		max: [String, Number]
	},
	setup(e, { slots: t }) {
		let n = ka(), r = n.ctx;
		if (!r.renderer) return () => {
			let e = t.default && t.default();
			return e && e.length === 1 ? e[0] : e;
		};
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = null, s = n.suspense, { renderer: { p: c, m: l, um: u, o: { createElement: d } } } = r, f = d("div");
		r.activate = (e, t, n, r, i) => {
			let a = e.component;
			l(e, t, n, 0, s), c(a.vnode, e, t, n, a, s, r, e.slotScopeIds, i), Gi(() => {
				a.isDeactivated = !1, a.a && k(a.a);
				let t = e.props && e.props.onVnodeMounted;
				t && wa(t, a.parent, e);
			}, s);
		}, r.deactivate = (e) => {
			let t = e.component;
			ea(t.m), ea(t.a), l(e, f, null, 1, s), Gi(() => {
				t.da && k(t.da);
				let n = e.props && e.props.onVnodeUnmounted;
				n && wa(n, t.parent, e), t.isDeactivated = !0;
			}, s);
		};
		function p(e) {
			Cr(e), u(e, n, s, !0);
		}
		function m(e) {
			i.forEach((t, n) => {
				let r = Ua(hr(t) ? t.type.__asyncResolved || {} : t.type);
				r && !e(r) && h(n);
			});
		}
		function h(e) {
			let t = i.get(e);
			t && (!o || !ma(t, o)) ? p(t) : o && Cr(o), i.delete(e), a.delete(e);
		}
		Hn(() => [e.include, e.exclude], ([e, t]) => {
			e && m((t) => vr(e, t)), t && m((e) => !vr(t, e));
		}, {
			flush: "post",
			deep: !0
		});
		let g = null, _ = () => {
			g != null && (na(n.subTree.type) ? Gi(() => {
				i.set(g, wr(n.subTree));
			}, n.subTree.suspense) : i.set(g, wr(n.subTree)));
		};
		return Or(_), Ar(_), jr(() => {
			i.forEach((e) => {
				let { subTree: t, suspense: r } = n, i = wr(t);
				if (e.type === i.type && e.key === i.key) {
					Cr(i);
					let e = i.component.da;
					e && Gi(e, r);
					return;
				}
				p(e);
			});
		}), () => {
			if (g = null, !t.default) return o = null;
			let n = t.default(), r = n[0];
			if (n.length > 1) return o = null, n;
			if (!pa(r) || !(r.shapeFlag & 4) && !(r.shapeFlag & 128)) return o = null, r;
			let s = wr(r);
			if (s.type === aa) return o = null, s;
			let c = s.type, l = Ua(hr(s) ? s.type.__asyncResolved || {} : c), { include: u, exclude: d, max: f } = e;
			if (u && (!l || !vr(u, l)) || d && l && vr(d, l)) return s.shapeFlag &= -257, o = s, r;
			let p = s.key == null ? c : s.key, m = i.get(p);
			return s.el && (s = ya(s), r.shapeFlag & 128 && (r.ssContent = s)), g = p, m ? (s.el = m.el, s.component = m.component, s.transition && sr(s, s.transition), s.shapeFlag |= 512, a.delete(p), a.add(p)) : (a.add(p), f && a.size > parseInt(f, 10) && h(a.values().next().value)), s.shapeFlag |= 256, o = s, na(r.type) ? r : s;
		};
	}
};
function vr(e, t) {
	return p(e) ? e.some((e) => vr(e, t)) : y(e) ? e.split(",").includes(t) : _(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function yr(e, t) {
	xr(e, "a", t);
}
function br(e, t) {
	xr(e, "da", t);
}
function xr(e, t, n = Oa) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Tr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) gr(e.parent.vnode) && Sr(r, t, n, e), e = e.parent;
	}
}
function Sr(e, t, n, r) {
	let i = Tr(t, e, r, !0);
	Mr(() => {
		u(r[t], i);
	}, n);
}
function Cr(e) {
	e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function wr(e) {
	return e.shapeFlag & 128 ? e.ssContent : e;
}
function Tr(e, t, n = Oa, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ge();
			let i = Ma(n), a = fn(t, n, e, r);
			return i(), Ke(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Er = (e) => (t, n = Oa) => {
	(!Fa || e === "sp") && Tr(e, (...e) => t(...e), n);
}, Dr = Er("bm"), Or = Er("m"), kr = Er("bu"), Ar = Er("u"), jr = Er("bum"), Mr = Er("um"), Nr = Er("sp"), Pr = Er("rtg"), Fr = Er("rtc");
function Ir(e, t = Oa) {
	Tr("ec", e, t);
}
var Lr = "components";
function Rr(e, t) {
	return Vr(Lr, e, !0, t) || e;
}
var zr = /* @__PURE__ */ Symbol.for("v-ndc");
function Br(e) {
	return y(e) ? Vr(Lr, e, !1) || e : e || zr;
}
function Vr(e, t, n = !0, r = !1) {
	let i = jn || Oa;
	if (i) {
		let n = i.type;
		if (e === Lr) {
			let e = Ua(n, !1);
			if (e && (e === t || e === ae(t) || e === E(ae(t)))) return n;
		}
		let a = Hr(i[e] || n[e], t) || Hr(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function Hr(e, t) {
	return e && (e[t] || e[ae(t)] || e[E(ae(t))]);
}
function L(e, t, n, r) {
	let i, a = n && n[r], o = p(e);
	if (o || y(e)) {
		let n = o && /* @__PURE__ */ Ht(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Wt(e), s = /* @__PURE__ */ Ut(e), e = at(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Yt(Jt(e[n])) : Jt(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		i = Array(e);
		for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
	} else if (x(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
function Ur(e, t, n = {}, r, i) {
	if (jn.ce || jn.parent && hr(jn.parent) && jn.parent.ce) {
		let e = Object.keys(n).length > 0;
		return t !== "default" && (n.name = t), z(), V(R, null, [U("slot", n, r && r())], e ? -2 : 64);
	}
	let a = e[t];
	a && a._c && (a._d = !1), z();
	let o = a && Wr(a(n)), s = n.key || o && o.key, c = V(R, { key: (s && !b(s) ? s : `_${t}`) + (!o && r ? "_fb" : "") }, o || (r ? r() : []), o && e._ === 1 ? 64 : -2);
	return !i && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), a && a._c && (a._d = !0), c;
}
function Wr(e) {
	return e.some((e) => !pa(e) || !(e.type === aa || e.type === R && !Wr(e.children))) ? e : null;
}
var Gr = (e) => e ? Pa(e) ? Ha(e) : Gr(e.parent) : null, Kr = /* @__PURE__ */ l(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Gr(e.parent),
	$root: (e) => Gr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => ti(e),
	$forceUpdate: (e) => e.f ||= () => {
		wn(e.update);
	},
	$nextTick: (e) => e.n ||= Sn.bind(e.proxy),
	$watch: (e) => Wn.bind(e)
}), qr = (e, t) => e !== r && !e.__isScriptSetup && f(e, t), Jr = {
	get({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: n, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (t[0] !== "$") {
			let e = s[t];
			if (e !== void 0) switch (e) {
				case 1: return i[t];
				case 2: return a[t];
				case 4: return n[t];
				case 3: return o[t];
			}
			else if (qr(i, t)) return s[t] = 1, i[t];
			else if (a !== r && f(a, t)) return s[t] = 2, a[t];
			else if (f(o, t)) return s[t] = 3, o[t];
			else if (n !== r && f(n, t)) return s[t] = 4, n[t];
			else Xr && (s[t] = 0);
		}
		let u = Kr[t], d, p;
		if (u) return t === "$attrs" && nt(e.attrs, "get", ""), u(e);
		if ((d = c.__cssModules) && (d = d[t])) return d;
		if (n !== r && f(n, t)) return s[t] = 4, n[t];
		if (p = l.config.globalProperties, f(p, t)) return p[t];
	},
	set({ _: e }, t, n) {
		let { data: i, setupState: a, ctx: o } = e;
		return qr(a, t) ? (a[t] = n, !0) : i !== r && f(i, t) ? (i[t] = n, !0) : f(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(n[c] || e !== r && c[0] !== "$" && f(e, c) || qr(t, c) || f(o, c) || f(i, c) || f(Kr, c) || f(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? f(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Yr(e) {
	return p(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Xr = !0;
function Zr(e) {
	let t = ti(e), n = e.proxy, r = e.ctx;
	Xr = !1, t.beforeCreate && $r(t.beforeCreate, e, "bc");
	let { data: i, computed: o, methods: s, watch: c, provide: l, inject: u, created: d, beforeMount: f, mounted: m, beforeUpdate: h, updated: g, activated: _, deactivated: y, beforeDestroy: b, beforeUnmount: S, destroyed: C, unmounted: w, render: ee, renderTracked: te, renderTriggered: T, errorCaptured: ne, serverPrefetch: re, expose: ie, inheritAttrs: ae, components: oe, directives: se, filters: E } = t;
	if (u && Qr(u, r, null), s) for (let e in s) {
		let t = s[e];
		v(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		x(t) && (e.data = /* @__PURE__ */ Rt(t));
	}
	if (Xr = !0, o) for (let e in o) {
		let t = o[e], i = K({
			get: v(t) ? t.bind(n, n) : v(t.get) ? t.get.bind(n, n) : a,
			set: !v(t) && v(t.set) ? t.set.bind(n) : a
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (c) for (let e in c) ei(c[e], r, n, e);
	if (l) {
		let e = v(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			Ln(t, e[t]);
		});
	}
	d && $r(d, e, "c");
	function D(e, t) {
		p(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (D(Dr, f), D(Or, m), D(kr, h), D(Ar, g), D(yr, _), D(br, y), D(Ir, ne), D(Fr, te), D(Pr, T), D(jr, S), D(Mr, w), D(Nr, re), p(ie)) {
		if (ie.length) {
			let t = e.exposed ||= {};
			ie.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	ee && e.render === a && (e.render = ee), ae != null && (e.inheritAttrs = ae), oe && (e.components = oe), se && (e.directives = se), re && ur(e);
}
function Qr(e, t, n = a) {
	p(e) && (e = oi(e));
	for (let n in e) {
		let r = e[n], i;
		i = x(r) ? "default" in r ? Rn(r.from || n, r.default, !0) : Rn(r.from || n) : Rn(r), /* @__PURE__ */ Xt(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function $r(e, t, n) {
	fn(p(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function ei(e, t, n, r) {
	let i = r.includes(".") ? Gn(n, r) : () => n[r];
	if (y(e)) {
		let n = t[e];
		v(n) && Hn(i, n);
	} else if (v(e)) Hn(i, e.bind(n));
	else if (x(e)) {
		if (p(e)) e.forEach((e) => ei(e, t, n, r));
		else {
			let r = v(e.handler) ? e.handler.bind(n) : t[e.handler];
			v(r) && Hn(i, r, e);
		}
	}
}
function ti(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => ni(c, e, o, !0)), ni(c, t, o)), x(t) && a.set(t, c), c;
}
function ni(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && ni(e, a, n, !0), i && i.forEach((t) => ni(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = ri[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var ri = {
	data: ii,
	props: li,
	emits: li,
	methods: ci,
	computed: ci,
	beforeCreate: si,
	created: si,
	beforeMount: si,
	mounted: si,
	beforeUpdate: si,
	updated: si,
	beforeDestroy: si,
	beforeUnmount: si,
	destroyed: si,
	unmounted: si,
	activated: si,
	deactivated: si,
	errorCaptured: si,
	serverPrefetch: si,
	components: ci,
	directives: ci,
	watch: ui,
	provide: ii,
	inject: ai
};
function ii(e, t) {
	return t ? e ? function() {
		return l(v(e) ? e.call(this, this) : e, v(t) ? t.call(this, this) : t);
	} : t : e;
}
function ai(e, t) {
	return ci(oi(e), oi(t));
}
function oi(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function si(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function ci(e, t) {
	return e ? l(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function li(e, t) {
	return e ? p(e) && p(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : l(/* @__PURE__ */ Object.create(null), Yr(e), Yr(t ?? {})) : t;
}
function ui(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = l(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = si(e[r], t[r]);
	return n;
}
function di() {
	return {
		app: null,
		config: {
			isNativeTag: o,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var fi = 0;
function pi(e, t) {
	return function(n, r = null) {
		v(n) || (n = l({}, n)), r != null && !x(r) && (r = null);
		let i = di(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: fi++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Ka,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && v(e.install) ? (a.add(e), e.install(c, ...t)) : v(e) && (a.add(e), e(c, ...t))), c;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), c;
			},
			component(e, t) {
				return t ? (i.components[e] = t, c) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, c) : i.directives[e];
			},
			mount(a, o, l) {
				if (!s) {
					let u = c._ceVNode || U(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Ha(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (fn(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = mi;
				mi = c;
				try {
					return e();
				} finally {
					mi = t;
				}
			}
		};
		return c;
	};
}
var mi = null, hi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ae(t)}Modifiers`] || e[`${se(t)}Modifiers`];
function gi(e, t, ...n) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || r, a = n, o = t.startsWith("update:"), s = o && hi(i, t.slice(7));
	s && (s.trim && (a = n.map((e) => y(e) ? e.trim() : e)), s.number && (a = n.map(le)));
	let c, l = i[c = D(t)] || i[c = D(ae(t))];
	!l && o && (l = i[c = D(se(t))]), l && fn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, fn(u, e, 6, a);
	}
}
var _i = /* @__PURE__ */ new WeakMap();
function vi(e, t, n = !1) {
	let r = n ? _i : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!v(e)) {
		let r = (e) => {
			let n = vi(e, t, !0);
			n && (s = !0, l(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (x(e) && r.set(e, null), null) : (p(a) ? a.forEach((e) => o[e] = null) : l(o, a), x(e) && r.set(e, o), o);
}
function yi(e, t) {
	return !e || !s(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), f(e, t[0].toLowerCase() + t.slice(1)) || f(e, se(t)) || f(e, t));
}
function bi(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = Nn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = ba(u.call(t, e, d, f, m, p, h)), y = s;
		} else {
			let e = t;
			v = ba(e.length > 1 ? e(f, {
				attrs: s,
				slots: o,
				emit: l
			}) : e(f, null)), y = t.props ? s : xi(s);
		}
	} catch (t) {
		sa.length = 0, pn(t, e, 1), v = U(aa);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(c) && (y = Si(y, a)), b = ya(b, y, !1, !0));
	}
	return n.dirs && (b = ya(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && sr(b, n.transition), v = b, Nn(_), v;
}
var xi = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || s(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Si = (e, t) => {
	let n = {};
	for (let r in e) (!c(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function Ci(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? wi(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Ti(o, r, n) && !yi(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || wi(r, o, l) : !!o;
	return !1;
}
function wi(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (Ti(t, e, a) && !yi(n, a)) return !0;
	}
	return !1;
}
function Ti(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && x(r) && x(i) ? !Se(r, i) : r !== i;
}
function Ei({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Di = {}, Oi = () => Object.create(Di), ki = (e) => Object.getPrototypeOf(e) === Di;
function Ai(e, t, n, r = !1) {
	let i = {}, a = Oi();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Mi(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ zt(i) : e.type.props ? i : a, e.attrs = a;
}
function ji(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ Kt(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (yi(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (f(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = ae(o);
						i[t] = Ni(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		Mi(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !f(t, a) && ((r = se(a)) === a || !f(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Ni(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !f(t, e)) && (delete a[e], l = !0);
	}
	l && rt(e.attrs, "set", "");
}
function Mi(e, t, n, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (t) for (let r in t) {
		if (ne(r)) continue;
		let l = t[r], u;
		a && f(a, u = ae(r)) ? !o || !o.includes(u) ? n[u] = l : (c ||= {})[u] = l : yi(e.emitsOptions, r) || (!(r in i) || l !== i[r]) && (i[r] = l, s = !0);
	}
	if (o) {
		let t = /* @__PURE__ */ Kt(n), i = c || r;
		for (let r = 0; r < o.length; r++) {
			let s = o[r];
			n[s] = Ni(a, t, s, i[s], e, !f(i, s));
		}
	}
	return s;
}
function Ni(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = f(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && v(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Ma(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === se(n)) && (r = !0));
	}
	return r;
}
var Pi = /* @__PURE__ */ new WeakMap();
function Fi(e, t, n = !1) {
	let a = n ? Pi : t.propsCache, o = a.get(e);
	if (o) return o;
	let s = e.props, c = {}, u = [], d = !1;
	if (!v(e)) {
		let r = (e) => {
			d = !0;
			let [n, r] = Fi(e, t, !0);
			l(c, n), r && u.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!s && !d) return x(e) && a.set(e, i), i;
	if (p(s)) for (let e = 0; e < s.length; e++) {
		let t = ae(s[e]);
		Ii(t) && (c[t] = r);
	}
	else if (s) for (let e in s) {
		let t = ae(e);
		if (Ii(t)) {
			let n = s[e], r = c[t] = p(n) || v(n) ? { type: n } : l({}, n), i = r.type, a = !1, o = !0;
			if (p(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = v(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = v(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || f(r, "default")) && u.push(t);
		}
	}
	let m = [c, u];
	return x(e) && a.set(e, m), m;
}
function Ii(e) {
	return e[0] !== "$" && !ne(e);
}
var Li = (e) => e === "_" || e === "_ctx" || e === "$stable", Ri = (e) => p(e) ? e.map(ba) : [ba(e)], zi = (e, t, n) => {
	if (t._n) return t;
	let r = Pn((...e) => Ri(t(...e)), n);
	return r._c = !1, r;
}, Bi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Li(n)) continue;
		let i = e[n];
		if (v(i)) t[n] = zi(n, i, r);
		else if (i != null) {
			let e = Ri(i);
			t[n] = () => e;
		}
	}
}, Vi = (e, t) => {
	let n = Ri(t);
	e.slots.default = () => n;
}, Hi = (e, t, n) => {
	for (let r in t) (n || !Li(r)) && (e[r] = t[r]);
}, Ui = (e, t, n) => {
	let r = e.slots = Oi();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Hi(r, t, n), n && ce(r, "_", e, !0)) : Bi(t, r);
	} else t && Vi(e, t);
}, Wi = (e, t, n) => {
	let { vnode: i, slots: a } = e, o = !0, s = r;
	if (i.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? o = !1 : Hi(a, t, n) : (o = !t.$stable, Bi(t, a)), s = t;
	} else t && (Vi(e, t), s = { default: 1 });
	if (o) for (let e in a) !Li(e) && s[e] == null && delete a[e];
}, Gi = ra;
function Ki(e) {
	return qi(e);
}
function qi(e, t) {
	let n = fe();
	n.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = a, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !ma(e, t) && (r = ve(e), me(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case ia:
				y(e, t, n, r);
				break;
			case aa:
				b(e, t, n, r);
				break;
			case oa:
				e ?? x(t, n, r, o);
				break;
			case R:
				oe(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? se(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, xe);
		}
		u != null && i ? pr(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && pr(e.ref, null, a, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ee(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), re(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ee = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && T(e.children, d, null, r, i, Ji(e, a), s, u), _ && In(e, null, r, "created"), te(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !ne(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && wa(f, r, e);
		}
		_ && In(e, null, r, "beforeMount");
		let v = Xi(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && Gi(() => {
			try {
				f && wa(f, r, e), v && g.enter(d), _ && In(e, null, r, "mounted");
			} finally {}
		}, i);
	}, te = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || na(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				te(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, T = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? xa(e[l]) : ba(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, re = (e, t, n, i, a, o, s) => {
		let l = t.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = t;
		u |= e.patchFlag & 16;
		let m = e.props || r, h = t.props || r, g;
		if (n && Yi(n, !1), (g = h.onVnodeBeforeUpdate) && wa(g, n, t, e), f && In(t, e, n, "beforeUpdate"), n && Yi(n, !0), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? ie(e.dynamicChildren, d, l, n, i, Ji(t, a), o) : s || le(e, t, l, null, n, i, Ji(t, a), o, !1), u > 0) {
			if (u & 16) ae(l, m, h, n, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], i = m[r], o = h[r];
					(o !== i || r === "value") && c(l, r, i, o, a, n);
				}
			}
			u & 1 && e.children !== t.children && p(l, t.children);
		} else !s && d == null && ae(l, m, h, n, a);
		((g = h.onVnodeUpdated) || f) && Gi(() => {
			g && wa(g, n, t, e), f && In(t, e, n, "updated");
		}, i);
	}, ie = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el && (c.type === R || !ma(c, l) || c.shapeFlag & 198) ? m(c.el) : n;
			v(c, l, u, null, r, i, a, o, !0);
		}
	}, ae = (e, t, n, i, a) => {
		if (t !== n) {
			if (t !== r) for (let r in t) !ne(r) && !(r in n) && c(e, r, t[r], null, a, i);
			for (let r in n) {
				if (ne(r)) continue;
				let o = n[r], s = t[r];
				o !== s && r !== "value" && c(e, r, s, o, a, i);
			}
			"value" in n && c(e, "value", t.value, n.value, a);
		}
	}, oe = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), T(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (ie(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Zi(e, t, !0)) : le(e, t, n, f, i, a, s, c, l);
	}, se = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : E(t, n, r, i, a, o, c) : D(e, t, c);
	}, E = (e, t, n, r, i, a, o) => {
		let s = e.component = Da(e, r, i);
		if (gr(e) && (s.ctx.renderer = xe), Ia(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, O, o), !e.el) {
				let r = s.subTree = U(aa);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else O(s, e, t, n, i, a, o);
	}, D = (e, t, n) => {
		let r = t.component = e.component;
		if (Ci(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				ce(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, r.vnode = t;
	}, O = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = $i(e);
					if (n) {
						t && (t.el = c.el, ce(e, t, o)), n.asyncDep.then(() => {
							Gi(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				Yi(e, !1), t ? (t.el = c.el, ce(e, t, o)) : t = c, n && k(n), (d = t.props && t.props.onVnodeBeforeUpdate) && wa(d, s, t, c), Yi(e, !0);
				let f = bi(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), ve(p), e, i, a), t.el = f.el, u === null && Ei(e, f.el), r && Gi(r, i), (d = t.props && t.props.onVnodeUpdated) && Gi(() => wa(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = hr(t);
				if (Yi(e, !1), l && k(l), !m && (o = c && c.onVnodeBeforeMount) && wa(o, d, t), Yi(e, !0), s && Ce) {
					let t = () => {
						e.subTree = bi(e), Ce(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = bi(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && Gi(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					Gi(() => wa(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && hr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && Gi(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new je(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => wn(u), Yi(e, !0), l();
	}, ce = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, ji(e, t.props, r, n), Wi(e, t.children, n), Ge(), Dn(e), Ke();
	}, le = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				de(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				ue(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && A(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? de(l, d, n, r, i, a, o, s, c) : A(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && T(d, n, r, i, a, o, s, c));
	}, ue = (e, t, n, r, a, o, s, c, l) => {
		e ||= i, t ||= i;
		let u = e.length, d = t.length, f = Math.min(u, d), p;
		for (p = 0; p < f; p++) {
			let r = t[p] = l ? xa(t[p]) : ba(t[p]);
			v(e[p], r, n, null, a, o, s, c, l);
		}
		u > d ? A(e, a, o, !0, !1, f) : T(t, n, r, a, o, s, c, l, f);
	}, de = (e, t, n, r, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let r = e[u], i = t[u] = l ? xa(t[u]) : ba(t[u]);
			if (ma(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let r = e[f], i = t[p] = l ? xa(t[p]) : ba(t[p]);
			if (ma(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, i = e < d ? t[e].el : r;
				for (; u <= p;) v(null, t[u] = l ? xa(t[u]) : ba(t[u]), n, i, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) me(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? xa(t[u]) : ba(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let r = e[u];
				if (y >= b) {
					me(r, a, o, !0);
					continue;
				}
				let i;
				if (r.key != null) i = g.get(r.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && ma(r, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? me(r, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(r, t[i], n, null, a, o, s, c, l), y++);
			}
			let w = x ? Qi(C) : i;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, i = t[e], f = t[e + 1], p = e + 1 < d ? f.el || ta(f) : r;
				C[u] === 0 ? v(null, i, n, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? pe(i, n, p, 2) : _--);
			}
		}
	}, pe = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			pe(e.component.subTree, t, n, r);
			return;
		}
		if (d & 128) {
			e.suspense.move(t, n, r);
			return;
		}
		if (d & 64) {
			c.move(e, t, n, xe);
			return;
		}
		if (c === R) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) pe(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === oa) {
			S(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) {
			if (r === 0) l.beforeEnter(a), o(a, t, n), Gi(() => l.enter(a), i);
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					a._isLeaving && a[or](!0), r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, me = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (Ge(), pr(s, null, n, e, !0), Ke()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !hr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && wa(_, t, e), u & 6) _e(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && In(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, xe, r) : l && !l.hasOnce && (a !== R || d > 0 && d & 64) ? A(l, t, n, !1, !0) : (a === R && d & 384 || !i && u & 16) && A(c, t, n), r && he(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && Gi(() => {
			_ && wa(_, t, e), h && In(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, he = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === R) {
			ge(n, r);
			return;
		}
		if (t === oa) {
			C(e);
			return;
		}
		let a = () => {
			s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (e.shapeFlag & 1 && i && !i.persisted) {
			let { leave: t, delayLeave: r } = i, o = () => t(n, a);
			r ? r(e.el, a, o) : o();
		} else a();
	}, ge = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, _e = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		ea(c), ea(l), r && k(r), i.stop(), a && (a.flags |= 8, me(o, e, t, n)), s && Gi(s, t), Gi(() => {
			e.isUnmounted = !0;
		}, t);
	}, A = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) me(e[o], t, n, r, i);
	}, ve = (e) => {
		if (e.shapeFlag & 6) return ve(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[qn];
		return n ? h(n) : t;
	}, ye = !1, be = (e, t, n) => {
		let r;
		e == null ? t._vnode && (me(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, ye ||= (ye = !0, Dn(r), On(), !1);
	}, xe = {
		p: v,
		um: me,
		m: pe,
		r: he,
		mt: E,
		mc: T,
		pc: le,
		pbc: ie,
		n: ve,
		o: e
	}, Se, Ce;
	return t && ([Se, Ce] = t(xe)), {
		render: be,
		hydrate: Se,
		createApp: pi(be, Se)
	};
}
function Ji({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Yi({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Xi(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Zi(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (p(r) && p(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = xa(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Zi(t, a)), a.type === ia && (a.patchFlag === -1 && (a = i[e] = xa(a)), a.el = t.el), a.type === aa && !a.el && (a.el = t.el);
	}
}
function Qi(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function $i(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : $i(t);
}
function ea(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function ta(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? ta(t.subTree) : null;
}
var na = (e) => e.__isSuspense;
function ra(e, t) {
	t && t.pendingBranch ? p(e) ? t.effects.push(...e) : t.effects.push(e) : En(e);
}
var R = /* @__PURE__ */ Symbol.for("v-fgt"), ia = /* @__PURE__ */ Symbol.for("v-txt"), aa = /* @__PURE__ */ Symbol.for("v-cmt"), oa = /* @__PURE__ */ Symbol.for("v-stc"), sa = [], ca = null;
function z(e = !1) {
	sa.push(ca = e ? null : []);
}
function la() {
	sa.pop(), ca = sa[sa.length - 1] || null;
}
var ua = 1;
function da(e, t = !1) {
	ua += e, e < 0 && ca && t && (ca.hasOnce = !0);
}
function fa(e) {
	return e.dynamicChildren = ua > 0 ? ca || i : null, la(), ua > 0 && ca && ca.push(e), e;
}
function B(e, t, n, r, i, a) {
	return fa(H(e, t, n, r, i, a, !0));
}
function V(e, t, n, r, i) {
	return fa(U(e, t, n, r, i, !0));
}
function pa(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function ma(e, t) {
	return e.type === t.type && e.key === t.key;
}
var ha = ({ key: e }) => e ?? null, ga = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : y(e) || /* @__PURE__ */ Xt(e) || v(e) ? {
	i: jn,
	r: e,
	k: t,
	f: !!n
} : e);
function H(e, t = null, n = null, r = 0, i = null, a = e === R ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && ha(t),
		ref: t && ga(t),
		scopeId: Mn,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: jn
	};
	return s ? (Sa(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= y(n) ? 8 : 16), ua > 0 && !o && ca && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && ca.push(c), c;
}
var U = _a;
function _a(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === zr) && (e = aa), pa(e)) {
		let r = ya(e, t, !0);
		return n && Sa(r, n), ua > 0 && !a && ca && (r.shapeFlag & 6 ? ca[ca.indexOf(e)] = r : ca.push(r)), r.patchFlag = -2, r;
	}
	if (Wa(e) && (e = e.__vccOpts), t) {
		t = va(t);
		let { class: e, style: n } = t;
		e && !y(e) && (t.class = A(e)), x(n) && (/* @__PURE__ */ Gt(n) && !p(n) && (n = l({}, n)), t.style = pe(n));
	}
	let o = y(e) ? 1 : na(e) ? 128 : Jn(e) ? 64 : x(e) ? 4 : v(e) ? 2 : 0;
	return H(e, t, n, r, i, o, a, !0);
}
function va(e) {
	return e ? /* @__PURE__ */ Gt(e) || ki(e) ? l({}, e) : e : null;
}
function ya(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Ca(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && ha(l),
		ref: t && t.ref ? n && a ? p(a) ? a.concat(ga(t)) : [a, ga(t)] : ga(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== R ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && ya(e.ssContent),
		ssFallback: e.ssFallback && ya(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && sr(u, c.clone(u)), u;
}
function W(e = " ", t = 0) {
	return U(ia, null, e, t);
}
function G(e = "", t = !1) {
	return t ? (z(), V(aa, null, e)) : U(aa, null, e);
}
function ba(e) {
	return e == null || typeof e == "boolean" ? U(aa) : p(e) ? U(R, null, e.slice()) : pa(e) ? xa(e) : U(ia, null, String(e));
}
function xa(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : ya(e);
}
function Sa(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (p(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Sa(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !ki(t) ? t._ctx = jn : r === 3 && jn && (jn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else v(t) ? (t = {
		default: t,
		_ctx: jn
	}, n = 32) : (t = String(t), r & 64 ? (n = 16, t = [W(t)]) : n = 8);
	e.children = t, e.shapeFlag |= n;
}
function Ca(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = A([t.class, r.class]));
		else if (e === "style") t.style = pe([t.style, r.style]);
		else if (s(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(p(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !c(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function wa(e, t, n, r = null) {
	fn(e, t, 7, [n, r]);
}
var Ta = di(), Ea = 0;
function Da(e, t, n) {
	let i = e.type, a = (t ? t.appContext : e.appContext) || Ta, o = {
		uid: Ea++,
		vnode: e,
		type: i,
		parent: t,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new De(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: t ? t.provides : Object.create(a.provides),
		ids: t ? t.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: Fi(i, a),
		emitsOptions: vi(i, a),
		emit: null,
		emitted: null,
		propsDefaults: r,
		inheritAttrs: i.inheritAttrs,
		ctx: r,
		data: r,
		props: r,
		attrs: r,
		slots: r,
		refs: r,
		setupState: r,
		setupContext: null,
		suspense: n,
		suspenseId: n ? n.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = gi.bind(null, o), e.ce && e.ce(o), o;
}
var Oa = null, ka = () => Oa || jn, Aa, ja;
{
	let e = fe(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Aa = t("__VUE_INSTANCE_SETTERS__", (e) => Oa = e), ja = t("__VUE_SSR_SETTERS__", (e) => Fa = e);
}
var Ma = (e) => {
	let t = Oa;
	return Aa(e), e.scope.on(), () => {
		e.scope.off(), Aa(t);
	};
}, Na = () => {
	Oa && Oa.scope.off(), Aa(null);
};
function Pa(e) {
	return e.vnode.shapeFlag & 4;
}
var Fa = !1;
function Ia(e, t = !1, n = !1) {
	t && ja(t);
	let { props: r, children: i } = e.vnode, a = Pa(e);
	Ai(e, r, a, t), Ui(e, i, n || t);
	let o = a ? La(e, t) : void 0;
	return t && ja(!1), o;
}
function La(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Jr);
	let { setup: r } = n;
	if (r) {
		Ge();
		let n = e.setupContext = r.length > 1 ? Va(e) : null, i = Ma(e), a = dn(r, e, 0, [e.props, n]), o = S(a);
		if (Ke(), i(), (o || e.sp) && !hr(e) && ur(e), o) {
			if (a.then(Na, Na), t) return a.then((n) => {
				Ra(e, n, t);
			}).catch((t) => {
				pn(t, e, 0);
			});
			e.asyncDep = a;
		} else Ra(e, a, t);
	} else za(e, t);
}
function Ra(e, t, n) {
	v(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : x(t) && (e.setupState = tn(t)), za(e, n);
}
function za(e, t, n) {
	let r = e.type;
	e.render ||= r.render || a;
	{
		let t = Ma(e);
		Ge();
		try {
			Zr(e);
		} finally {
			Ke(), t();
		}
	}
}
var Ba = { get(e, t) {
	return nt(e, "get", ""), e[t];
} };
function Va(e) {
	return {
		attrs: new Proxy(e.attrs, Ba),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Ha(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(tn(qt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Kr) return Kr[n](e);
		},
		has(e, t) {
			return t in e || t in Kr;
		}
	}) : e.proxy;
}
function Ua(e, t = !0) {
	return v(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Wa(e) {
	return v(e) && "__vccOpts" in e;
}
var K = (e, t) => /* @__PURE__ */ rn(e, t, Fa);
function Ga(e, t, n) {
	try {
		da(-1);
		let r = arguments.length;
		return r === 2 ? x(t) && !p(t) ? pa(t) ? U(e, null, [t]) : U(e, t) : U(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && pa(n) && (n = [n]), U(e, t, n));
	} finally {
		da(1);
	}
}
var Ka = "3.5.33", qa = void 0, Ja = typeof window < "u" && window.trustedTypes;
if (Ja) try {
	qa = /* @__PURE__ */ Ja.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Ya = qa ? (e) => qa.createHTML(e) : (e) => e, Xa = "http://www.w3.org/2000/svg", Za = "http://www.w3.org/1998/Math/MathML", Qa = typeof document < "u" ? document : null, $a = Qa && /* @__PURE__ */ Qa.createElement("template"), eo = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? Qa.createElementNS(Xa, e) : t === "mathml" ? Qa.createElementNS(Za, e) : n ? Qa.createElement(e, { is: n }) : Qa.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => Qa.createTextNode(e),
	createComment: (e) => Qa.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => Qa.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), !(i === a || !(i = i.nextSibling)););
		else {
			$a.innerHTML = Ya(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = $a.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, to = /* @__PURE__ */ Symbol("_vtc");
function no(e, t, n) {
	let r = e[to];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var ro = /* @__PURE__ */ Symbol("_vod"), io = /* @__PURE__ */ Symbol("_vsh"), ao = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[ro] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : oo(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), oo(e, !0), r.enter(e)) : r.leave(e, () => {
			oo(e, !1);
		}) : oo(e, t));
	},
	beforeUnmount(e, { value: t }) {
		oo(e, t);
	}
};
function oo(e, t) {
	e.style.display = t ? e[ro] : "none", e[io] = !t;
}
var so = /* @__PURE__ */ Symbol(""), co = /(?:^|;)\s*display\s*:/;
function lo(e, t, n) {
	let r = e.style, i = y(n), a = !1;
	if (n && !i) {
		if (t) {
			if (y(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? fo(r, t, "");
			}
			else for (let e in t) n[e] ?? fo(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? fo(r, i, "") : go(e, i, !y(t) && t ? t[i] : void 0, o) || fo(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[so];
			e && (n += ";" + e), r.cssText = n, a = co.test(n);
		}
	} else t && e.removeAttribute("style");
	ro in e && (e[ro] = a ? r.display : "", e[io] && (r.display = "none"));
}
var uo = /\s*!important$/;
function fo(e, t, n) {
	if (p(n)) n.forEach((n) => fo(e, t, n));
	else if (n ??= "", t.startsWith("--")) e.setProperty(t, n);
	else {
		let r = ho(e, t);
		uo.test(n) ? e.setProperty(se(r), n.replace(uo, ""), "important") : e[r] = n;
	}
}
var po = [
	"Webkit",
	"Moz",
	"ms"
], mo = {};
function ho(e, t) {
	let n = mo[t];
	if (n) return n;
	let r = ae(t);
	if (r !== "filter" && r in e) return mo[t] = r;
	r = E(r);
	for (let n = 0; n < po.length; n++) {
		let i = po[n] + r;
		if (i in e) return mo[t] = i;
	}
	return t;
}
function go(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && y(r) && n === r;
}
var _o = "http://www.w3.org/1999/xlink";
function vo(e, t, n, r, i, a = ye(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(_o, t.slice(6, t.length)) : e.setAttributeNS(_o, t, n) : n == null || a && !be(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : b(n) ? String(n) : n);
}
function yo(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Ya(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		(r !== i || !("_value" in e)) && (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = be(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function bo(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function xo(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var So = /* @__PURE__ */ Symbol("_vei");
function Co(e, t, n, r, i = null) {
	let a = e[So] || (e[So] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = To(t);
		r ? bo(e, n, a[t] = ko(r, i), s) : o && (xo(e, n, o, s), a[t] = void 0);
	}
}
var wo = /(?:Once|Passive|Capture)$/;
function To(e) {
	let t;
	if (wo.test(e)) {
		t = {};
		let n;
		for (; n = e.match(wo);) e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
	}
	return [e[2] === ":" ? e.slice(3) : se(e.slice(2)), t];
}
var Eo = 0, Do = /* @__PURE__ */ Promise.resolve(), Oo = () => Eo ||= (Do.then(() => Eo = 0), Date.now());
function ko(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		fn(Ao(e, n.value), t, 5, [e]);
	};
	return n.value = e, n.attached = Oo(), n;
}
function Ao(e, t) {
	if (p(t)) {
		let n = e.stopImmediatePropagation;
		return e.stopImmediatePropagation = () => {
			n.call(e), e._stopped = !0;
		}, t.map((e) => (t) => !t._stopped && e && e(t));
	}
	return t;
}
var jo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Mo = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? no(e, r, o) : t === "style" ? lo(e, n, r) : s(t) ? c(t) || Co(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : No(e, t, r, o)) ? (yo(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && vo(e, t, r, o, a, t !== "value")) : e._isVueCE && (Po(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !y(r))) ? yo(e, ae(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), vo(e, t, r, o));
};
function No(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && jo(t) && v(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return jo(t) && y(n) ? !1 : t in e;
}
function Po(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = ae(t);
	return Array.isArray(n) ? n.some((e) => ae(e) === r) : Object.keys(n).some((e) => ae(e) === r);
}
var Fo = {};
// @__NO_SIDE_EFFECTS__
function Io(e, t, n) {
	let r = /* @__PURE__ */ cr(e, t);
	te(r) && (r = l({}, r, t));
	class i extends Ro {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var Lo = typeof HTMLElement < "u" ? HTMLElement : class {}, Ro = class e extends Lo {
	constructor(e, t = {}, n = ds) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== ds ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(l({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
	}
	connectedCallback() {
		if (!this.isConnected) return;
		!this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
		let t = this;
		for (; t &&= t.assignedSlot || t.parentNode || t.host;) if (t instanceof e) {
			this._parent = t;
			break;
		}
		this._instance || (this._resolved ? this._mount(this._def) : t && t._pendingResolve ? this._pendingResolve = t._pendingResolve.then(() => {
			this._pendingResolve = void 0, this._resolveDef();
		}) : this._resolveDef());
	}
	_setParent(e = this._parent) {
		e && (this._instance.parent = e._instance, this._inheritParentContext(e));
	}
	_inheritParentContext(e = this._parent) {
		e && this._app && Object.setPrototypeOf(this._app._context.provides, e._instance.provides);
	}
	disconnectedCallback() {
		this._connected = !1, Sn(() => {
			this._connected || (this._ob &&= (this._ob.disconnect(), null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets &&= (this._teleportTargets.clear(), void 0));
		});
	}
	_processMutations(e) {
		for (let t of e) this._setAttr(t.attributeName);
	}
	_resolveDef() {
		if (this._pendingResolve) return;
		for (let e = 0; e < this.attributes.length; e++) this._setAttr(this.attributes[e].name);
		this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
		let e = (e, t = !1) => {
			this._resolved = !0, this._pendingResolve = void 0;
			let { props: n, styles: r } = e, i;
			if (n && !p(n)) for (let e in n) {
				let t = n[e];
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = ue(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[ae(e)] = !0);
			}
			this._numberProps = i, this._resolveProps(e), this.shadowRoot && this._applyStyles(r), this._mount(e);
		}, t = this._def.__asyncLoader;
		t ? this._pendingResolve = t().then((t) => {
			t.configureApp = this._def.configureApp, e(this._def = t, !0);
		}) : e(this._def);
	}
	_mount(e) {
		this._app = this._createApp(e), this._inheritParentContext(), e.configureApp && e.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
		let t = this._instance && this._instance.exposed;
		if (t) for (let e in t) f(this, e) || Object.defineProperty(this, e, { get: () => I(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = p(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(ae)) Object.defineProperty(this, e, {
			get() {
				return this._getProp(e);
			},
			set(t) {
				this._setProp(e, t, !0, !this._patching);
			}
		});
	}
	_setAttr(e) {
		if (e.startsWith("data-v-")) return;
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : Fo, r = ae(e);
		t && this._numberProps && this._numberProps[r] && (n = ue(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === Fo ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(se(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(se(e), t + "") : t || this.removeAttribute(se(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), us(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = U(this._def, l(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0;
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, te(t[0]) ? l({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), se(e) !== e && t(se(e), n);
			}, this._setParent();
		}), t;
	}
	_applyStyles(e, t, n) {
		if (!e) return;
		if (t) {
			if (t === this._def || this._styleChildren.has(t)) return;
			this._styleChildren.add(t);
		}
		let r = this._nonce, i = this.shadowRoot, a = n ? this._getStyleAnchor(n) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(i), o = null;
		for (let s = e.length - 1; s >= 0; s--) {
			let c = document.createElement("style");
			r && c.setAttribute("nonce", r), c.textContent = e[s], i.insertBefore(c, o || a), o = c, s === 0 && (n || this._styleAnchors.set(this._def, c), t && this._styleAnchors.set(t, c));
		}
	}
	_getStyleAnchor(e) {
		if (!e) return null;
		let t = this._styleAnchors.get(e);
		return t && t.parentNode === this.shadowRoot ? t : (t && this._styleAnchors.delete(e), null);
	}
	_getRootStyleInsertionAnchor(e) {
		for (let t = 0; t < e.childNodes.length; t++) {
			let n = e.childNodes[t];
			if (!(n instanceof HTMLStyleElement)) return n;
		}
		return null;
	}
	_parseSlots() {
		let e = this._slots = {}, t;
		for (; t = this.firstChild;) {
			let n = t.nodeType === 1 && t.getAttribute("slot") || "default";
			(e[n] || (e[n] = [])).push(t), this.removeChild(t);
		}
	}
	_renderSlots() {
		let e = this._getSlots(), t = this._instance.type.__scopeId;
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = r.getAttribute("name") || "default", a = this._slots[i], o = r.parentNode;
			if (a) for (let e of a) {
				if (t && e.nodeType === 1) {
					let n = t + "-s", r = document.createTreeWalker(e, 1);
					e.setAttribute(n, "");
					let i;
					for (; i = r.nextNode();) i.setAttribute(n, "");
				}
				o.insertBefore(e, r);
			}
			else for (; r.firstChild;) o.insertBefore(r.firstChild, r);
			o.removeChild(r);
		}
	}
	_getSlots() {
		let e = [this];
		this._teleportTargets && e.push(...this._teleportTargets);
		let t = /* @__PURE__ */ new Set();
		for (let n of e) {
			let e = n.querySelectorAll("slot");
			for (let n = 0; n < e.length; n++) t.add(e[n]);
		}
		return Array.from(t);
	}
	_injectChildStyle(e, t) {
		this._applyStyles(e.styles, e, t);
	}
	_beginPatch() {
		this._patching = !0, this._dirty = !1;
	}
	_endPatch() {
		this._patching = !1, this._dirty && this._instance && this._update();
	}
	_hasShadowRoot() {
		return this._def.shadowRoot !== !1;
	}
	_removeChildStyle(e) {}
};
function zo(e) {
	let t = ka();
	return t && t.ce || null;
}
var Bo = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return p(t) ? (e) => k(t, e) : t;
};
function Vo(e) {
	e.target.composing = !0;
}
function Ho(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Uo = /* @__PURE__ */ Symbol("_assign");
function Wo(e, t, n) {
	return t && (e = e.trim()), n && (e = le(e)), e;
}
var Go = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e[Uo] = Bo(i);
		let a = r || i.props && i.props.type === "number";
		bo(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Uo](Wo(e.value, n, a));
		}), (n || a) && bo(e, "change", () => {
			e.value = Wo(e.value, n, a);
		}), t || (bo(e, "compositionstart", Vo), bo(e, "compositionend", Ho), bo(e, "change", Ho));
	},
	mounted(e, { value: t }) {
		e.value = t ?? "";
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Uo] = Bo(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? le(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, Ko = {
	deep: !0,
	created(e, t, n) {
		e[Uo] = Bo(n), bo(e, "change", () => {
			let t = e._modelValue, n = Zo(e), r = e.checked, i = e[Uo];
			if (p(t)) {
				let e = Ce(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (h(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(Qo(e, r));
		});
	},
	mounted: qo,
	beforeUpdate(e, t, n) {
		e[Uo] = Bo(n), qo(e, t, n);
	}
};
function qo(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (p(t)) i = Ce(t, r.props.value) > -1;
	else if (h(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Se(t, Qo(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var Jo = {
	created(e, { value: t }, n) {
		e.checked = Se(t, n.props.value), e[Uo] = Bo(n), bo(e, "change", () => {
			e[Uo](Zo(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[Uo] = Bo(r), t !== n && (e.checked = Se(t, r.props.value));
	}
}, Yo = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		let i = h(t);
		bo(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? le(Zo(e)) : Zo(e));
			e[Uo](e.multiple ? i ? new Set(t) : t : t[0]), e._assigning = !0, Sn(() => {
				e._assigning = !1;
			});
		}), e[Uo] = Bo(r);
	},
	mounted(e, { value: t }) {
		Xo(e, t);
	},
	beforeUpdate(e, t, n) {
		e[Uo] = Bo(n);
	},
	updated(e, { value: t }) {
		e._assigning || Xo(e, t);
	}
};
function Xo(e, t) {
	let n = e.multiple, r = p(t);
	if (!(n && !r && !h(t))) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = Zo(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : Ce(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (Se(Zo(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Zo(e) {
	return "_value" in e ? e._value : e.value;
}
function Qo(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var $o = {
	created(e, t, n) {
		ts(e, t, n, null, "created");
	},
	mounted(e, t, n) {
		ts(e, t, n, null, "mounted");
	},
	beforeUpdate(e, t, n, r) {
		ts(e, t, n, r, "beforeUpdate");
	},
	updated(e, t, n, r) {
		ts(e, t, n, r, "updated");
	}
};
function es(e, t) {
	switch (e) {
		case "SELECT": return Yo;
		case "TEXTAREA": return Go;
		default: switch (t) {
			case "checkbox": return Ko;
			case "radio": return Jo;
			default: return Go;
		}
	}
}
function ts(e, t, n, r, i) {
	let a = es(e.tagName, n.props && n.props.type)[i];
	a && a(e, t, n, r);
}
var ns = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], rs = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => ns.some((n) => e[`${n}Key`] && !t.includes(n))
}, is = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = rs[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, as = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, os = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = se(n.key);
		if (t.some((e) => e === r || as[e] === r)) return e(n);
	}));
}, ss = /* @__PURE__ */ l({ patchProp: Mo }, eo), cs;
function ls() {
	return cs ||= Ki(ss);
}
var us = ((...e) => {
	ls().render(...e);
}), ds = ((...e) => {
	let t = ls().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = ps(e);
		if (!r) return;
		let i = t._component;
		!v(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, fs(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function fs(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function ps(e) {
	return y(e) ? document.querySelector(e) : e;
}
//#endregion
//#region src/composables/useThemeScope.ts
var ms = Symbol("selecto-theme-scope");
function hs(e) {
	Ln(ms, e);
}
function gs() {
	let e = Rn(ms, null);
	return K(() => ({
		class: "selecto-theme-scope",
		style: e?.value.style ?? {},
		"data-selecto-color-scheme": e?.value.scheme
	}));
}
//#endregion
//#region src/lib/theme.ts
var _s = /^#[0-9A-Fa-f]{6}$/u, vs = [
	["primary", "--selecto-brand"],
	["secondary", "--selecto-accent"],
	["onPrimary", "--selecto-on-brand"]
];
function ys(e) {
	let t = {
		style: {},
		issues: []
	};
	if (e == null) return t;
	if (typeof e != "object" || Array.isArray(e)) return t.issues.push("theme must be an object"), t;
	let n = e, r = /* @__PURE__ */ new Set([
		"scheme",
		"primary",
		"secondary",
		"onPrimary",
		"on_primary"
	]);
	Object.keys(n).forEach((e) => {
		r.has(e) || t.issues.push(`theme ${e} is not supported`);
	}), n.scheme !== void 0 && (n.scheme === "light" || n.scheme === "dark" ? t.scheme = n.scheme : t.issues.push("theme scheme must be light or dark")), n.onPrimary !== void 0 && n.on_primary !== void 0 && n.onPrimary !== n.on_primary && t.issues.push("theme onPrimary and on_primary disagree");
	let i = {
		primary: n.primary,
		secondary: n.secondary,
		onPrimary: n.onPrimary ?? n.on_primary
	};
	return vs.forEach(([e, n]) => {
		let r = i[e];
		r !== void 0 && (typeof r == "string" && _s.test(r) ? t.style[n] = r.toUpperCase() : t.issues.push(`theme ${e === "onPrimary" ? "on_primary" : e} must be a hexadecimal color`));
	}), t;
}
function bs(e) {
	let { issues: t } = ys(e);
	if (t.length > 0) throw TypeError(t[0]);
}
//#endregion
//#region src/lib/cannedPage.ts
var xs = "selecto.spa.page-query-request/v1", Ss = 1e5;
function Cs(e) {
	return {
		view: e.defaultView,
		page: {
			number: 1,
			size: e.pageSize
		},
		controls: {},
		drilldown: null
	};
}
function ws(e, t) {
	return {
		view: t.state.view,
		page: { ...t.state.page },
		controls: Es(e, t.state.controls),
		drilldown: t.state.drilldown ? {
			view: t.state.drilldown.view,
			constraints: t.state.drilldown.constraints.map((e) => ({ ...e }))
		} : null
	};
}
function Ts(e, t) {
	let n = {
		schema: xs,
		pageId: e.id,
		view: t.view,
		page: {
			number: nc(t.page.number, 1, Ss),
			size: nc(t.page.size, 1, Math.max(1, e.maxPageSize || t.page.size))
		},
		controls: Es(e, t.controls)
	};
	return t.drilldown && (n.drilldown = {
		view: t.drilldown.view,
		constraints: t.drilldown.constraints.map((e) => ({ ...e }))
	}), n;
}
function Es(e, t) {
	let n = {};
	return e.controls.forEach((e) => {
		let r = Ds(e, t[e.id]);
		r && (n[e.id] = r);
	}), n;
}
function Ds(e, t) {
	if (!(!t || typeof t != "object")) {
		if (e.kind === "facet") {
			let e = Os(t.values), n = typeof t.search == "string" ? t.search.trim().slice(0, 100) : "";
			if (e.length === 0 && !n) return;
			let r = { values: e };
			return n && (r.search = n), r;
		}
		if (e.kind === "range") {
			let n = As(e, t.min), r = As(e, t.max);
			if (n === void 0 && r === void 0) return;
			let i = {};
			return n !== void 0 && (i.min = n), r !== void 0 && (i.max = r), i;
		}
		if (e.kind === "search") {
			let e = typeof t.value == "string" ? t.value.trim() : "";
			return e ? { value: e } : void 0;
		}
	}
}
function Os(e) {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		if (!tc(r) || typeof r == "string" && r === "") continue;
		let e = Ws(r);
		if (!t.has(e) && (t.add(e), n.push(r), n.length >= 200)) break;
	}
	return n;
}
var ks = /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2})?)?$/u;
function As(e, t) {
	if (t == null) return;
	let n = typeof t == "number" ? String(t) : typeof t == "string" ? t.trim() : "";
	if (n) {
		if (e.inputType === "number") {
			let e = Number(n);
			return Number.isFinite(e) ? e : void 0;
		}
		return e.inputType === "date" || e.inputType === "datetime-local" ? ks.test(n) ? n : void 0 : n;
	}
}
function js(e, t, n, r) {
	let i = e.controls[t] ?? {}, a = i.values ?? [], o = Ws(n), s = a.some((e) => Ws(e) === o), c = r ?? !s ? s ? a : [...a, n] : a.filter((e) => Ws(e) !== o);
	return Ns(e, t, {
		...i,
		values: c
	});
}
function Ms(e) {
	return {
		...e,
		page: {
			...e.page,
			number: 1
		},
		controls: {},
		drilldown: null
	};
}
function Ns(e, t, n) {
	return {
		...e,
		page: {
			...e.page,
			number: 1
		},
		controls: {
			...e.controls,
			[t]: n
		}
	};
}
function Ps(e, t, n) {
	return t.views.some((e) => e.id === n) ? {
		...e,
		view: n,
		page: {
			...e.page,
			number: 1
		},
		drilldown: null
	} : e;
}
function Fs(e) {
	return e === "aggregate" || e === "graph";
}
function Is(e, t) {
	let n = e.rowMeta?.[t]?.drilldowns?.[0];
	return n && Array.isArray(n.constraints) && n.constraints.length > 0 ? n : void 0;
}
function Ls(e, t, n, r) {
	return {
		...e,
		view: t.detailView,
		page: {
			...e.page,
			number: 1
		},
		drilldown: {
			view: n,
			constraints: r.constraints.map((e) => ic(e))
		}
	};
}
function Rs(e) {
	return {
		...e,
		page: {
			...e.page,
			number: 1
		},
		drilldown: null
	};
}
function zs(e) {
	return e.constraints.map((e) => e.operator === "is_null" ? `${e.field} is empty` : `${e.field} = ${rc(e.value)}`).join(", ");
}
function Bs(e, t) {
	return e === void 0 || !Number.isFinite(e) || e <= 0 ? 1 : Math.max(1, Math.ceil(e / Math.max(1, t)));
}
function Vs(e, t, n) {
	let r = Math.min(Ss, n ?? 1e5);
	return {
		...e,
		page: {
			...e.page,
			number: nc(t, 1, r)
		}
	};
}
function Hs(e, t) {
	if (t <= 7) return Array.from({ length: t }, (e, t) => t + 1);
	let n = /* @__PURE__ */ new Set([1, t]);
	for (let r = e - 2; r <= e + 2; r += 1) r >= 1 && r <= t && n.add(r);
	return [...n].sort((e, t) => e - t);
}
function Us(e, t, n = []) {
	let r = (t?.options ?? []).map((e) => ({
		...e,
		selected: n.some((t) => Ws(t) === Ws(e.value))
	})), i = new Set(r.map((e) => Ws(e.value)));
	return n.forEach((t) => {
		if (i.has(Ws(t))) return;
		i.add(Ws(t));
		let n = e.choices?.find((e) => Ws(e.value) === Ws(t));
		r.push({
			value: t,
			label: n?.label ?? String(t),
			count: 0,
			selected: !0
		});
	}), r;
}
function Ws(e) {
	return `${typeof e}:${String(e)}`;
}
function Gs(e, t) {
	let n = {}, r = e.columns.filter((e) => !e.hidden);
	if (!Fs(t)) return r.forEach((e) => {
		n[e.id] = "detail";
	}), n;
	let i = /* @__PURE__ */ new Set();
	e.rowMeta?.forEach((e) => e.drilldowns?.forEach((e) => {
		i.add(e.columnId), e.constraints.forEach((e) => i.add(e.field));
	}));
	let a = -1;
	return r.forEach((e, t) => {
		i.has(e.id) && (a = t);
	}), r.forEach((e, t) => {
		n[e.id] = t <= a ? "group" : "measure";
	}), n;
}
function Ks(e, t, n) {
	return e == null ? n === "group" ? "[NULL]" : n === "measure" ? "—" : "" : e === "" && n === "group" ? "[NULL]" : qs(e, t.type, n === "measure" ? void 0 : t.format);
}
function qs(e, t, n) {
	if (e == null) return "";
	if (n === "plain" && typeof e != "object") return String(e);
	if ((t === "integer" || t === "decimal" || t === "float") && e !== "") {
		let n = typeof e == "number" ? e : Number(e);
		if (Number.isFinite(n)) {
			let e = t === "integer" ? 0 : 2;
			return new Intl.NumberFormat(void 0, {
				minimumFractionDigits: e,
				maximumFractionDigits: e
			}).format(n);
		}
	}
	return typeof e == "object" ? JSON.stringify(e) : String(e);
}
function Js(e) {
	return typeof e == "object" && !!e && !Array.isArray(e) && typeof e.text == "string" && typeof e.href == "string";
}
function Ys(e) {
	if (typeof e != "string") return;
	let t = e.trim();
	if (!(!t || /[\u0000-\u001f]/u.test(t))) return t.startsWith("/") ? t.startsWith("//") || t.startsWith("/\\") ? void 0 : t : /^https?:\/\//iu.test(t) ? t : void 0;
}
function Xs(e) {
	return e ? e === "_blank" ? {
		target: e,
		rel: "noopener noreferrer"
	} : { target: e } : {};
}
function Zs(e, t) {
	let n = t?.[e.idField];
	if (!(!tc(n) || String(n).length === 0) && !(!e.urlTemplate.startsWith("/") || e.urlTemplate.startsWith("//") || !e.urlTemplate.includes("{{id}}"))) return e.urlTemplate.replaceAll("{{id}}", encodeURIComponent(String(n)));
}
function Qs(e, t, n = {}) {
	switch (e.kind) {
		case "link":
		case "collection_link": {
			let n = Js(t) ? Ys(t.href) : void 0;
			return !n || !Js(t) ? {
				kind: "text",
				text: ""
			} : {
				kind: "link",
				text: t.text,
				href: n,
				...Xs(e.target)
			};
		}
		case "nested": return {
			kind: "nested",
			fields: $s(e, t),
			rows: ec(t)
		};
		case "field": {
			let r = n.resultColumns?.find((t) => t.id === e.field), i = Ks(t, {
				type: r?.type ?? "text",
				format: r?.format
			}, "detail"), a = n.recordLink;
			if (a && e.field === a.field && i !== "") {
				let e = Zs(a, n.resultRow);
				if (e) return {
					kind: "record",
					text: i,
					href: e
				};
			}
			return {
				kind: "text",
				text: i
			};
		}
		default: return {
			kind: "text",
			text: t == null ? "" : qs(t)
		};
	}
}
function $s(e, t) {
	let n = e.fields;
	if (Array.isArray(n) && n.length > 0) return n.flatMap((e) => {
		if (typeof e == "string") return [{
			id: e,
			label: e
		}];
		if (e && typeof e == "object" && typeof e.field == "string") {
			let t = e.field, n = e.label;
			return [{
				id: t,
				label: typeof n == "string" && n ? n : t
			}];
		}
		return [];
	});
	let r = Array.isArray(t) ? t.find((e) => e && typeof e == "object") : void 0;
	return r ? Object.keys(r).map((e) => ({
		id: e,
		label: e
	})) : [];
}
function ec(e) {
	return Array.isArray(e) ? e.filter((e) => typeof e == "object" && !!e && !Array.isArray(e)).map((e) => {
		let t = {};
		return Object.entries(e).forEach(([e, n]) => {
			if (Js(n)) {
				let r = Ys(n.href);
				t[e] = r ? {
					text: n.text,
					href: r
				} : { text: n.text };
			} else t[e] = { text: n == null ? "" : qs(n) };
		}), t;
	}) : [];
}
function tc(e) {
	return typeof e == "string" || typeof e == "boolean" || typeof e == "number" && Number.isFinite(e);
}
function nc(e, t, n) {
	return Math.min(Math.max(Number.isFinite(e) ? Math.trunc(e) : t, t), n);
}
function rc(e) {
	return e == null ? "[NULL]" : typeof e == "object" ? JSON.stringify(e) : String(e);
}
function ic(e) {
	return JSON.parse(JSON.stringify(e));
}
//#endregion
//#region src/composables/useDialogFocus.ts
var ac = [
	"a[href]",
	"area[href]",
	"button:not([disabled])",
	"input:not([disabled]):not([type=\"hidden\"])",
	"select:not([disabled])",
	"textarea:not([disabled])",
	"iframe",
	"summary",
	"[contenteditable=\"true\"]",
	"[tabindex]:not([tabindex=\"-1\"])"
].join(",");
function oc(e) {
	return Array.from(e.querySelectorAll(ac)).filter((e) => e.closest("[inert]") || e.getAttribute("aria-hidden") === "true" || e.tagName === "SUMMARY" && e.parentElement?.tagName !== "DETAILS" ? !1 : !e.hidden && e.closest("[hidden]") === null && (typeof e.getClientRects != "function" || e.getClientRects().length > 0 || lc()));
}
function sc(e, t) {
	if (t.key !== "Tab") return;
	let n = oc(e);
	if (n.length === 0) {
		t.preventDefault(), e.focus();
		return;
	}
	let r = n[0], i = n[n.length - 1], a = uc(e), o = a instanceof Node && e.contains(a);
	t.shiftKey && (!o || a === r || a === e) ? (t.preventDefault(), i.focus()) : !t.shiftKey && (!o || a === i) && (t.preventDefault(), r.focus());
}
function cc(e, t = {}) {
	let n = null;
	function r(n) {
		let r = e.value;
		if (!(!r || !dc(r))) {
			if (n.key === "Escape" && t.onEscape) {
				n.preventDefault(), n.stopPropagation(), t.onEscape();
				return;
			}
			sc(r, n);
		}
	}
	function i(t) {
		let n = e.value, r = t.target;
		!n || !(r instanceof Node) || n.contains(r) || dc(n) && (oc(n)[0] ?? n).focus();
	}
	Or(async () => {
		let a = uc(e.value ?? document.body);
		n = a instanceof HTMLElement ? a : null, document.addEventListener("keydown", r, !0), document.addEventListener("focusin", i), await Sn();
		let o = e.value;
		o && (t.initialFocus === "first" ? oc(o)[0] ?? o : o).focus();
	}), jr(() => {
		document.removeEventListener("keydown", r, !0), document.removeEventListener("focusin", i), a();
	});
	function a() {
		let e = n;
		n = null, e && e.isConnected && e.focus();
	}
	return { restoreFocus: a };
}
function lc() {
	return typeof navigator < "u" && /jsdom/iu.test(navigator.userAgent);
}
function uc(e) {
	let t = e.getRootNode();
	return typeof ShadowRoot < "u" && t instanceof ShadowRoot ? t.activeElement ?? document.activeElement : document.activeElement;
}
function dc(e) {
	let t = e.getRootNode(), n = t instanceof Document || typeof ShadowRoot < "u" && t instanceof ShadowRoot ? t : document;
	return Array.from(n.querySelectorAll("[role=\"dialog\"][aria-modal=\"true\"]")).at(-1) === e;
}
//#endregion
//#region src/composables/useTeleportTarget.ts
var fc = Symbol("selecto-teleport-target");
function pc(e) {
	Ln(fc, e);
}
function mc() {
	return Rn(fc, /* @__PURE__ */ F("body"));
}
//#endregion
//#region src/components/SelectoCannedRecordModal.vue?vue&type=script&setup=true&lang.ts
var hc = { class: "selecto-canned-record-dialog__header" }, gc = { class: "selecto-canned-record-dialog__toolbar" }, _c = ["href"], vc = ["src", "title"], yc = /* @__PURE__ */ cr({
	__name: "SelectoCannedRecordModal",
	props: {
		title: {},
		href: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = mc(), r = t, i = gs(), a = /* @__PURE__ */ F(null), o = `selecto-canned-record-title-${Math.random().toString(36).slice(2)}`;
		function s(e) {
			let t = a.value;
			!t || !(e.target instanceof Node) || t.contains(e.target) || c();
		}
		function c() {
			let e = a.value;
			e && (e.querySelector("button, a[href]") ?? e).focus();
		}
		return Or(() => {
			document.body.classList.add("selecto-modal-open"), document.addEventListener("focusin", s);
		}), jr(() => {
			document.removeEventListener("focusin", s), document.body.classList.remove("selecto-modal-open");
		}), cc(a, {
			onEscape: () => r("close"),
			initialFocus: "first"
		}), (t, s) => (z(), V(rr, { to: I(n) }, [H("div", Ca({ class: "selecto-modal-backdrop selecto-canned-modal-backdrop" }, I(i), { onClick: s[1] ||= is((e) => r("close"), ["self"]) }), [H("section", {
			ref_key: "dialog",
			ref: a,
			class: "selecto-canned-record-dialog",
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": o,
			tabindex: "-1"
		}, [
			H("header", hc, [H("h2", { id: o }, j(e.title), 1), H("button", {
				class: "selecto-button",
				type: "button",
				onClick: s[0] ||= (e) => r("close")
			}, "Close")]),
			H("div", gc, [H("a", {
				href: e.href,
				target: "_blank",
				rel: "noopener noreferrer"
			}, "Open in new tab", 8, _c)]),
			H("iframe", {
				class: "selecto-canned-record-dialog__frame",
				src: e.href,
				title: e.title,
				sandbox: "allow-scripts allow-forms allow-popups",
				referrerpolicy: "same-origin"
			}, null, 8, vc),
			H("span", {
				class: "selecto-canned-focus-sentinel",
				tabindex: "0",
				"aria-hidden": "true",
				onFocus: c
			}, null, 32)
		], 512)], 16)], 8, ["to"]));
	}
}), bc = ["aria-busy", "data-selecto-color-scheme"], xc = { class: "selecto-canned-header" }, Sc = {
	key: 0,
	class: "selecto-canned-description"
}, Cc = {
	key: 0,
	role: "status"
}, wc = {
	key: 1,
	class: "selecto-alert selecto-canned-alert",
	role: "alert"
}, Tc = {
	key: 2,
	class: "selecto-canned-status",
	role: "status",
	"aria-live": "polite"
}, Ec = {
	key: 3,
	class: "selecto-canned-workspace"
}, Dc = {
	class: "selecto-canned-controls",
	"aria-label": "Search controls"
}, Oc = {
	key: 0,
	class: "selecto-canned-field"
}, kc = ["for"], Ac = ["id", "value"], jc = ["value"], Mc = ["data-selecto-control"], Nc = {
	key: 0,
	class: "selecto-canned-facet-search"
}, Pc = ["value", "onInput"], Fc = [
	"value",
	"checked",
	"onChange"
], Ic = { class: "selecto-canned-option__label" }, Lc = { class: "selecto-canned-option__count" }, Rc = {
	key: 1,
	class: "selecto-canned-note"
}, zc = {
	key: 2,
	class: "selecto-canned-note"
}, Bc = {
	key: 3,
	class: "selecto-canned-note selecto-canned-note--error"
}, Vc = ["data-selecto-control"], Hc = [
	"type",
	"step",
	"value",
	"aria-label",
	"onInput"
], Uc = ["data-selecto-control"], Wc = ["for"], Gc = [
	"id",
	"value",
	"onInput"
], Kc = ["aria-busy"], qc = { class: "selecto-canned-results__meta" }, Jc = {
	class: "selecto-canned-status",
	role: "status",
	"aria-live": "polite"
}, Yc = {
	key: 0,
	class: "selecto-canned-chip",
	role: "group",
	"aria-label": "Drilldown active"
}, Xc = { class: "selecto-canned-chip__detail" }, Zc = {
	key: 1,
	class: "selecto-alert selecto-canned-alert",
	role: "alert"
}, Qc = { key: 0 }, $c = {
	key: 2,
	class: "selecto-canned-pagination",
	"aria-label": "Results pages, top"
}, el = {
	key: 0,
	class: "selecto-canned-pagination__buttons"
}, tl = ["disabled"], nl = [
	"aria-label",
	"aria-current",
	"onClick"
], rl = ["disabled"], il = {
	key: 0,
	class: "selecto-canned-empty"
}, al = ["aria-label"], ol = ["data-selecto-layout-kind"], sl = ["href", "onClick"], cl = [
	"href",
	"target",
	"rel"
], ll = ["aria-label"], ul = { key: 0 }, dl = ["href"], fl = { key: 0 }, pl = ["colspan"], ml = ["aria-label"], hl = ["aria-label", "onClick"], gl = ["href", "onClick"], _l = {
	key: 4,
	class: "selecto-canned-pagination",
	"aria-label": "Results pages, bottom"
}, vl = { class: "selecto-canned-pagination__buttons" }, yl = ["disabled"], bl = ["disabled"], xl = /* @__PURE__ */ cr({
	__name: "SelectoCannedPage",
	props: {
		adapter: {},
		pageId: {},
		theme: {},
		title: {}
	},
	setup(e) {
		let t = e, n = K(() => (bs(t.theme), ys(t.theme)));
		hs(n);
		let r = `selecto-canned-${Math.random().toString(36).slice(2)}`, i = `${r}-title`, a = ["min", "max"], o = /* @__PURE__ */ F(null), s = /* @__PURE__ */ F(null), c = /* @__PURE__ */ F({
			view: "",
			page: {
				number: 1,
				size: 25
			},
			controls: {},
			drilldown: null
		}), l = /* @__PURE__ */ F({}), u = /* @__PURE__ */ F(!1), d = /* @__PURE__ */ F(""), f = /* @__PURE__ */ F(null), p = /* @__PURE__ */ F(null), m = null, h = 0, g = K(() => t.title || o.value?.title || t.pageId), _ = K(() => s.value?.layout ?? null), v = K(() => s.value?.result.columns.filter((e) => !e.hidden) ?? []), y = K(() => s.value?.result.page?.totalRows ?? s.value?.result.rows.length ?? 0), b = K(() => Bs(y.value, c.value.page.size)), x = K(() => Hs(c.value.page.number, b.value)), S = K(() => s.value ? Gs(s.value.result, s.value.view.kind) : {}), C = K(() => {
			let e = s.value?.view.kind;
			return e === "aggregate" ? "Aggregate Results" : e === "graph" ? "Graph Results" : "Detail Results";
		}), w = K(() => o.value?.recordLink), ee = K(() => w.value?.modalTitle ? {} : Xs(w.value?.target));
		Hn(() => [t.adapter, t.pageId], () => {
			te();
		}, { immediate: !0 }), jr(() => m?.abort());
		async function te() {
			m?.abort(), h += 1;
			let e = h;
			if (o.value = null, s.value = null, d.value = "", f.value = null, !(!t.adapter.getPage || !t.adapter.queryPage)) try {
				let n = await t.adapter.getPage(t.pageId);
				if (e !== h) return;
				o.value = n, c.value = Cs(n), l.value = {}, await T(c.value);
			} catch (t) {
				if (e !== h) return;
				d.value = xe(t).message;
			}
		}
		async function T(e) {
			let n = o.value;
			if (!n || !t.adapter.queryPage) return;
			m?.abort();
			let r = new AbortController();
			m = r, h += 1;
			let i = h;
			c.value = e, u.value = !0, f.value = null;
			try {
				let a = await t.adapter.queryPage(Ts(n, e), { signal: r.signal });
				if (i !== h || r.signal.aborted) return;
				s.value = a, c.value = ws(n, a);
			} catch (e) {
				if (i !== h || r.signal.aborted) return;
				f.value = xe(e);
			} finally {
				i === h && (u.value = !1, m = null);
			}
		}
		function ne(e) {
			return {
				...e,
				controls: {
					...e.controls,
					...l.value
				}
			};
		}
		function re() {
			let e = ne(c.value);
			T({
				...e,
				page: {
					...e.page,
					number: 1
				}
			});
		}
		function ie() {
			l.value = {}, T(Ms(c.value));
		}
		function ae(e) {
			let t = o.value;
			t && T(Ps(c.value, t, e.target.value));
		}
		function oe(e, t, n) {
			let r = n.target.checked, i = js(ne(c.value), e, t, r);
			l.value = {
				...l.value,
				[e]: i.controls[e]
			}, T(i);
		}
		function se(e, t) {
			let n = t.target.value, r = l.value[e] ?? c.value.controls[e] ?? {};
			l.value = {
				...l.value,
				[e]: {
					...r,
					values: r.values ?? [],
					search: n
				}
			};
		}
		function E(e, t, n) {
			let r = n.target.value, i = l.value[e] ?? c.value.controls[e] ?? {};
			l.value = {
				...l.value,
				[e]: {
					...i,
					[t]: r === "" ? null : r
				}
			};
		}
		function D(e, t) {
			l.value = {
				...l.value,
				[e]: { value: t.target.value }
			};
		}
		function O(e, t) {
			let n = (l.value[e] ?? c.value.controls[e])?.[t];
			return n == null ? "" : String(n);
		}
		function k(e) {
			return [
				"number",
				"date",
				"datetime-local"
			].includes(e.inputType) ? e.inputType : "text";
		}
		function ce(e) {
			let t = c.value.controls[e.id]?.values ?? [];
			return Us(e, s.value?.facets[e.id], t);
		}
		function le(e) {
			T(Vs(c.value, e, b.value));
		}
		function ue(e) {
			return o.value?.views.find((t) => t.id === e)?.label ?? e;
		}
		function de() {
			T(Rs(c.value));
		}
		function fe(e) {
			let t = s.value;
			if (!t || !Fs(t.view.kind)) return;
			let n = Is(t.result, e);
			if (n) return v.value.some((e) => e.id === n.columnId) ? n.columnId : v.value.find((e) => S.value[e.id] === "group")?.id;
		}
		function me(e) {
			let t = o.value, n = s.value;
			if (!t || !n) return;
			let r = Is(n.result, e);
			r && T(Ls(c.value, t, n.view.id, r));
		}
		function he(e) {
			let t = s.value?.result.rowMeta?.[e]?.rollupKind;
			return t ? `selecto-rollup-row selecto-rollup-row--${t}` : void 0;
		}
		function ge(e, t) {
			return Ks(e[t.id], t, S.value[t.id] ?? "detail");
		}
		function _e(e, t) {
			if (s.value?.view.kind !== "detail" || e[t.id] === null || e[t.id] === void 0 || e[t.id] === "") return;
			let n = w.value;
			if (n && t.id === n.field) return Zs(n, e);
			if (t.link) return Zs({
				urlTemplate: t.link.urlTemplate,
				idField: t.link.targetField
			}, e);
		}
		function ve(e, t, n) {
			return Qs(e, t[e.id], {
				resultRow: s.value?.result.rows[n],
				resultColumns: s.value?.result.columns,
				recordLink: w.value
			});
		}
		function ye(e, t) {
			let n = w.value?.modalTitle;
			!n || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || (e.preventDefault(), p.value = {
				title: n,
				href: t
			});
		}
		function be(e) {
			return e === "integer" || e === "decimal" || e === "float";
		}
		function xe(e) {
			let t = e instanceof Error && e.message ? e.message : "The page could not be loaded.", n = e?.issues;
			return {
				message: t,
				issues: Array.isArray(n) ? n.map((e) => {
					let t = e, n = typeof t.message == "string" ? t.message : String(e);
					return typeof t.path == "string" && t.path ? `${t.path}: ${n}` : n;
				}) : []
			};
		}
		return (t, m) => (z(), B("section", {
			class: "selecto-canned-page selecto-theme-scope",
			"aria-labelledby": i,
			"aria-busy": u.value ? "true" : void 0,
			style: pe(n.value.style),
			"data-selecto-color-scheme": n.value.scheme
		}, [
			H("header", xc, [H("div", null, [H("h1", { id: i }, j(g.value), 1), o.value?.description ? (z(), B("p", Sc, j(o.value.description), 1)) : G("", !0)])]),
			!e.adapter.getPage || !e.adapter.queryPage ? (z(), B("p", Cc, "Canned pages are unavailable for this host.")) : d.value && !o.value ? (z(), B("div", wc, j(d.value), 1)) : o.value ? G("", !0) : (z(), B("p", Tc, "Loading page…")),
			o.value ? (z(), B("div", Ec, [H("aside", Dc, [H("form", {
				class: "selecto-canned-form",
				onSubmit: is(re, ["prevent"])
			}, [
				m[6] ||= H("p", { class: "selecto-canned-eyebrow" }, "Views and filters", -1),
				o.value.views.length > 1 ? (z(), B("div", Oc, [H("label", { for: `${r}-view` }, "View", 8, kc), H("select", {
					id: `${r}-view`,
					value: c.value.view,
					onChange: ae
				}, [(z(!0), B(R, null, L(o.value.views, (e) => (z(), B("option", {
					key: e.id,
					value: e.id
				}, j(e.label), 9, jc))), 128))], 40, Ac)])) : G("", !0),
				(z(!0), B(R, null, L(o.value.controls, (e) => (z(), B(R, { key: e.id }, [e.kind === "facet" ? (z(), B("fieldset", {
					key: 0,
					class: "selecto-canned-facet",
					"data-selecto-control": e.id
				}, [
					H("legend", null, j(e.label), 1),
					e.searchable ? (z(), B("label", Nc, [W(" Find " + j(e.label) + " options ", 1), H("input", {
						type: "search",
						value: l.value[e.id]?.search ?? "",
						maxlength: "100",
						onInput: (t) => se(e.id, t)
					}, null, 40, Pc)])) : G("", !0),
					(z(!0), B(R, null, L(ce(e), (t) => (z(), B("label", {
						key: I(Ws)(t.value),
						class: A(["selecto-canned-option", { "is-empty": t.count === 0 }])
					}, [
						H("input", {
							type: "checkbox",
							value: String(t.value),
							checked: t.selected,
							onChange: (n) => oe(e.id, t.value, n)
						}, null, 40, Fc),
						H("span", Ic, j(t.label ?? "(missing)"), 1),
						H("span", Lc, "(" + j(t.count) + ")", 1)
					], 2))), 128)),
					ce(e).length === 0 && !s.value?.facets[e.id]?.error ? (z(), B("p", Rc, " No values. ")) : G("", !0),
					s.value?.facets[e.id]?.truncated ? (z(), B("p", zc, "More values are available.")) : G("", !0),
					s.value?.facets[e.id]?.error ? (z(), B("p", Bc, " Counts for " + j(e.label) + " could not be loaded. ", 1)) : G("", !0)
				], 8, Mc)) : e.kind === "range" ? (z(), B("fieldset", {
					key: 1,
					class: "selecto-canned-range",
					"data-selecto-control": e.id
				}, [H("legend", null, j(e.label), 1), (z(), B(R, null, L(a, (t) => H("label", { key: t }, [W(j(t === "min" ? "Min" : "Max") + " ", 1), H("input", {
					type: k(e),
					step: k(e) === "number" ? "any" : void 0,
					value: O(e.id, t),
					"aria-label": `${t === "min" ? "Minimum" : "Maximum"} ${e.label}`,
					onInput: (n) => E(e.id, t, n)
				}, null, 40, Hc)])), 64))], 8, Vc)) : e.kind === "search" ? (z(), B("div", {
					key: 2,
					class: "selecto-canned-field",
					"data-selecto-control": e.id
				}, [H("label", { for: `${r}-search-${e.id}` }, j(e.label), 9, Wc), H("input", {
					id: `${r}-search-${e.id}`,
					type: "search",
					value: l.value[e.id]?.value ?? "",
					onInput: (t) => D(e.id, t)
				}, null, 40, Gc)], 8, Uc)) : G("", !0)], 64))), 128)),
				H("div", { class: "selecto-canned-actions" }, [m[5] ||= H("button", {
					class: "selecto-button selecto-button--primary",
					type: "submit"
				}, "Apply filters", -1), H("button", {
					class: "selecto-button",
					type: "button",
					onClick: ie
				}, "Reset")])
			], 32)]), H("section", {
				class: "selecto-canned-results",
				"aria-label": "Search results",
				"aria-busy": u.value ? "true" : void 0
			}, [
				H("div", qc, [H("h2", null, j(C.value), 1), H("p", Jc, [u.value ? (z(), B(R, { key: 0 }, [W("Loading results…")], 64)) : s.value ? (z(), B(R, { key: 1 }, [
					H("strong", null, j(y.value), 1),
					W(" " + j(y.value === 1 ? "row" : "rows") + " matched · ", 1),
					H("strong", null, j(b.value), 1),
					W(" " + j(b.value === 1 ? "page" : "pages"), 1)
				], 64)) : G("", !0)])]),
				c.value.drilldown ? (z(), B("div", Yc, [H("span", null, [
					m[7] ||= H("strong", null, "Drilldown active:", -1),
					W(" showing matching detail rows from " + j(ue(c.value.drilldown.view)) + " ", 1),
					H("span", Xc, "(" + j(I(zs)(c.value.drilldown)) + ")", 1)
				]), H("button", {
					class: "selecto-button selecto-button--small",
					type: "button",
					onClick: de
				}, "Clear drilldown")])) : G("", !0),
				f.value ? (z(), B("div", Zc, [H("p", null, j(f.value.message), 1), f.value.issues.length > 0 ? (z(), B("ul", Qc, [(z(!0), B(R, null, L(f.value.issues, (e, t) => (z(), B("li", { key: t }, j(e), 1))), 128))])) : G("", !0)])) : G("", !0),
				s.value ? (z(), B("nav", $c, [H("span", null, "Page " + j(c.value.page.number) + " of " + j(b.value), 1), b.value > 1 ? (z(), B("div", el, [
					H("button", {
						class: "selecto-button",
						type: "button",
						disabled: c.value.page.number <= 1,
						onClick: m[0] ||= (e) => le(c.value.page.number - 1)
					}, "Previous", 8, tl),
					(z(!0), B(R, null, L(x.value, (e) => (z(), B("button", {
						key: e,
						class: "selecto-button",
						type: "button",
						"aria-label": e === c.value.page.number ? `Page ${e}, current page` : `Page ${e}`,
						"aria-current": e === c.value.page.number ? "page" : void 0,
						onClick: (t) => le(e)
					}, j(e), 9, nl))), 128)),
					H("button", {
						class: "selecto-button",
						type: "button",
						disabled: c.value.page.number >= b.value,
						onClick: m[1] ||= (e) => le(c.value.page.number + 1)
					}, "Next", 8, rl)
				])) : G("", !0)])) : G("", !0),
				s.value ? (z(), B("div", {
					key: 3,
					class: A(["selecto-canned-table-wrap", { "is-loading": u.value }])
				}, [s.value.result.rows.length === 0 ? (z(), B("p", il, "No rows match these filters.")) : G("", !0), _.value ? (z(), B("table", {
					key: 1,
					class: "selecto-table selecto-canned-table",
					"aria-label": `${s.value.view.label} results`
				}, [H("thead", null, [H("tr", null, [(z(!0), B(R, null, L(_.value.columns, (e) => (z(), B("th", {
					key: e.id,
					scope: "col"
				}, j(e.label), 1))), 128))])]), H("tbody", null, [(z(!0), B(R, null, L(_.value.rows, (e, t) => (z(), B("tr", { key: t }, [(z(!0), B(R, null, L(_.value.columns, (n) => (z(), B("td", {
					key: n.id,
					"data-selecto-layout-kind": n.kind
				}, [(z(!0), B(R, null, L([ve(n, e, t)], (e) => (z(), B(R, { key: n.id }, [e.kind === "record" ? (z(), B("a", Ca({
					key: 0,
					class: "selecto-object-link",
					href: e.href
				}, { ref_for: !0 }, ee.value, { onClick: (t) => ye(t, e.href) }), j(e.text), 17, sl)) : e.kind === "link" ? (z(), B("a", {
					key: 1,
					class: "selecto-object-link",
					href: e.href,
					target: e.target,
					rel: e.rel
				}, j(e.text), 9, cl)) : e.kind === "nested" ? (z(), B("table", {
					key: 2,
					class: "selecto-nested-table selecto-canned-nested",
					"aria-label": `${n.label} related rows`
				}, [e.fields.length > 0 ? (z(), B("thead", ul, [H("tr", null, [(z(!0), B(R, null, L(e.fields, (e) => (z(), B("th", {
					key: e.id,
					scope: "col"
				}, j(e.label), 1))), 128))])])) : G("", !0), H("tbody", null, [(z(!0), B(R, null, L(e.rows, (t, n) => (z(), B("tr", { key: n }, [(z(!0), B(R, null, L(e.fields, (e) => (z(), B("td", { key: e.id }, [t[e.id]?.href ? (z(), B("a", {
					key: 0,
					class: "selecto-object-link",
					href: t[e.id].href
				}, j(t[e.id].text), 9, dl)) : (z(), B(R, { key: 1 }, [W(j(t[e.id]?.text ?? ""), 1)], 64))]))), 128))]))), 128)), e.rows.length === 0 ? (z(), B("tr", fl, [H("td", {
					class: "selecto-nested-empty",
					colspan: Math.max(e.fields.length, 1)
				}, "No data", 8, pl)])) : G("", !0)])], 8, ll)) : (z(), B(R, { key: 3 }, [W(j(e.text), 1)], 64))], 64))), 128))], 8, ol))), 128))]))), 128))])], 8, al)) : s.value.result.rows.length > 0 ? (z(), B("table", {
					key: 2,
					class: "selecto-table selecto-canned-table",
					"aria-label": `${s.value.view.label} results`
				}, [H("thead", null, [H("tr", null, [(z(!0), B(R, null, L(v.value, (e) => (z(), B("th", {
					key: e.id,
					scope: "col",
					class: A({ "selecto-numeric": be(e.type) })
				}, j(e.label), 3))), 128))])]), H("tbody", null, [(z(!0), B(R, null, L(s.value.result.rows, (e, t) => (z(), B("tr", {
					key: t,
					class: A(he(t))
				}, [(z(!0), B(R, null, L(v.value, (n) => (z(), B("td", {
					key: n.id,
					class: A({ "selecto-numeric": be(n.type) })
				}, [fe(t) === n.id ? (z(), B("button", {
					key: 0,
					class: "selecto-drilldown-link selecto-canned-drilldown",
					type: "button",
					"aria-label": `Show matching items for ${ge(e, n)}`,
					onClick: (e) => me(t)
				}, j(ge(e, n)), 9, hl)) : _e(e, n) ? (z(), B("a", Ca({
					key: 1,
					class: "selecto-object-link",
					href: _e(e, n)
				}, { ref_for: !0 }, ee.value, { onClick: (t) => ye(t, _e(e, n)) }), j(ge(e, n)), 17, gl)) : (z(), B(R, { key: 2 }, [W(j(ge(e, n)), 1)], 64))], 2))), 128))], 2))), 128))])], 8, ml)) : G("", !0)], 2)) : G("", !0),
				s.value && b.value > 1 ? (z(), B("nav", _l, [H("span", null, "Page " + j(c.value.page.number) + " of " + j(b.value), 1), H("div", vl, [H("button", {
					class: "selecto-button",
					type: "button",
					disabled: c.value.page.number <= 1,
					onClick: m[2] ||= (e) => le(c.value.page.number - 1)
				}, "Previous", 8, yl), H("button", {
					class: "selecto-button",
					type: "button",
					disabled: c.value.page.number >= b.value,
					onClick: m[3] ||= (e) => le(c.value.page.number + 1)
				}, "Next", 8, bl)])])) : G("", !0)
			], 8, Kc)])) : G("", !0),
			p.value ? (z(), V(yc, {
				key: 4,
				title: p.value.title,
				href: p.value.href,
				onClose: m[4] ||= (e) => p.value = null
			}, null, 8, ["title", "href"])) : G("", !0)
		], 12, bc));
	}
}), Sl = [
	{
		value: "iso8601",
		label: "ISO 8601"
	},
	{
		value: "rfc3339_millis",
		label: "RFC 3339 (Milliseconds)"
	},
	{
		value: "epoch_seconds",
		label: "Unix Epoch Seconds"
	},
	{
		value: "epoch_milliseconds",
		label: "Unix Epoch Milliseconds"
	},
	{
		value: "day",
		label: "Day"
	},
	{
		value: "time",
		label: "Time"
	},
	{
		value: "day_hour",
		label: "Day + Hour"
	},
	{
		value: "week",
		label: "Week"
	},
	{
		value: "iso_week",
		label: "ISO Week"
	},
	{
		value: "iso_week_date",
		label: "ISO Week Date"
	},
	{
		value: "month",
		label: "Month"
	},
	{
		value: "quarter",
		label: "Quarter"
	},
	{
		value: "year",
		label: "Year"
	},
	{
		value: "month_of_year",
		label: "Month of Year"
	},
	{
		value: "day_of_month",
		label: "Day of Month"
	},
	{
		value: "day_of_week",
		label: "Day of Week Name"
	},
	{
		value: "day_of_week_num",
		label: "Day of Week Number"
	},
	{
		value: "day_of_year",
		label: "Day of Year"
	},
	{
		value: "hour",
		label: "Hour of Day"
	},
	{
		value: "timezone_offset",
		label: "Timezone Offset"
	}
], Cl = new Set(Sl.map((e) => e.value)), wl = (e, t = 2) => String(e).padStart(t, "0");
function Tl(e, t, n) {
	if (!n || !Cl.has(n)) return;
	if (e == null) return "";
	if (![
		"date",
		"datetime",
		"time"
	].includes(t) || !(e instanceof Date) && typeof e != "string") return String(e);
	let r = e instanceof Date ? e.toISOString() : e, i = /^\d{4}-\d{2}-\d{2}$/.test(r), a = i ? r + "T00:00:00Z" : t === "time" ? "1970-01-01T" + r : r.replace(" ", "T");
	/(?:Z|[+-]\d{2}:?\d{2})$/i.test(a) || (a += "Z");
	let o = new Date(a);
	if (Number.isNaN(o.getTime())) return String(e);
	let s = o.getUTCFullYear(), c = o.getUTCMonth() + 1, l = o.getUTCDate(), u = `${wl(s, 4)}-${wl(c)}-${wl(l)}`, d = o.getUTCDay() || 7, f = new Date(Date.UTC(s, c - 1, l + 4 - d)), p = f.getUTCFullYear(), m = Math.ceil(((f.getTime() - Date.UTC(p, 0, 1)) / 864e5 + 1) / 7), h = `${wl(p, 4)}-W${wl(m)}`, g = o.toISOString();
	switch (n) {
		case "iso8601": return i ? u : g.replace(/\.\d{3}Z$/, "Z");
		case "rfc3339_millis": return g;
		case "epoch_seconds": return String(Math.floor(o.getTime() / 1e3));
		case "epoch_milliseconds": return String(o.getTime());
		case "day": return u;
		case "time": return `${wl(o.getUTCHours())}:${wl(o.getUTCMinutes())}:${wl(o.getUTCSeconds())}`;
		case "day_hour": return `${u} ${wl(o.getUTCHours())}`;
		case "week":
		case "iso_week": return h;
		case "iso_week_date": return `${h}-${d}`;
		case "month": return `${wl(s, 4)}-${wl(c)}`;
		case "quarter": return `${wl(s, 4)}-Q${Math.ceil(c / 3)}`;
		case "year": return wl(s, 4);
		case "month_of_year": return wl(c);
		case "day_of_month": return wl(l);
		case "day_of_week": return [
			"Sunday",
			"Monday",
			"Tuesday",
			"Wednesday",
			"Thursday",
			"Friday",
			"Saturday"
		][o.getUTCDay()];
		case "day_of_week_num": return String(d);
		case "day_of_year": return wl(Math.floor((Date.UTC(s, c - 1, l) - Date.UTC(s, 0, 1)) / 864e5) + 1, 3);
		case "hour": return wl(o.getUTCHours());
		case "timezone_offset": return "+00:00";
	}
	return String(e);
}
//#endregion
//#region src/api/protocol.ts
var El = {
	domainDescriptor: "selecto.spa.domain-descriptor/v1",
	queryRequest: "selecto.spa.query-request/v1",
	queryResponse: "selecto.spa.query-response/v1",
	actionPreview: "selecto.spa.action-preview/v1",
	actionResult: "selecto.spa.action-result/v1",
	error: "selecto.spa.error/v1"
}, Dl = [
	{
		group: "Days",
		choices: [
			{
				value: "today",
				label: "Today"
			},
			{
				value: "yesterday",
				label: "Yesterday"
			},
			{
				value: "tomorrow",
				label: "Tomorrow"
			}
		]
	},
	{
		group: "Weeks",
		choices: [
			{
				value: "this_week",
				label: "This Week"
			},
			{
				value: "last_week",
				label: "Last Week"
			},
			{
				value: "next_week",
				label: "Next Week"
			}
		]
	},
	{
		group: "Months",
		choices: [
			{
				value: "this_month",
				label: "This Month"
			},
			{
				value: "last_month",
				label: "Last Month"
			},
			{
				value: "next_month",
				label: "Next Month"
			},
			{
				value: "mtd",
				label: "Month to Date"
			},
			{
				value: "mtd_all_years",
				label: "Month to Date (All Years)"
			}
		]
	},
	{
		group: "Quarters",
		choices: [
			{
				value: "this_quarter",
				label: "This Quarter"
			},
			{
				value: "last_quarter",
				label: "Last Quarter"
			},
			{
				value: "next_quarter",
				label: "Next Quarter"
			},
			{
				value: "qtd",
				label: "Quarter to Date"
			},
			{
				value: "qtd_all_years",
				label: "Quarter to Date (All Years)"
			}
		]
	},
	{
		group: "Years",
		choices: [
			{
				value: "this_year",
				label: "This Year"
			},
			{
				value: "last_year",
				label: "Last Year"
			},
			{
				value: "next_year",
				label: "Next Year"
			},
			{
				value: "ytd",
				label: "Year to Date"
			},
			{
				value: "ytd_all_years",
				label: "Year to Date (All Years)"
			}
		]
	},
	{
		group: "Relative periods",
		choices: [
			{
				value: "last_7_days",
				label: "Last 7 Days"
			},
			{
				value: "last_14_days",
				label: "Last 14 Days"
			},
			{
				value: "last_3_months",
				label: "Last 3 Months"
			},
			{
				value: "this_and_last_month",
				label: "This and Last Month"
			},
			{
				value: "this_and_last_year",
				label: "This and Last Year"
			},
			{
				value: "last_30_days",
				label: "Last 30 Days"
			},
			{
				value: "last_90_days",
				label: "Last 90 Days"
			},
			{
				value: "next_7_days",
				label: "Next 7 Days"
			},
			{
				value: "next_30_days",
				label: "Next 30 Days"
			}
		]
	}
];
new Set(Dl.flatMap((e) => e.choices.map((e) => e.value)));
var Ol = /* @__PURE__ */ new Set([
	"last_14_days",
	"last_3_months",
	"this_and_last_month",
	"this_and_last_year"
]);
function kl(e) {
	let t = e?.metadata?.canonical?.dateShortcuts;
	return Dl.map((e) => ({
		...e,
		choices: e.choices.filter((e) => t ? t.includes(e.value) : !Ol.has(e.value))
	})).filter((e) => e.choices.length);
}
function Al() {
	return {
		conjunction: "and",
		items: []
	};
}
function jl(e) {
	return {
		selected: e.defaults?.selected ?? Fl(e).slice(0, 5).map((e) => e.id),
		preventDenormalization: e.defaults?.preventDenormalization ?? !0,
		rowClickAction: e.defaults?.rowClickAction ?? "__default_modal__",
		fieldConfigs: e.defaults?.fieldConfigs ?? {},
		orderBy: e.defaults?.orderBy ?? [],
		groupBy: e.defaults?.groupBy ?? [],
		groupConfigs: e.defaults?.groupConfigs ?? {},
		rollup: e.defaults?.rollup ?? !0,
		aggregates: e.defaults?.aggregates ?? [],
		...e.queryLibrary ? { queryLibrary: {
			segments: [],
			parameters: {}
		} } : {}
	};
}
function Ml(e) {
	return e === "integer" || e === "decimal" || e === "float" ? [
		{
			value: "number",
			label: "Localized number"
		},
		{
			value: "plain",
			label: "Plain number"
		},
		{
			value: "percent",
			label: "Percent"
		}
	] : e === "date" ? [
		...Sl,
		{
			value: "date_short",
			label: "Short date"
		},
		{
			value: "date_medium",
			label: "Medium date"
		},
		{
			value: "date_long",
			label: "Long date"
		}
	] : e === "datetime" ? [
		...Sl,
		{
			value: "datetime_short",
			label: "Short date and time"
		},
		{
			value: "datetime_medium",
			label: "Medium date and time"
		}
	] : e === "time" ? [
		...Sl,
		{
			value: "time_short",
			label: "Short time"
		},
		{
			value: "time_medium",
			label: "Time with seconds"
		}
	] : e === "boolean" ? [{
		value: "yes_no",
		label: "Yes / No"
	}] : [];
}
function Nl(e) {
	return e === "date" || e === "datetime" || e === "time" ? [
		{
			value: "day",
			label: "Day"
		},
		{
			value: "day_hour",
			label: "Day + Hour"
		},
		{
			value: "week",
			label: "Week"
		},
		{
			value: "month",
			label: "Month"
		},
		{
			value: "quarter",
			label: "Quarter"
		},
		{
			value: "year",
			label: "Year"
		},
		{
			value: "month_of_year",
			label: "Month of Year"
		},
		{
			value: "day_of_month",
			label: "Day of Month"
		},
		{
			value: "day_of_week",
			label: "Day of Week"
		},
		{
			value: "hour",
			label: "Hour of Day"
		},
		{
			value: "age_buckets",
			label: "Age buckets"
		},
		{
			value: "custom_buckets",
			label: "Relative date buckets"
		},
		{
			value: "year_buckets",
			label: "Year buckets"
		}
	] : [
		"integer",
		"decimal",
		"float"
	].includes(e) ? [{
		value: "buckets",
		label: "Buckets"
	}] : e === "text" ? [{
		value: "text_prefix",
		label: "Text prefix"
	}] : [];
}
function Pl(e) {
	let t = Nl(e.type), n = e.metadata?.canonical;
	if (!n) return t;
	let r = {
		buckets: "numeric",
		year_buckets: "year",
		age_buckets: "elapsed_days",
		custom_buckets: "relative_days"
	};
	return t.filter(({ value: e }) => n.groupFormats?.includes(e) || n.buckets?.includes(r[e] ?? ""));
}
function Fl(e) {
	return e.fields.filter((e) => e.selectable !== !1);
}
function Il(e) {
	return e.filterOperators?.[0] ?? "equals";
}
//#endregion
//#region src/api/stateCodec.ts
var Ll = 65536, Rl = "selecto_state", zl = "selecto_saved_view";
function Bl(e) {
	return {
		version: 2,
		domainId: e.domainId,
		view: e.view,
		state: e.state,
		filters: e.filters,
		page: e.page,
		...e.publication ? { publication: e.publication } : {},
		...e.presentation ? { presentation: e.presentation } : {}
	};
}
function Vl(e) {
	return {
		schema: El.queryRequest,
		domainId: e.domainId,
		view: e.view,
		state: e.state,
		filters: e.filters,
		page: e.page ?? {
			number: 1,
			size: 30
		},
		...e.publication ? { publication: e.publication } : {},
		...e.presentation ? { presentation: e.presentation } : {}
	};
}
function Hl(e) {
	return encodeURIComponent(JSON.stringify(e));
}
function Ul(e) {
	if (new TextEncoder().encode(e).byteLength > Ll) throw Error("Selecto explorer snapshot exceeds the 64 KiB limit.");
	return Kl(JSON.parse(decodeURIComponent(e)));
}
function Wl(e, t = new URLSearchParams()) {
	return t.set(Rl, Hl(e)), t;
}
function Gl(e) {
	let t = e.get(Rl);
	return t ? Ul(t) : null;
}
function Kl(e) {
	let t = uu(e, "snapshot");
	if (t.version !== void 0 && t.version !== 2) throw gu("snapshot.version", "unsupported state version");
	let n = uu(t.state, "snapshot.state");
	t.version === 2 && (ql(t, [
		"version",
		"domainId",
		"view",
		"state",
		"filters",
		"page",
		"publication",
		"presentation"
	], "snapshot"), ql(n, [
		"selected",
		"preventDenormalization",
		"rowClickAction",
		"fieldConfigs",
		"orderBy",
		"groupBy",
		"groupConfigs",
		"rollup",
		"aggregateGrid",
		"aggregateGridColorize",
		"aggregateGridColorScale",
		"columns",
		"aggregates",
		"graph",
		"queryLibrary",
		"queryOptions"
	], "snapshot.state"), Jl(t, n));
	let r = $l(n.fieldConfigs, "snapshot.state.fieldConfigs"), i = $l(n.groupConfigs, "snapshot.state.groupConfigs"), a = cu(n.graph, "snapshot.state.graph"), o = Ql(n.queryLibrary, "snapshot.state.queryLibrary"), s = Zl(n.queryOptions, "snapshot.state.queryOptions");
	return {
		...t.version === 2 ? { version: 2 } : {},
		...t.publication === void 0 ? {} : { publication: Yl(t.publication) },
		...t.presentation === void 0 ? {} : { presentation: Xl(t.presentation) },
		domainId: fu(t.domainId, "snapshot.domainId"),
		view: fu(t.view, "snapshot.view"),
		state: {
			selected: pu(n.selected ?? [], "snapshot.state.selected"),
			preventDenormalization: n.preventDenormalization === void 0 || hu(n.preventDenormalization, "snapshot.state.preventDenormalization"),
			...n.rowClickAction === void 0 ? {} : { rowClickAction: fu(n.rowClickAction, "snapshot.state.rowClickAction") },
			...r === void 0 ? {} : { fieldConfigs: r },
			orderBy: tu(n.orderBy ?? [], "snapshot.state.orderBy"),
			groupBy: pu(n.groupBy ?? [], "snapshot.state.groupBy"),
			...i === void 0 ? {} : { groupConfigs: i },
			rollup: n.rollup === void 0 || hu(n.rollup, "snapshot.state.rollup"),
			...n.aggregateGrid === void 0 ? {} : { aggregateGrid: hu(n.aggregateGrid, "snapshot.state.aggregateGrid") },
			...n.aggregateGridColorize === void 0 ? {} : { aggregateGridColorize: hu(n.aggregateGridColorize, "snapshot.state.aggregateGridColorize") },
			...n.aggregateGridColorScale === void 0 ? {} : { aggregateGridColorScale: Su(n.aggregateGridColorScale, "snapshot.state.aggregateGridColorScale") },
			...n.columns === void 0 ? {} : { columns: Cu(n.columns, "snapshot.state.columns") },
			aggregates: nu(n.aggregates ?? [], "snapshot.state.aggregates"),
			...a === void 0 ? {} : { graph: a },
			...o === void 0 ? {} : { queryLibrary: o },
			...s === void 0 ? {} : { queryOptions: s }
		},
		filters: ou(t.filters ?? Al(), "snapshot.filters"),
		page: lu(t.page, "snapshot.page")
	};
}
function ql(e, t, n) {
	for (let r of Object.keys(e)) if (!t.includes(r)) throw gu(`${n}.${r}`, "unsupported state member");
}
function Jl(e, t) {
	let n = (e, t, n) => {
		e !== void 0 && ql(uu(e, n), t, n);
	}, r = (e, t, n) => {
		e !== void 0 && du(e, t).forEach((e, r) => n(e, `${t}.${r}`));
	}, i = [
		"alias",
		"format",
		"groupFormat",
		"bucketRanges",
		"prefixLength",
		"excludeArticles"
	], a = (e, t) => n(e, i, t), o = (e, t) => n(e, [
		"field",
		"function",
		"alias",
		"format",
		"ignoreNulls",
		"bucketRanges"
	], t), s = (e, t) => {
		if (e === void 0) return;
		let i = uu(e, t);
		n(i, ["conjunction", "items"], t), r(i.items, `${t}.items`, (e, t) => {
			let r = uu(e, t);
			"items" in r ? s(r, t) : (n(r, [
				"id",
				"field",
				"operator",
				"value",
				"valueTo",
				"promoted",
				"groupConfig"
			], t), a(r.groupConfig, `${t}.groupConfig`));
		});
	};
	n(e.publication, ["fingerprint", "publication"], "snapshot.publication"), n(e.presentation, [
		"timezone",
		"locale",
		"asOf"
	], "snapshot.presentation"), n(e.page, ["number", "size"], "snapshot.page"), s(e.filters, "snapshot.filters"), r(t.orderBy, "snapshot.state.orderBy", (e, t) => n(e, ["field", "direction"], t)), r(t.columns, "snapshot.state.columns", (e, t) => n(e, [
		"field",
		"alias",
		"format"
	], t)), r(t.aggregates, "snapshot.state.aggregates", o);
	for (let e of ["fieldConfigs", "groupConfigs"]) t[e] !== void 0 && Object.entries(uu(t[e], `snapshot.state.${e}`)).forEach(([t, n]) => a(n, `snapshot.state.${e}.${t}`));
	if (n(t.queryLibrary, [
		"view",
		"segments",
		"parameters"
	], "snapshot.state.queryLibrary"), t.graph !== void 0) {
		let e = uu(t.graph, "snapshot.state.graph");
		n(e, [
			"xAxis",
			"yAxis",
			"series",
			"seriesGroup",
			"showTable",
			"measures",
			"chartType",
			"valueScale",
			"xScale",
			"showValues",
			"relativeMultiplier",
			"colorBy",
			"patternBy",
			"palette",
			"colorPalette",
			"referenceLines"
		], "snapshot.state.graph"), o(e.yAxis, "snapshot.state.graph.yAxis"), r(e.measures, "snapshot.state.graph.measures", (e, t) => {
			n(e, [
				"seriesId",
				"chartType",
				"axis",
				"stack",
				"color",
				"transform"
			], t);
			let r = uu(e, t);
			n(r.transform, [
				"type",
				"window",
				"alpha"
			], `${t}.transform`);
		});
	}
}
function Yl(e) {
	let t = uu(e, "snapshot.publication");
	return {
		fingerprint: fu(t.fingerprint, "snapshot.publication.fingerprint"),
		...t.publication === void 0 ? {} : { publication: fu(t.publication, "snapshot.publication.publication") }
	};
}
function Xl(e) {
	let t = uu(e, "snapshot.presentation"), n = t.timezone === void 0 ? void 0 : fu(t.timezone, "snapshot.presentation.timezone");
	if (n !== void 0) try {
		new Intl.DateTimeFormat("en", { timeZone: n });
	} catch {
		throw gu("snapshot.presentation.timezone", "unknown execution timezone");
	}
	return {
		...n === void 0 ? {} : { timezone: n },
		...t.locale === void 0 ? {} : { locale: fu(t.locale, "snapshot.presentation.locale") },
		...t.asOf === void 0 ? {} : { asOf: fu(t.asOf, "snapshot.presentation.asOf") }
	};
}
function Zl(e, t) {
	if (e === void 0) return;
	let n = uu(e, t), r = {};
	for (let [e, i] of Object.entries(n)) {
		if (e.length === 0) throw gu(t, "expected non-empty query option names");
		r[e] = fu(i, `${t}.${e}`);
	}
	return Object.keys(r).length > 0 ? r : void 0;
}
function Ql(e, t) {
	if (e === void 0) return;
	let n = uu(e, t), r = uu(n.parameters ?? {}, `${t}.parameters`);
	return {
		...n.view === void 0 ? {} : { view: fu(n.view, `${t}.view`) },
		segments: pu(n.segments ?? [], `${t}.segments`),
		parameters: r
	};
}
function $l(e, t) {
	if (e !== void 0) return Object.fromEntries(Object.entries(uu(e, t)).map(([e, n]) => {
		if (e.length === 0) throw gu(t, "expected non-empty field IDs");
		return [e, eu(n, `${t}.${e}`)];
	}));
}
function eu(e, t) {
	let n = uu(e, t), r = n.format === void 0 ? void 0 : iu(n.format, `${t}.format`), i = n.groupFormat === void 0 ? void 0 : au(n.groupFormat, `${t}.groupFormat`), a = n.prefixLength === void 0 ? void 0 : mu(n.prefixLength, `${t}.prefixLength`);
	if (a !== void 0 && (a < 1 || a > 10)) throw gu(`${t}.prefixLength`, "expected an integer from 1 to 10");
	return {
		...n.alias === void 0 ? {} : { alias: fu(n.alias, `${t}.alias`) },
		...r === void 0 ? {} : { format: r },
		...i === void 0 ? {} : { groupFormat: i },
		...n.bucketRanges === void 0 ? {} : { bucketRanges: fu(n.bucketRanges, `${t}.bucketRanges`) },
		...a === void 0 ? {} : { prefixLength: a },
		...n.excludeArticles === void 0 ? {} : { excludeArticles: hu(n.excludeArticles, `${t}.excludeArticles`) }
	};
}
function tu(e, t) {
	return du(e, t).map((e, n) => {
		let r = uu(e, `${t}.${n}`), i = fu(r.direction, `${t}.${n}.direction`);
		if (i !== "asc" && i !== "desc") throw gu(`${t}.${n}.direction`, "expected 'asc' or 'desc'");
		return {
			field: fu(r.field, `${t}.${n}.field`),
			direction: i
		};
	});
}
function nu(e, t) {
	return du(e, t).map((e, n) => ru(e, `${t}.${n}`));
}
function ru(e, t) {
	let n = uu(e, t), r = fu(n.function, `${t}.function`);
	if (!_u.includes(r)) throw gu(`${t}.function`, "expected a supported aggregate function");
	return {
		field: fu(n.field, `${t}.field`),
		function: r,
		...n.alias === void 0 ? {} : { alias: fu(n.alias, `${t}.alias`) },
		...n.format === void 0 ? {} : { format: iu(n.format, `${t}.format`) },
		...n.ignoreNulls === void 0 ? {} : { ignoreNulls: n.ignoreNulls === "auto" ? "auto" : hu(n.ignoreNulls, `${t}.ignoreNulls`) },
		...n.bucketRanges === void 0 ? {} : { bucketRanges: fu(n.bucketRanges, `${t}.bucketRanges`) }
	};
}
function iu(e, t) {
	let n = fu(e, t);
	if (!bu.includes(n)) throw gu(t, "expected a supported display format");
	return n;
}
function au(e, t) {
	let n = fu(e, t);
	if (!xu.includes(n)) throw gu(t, "expected a supported group format");
	return n;
}
function ou(e, t) {
	let n = uu(e, t), r = fu(n.conjunction, `${t}.conjunction`);
	if (r !== "and" && r !== "or") throw gu(`${t}.conjunction`, "expected 'and' or 'or'");
	return {
		conjunction: r,
		items: du(n.items, `${t}.items`).map((e, n) => {
			let r = `${t}.items.${n}`, i = uu(e, r);
			return "items" in i ? ou(i, r) : su(i, r);
		})
	};
}
function su(e, t) {
	let n = fu(e.operator, `${t}.operator`);
	if (!vu.includes(n)) throw gu(`${t}.operator`, "expected a supported filter operator");
	return {
		id: e.id === void 0 ? t : fu(e.id, `${t}.id`),
		field: fu(e.field, `${t}.field`),
		operator: n,
		...e.value === void 0 ? {} : { value: e.value },
		...e.valueTo === void 0 ? {} : { valueTo: e.valueTo },
		...e.promoted === void 0 ? {} : { promoted: hu(e.promoted, `${t}.promoted`) },
		...e.groupConfig === void 0 ? {} : { groupConfig: eu(e.groupConfig, `${t}.groupConfig`) }
	};
}
function cu(e, t) {
	if (e === void 0) return;
	let n = uu(e, t), r = n.chartType === void 0 ? void 0 : fu(n.chartType, `${t}.chartType`);
	if (r !== void 0 && !yu.includes(r)) throw gu(`${t}.chartType`, "expected a supported chart type");
	let i = n.seriesGroup ?? n.series, a = n.valueScale === void 0 ? void 0 : Su(n.valueScale, `${t}.valueScale`), o = n.xScale === void 0 ? void 0 : Su(n.xScale, `${t}.xScale`), s = n.relativeMultiplier === void 0 || n.relativeMultiplier === null ? void 0 : n.relativeMultiplier === "min" || n.relativeMultiplier === "max" ? n.relativeMultiplier : (() => {
		throw gu(`${t}.relativeMultiplier`, "expected 'min' or 'max'");
	})();
	return {
		...n.xAxis === void 0 ? {} : { xAxis: fu(n.xAxis, `${t}.xAxis`) },
		...n.yAxis === void 0 ? {} : { yAxis: ru(n.yAxis, `${t}.yAxis`) },
		...i === void 0 ? {} : { seriesGroup: fu(i, `${t}.seriesGroup`) },
		...n.showTable === void 0 ? {} : { showTable: hu(n.showTable, `${t}.showTable`) },
		...n.measures === void 0 ? {} : { measures: wu(n.measures, `${t}.measures`) },
		...r === void 0 ? {} : { chartType: r },
		...a === void 0 ? {} : { valueScale: a },
		...o === void 0 ? {} : { xScale: o },
		...n.showValues === void 0 ? {} : { showValues: hu(n.showValues, `${t}.showValues`) },
		...s === void 0 ? {} : { relativeMultiplier: s },
		...n.colorBy === void 0 ? {} : { colorBy: fu(n.colorBy, `${t}.colorBy`) },
		...n.patternBy === void 0 ? {} : { patternBy: fu(n.patternBy, `${t}.patternBy`) },
		...n.palette === void 0 ? {} : { palette: fu(n.palette, `${t}.palette`) },
		...n.colorPalette && typeof n.colorPalette == "object" && !Array.isArray(n.colorPalette) ? { colorPalette: n.colorPalette } : {},
		...Array.isArray(n.referenceLines) ? { referenceLines: n.referenceLines } : {}
	};
}
function lu(e, t) {
	if (e === void 0) return;
	let n = uu(e, t), r = mu(n.number, `${t}.number`), i = mu(n.size, `${t}.size`);
	if (r < 1) throw gu(`${t}.number`, "expected a positive integer");
	if (i < 1 || i > 500) throw gu(`${t}.size`, "expected an integer from 1 through 500");
	return {
		number: r,
		size: i
	};
}
function uu(e, t) {
	if (typeof e != "object" || !e || Array.isArray(e)) throw gu(t, "expected an object");
	return e;
}
function du(e, t) {
	if (!Array.isArray(e)) throw gu(t, "expected an array");
	return e;
}
function fu(e, t) {
	if (typeof e != "string" || e.length === 0) throw gu(t, "expected a non-empty string");
	return e;
}
function pu(e, t) {
	return du(e, t).map((e, n) => fu(e, `${t}.${n}`));
}
function mu(e, t) {
	if (!Number.isInteger(e)) throw gu(t, "expected an integer");
	return e;
}
function hu(e, t) {
	if (typeof e != "boolean") throw gu(t, "expected a boolean");
	return e;
}
function gu(e, t) {
	return /* @__PURE__ */ Error(`Invalid Selecto explorer snapshot at ${e}: ${t}.`);
}
var _u = [
	"count",
	"count_distinct",
	"sum",
	"avg",
	"min",
	"max",
	"true_count",
	"false_count",
	"true_percentage",
	"buckets",
	"age_buckets"
], vu = [
	"equals",
	"not_equals",
	"contains",
	"contains_ci",
	"starts_with",
	"starts_with_ci",
	"ends_with",
	"ends_with_ci",
	"greater_than",
	"greater_than_or_equal",
	"less_than",
	"less_than_or_equal",
	"in",
	"not_in",
	"between",
	"on",
	"date_shortcut",
	"is_null",
	"is_not_null"
], yu = [
	"bar",
	"horizontal_bar",
	"stacked_bar",
	"line",
	"area",
	"pie",
	"doughnut",
	"scatter",
	"dumbbell"
], bu = [
	...Sl.map((e) => e.value),
	"number",
	"plain",
	"percent",
	"date_short",
	"date_medium",
	"date_long",
	"datetime_short",
	"datetime_medium",
	"time_short",
	"time_medium",
	"yes_no"
], xu = [
	"day",
	"day_hour",
	"week",
	"month",
	"quarter",
	"year",
	"month_of_year",
	"day_of_month",
	"day_of_week",
	"hour",
	"buckets",
	"age_buckets",
	"custom_buckets",
	"year_buckets",
	"text_prefix"
];
function Su(e, t) {
	if (e !== "linear" && e !== "log") throw gu(t, "expected 'linear' or 'log'");
	return e;
}
function Cu(e, t) {
	return du(e, t).map((e, n) => {
		let r = uu(e, `${t}.${n}`);
		return {
			field: fu(r.field, `${t}.${n}.field`),
			...r.alias === void 0 ? {} : { alias: fu(r.alias, `${t}.${n}.alias`) },
			...r.format === void 0 ? {} : { format: iu(r.format, `${t}.${n}.format`) }
		};
	});
}
function wu(e, t) {
	return du(e, t).map((e, n) => {
		let r = uu(e, `${t}.${n}`), i = `${t}.${n}`, a = (e) => r[e] === void 0 ? {} : { [e]: typeof r[e] == "string" ? r[e] : fu(r[e], `${i}.${e}`) }, o;
		if (r.transform !== void 0) {
			let e = uu(r.transform, `${i}.transform`);
			o = {
				type: fu(e.type, `${i}.transform.type`),
				...e.window === void 0 ? {} : { window: mu(e.window, `${i}.transform.window`) },
				...typeof e.alpha == "number" ? { alpha: e.alpha } : {}
			};
		}
		return {
			...a("seriesId"),
			...a("chartType"),
			...a("axis"),
			...a("stack"),
			...a("color"),
			...o ? { transform: o } : {}
		};
	});
}
function Tu(e) {
	let t = e.graph;
	if (!t || t.series === void 0) return e;
	let { series: n, ...r } = t;
	return {
		...e,
		graph: {
			...r,
			...r.seriesGroup === void 0 ? { seriesGroup: n } : {}
		}
	};
}
function Eu(e) {
	try {
		let t = Kl({
			...e,
			state: Tu(e.state)
		});
		return {
			...e,
			state: t.state,
			filters: t.filters
		};
	} catch {
		return e;
	}
}
//#endregion
//#region node_modules/@selecto/canonical-client/dist/index.js
var Du = /* @__PURE__ */ t({
	CanonicalHttpError: () => Ou,
	CanonicalWireError: () => q,
	EXPLORER_PROFILE: () => Vd,
	assertAsOf: () => Qu,
	assertCatalog: () => Bu,
	assertColumn: () => qu,
	assertDomain: () => Uu,
	assertError: () => Wu,
	assertExactResultNumbers: () => id,
	assertExplorerFeatures: () => Zd,
	assertExplorerResult: () => tf,
	assertManifest: () => Vu,
	assertNestedDetailFeatures: () => Dd,
	assertNestedDetailQuery: () => Pd,
	assertNestedDetailResult: () => Bd,
	assertNestedDetailScalar: () => Nd,
	assertPeriodOn: () => Xu,
	assertQueryResult: () => td,
	assertRootPredicateFeatures: () => hd,
	assertRootPredicateQuery: () => _d,
	assertRootPredicateResult: () => Sd,
	assertRootScalar: () => gd,
	assertScalar: () => ed,
	assertTimezone: () => vd,
	assertUnicode: () => sd,
	buildExplorerRequest: () => Qd,
	buildNestedDetailRequest: () => Id,
	buildRemoteRequest: () => ad,
	buildRootPredicateRequest: () => bd,
	canonicalRootFields: () => md,
	createCanonicalClient: () => od,
	encodeNestedDetailContext: () => jd,
	explorerAggregates: () => Gd,
	explorerExportMediaTypes: () => Hd,
	explorerFieldTypes: () => Ud,
	explorerGroupFormats: () => Wd,
	integer: () => Pu,
	keys: () => Lu,
	markNestedDetailRefusal: () => ju,
	nestedDetailContext: () => kd,
	nestedDetailRefusal: () => Au,
	nonEmptyString: () => Nu,
	parseCanonicalRequestText: () => xd,
	parseNestedDetailRequestText: () => Ld,
	parseStrictJSON: () => cd,
	record: () => J,
	routePath: () => Hu,
	safePath: () => Mu
}), q = class extends Error {
	constructor(e, t, n) {
		super(`${e}: ${t}`), this.name = "CanonicalWireError", this.code = "invalid_response", this.path = e, n !== void 0 && (this.validationReason = n);
	}
}, Ou = class extends Error {
	constructor(e, t) {
		super(t.error.message), this.name = "CanonicalHttpError", this.status = e, this.code = t.error.code, this.details = t.error.details, this.requestId = t.meta?.request_id, this.envelope = t;
	}
}, ku = Object.freeze(Object.assign(Object.create(null), {
	"nested-unavailable": "nested-unavailable",
	"authentication-required": "authentication-required",
	"stale-nested-context": "stale-nested-context",
	"invalid-nested-intent": "invalid-nested-intent",
	"unpublished-field-id": "unpublished-field-id",
	"closed-intent-violation": "closed-intent-violation",
	"duplicate-state-slot": "invalid-nested-state",
	"invalid-nested-state": "invalid-nested-state",
	"state-limit": "state-limit",
	"invalid-selected-raw": "invalid-selected-raw"
}));
function Au(e) {
	try {
		let t = e?.nestedDetailRefusalReason, n = e?.nestedDetailRefusalFamily;
		return typeof t == "string" && Object.hasOwn(ku, t) && n === ku[t] ? {
			reason: t,
			family: n
		} : null;
	} catch {
		return null;
	}
}
function ju(e, t) {
	if (!Object.hasOwn(ku, t)) throw TypeError("Unknown nested refusal reason");
	return !(e instanceof Error) || Au(e) || !Object.isExtensible(e) || Object.hasOwn(e, "nestedDetailRefusalReason") || Object.hasOwn(e, "nestedDetailRefusalFamily") || Object.defineProperties(e, {
		nestedDetailRefusalReason: { value: t },
		nestedDetailRefusalFamily: { value: ku[t] }
	}), e;
}
function Mu(e) {
	if (typeof e != "string" || !/^\/(?!\/)[A-Za-z0-9._~!$&'()*+,;=:@%/-]+$/.test(e) || e.includes("//")) throw new q("path", "expected an absolute same-origin path");
	for (let t of e.split("/")) {
		let e;
		try {
			e = t;
			for (let t = 0; t < 16; t++) {
				let n = decodeURIComponent(e);
				if (n === e) break;
				if (e = n, t === 15) throw Error("escaping depth");
			}
		} catch {
			throw new q("path", "invalid escaping");
		}
		if (e === "." || e === ".." || /[\\/\u0000-\u0020]/.test(e)) throw new q("path", "unsafe path segment");
	}
	return e;
}
function J(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw new q(t, "expected an object");
	return e;
}
function Nu(e, t) {
	if (typeof e != "string" || !e.length) throw new q(t, "expected a non-empty string");
	return e;
}
function Pu(e, t, n = 0) {
	if (!Number.isSafeInteger(e) || e < n) throw new q(t, `expected an integer >= ${n}`);
	return e;
}
function Fu(e, t) {
	if (typeof e != "boolean") throw new q(t, "expected a boolean");
}
function Iu(e, t, n) {
	if (!t.includes(e)) throw new q(n, `expected one of ${t.join(", ")}`);
}
function Lu(e, t, n) {
	J(e, n);
	let r = Object.keys(e).filter((e) => !t.includes(e));
	if (r.length) throw new q(n, `unsupported members: ${r.join(", ")}`);
}
function Ru(e, t) {
	if (!Array.isArray(e)) throw new q(t, "expected an array");
	return e;
}
function zu(e, t, n) {
	if (J(e, n), e.format !== t || e.format_version !== 1) throw new q(n, `expected ${t} version 1`);
}
function Bu(e) {
	zu(e, "selecto.domain-catalog", "catalog");
	let t = /* @__PURE__ */ new Set();
	return Ru(e.domains, "catalog.domains").forEach((e, n) => {
		if (J(e, `catalog.domains.${n}`), Nu(e.id, "catalog.domain.id"), Nu(e.label, "catalog.domain.label"), Nu(e.publication, "catalog.domain.publication"), Mu(e.manifest), Mu(e.explorer_metadata), t.has(e.id)) throw new q("catalog.domains", "duplicate domain id");
		t.add(e.id);
	}), e;
}
function Vu(e) {
	zu(e, "selecto.canonical-domain-api", "manifest"), J(e.domain, "manifest.domain"), Nu(e.domain.fingerprint, "manifest.domain.fingerprint");
	let t = /* @__PURE__ */ new Set();
	if (Ru(e.routes, "manifest.routes").forEach((e) => {
		if (J(e, "manifest.route"), Nu(e.operation_id, "manifest.route.operation_id"), Nu(e.method, "manifest.route.method"), [
			"queryDomain",
			"getDomain",
			"getOpenApi",
			"getExplorerMetadata",
			"getDomainCatalog",
			"getRootPredicateFeatures",
			"getNestedDetailFeatures",
			"getExplorerFeatures",
			"queryExplorer"
		].includes(e.operation_id) && Mu(e.path), t.has(e.operation_id)) throw new q("manifest.routes", "duplicate operation id");
		t.add(e.operation_id);
	}), Ru(e.profiles, "manifest.profiles").forEach((e) => Nu(e, "manifest.profile")), !e.profiles.includes("remote_query.v1")) throw new q("manifest.profiles", "remote_query.v1 is required");
	return Hu(e, "queryDomain", "POST"), e;
}
function Hu(e, t, n) {
	let r = e.routes.find((e) => e.operation_id === t && e.method.toUpperCase() === n);
	if (!r) throw new q("manifest.routes", `missing ${n} ${t}`);
	return Mu(r.path);
}
function Uu(e, t) {
	if (J(e, "domain"), e.domain_fingerprint !== t) throw new q("domain.domain_fingerprint", "differs from manifest fingerprint");
	return J(e.source, "domain.source"), J(e.source.columns, "domain.source.columns"), Ru(e.source.fields, "domain.source.fields").forEach((e) => Nu(e, "domain.source.field")), e;
}
function Wu(e) {
	if (J(e, "error response"), e.ok !== !1) throw new q("error response.ok", "expected false");
	return J(e.error, "error response.error"), Nu(e.error.code, "error.code"), Nu(e.error.message, "error.message"), J(e.error.details, "error.details"), e.meta !== void 0 && (J(e.meta, "error.meta"), e.meta.request_id !== void 0 && Nu(e.meta.request_id, "error.meta.request_id")), e;
}
var Gu = [
	"integer",
	"decimal",
	"string",
	"boolean",
	"date",
	"time",
	"datetime",
	"uuid",
	"binary",
	"json",
	"unknown"
], Ku = [
	"json",
	"string",
	"decimal-string",
	"rfc3339",
	"base64"
];
function qu(e, t = "column") {
	return J(e, t), Nu(e.id, `${t}.id`), Nu(e.label, `${t}.label`), Iu(e.type, Gu, `${t}.type`), Iu(e.encoding, Ku, `${t}.encoding`), Fu(e.nullable, `${t}.nullable`), e;
}
function Ju(e) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(e)) return !1;
	let t = /* @__PURE__ */ new Date(`${e}T00:00:00Z`);
	return Number.isFinite(t.getTime()) && t.toISOString().slice(0, 10) === e;
}
var Yu = /* @__PURE__ */ new Set([
	"date",
	"datetime",
	"naive_datetime",
	"utc_datetime",
	"epoch_datetime"
]);
function Xu(e, t, n = "on.value") {
	let r = typeof e == "string" && /^(\d{4})(?:-(\d{2})(?:-(\d{2})(?:[T ](\d{2})(?::(\d{2}))?)?)?)?$/.exec(e), i = r && `${r[1]}-${r[2] || "01"}-${r[3] || "01"}`;
	if (!Yu.has(t) || !r || r[1] === "0000" || !Ju(i) || r[4] !== void 0 && (t === "date" || +r[4] > 23) || r[5] !== void 0 && +r[5] > 59) throw new q(n, "on requires a valid calendar period (year, month, day, hour or minute; date fields allow year/month/day only)");
	return e.replace(" ", "T");
}
function Zu(e, t) {
	if (Array.isArray(e)) for (let n of e) {
		if (!n || typeof n != "object" || (Zu(n.all, t), Zu(n.any, t), n.not && Zu([n.not], t), n.op !== "on")) continue;
		let e = t?.find((e) => e.path === n.field);
		if (t && (!e || !e.operators?.includes("on"))) throw new q("filters", "on is not published for this field");
		Xu(n.value, e?.type || "datetime");
	}
}
function Qu(e) {
	let t = typeof e == "string" && e.length <= 45 && /^([0-9]{4}-[0-9]{2}-[0-9]{2})(?:T([0-9]{2}):([0-9]{2}):([0-9]{2})(\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})?)?$/.exec(e), n = t && t[6];
	if (!t || e.startsWith("0000-") || !Ju(t[1]) || t[2] !== void 0 && (+t[2] > 23 || +t[3] > 59 || +t[4] > 59) || n && n !== "Z" && (+n.slice(1, 3) > 23 || +n.slice(4) > 59)) throw new q("as_of", "must be a valid ISO date or timestamp");
	return e;
}
function $u(e) {
	return typeof e == "number" ? Number.isFinite(e) && (!Number.isInteger(e) || Number.isSafeInteger(e)) : e === null || ["string", "boolean"].includes(typeof e) ? !0 : Array.isArray(e) ? e.every($u) : e && typeof e == "object" && Object.values(e).every($u);
}
function ed(e, t, n) {
	if (e === null) {
		if (!t.nullable) throw new q(n, "null in non-nullable column");
		return;
	}
	let r = !1;
	if (r = t.encoding === "decimal-string" ? typeof e == "string" && (t.type === "integer" ? /^-?(0|[1-9]\d*)$/ : /^-?(0|[1-9]\d*)(\.\d+)?$/).test(e) : t.type === "integer" ? Number.isSafeInteger(e) : t.type === "decimal" ? typeof e == "number" && Number.isFinite(e) : t.type === "boolean" ? typeof e == "boolean" : t.type === "date" ? typeof e == "string" && Ju(e) : t.type === "time" ? typeof e == "string" && /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?$/.test(e) : t.type === "datetime" ? typeof e == "string" && /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(e) && Ju(e.slice(0, 10)) : t.type === "uuid" ? typeof e == "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(e) : t.type === "binary" ? typeof e == "string" && t.encoding === "base64" && /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(e) : ["json", "unknown"].includes(t.type) ? $u(e) : typeof e == "string", !r) throw new q(n, `invalid ${t.type}/${t.encoding} value`);
}
function td(e, t, n = {}) {
	if (J(e, "response"), e.ok !== !0) throw new q("response.ok", "expected true");
	let r = J(e.data, "response.data");
	if (zu(r, "selecto.remote-query-result", "response.data"), Nu(J(r.domain, "response.data.domain").fingerprint, "response.data.domain.fingerprint"), t !== void 0 && r.domain.fingerprint !== t) throw new q("response.data.domain", "Domain fingerprint drift");
	let i = Ru(r.columns, "response.data.columns"), a = /* @__PURE__ */ new Set();
	i.forEach((e, t) => {
		if (qu(e, `columns.${t}`), a.has(e.id)) throw new q("columns", "duplicate column id");
		a.add(e.id);
	});
	let o = r.row_format ?? "arrays";
	if (Iu(o, ["arrays", "objects"], "response.data.row_format"), o !== (n.row_format ?? "arrays")) throw new q("response.data.row_format", "does not match request");
	let s = Ru(r.rows, "response.data.rows");
	if (s.forEach((e, t) => {
		if (o === "arrays") {
			if (!Array.isArray(e) || e.length !== i.length) throw new q(`rows.${t}`, "row width differs from columns");
		} else if (J(e, `rows.${t}`), Object.keys(e).length !== a.size || Object.keys(e).some((e) => !a.has(e))) throw new q(`rows.${t}`, "row keys differ from columns");
		i.forEach((n, r) => ed(o === "arrays" ? e[r] : e[n.id], n, `rows.${t}.${n.id}`));
	}), Pu(r.row_count, "response.data.row_count") !== s.length) throw new q("row_count", "differs from returned rows");
	if (J(r.page, "response.data.page"), Pu(r.page.limit, "page.limit", 1), Pu(r.page.offset, "page.offset"), Fu(r.page.has_more, "page.has_more"), s.length > r.page.limit || n.limit !== void 0 && n.limit !== r.page.limit || n.offset !== void 0 && n.offset !== r.page.offset) throw new q("page", "does not match requested page");
	return e;
}
function nd(e) {
	return String(e).replace(/~/g, "~0").replace(/\//g, "~1");
}
function rd(e) {
	let t = e.startsWith("-") ? e.slice(1) : e, n = e.startsWith("-");
	return t.includes(".") && (t = t.replace(/0+$/, "").replace(/\.$/, "")), t === "0" ? "0" : `${n ? "-" : ""}${t}`;
}
function id(e, t) {
	if (!t) return e;
	let n = e.data;
	return n.rows.forEach((e, r) => n.columns.forEach((n, i) => {
		if (!["integer", "decimal"].includes(n.type) || n.encoding !== "json") return;
		let a = t.get(`/data/rows/${r}/${Array.isArray(e) ? i : nd(n.id)}`);
		if (a !== void 0 && !(n.type === "integer" ? /^-?(?:0|[1-9]\d*)$/.test(a) && Number.isSafeInteger(Number(a)) : /^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(a) && !/e/i.test(String(Number(a))) && rd(a) === rd(String(Number(a))))) throw new q(`rows.${r}.${n.id}`, "inexact numeric lexeme; exact values require decimal-string");
	})), e;
}
function ad(e, t, n) {
	if (e !== void 0 && Nu(e, "domain.fingerprint"), Lu(t, [
		"select",
		"projection",
		"view",
		"filters",
		"group_by",
		"segments",
		"segment_choices",
		"parameters",
		"order_by",
		"ordering",
		"limit",
		"offset",
		"timezone",
		"row_format",
		"as_of"
	], "query"), t.segment_choices !== void 0) {
		J(t.segment_choices, "query.segment_choices");
		for (let [e, n] of Object.entries(t.segment_choices)) if (typeof n != "string") throw new q(`query.segment_choices.${e}`, "must be a string (empty means Off)");
	}
	if ([
		"select",
		"projection",
		"view"
	].filter((e) => Object.hasOwn(t, e)).length !== 1) throw new q("query", "exactly one authoring mode is required");
	if (t.select !== void 0 && !Ru(t.select, "query.select").length) throw new q("query.select", "selection cannot be empty");
	if (t.limit !== void 0 && (Pu(t.limit, "query.limit", 1), t.limit > 1e4)) throw new q("query.limit", "exceeds protocol maximum");
	if (t.offset !== void 0 && Pu(t.offset, "query.offset"), t.row_format !== void 0 && Iu(t.row_format, ["arrays", "objects"], "query.row_format"), t.timezone !== void 0 && Nu(t.timezone, "query.timezone"), t.as_of !== void 0 && Qu(t.as_of), Zu(t.filters), !$u(t)) throw new q("query", "must contain finite JSON values");
	let r = {
		format: "selecto.remote-query",
		format_version: 1,
		...e === void 0 ? {} : { domain: { fingerprint: e } },
		query: t
	};
	if (n !== void 0) {
		if (Nu(n, "request_id"), n.length > 128) throw new q("request_id", "too long");
		r.request_id = n;
	}
	return r;
}
function od(e = {}) {
	let t = Mu((e.baseUrl ?? "/api/v1/selecto").replace(/\/+$/, "")), n = e.fetch ?? globalThis.fetch;
	async function r(t, r = {}, i = void 0) {
		let a = new Headers(typeof e.headers == "function" ? e.headers() : e.headers);
		a.set("accept", "application/json"), r.body !== void 0 && a.set("content-type", "application/json"), new Headers(r.headers).forEach((e, t) => a.set(t, e));
		let o = await n(Mu(t), {
			...r,
			headers: a,
			credentials: "same-origin",
			redirect: "error"
		}), s = i?.exact ? Infinity : i ? o.ok ? 262144 : 8192 : Infinity, c = await o.arrayBuffer().then((e) => cd(new TextDecoder("utf-8", {
			fatal: !0,
			ignoreBOM: !!i
		}).decode(e), {
			maxBytes: s,
			tokens: !!i
		})).catch((e) => {
			throw e?.name === "AbortError" ? e : new q("response", "server did not return JSON");
		}), l = i ? c.value : c;
		if (!o.ok) throw i?.context && zd(l, i.context, o.status), new Ou(o.status, Wu(l));
		return {
			payload: l,
			...i ? { numberTokens: c.numberTokens } : {},
			status: o.status,
			statusText: o.statusText,
			headers: o.headers
		};
	}
	return {
		baseUrl: t,
		async catalog(n) {
			return Bu((await r(e.catalogPath ?? `${t}/catalog`, { signal: n })).payload);
		},
		async manifest(e = `${t}/`, n) {
			return Vu((await r(e, { signal: n })).payload);
		},
		async domain(e, t) {
			return Uu((await r(Hu(e, "getDomain", "GET"), { signal: t })).payload, e.domain.fingerprint);
		},
		async metadata(e, t) {
			return (await r(e, { signal: t })).payload;
		},
		async query(e, t, n = {}) {
			Vu(e);
			let i = ad(n.pinDomain === !1 && e.query_capabilities?.optional_domain_pin === !0 ? void 0 : n.fingerprint ?? e.domain.fingerprint, t, n.requestId), a = await r(Hu(e, "queryDomain", "POST"), {
				method: "POST",
				body: JSON.stringify(i),
				signal: n.signal
			}, { exact: !0 });
			return td(a.payload, i.domain?.fingerprint, t), id(a.payload, a.numberTokens), a.payload;
		},
		async nestedDetailFeatures(e, t) {
			if (Vu(e), !e.profiles.includes("remote_query.v1")) throw new q("manifest.profiles", "nested detail unavailable");
			let n = await r(Hu(e, "getNestedDetailFeatures", "GET"), { signal: t }, { featuresOnly: !0 });
			for (let e of [
				"/format_version",
				"/request_format_version",
				"/result/format_version"
			]) if (n.numberTokens.get(e) !== "1") throw new q("nested.features", "lexical version1 required");
			return Dd(n.payload);
		},
		async queryNestedDetail(e, t, n = {}) {
			let r = Id(n.context?.fingerprint, t, n);
			return this.queryNestedDetailText(e, JSON.stringify(r), n);
		},
		async queryNestedDetailText(e, t, n = {}) {
			if (Vu(e), !e.profiles.includes("remote_query.v1") || e.domain.fingerprint !== n.context?.fingerprint) throw new q("manifest", "nested profile/binding unavailable");
			Hu(e, "getNestedDetailFeatures", "GET");
			let i = Ld(t, n), a = kd(n.features), o = await r(Hu(e, "queryDomain", "POST"), {
				method: "POST",
				body: i.raw,
				signal: n.signal,
				headers: { "Selecto-Nested-Detail-Context": jd(a) }
			}, { context: a });
			if (Bd(o.payload, {
				features: n.features,
				context: a,
				query: i.request.query,
				numberTokens: o.numberTokens,
				pinDomain: Object.hasOwn(i.request, "domain")
			}), o.payload.meta.request_id !== i.request.request_id) throw new q("nested.meta.request_id", "request ID echo mismatch");
			return o.payload;
		},
		async rootPredicateFeatures(e, t) {
			if (!e.profiles.includes("remote_query.v2")) throw new q("manifest.profiles", "remote_query.v2 unavailable");
			return hd((await r(Hu(e, "getRootPredicateFeatures", "GET"), { signal: t })).payload);
		},
		async queryRootPredicate(e, t, n = {}) {
			let r = bd(n.fingerprint ?? e.domain.fingerprint, t, n);
			return this.queryText(e, JSON.stringify(r), n);
		},
		async queryText(e, t, n = {}) {
			let i = xd(t, {
				manifest: e,
				features: n.features
			}), a = await r(Hu(e, "queryDomain", "POST"), {
				method: "POST",
				body: i.raw,
				signal: n.signal
			});
			return i.request.format_version === 2 ? Sd(a.payload, {
				fingerprint: i.request.domain.fingerprint,
				query: i.request.query,
				features: n.features
			}) : td(a.payload, i.request.domain?.fingerprint, i.request.query), a.payload;
		},
		async explorerFeatures(e, t, n) {
			if (Vu(e), !e.profiles.includes("remote_query.explorer.v1")) throw new q("manifest.profiles", `${Vd} unavailable`);
			return Hu(e, "queryExplorer", "POST"), Zd((await r(Hu(e, "getExplorerFeatures", "GET"), { signal: t })).payload, {
				manifest: e,
				entry: n
			});
		},
		async queryExplorer(e, t, n, i = {}) {
			let a = Qd(t, n, i.requestId);
			if (e.domain.fingerprint !== t.domain.fingerprint) throw new q("features.domain.fingerprint", "differs from manifest fingerprint");
			let o = await r(Hu(e, "queryExplorer", "POST"), {
				method: "POST",
				body: JSON.stringify(a),
				signal: i.signal
			}, { exact: !0 });
			return tf(o.payload, {
				features: t,
				query: n,
				requestId: a.request_id
			}), id(o.payload, o.numberTokens), o.payload;
		},
		async exportExplorer(t, r, i, a, o = {}) {
			if (!Object.hasOwn(Hd, a)) throw new q("export.format", "unknown export format");
			if (!r.supports.export.includes(a)) throw new q("export.format", "export format not advertised");
			if (!i.export) throw new q("query.export", "export member required");
			let s = Qd(r, i, o.requestId), c = new Headers(typeof e.headers == "function" ? e.headers() : e.headers);
			c.set("accept", Hd[a]), c.set("content-type", "application/json");
			let l = await n(Mu(Hu(t, "queryExplorer", "POST")), {
				method: "POST",
				body: JSON.stringify(s),
				headers: c,
				credentials: "same-origin",
				redirect: "error",
				signal: o.signal
			}), u = await l.arrayBuffer();
			if (!l.ok) {
				let e;
				try {
					e = cd(new TextDecoder("utf-8", { fatal: !0 }).decode(u), { maxBytes: 8192 });
				} catch {
					throw new q("response", "server did not return JSON");
				}
				throw new Ou(l.status, Wu(e));
			}
			let d = (l.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
			if (d !== Hd[a]) throw new q("export.content-type", "differs from the requested media type");
			let f = l.headers.get("content-disposition") ?? "", p = /filename="([^"\\/]{1,200})"/.exec(f);
			return {
				bytes: u,
				contentType: d,
				filename: p ? p[1] : void 0
			};
		},
		request: r
	};
}
function sd(e, t = "string", n = Infinity, r = !1) {
	if (typeof e != "string") throw new q(t, "expected a string");
	for (let n = 0; n < e.length; n++) {
		let r = e.charCodeAt(n);
		if (r >= 55296 && r <= 56319) {
			let r = e.charCodeAt(++n);
			if (!(r >= 56320 && r <= 57343)) throw new q(t, "unpaired UTF-16 surrogate");
		} else if (r >= 56320 && r <= 57343) throw new q(t, "unpaired UTF-16 surrogate");
	}
	if (!r && e.includes("\0")) throw new q(t, "NUL is unavailable");
	if (new TextEncoder().encode(e).length > n) throw new q(t, "UTF-8 byte limit exceeded", "utf8-byte-limit");
	return e;
}
function cd(e, t = {}) {
	sd(e, "JSON", t.maxBytes ?? 1048576, !0);
	let n = 0, r = /* @__PURE__ */ new Map(), i = (e) => {
		throw new q("JSON", `${e} at character ${n}`);
	}, a = () => {
		for (; /[\t\n\r ]/.test(e[n] ?? "x");) n++;
	};
	function o() {
		let t = n++;
		for (; n < e.length;) {
			let r = e[n++];
			if (r === "\"") {
				let r;
				try {
					r = JSON.parse(e.slice(t, n));
				} catch {
					i("invalid string");
				}
				return sd(r, "JSON string", Infinity, !0), r;
			}
			r === "\\" && n++;
		}
		i("unterminated string");
	}
	function s(t, c) {
		c > 128 && i("JSON nesting limit exceeded"), a();
		let l = e[n];
		if (l === "\"") return o();
		if (l === "{") {
			n++, a();
			let r = {}, l = /* @__PURE__ */ new Set();
			if (e[n] === "}") return n++, r;
			for (;;) {
				a(), e[n] !== "\"" && i("object key required");
				let u = o();
				l.has(u) && i(`duplicate key ${JSON.stringify(u)}`), l.add(u), a(), e[n++] !== ":" && i("colon required"), Object.defineProperty(r, u, {
					value: s(`${t}/${u.replace(/~/g, "~0").replace(/\//g, "~1")}`, c + 1),
					enumerable: !0,
					writable: !0,
					configurable: !0
				}), a();
				let d = e[n++];
				if (d === "}") return r;
				d !== "," && i("comma required");
			}
		}
		if (l === "[") {
			n++, a();
			let r = [];
			if (e[n] === "]") return n++, r;
			for (;;) {
				r.push(s(`${t}/${r.length}`, c + 1)), a();
				let o = e[n++];
				if (o === "]") return r;
				o !== "," && i("comma required");
			}
		}
		for (let [t, r] of [
			["true", !0],
			["false", !1],
			["null", null]
		]) if (e.startsWith(t, n)) return n += t.length, r;
		let u = e.slice(n).match(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/);
		u || i("value required"), n += u[0].length, r.set(t, u[0]);
		let d = Number(u[0]);
		return Number.isFinite(d) || i("non-finite number"), d;
	}
	let c = s("", 0);
	return a(), n !== e.length && i("unexpected trailing input"), t.tokens ? {
		value: c,
		numberTokens: r
	} : c;
}
var ld = [
	"eq",
	"ne",
	"gt",
	"gte",
	"lt",
	"lte",
	"is_null",
	"is_not_null"
], ud = {
	max_limit: 100,
	default_limit: 100,
	max_offset: 1e5,
	default_offset: 0,
	max_nodes: 20,
	max_depth: 4,
	root_depth: 1,
	max_select: 100,
	max_orders: 10,
	max_string_utf8_bytes: 16384,
	max_raw_request_bytes: 1048576
}, dd = {
	where: !0,
	and: !0,
	or: !0,
	flat_filters: !1,
	nested: !1,
	not: !1,
	ranges: !1,
	named_definitions: !1,
	analytics: !1
};
function fd(e, t, n) {
	if (Lu(e, t, n), t.some((t) => !Object.hasOwn(e, t))) throw new q(n, "missing required member");
}
function pd(e, t) {
	if (!{
		integer: ["json", "decimal-string"],
		decimal: ["decimal-string"],
		string: ["string"],
		boolean: ["json"],
		date: ["string"]
	}[e.type]?.includes(e.encoding)) throw new q(t, "unsupported type/encoding pair");
	if (typeof e.nullable != "boolean") throw new q(t, "nullable must be boolean");
}
function md(e) {
	return J(e?.source?.columns, "domain.source.columns"), Ru(e.source.fields, "domain.source.fields").map((t) => {
		let n = J(e.source.columns[t], `domain.source.columns.${t}`), r = {
			int: "integer",
			bigint: "integer",
			text: "string",
			varchar: "string",
			numeric: "decimal",
			bool: "boolean"
		}[n.type] ?? n.type;
		return {
			path: t,
			type: r,
			encoding: n.encoding ?? {
				integer: "json",
				decimal: "decimal-string",
				boolean: "json",
				string: "string",
				date: "string"
			}[r],
			nullable: n.nullable ?? !1
		};
	});
}
function hd(e, t) {
	if (fd(e, [
		"format",
		"format_version",
		"domain",
		"profile",
		"revision",
		"wire_profile",
		"request_format_version",
		"result",
		"fields",
		"default_select",
		"limits",
		"supports"
	], "features"), zu(e, "selecto.root-predicate-features", "features"), e.profile !== "canonical_root_predicates.v1" || e.wire_profile !== "remote_query.v2" || e.request_format_version !== 2) throw new q("features.profile", "unsupported root predicate profile");
	sd(Nu(e.revision, "features.revision"), "features.revision"), fd(e.domain, [
		"id",
		"fingerprint",
		"publication"
	], "features.domain"), Object.values(e.domain).forEach((e) => sd(Nu(e, "features.domain"), "features.domain")), fd(e.result, ["format", "format_version"], "features.result"), zu(e.result, "selecto.remote-query-result", "features.result");
	for (let [t, n] of [["limits", ud], ["supports", dd]]) {
		fd(e[t], Object.keys(n), `features.${t}`);
		for (let [r, i] of Object.entries(n)) if (e[t][r] !== i) throw new q(`features.${t}.${r}`, "unsupported capability or bound");
	}
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = Ru(e.fields, "features.fields");
	if (!i.length) throw new q("features.fields", "empty fields");
	i.forEach((e, t) => {
		let i = `features.fields.${t}`;
		if (fd(e, [
			"id",
			"path",
			"label",
			"type",
			"encoding",
			"nullable",
			"operators"
		], i), sd(Nu(e.id, `${i}.id`), `${i}.id`, 16384), sd(Nu(e.label, `${i}.label`), `${i}.label`, 16384), typeof e.path != "string" || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(e.path)) throw new q(`${i}.path`, "expected public root path");
		pd(e, i);
		let a = Ru(e.operators, `${i}.operators`), o = e.type === "boolean" ? [
			"eq",
			"ne",
			"is_null",
			"is_not_null"
		] : ld;
		if (!a.length || new Set(a).size !== a.length || a.some((e) => !o.includes(e))) throw new q(`${i}.operators`, "unsupported operators");
		if (n.has(e.id) || r.has(e.path)) throw new q(i, "duplicate field ID or path");
		n.add(e.id), r.add(e.path);
	});
	let a = Ru(e.default_select, "features.default_select");
	if (!a.length || a.length > 100 || new Set(a).size !== a.length || a.some((e) => !n.has(e))) throw new q("features.default_select", "unresolved or duplicate default selection");
	if (t) {
		let n = t.domain ?? t.metadata?.domain;
		if (!n || [
			"id",
			"fingerprint",
			"publication"
		].some((t) => n[t] !== e.domain[t])) throw new q("features.domain", "publication binding mismatch");
		if (t.profile !== void 0 && t.profile !== e.profile || t.revision !== void 0 && t.revision !== e.revision) throw new q("features.revision", "active feature binding mismatch");
		if (t.manifest && (!t.manifest.profiles.includes("remote_query.v2") || t.manifest.domain.fingerprint !== e.domain.fingerprint)) throw new q("features.domain", "manifest binding mismatch");
		let r = t.canonical_fields ?? (t.canonicalDomain ? md(t.canonicalDomain) : void 0);
		if (!r) throw new q("features.fields", "canonical field context required");
		let a = new Map(r.map((e) => [e.path, e]));
		i.forEach((e) => {
			let t = a.get(e.path);
			if (!t || [
				"type",
				"encoding",
				"nullable"
			].some((n) => t[n] !== e[n])) throw new q("features.fields", "canonical path/type/codec binding mismatch");
		});
	}
	return e;
}
function gd(e, t, n = "value", r = !1) {
	if (pd(t, n), typeof e == "string" && sd(e, n, 16384), r && typeof e != "string" && typeof e != "boolean") throw new q(n, "author scalar must be typed text or boolean");
	let i = !1;
	if (t.type === "integer") {
		if (typeof e == "number") i = Number.isSafeInteger(e);
		else if (typeof e == "string" && /^(?:0|[1-9]\d*|-[1-9]\d*)$/.test(e)) {
			let t = BigInt(e);
			i = t >= -9223372036854775808n && t <= 9223372036854775807n;
		}
	} else t.type === "decimal" ? i = typeof e == "number" ? Number.isSafeInteger(e) : typeof e == "string" && /^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(e) : t.type === "boolean" ? i = typeof e == "boolean" : t.type === "string" ? i = typeof e == "string" : t.type === "date" && (i = typeof e == "string" && !e.startsWith("0000-") && Ju(e));
	if (!i) throw new q(n, `invalid exact ${t.type} scalar`);
	return e;
}
function _d(e, t, n = {}) {
	hd(t), Lu(e, [
		"select",
		"where",
		"order_by",
		"limit",
		"offset",
		"timezone",
		"row_format"
	], "query");
	let r = new Map(t.fields.map((e) => [e.path, e])), i = Ru(e.select, "query.select");
	if (!i.length || i.length > 100 || new Set(i).size !== i.length || i.some((e) => !r.has(e))) throw new q("query.select", "unresolved, duplicate or excessive root selection");
	let a = 0;
	function o(e, t, i) {
		if (J(e, i), ++a > 20 || t > 4) throw new q(i, "predicate node/depth bound exceeded");
		let s = ["and", "or"].filter((t) => Object.hasOwn(e, t));
		if (s.length) {
			fd(e, s.length === 1 ? s : [], i);
			let n = Ru(e[s[0]], i);
			if (!n.length) throw new q(i, "empty executable group");
			n.forEach((e, n) => o(e, t + 1, `${i}/${s[0]}/${n}`));
			return;
		}
		let c = ["is_null", "is_not_null"].includes(e.op);
		fd(e, c ? ["field", "op"] : [
			"field",
			"op",
			"value"
		], i);
		let l = r.get(e.field);
		if (!l) throw new q(i, "unresolved root field");
		if (!l.operators.includes(e.op)) throw new q(i, "operator unavailable for field");
		if (!c) {
			gd(e.value, l, `${i}/value`);
			let t = n.numberTokens?.get(`${i}/value`);
			if (t && !/^-?(?:0|[1-9]\d*)$/.test(t)) throw new q(i, "fraction/exponent numeric token unavailable");
		}
	}
	if (Object.hasOwn(e, "where") && o(e.where, 1, "/query/where"), Object.hasOwn(e, "order_by")) {
		let t = Ru(e.order_by, "query.order_by");
		if (t.length > 10) throw new q("query.order_by", "order bound exceeded");
		let n = /* @__PURE__ */ new Set();
		t.forEach((e) => {
			if (fd(e, ["field", "direction"], "order"), !r.has(e.field) || n.has(e.field) || !["asc", "desc"].includes(e.direction)) throw new q("order", "invalid or duplicate root order");
			n.add(e.field);
		});
	}
	for (let [t, r, i] of [[
		"limit",
		100,
		1
	], [
		"offset",
		1e5,
		0
	]]) if (Object.hasOwn(e, t)) {
		if (Pu(e[t], `query.${t}`, i), e[t] > r) throw new q(`query.${t}`, "paging bound exceeded");
		let a = n.numberTokens?.get(`/query/${t}`);
		if (a && !/^(?:0|[1-9]\d*)$/.test(a)) throw new q(`query.${t}`, "integer token required");
	}
	return Object.hasOwn(e, "row_format") && Iu(e.row_format, ["arrays", "objects"], "query.row_format"), Object.hasOwn(e, "timezone") && vd(e.timezone), e;
}
function vd(e) {
	sd(Nu(e, "timezone"), "timezone", 16384);
	try {
		new Intl.DateTimeFormat("en-US", { timeZone: e });
	} catch {
		throw new q("timezone", "unknown IANA timezone");
	}
	return e;
}
function yd(e) {
	if (sd(Nu(e, "request_id"), "request_id", 128), /[\r\n]/.test(e)) throw new q("request_id", "line breaks unavailable");
}
function bd(e, t, n = {}) {
	if (sd(Nu(e, "domain.fingerprint"), "domain.fingerprint"), !n.features) throw new q("features", "root feature context required");
	_d(t, n.features);
	let r = {
		format: "selecto.remote-query",
		format_version: 2,
		domain: { fingerprint: e },
		query: t
	};
	return n.requestId !== void 0 && (yd(n.requestId), r.request_id = n.requestId), cd(JSON.stringify(r)), r;
}
function xd(e, t) {
	let { value: n, numberTokens: r } = cd(e, { tokens: !0 }), i = [
		"format",
		"format_version",
		"query"
	];
	if (Object.hasOwn(n, "domain") && i.push("domain"), Object.hasOwn(n, "request_id") && i.push("request_id"), fd(n, i, "request"), n.format !== "selecto.remote-query") throw new q("request.format", "remote envelope required");
	if (Object.hasOwn(n, "domain")) fd(n.domain, ["fingerprint"], "request.domain"), sd(Nu(n.domain.fingerprint, "request.domain.fingerprint"), "request.domain.fingerprint");
	else if (n.format_version !== 1 || t.manifest?.query_capabilities?.optional_domain_pin !== !0) throw new q("request.domain", "domain pin required by this profile");
	if (n.request_id !== void 0 && yd(n.request_id), n.format_version === 2) {
		if (r.get("/format_version") !== "2" || !t.manifest?.profiles.includes("remote_query.v2")) throw new q("request.format_version", "root v2 unavailable or noninteger token");
		if (!t.features) throw new q("features", "root features unavailable");
		_d(n.query, t.features, { numberTokens: r });
	} else if (n.format_version === 1) ad(n.domain?.fingerprint, n.query, n.request_id);
	else throw new q("request.format_version", "unsupported protocol version");
	return {
		request: n,
		raw: e
	};
}
function Sd(e, t) {
	let { fingerprint: n, query: r, features: i } = t;
	td(e, n, r);
	let a = new Map(i.fields.map((e) => [e.path, e]));
	if (e.data.columns.length !== r.select.length) throw new q("response.columns", "selection width mismatch");
	if (e.data.columns.forEach((e, t) => {
		let n = a.get(r.select[t]);
		if (!n || e.id !== n.path || e.field !== n.path || e.label !== n.label || e.type !== n.type || e.nullable !== n.nullable || !(e.encoding === n.encoding || n.type === "integer" && n.encoding === "json" && e.encoding === "decimal-string")) throw new q("response.columns", "selection/type/codec binding mismatch");
	}), e.data.page.limit !== (r.limit ?? 100) || e.data.page.offset !== (r.offset ?? 0)) throw new q("response.page", "effective page mismatch");
	return e;
}
var Cd = {
	max_request_bytes: 1048576,
	max_header_ascii_bytes: 8192,
	max_context_token_utf8_bytes: 1024,
	max_field_id_path_label_utf8_bytes: 256,
	max_request_id_utf8_bytes: 128,
	default_parent_limit: 25,
	min_parent_limit: 1,
	max_parent_limit: 25,
	max_offset: 1e5,
	max_root_fields: 20,
	max_child_fields: 20,
	max_filters: 20,
	max_orders: 10,
	max_collections: 1,
	max_children_per_parent: 20,
	max_returned_children: 500,
	max_scalar_utf8_bytes: 16384,
	max_preaggregate_projected_json_bytes: 1048576,
	max_response_entity_bytes: 262144
}, wd = {
	row_formats: ["arrays", "objects"],
	complete_children: !0,
	root_filters: "flat-and",
	child_filtering: !1,
	child_ordering: "fixed-public-pk-asc",
	root_required_order: !1,
	root_boolean: !1,
	partial_children: !1
};
function Td(e, t, n = 1024) {
	if (sd(Nu(e, t), t, n), /[\r\n]/.test(e)) throw new q(t, "line breaks unavailable");
	return e;
}
function Ed(e, t, n = !1) {
	fd(e, n ? [
		"id",
		"path",
		"label",
		"type",
		"encoding",
		"nullable"
	] : [
		"id",
		"path",
		"label",
		"type",
		"encoding",
		"nullable",
		"operators"
	], t);
	for (let n of [
		"id",
		"path",
		"label"
	]) Td(e[n], `${t}.${n}`, 256);
	if (!(n ? /^[A-Za-z_][A-Za-z0-9_]*\.[A-Za-z_][A-Za-z0-9_]*$/ : /^[A-Za-z_][A-Za-z0-9_]*$/).test(e.path)) throw new q(t, "invalid public path");
	if (pd(e, t), !n) {
		let n = e.type === "boolean" ? [
			"eq",
			"ne",
			"is_null",
			"is_not_null"
		] : ld;
		if (!Array.isArray(e.operators) || e.operators.includes("on") && e.type !== "date" || new Set(e.operators).size !== e.operators.length || JSON.stringify(e.operators.filter((e) => e !== "on")) !== JSON.stringify(n)) throw new q(t, "unsupported operator inventory");
	}
}
function Dd(e, t) {
	if (fd(e, [
		"format",
		"format_version",
		"profile",
		"revision",
		"wire_profile",
		"request_format_version",
		"result",
		"domain",
		"root_primary_key",
		"root_fields",
		"collections",
		"defaults",
		"limits",
		"supports"
	], "nested.features"), zu(e, "selecto.nested-detail-features", "nested.features"), e.profile !== "canonical_nested_detail.v1" || e.wire_profile !== "remote_query.v1" || e.request_format_version !== 1) throw new q("nested.features", "unsupported selected profile");
	Td(e.revision, "nested.features.revision"), fd(e.domain, [
		"id",
		"fingerprint",
		"publication"
	], "nested.features.domain");
	for (let t of Object.keys(e.domain)) Td(e.domain[t], `nested.features.domain.${t}`);
	fd(e.result, ["format", "format_version"], "nested.features.result"), zu(e.result, "selecto.remote-query-result", "nested.features.result");
	for (let [t, n] of [["limits", Cd], ["supports", wd]]) {
		let r = t === "supports" && Object.hasOwn(e.supports, "optional_domain_pin") ? ["optional_domain_pin"] : [];
		fd(e[t], [...Object.keys(n), ...r], `nested.features.${t}`), r.length && Fu(e.supports.optional_domain_pin, "nested.features.supports.optional_domain_pin");
		for (let [r, i] of Object.entries(n)) if (Array.isArray(i) ? JSON.stringify(e[t][r]) !== JSON.stringify(i) : e[t][r] !== i) throw new q(`nested.features.${t}.${r}`, "unsupported bound/capability");
	}
	let n = Ru(e.root_fields, "nested.root_fields"), r = Ru(e.collections, "nested.collections");
	if (!n.length || n.length > 20 || r.length !== 1) throw new q("nested.features", "root/collection bounds");
	let i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = (e, t, n = !1) => {
		if (Ed(e, t, n), i.has(e.id) || a.has(e.path)) throw new q(t, "duplicate ID/path");
		i.add(e.id), a.add(e.path);
	};
	n.forEach((e, t) => o(e, `nested.root_fields.${t}`));
	let s = n.find((t) => t.path === e.root_primary_key);
	if (!s || s.type !== "integer" || s.nullable) throw new q("nested.root_primary_key", "published nonnull integer PK required");
	let c = r[0];
	fd(c, [
		"id",
		"path",
		"result_id",
		"label",
		"primary_key",
		"order_by",
		"fields",
		"default_select",
		"limit",
		"complete"
	], "nested.collection");
	for (let e of [
		"id",
		"path",
		"result_id",
		"label",
		"primary_key"
	]) Td(c[e], `nested.collection.${e}`, 256);
	if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(c.path) || c.result_id !== c.path || a.has(c.path) || i.has(c.id) || c.limit !== 20 || c.complete !== !0) throw new q("nested.collection", "invalid complete collection");
	i.add(c.id), a.add(c.path);
	let l = Ru(c.fields, "nested.collection.fields");
	if (!l.length || l.length > 20) throw new q("nested.collection.fields", "child field bound");
	l.forEach((e, t) => {
		if (o(e, `nested.collection.fields.${t}`, !0), e.path.split(".")[0] !== c.path) throw new q("nested.collection.fields", "foreign child scope");
	});
	let u = l.find((e) => e.path === c.primary_key), d = Ru(c.order_by, "nested.collection.order_by");
	if (d.length !== 1) throw new q("nested.collection.order_by", "one fixed child order required");
	if (fd(d[0], ["field", "direction"], "nested.collection.order_by.0"), !u || u.type !== "integer" || u.nullable || d[0].field !== c.primary_key || d[0].direction !== "asc") throw new q("nested.collection.primary_key", "published nonnull integer PK/fixed order required");
	let f = new Set(l.map((e) => e.path)), p = Ru(c.default_select, "nested.collection.default_select");
	if (!p.length || p.length > 20 || new Set(p).size !== p.length || p.some((e) => !f.has(e))) throw new q("nested.collection.default_select", "unpublished/duplicate default");
	if (fd(e.defaults, [
		"select",
		"limit",
		"offset",
		"row_format"
	], "nested.defaults"), e.defaults.limit !== 25 || e.defaults.offset !== 0 || e.defaults.row_format !== "arrays") throw new q("nested.defaults", "unsupported default page/format");
	if (Od(e.defaults.select, e), jd({
		profile: e.profile,
		fingerprint: e.domain.fingerprint,
		publication: e.domain.publication,
		revision: e.revision
	}), t) {
		let r = t.domain ?? (t.entry && {
			id: t.entry.id,
			publication: t.entry.publication,
			fingerprint: t.manifest?.domain.fingerprint
		});
		if (!r || [
			"id",
			"publication",
			"fingerprint"
		].some((t) => r[t] !== e.domain[t])) throw new q("nested.features.domain", "current publication mismatch");
		let i = t.manifest;
		if (!i || !i.profiles.includes("remote_query.v1") || i.domain.fingerprint !== e.domain.fingerprint) throw new q("nested.features", "manifest binding required");
		Vu(i), Hu(i, "getNestedDetailFeatures", "GET");
		let a = t.canonicalDomain;
		Uu(a, e.domain.fingerprint);
		let o = md(a), s = new Map(o.map((e) => [e.path, e]));
		for (let e of n) {
			let t = s.get(e.path);
			if (!t || [
				"type",
				"encoding",
				"nullable"
			].some((n) => t[n] !== e[n])) throw new q("nested.root_fields", "canonical path/type/codec mismatch");
		}
	}
	return e;
}
function Od(e, t) {
	Ru(e, "nested.select");
	let n = new Set(t.root_fields.map((e) => e.path)), r = new Set(t.collections[0].fields.map((e) => e.path)), i = /* @__PURE__ */ new Set(), a = null;
	for (let t of e) if (Array.isArray(t)) {
		if (a !== null || !t.length || t.length > 20 || new Set(t).size !== t.length || t.some((e) => !r.has(e))) throw new q("nested.select", "invalid child selection");
		a = t;
	} else {
		if (!n.has(t) || i.has(t)) throw new q("nested.select", "unpublished/duplicate root selection");
		i.add(t);
	}
	if (!i.size || i.size > 20 || a === null) throw new q("nested.select", "root and exactly one collection required");
	return a;
}
function kd(e) {
	return Dd(e), {
		profile: e.profile,
		fingerprint: e.domain.fingerprint,
		publication: e.domain.publication,
		revision: e.revision
	};
}
function Ad(e, t) {
	fd(e, [
		"profile",
		"fingerprint",
		"publication",
		"revision"
	], "nested.context");
	for (let t of Object.keys(e)) Td(e[t], `nested.context.${t}`);
	let n = kd(t);
	if (Object.keys(n).some((t) => e[t] !== n[t])) throw new q("nested.context", "stale nested detail context");
}
function jd(e) {
	if (fd(e, [
		"profile",
		"fingerprint",
		"publication",
		"revision"
	], "nested.context"), e.profile !== "canonical_nested_detail.v1") throw new q("nested.context", "unknown profile");
	for (let t of Object.keys(e)) Td(e[t], `nested.context.${t}`);
	let t = new TextEncoder().encode(JSON.stringify(e)), n = "";
	for (let e of t) n += String.fromCharCode(e);
	let r = btoa(n).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
	if (r.length > 8192) throw new q("nested.context", "header limit");
	return r;
}
function Md(e) {
	return typeof e == "string" && /^(?:0|[1-9]\d*|-[1-9]\d*)$/.test(e) && e.length <= 20 && BigInt(e) >= -9223372036854775808n && BigInt(e) <= 9223372036854775807n;
}
function Nd(e, t, n = "nested.scalar", r = {}) {
	if (pd(t, n), e === null) {
		if (r.author || !t.nullable) throw new q(n, "unexpected null");
		return e;
	}
	typeof e == "string" && sd(e, n, 16384);
	let i = !1;
	if (t.type === "integer") i = r.author ? Md(e) : t.encoding === "json" ? Number.isSafeInteger(e) : Md(e), typeof e == "number" && r.numberToken !== void 0 && !/^-?(?:0|[1-9]\d*)$/.test(r.numberToken) && (i = !1);
	else if (t.type === "decimal") {
		let t = r.author ? /^-?(?:0|[1-9]\d{0,31})(?:\.\d{1,6})?$/ : /^-?(?:0|[1-9]\d{0,31})\.\d{6}$/;
		i = typeof e == "string" && t.test(e);
	} else t.type === "boolean" ? i = typeof e == "boolean" : t.type === "date" ? i = typeof e == "string" && !e.startsWith("0000-") && Ju(e) : t.type === "string" && (i = typeof e == "string");
	if (!i) throw new q(n, `invalid nested ${t.type}/${t.encoding}`);
	return e;
}
function Pd(e, t, n = {}) {
	Dd(t), Lu(e, [
		"select",
		"filters",
		"order_by",
		"limit",
		"offset",
		"row_format",
		"timezone",
		"as_of"
	], "nested.query"), e.as_of !== void 0 && Qu(e.as_of), Od(e.select, t);
	let r = new Map(t.root_fields.map((e) => [e.path, e]));
	if (Object.hasOwn(e, "filters")) {
		let t = Ru(e.filters, "nested.filters");
		if (t.length > 20) throw new q("nested.filters", "filter bound");
		t.forEach((e, t) => {
			let i = ["is_null", "is_not_null"].includes(e?.op);
			fd(e, i ? ["field", "op"] : [
				"field",
				"op",
				"value"
			], `nested.filters.${t}`);
			let a = r.get(e.field);
			if (!a || !a.operators.includes(e.op)) throw new q("nested.filters", "unpublished field/operator");
			if (e.op === "on") Xu(e.value, a.type, `nested.filters.${t}.value`);
			else if (!i) {
				if (typeof e.value == "number") {
					if (!["integer", "decimal"].includes(a.type) || !Number.isSafeInteger(e.value)) throw new q("nested.filters", "unsafe/nonnumeric integer");
					let r = n.numberTokens?.get(`/query/filters/${t}/value`);
					if (r !== void 0 && !/^-?(?:0|[1-9]\d*)$/.test(r)) throw new q("nested.filters", "noninteger numeric token");
				} else Nd(e.value, a, `nested.filters.${t}.value`, { author: !0 });
			}
		});
	}
	if (Object.hasOwn(e, "order_by")) {
		let t = Ru(e.order_by, "nested.order_by"), n = /* @__PURE__ */ new Set();
		if (t.length > 10) throw new q("nested.order_by", "order bound");
		t.forEach((e) => {
			if (fd(e, ["field", "direction"], "nested.order"), !r.has(e.field) || n.has(e.field) || !["asc", "desc"].includes(e.direction)) throw new q("nested.order", "invalid/duplicate root order");
			n.add(e.field);
		});
	}
	for (let [t, r, i] of [[
		"limit",
		1,
		25
	], [
		"offset",
		0,
		1e5
	]]) if (Object.hasOwn(e, t)) {
		if (Pu(e[t], `nested.query.${t}`, r), e[t] > i) throw new q(t, "page bound");
		let a = n.numberTokens?.get(`/query/${t}`);
		if (a !== void 0 && !/^(?:0|[1-9]\d*)$/.test(a)) throw new q(t, "noninteger page token");
	}
	return Object.hasOwn(e, "row_format") && Iu(e.row_format, ["arrays", "objects"], "nested.row_format"), Object.hasOwn(e, "timezone") && vd(e.timezone), e;
}
function Fd(e) {
	if (Td(e, "nested.request_id", 128), /[\u0000-\u001f\u007f]/.test(e)) throw new q("nested.request_id", "control unavailable");
}
function Id(e, t, n = {}) {
	if (Ad(n.context, n.features), e !== n.context.fingerprint) throw new q("nested.fingerprint", "context/body mismatch");
	Pd(t, n.features);
	let r = {
		format: "selecto.remote-query",
		format_version: 1,
		...n.pinDomain === !1 && n.features.supports.optional_domain_pin === !0 ? {} : { domain: { fingerprint: e } },
		query: t
	};
	return n.requestId !== void 0 && (Fd(n.requestId), r.request_id = n.requestId), cd(JSON.stringify(r)), r;
}
function Ld(e, t) {
	let { value: n, numberTokens: r } = cd(e, {
		tokens: !0,
		maxBytes: 1048576
	}), i = [
		"format",
		"format_version",
		"query"
	];
	if (Object.hasOwn(n, "domain") && i.push("domain"), Object.hasOwn(n, "request_id") && i.push("request_id"), fd(n, i, "nested.request"), n.format !== "selecto.remote-query" || n.format_version !== 1 || r.get("/format_version") !== "1") throw new q("nested.request", "lexical version1 required");
	if (Ad(t.context, t.features), Object.hasOwn(n, "domain")) {
		if (fd(n.domain, ["fingerprint"], "nested.request.domain"), Nu(n.domain.fingerprint, "nested.request.domain.fingerprint"), n.domain.fingerprint !== t.context.fingerprint) throw new q("nested.request.domain", "stale context/body binding");
	} else if (t.features.supports.optional_domain_pin !== !0) throw new q("nested.request.domain", "domain pin required by this profile");
	return Object.hasOwn(n, "request_id") && Fd(n.request_id), Pd(n.query, t.features, { numberTokens: r }), {
		request: n,
		raw: e,
		numberTokens: r
	};
}
function Rd(e, t, n) {
	if (e === void 0) {
		if (n) throw new q("nested.meta", "context required");
		return;
	}
	if (Lu(e, [
		"selecto_nested_detail",
		"request_id",
		"as_of"
	], "nested.meta"), Object.hasOwn(e, "as_of") && Qu(e.as_of), Object.hasOwn(e, "request_id") && Fd(e.request_id), Object.hasOwn(e, "selecto_nested_detail")) {
		if (fd(e.selecto_nested_detail, [
			"profile",
			"fingerprint",
			"publication",
			"revision"
		], "nested.meta.context"), Object.keys(t).some((n) => e.selecto_nested_detail[n] !== t[n])) throw new q("nested.meta.context", "context drift");
	} else if (n) throw new q("nested.meta.context", "missing admitted context");
}
function zd(e, t, n) {
	if (fd(e, Object.hasOwn(e, "meta") ? [
		"ok",
		"error",
		"meta"
	] : ["ok", "error"], "nested.error"), Wu(e), fd(e.error, [
		"code",
		"message",
		"details"
	], "nested.error.error"), fd(e.error.details, [], "nested.error.details"), Iu(e.error.code, [
		"malformed_request",
		"operation_unsupported",
		"stale_domain_fingerprint",
		"stale_nested_detail_context",
		"invalid_query",
		"internal_failure",
		"authentication_required",
		"hidden_field",
		"unsupported_media_type",
		"unsupported_protocol_version",
		"missing_tenant_scope",
		"operation_forbidden"
	], "nested.error.code"), sd(e.error.message, "nested.error.message", 512), n !== {
		malformed_request: 400,
		operation_unsupported: 501,
		stale_domain_fingerprint: 409,
		stale_nested_detail_context: 409,
		invalid_query: 422,
		internal_failure: 500,
		authentication_required: 401,
		hidden_field: 403,
		unsupported_media_type: 415,
		unsupported_protocol_version: 400,
		missing_tenant_scope: 403,
		operation_forbidden: 403
	}[e.error.code]) throw new q("nested.error.status", "code/status mismatch");
	Rd(e.meta, t, !1);
}
function Bd(e, { query: t, features: n, context: r, numberTokens: i, pinDomain: a = !0 } = {}) {
	if (Pd(t, n), Ad(r, n), fd(e, [
		"ok",
		"data",
		"meta"
	], "nested.response"), e.ok !== !0) throw new q("nested.response", "success required");
	Rd(e.meta, r, !0);
	let o = e.data;
	if (fd(o, [
		"format",
		"format_version",
		"domain",
		"columns",
		"rows",
		"row_count",
		"page",
		"row_format",
		"subtables"
	], "nested.data"), zu(o, "selecto.remote-query-result", "nested.data"), fd(o.domain, ["fingerprint"], "nested.data.domain"), Nu(o.domain.fingerprint, "nested.data.domain.fingerprint"), a && o.domain.fingerprint !== r.fingerprint) throw new q("nested.data.domain", "fingerprint drift");
	let s = (e) => {
		let t = i?.get(e);
		if (t !== void 0 && !/^(?:0|[1-9]\d*)$/.test(t)) throw new q(e, "lexical integer required");
	};
	for (let e of [
		"/data/format_version",
		"/data/row_count",
		"/data/page/limit",
		"/data/page/offset",
		"/data/subtables/" + n.collections[0].result_id + "/limit"
	]) s(e);
	let c = n.collections[0], l = Od(t.select, n), u = new Map(n.root_fields.map((e) => [e.path, e])), d = Ru(o.columns, "nested.columns");
	if (d.length !== t.select.length) throw new q("nested.columns", "selection width");
	let f = l.map((e) => c.fields.find((t) => t.path === e));
	d.forEach((e, n) => {
		fd(e, [
			"id",
			"field",
			"label",
			"type",
			"encoding",
			"nullable"
		], `nested.columns.${n}`);
		let r = Array.isArray(t.select[n]) ? {
			path: c.result_id,
			label: c.label,
			type: "json",
			encoding: "json",
			nullable: !1
		} : u.get(t.select[n]);
		if (e.id !== r.path || e.field !== r.path || [
			"label",
			"type",
			"encoding",
			"nullable"
		].some((t) => e[t] !== r[t])) throw new q("nested.columns", "descriptor binding drift");
	}), fd(o.subtables, [c.result_id], "nested.subtables");
	let p = o.subtables[c.result_id];
	if (fd(p, [
		"columns",
		"limit",
		"complete"
	], "nested.subtable"), JSON.stringify(p.columns) !== JSON.stringify(l) || p.limit !== 20 || p.complete !== !0) throw new q("nested.subtable", "selection/completeness drift");
	if (o.row_format !== (t.row_format ?? "arrays")) throw new q("nested.row_format", "request mismatch");
	let m = Ru(o.rows, "nested.rows");
	if (Pu(o.row_count, "nested.row_count"), o.row_count !== m.length) throw new q("nested.row_count", "row count mismatch");
	if (fd(o.page, [
		"limit",
		"offset",
		"has_more"
	], "nested.page"), Pu(o.page.limit, "nested.page.limit", 1), Pu(o.page.offset, "nested.page.offset"), Fu(o.page.has_more, "nested.page.has_more"), o.page.limit !== (t.limit ?? 25) || o.page.offset !== (t.offset ?? 0) || m.length > o.page.limit || m.length > 25) throw new q("nested.page", "request/page mismatch");
	let h = (e, t, n) => {
		if (o.row_format === "arrays") {
			if (!Array.isArray(e) || e.length !== t.length) throw new q(n, "row width");
		} else fd(e, t.map((e) => e.path), n);
	}, g = 0;
	return m.forEach((e, n) => {
		h(e, d.map((e) => ({ path: e.id })), `nested.rows.${n}`), d.forEach((r, a) => {
			let s = o.row_format === "arrays" ? e[a] : e[r.id], c = `/data/rows/${n}/${o.row_format === "arrays" ? a : r.id}`;
			if (Array.isArray(t.select[a])) {
				let e = Ru(s, "nested.children");
				if (e.length > 20 || (g += e.length) > 500) throw new q("nested.children", "complete child bound");
				e.forEach((e, t) => {
					h(e, f, `nested.children.${t}`), f.forEach((n, r) => Nd(o.row_format === "arrays" ? e[r] : e[n.path], n, `nested.children.${t}.${n.path}`, { numberToken: i?.get(`${c}/${t}/${o.row_format === "arrays" ? r : n.path}`) }));
				});
			} else Nd(s, u.get(r.field), `nested.rows.${n}.${r.id}`, { numberToken: i?.get(c) });
		});
	}), e;
}
var Vd = "remote_query.explorer.v1", Hd = Object.freeze({
	csv: "text/csv",
	tsv: "text/tab-separated-values",
	json: "application/json",
	xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
}), Ud = Object.freeze([
	"integer",
	"decimal",
	"string",
	"boolean",
	"date",
	"naive_datetime",
	"utc_datetime"
]), Wd = Object.freeze([
	"day",
	"day_hour",
	"week",
	"month",
	"quarter",
	"year",
	"month_of_year",
	"day_of_month",
	"day_of_week",
	"hour"
]), Gd = Object.freeze([
	"count",
	"count_distinct",
	"sum",
	"avg",
	"min",
	"max",
	"true_count",
	"false_count",
	"true_percentage",
	"bucket_count"
]), Kd = [
	"eq",
	"ne",
	"gt",
	"gte",
	"lt",
	"lte",
	"between",
	"in",
	"not_in",
	"is_null",
	"not_null",
	"starts_with",
	"starts_with_ci",
	"text_contains",
	"text_contains_ci",
	"ends_with",
	"ends_with_ci",
	"date_shortcut",
	"on"
], qd = [
	"numeric",
	"year",
	"elapsed_days",
	"relative_days"
], Jd = [
	"detail",
	"aggregate",
	"graph",
	"rollup",
	"grid",
	"nested",
	"recursive_filters",
	"group_formats",
	"buckets",
	"boolean_aggregates",
	"count_exact",
	"text_ops",
	"date_shortcuts"
], Yd = [
	"max_limit",
	"max_offset",
	"max_select",
	"max_filters",
	"max_filter_depth",
	"max_filter_values",
	"max_orders",
	"max_group_by",
	"max_aggregates",
	"max_groups",
	"max_result_cells",
	"max_buckets",
	"max_export_rows"
];
function Xd(e, t, n) {
	if (Ru(e, t).forEach((e, r) => {
		if (Nu(e, `${t}.${r}`), n && !n.includes(e)) throw new q(`${t}.${r}`, `unknown value ${JSON.stringify(e)}`);
	}), new Set(e).size !== e.length) throw new q(t, "duplicate entries");
	return e;
}
function Zd(e, t = {}) {
	if (zu(e, "selecto.explorer-features", "features"), e.profile !== "remote_query.explorer.v1") throw new q("features.profile", `expected ${Vd}`);
	sd(Nu(e.revision, "features.revision"), "features.revision", 128), J(e.domain, "features.domain");
	for (let t of [
		"id",
		"fingerprint",
		"publication"
	]) Nu(e.domain[t], `features.domain.${t}`);
	if (t.manifest && t.manifest.domain.fingerprint !== e.domain.fingerprint) throw new q("features.domain.fingerprint", "differs from manifest fingerprint");
	if (t.entry && (t.entry.id !== e.domain.id || t.entry.publication !== e.domain.publication)) throw new q("features.domain", "differs from catalog publication");
	let n = J(e.supports, "features.supports");
	for (let e of Jd) Fu(n[e], `features.supports.${e}`);
	Iu(n.timezones, ["utc", "iana"], "features.supports.timezones"), Xd(n.export, "features.supports.export", Object.keys(Hd));
	let r = J(e.limits, "features.limits");
	for (let e of Yd) Pu(r[e], `features.limits.${e}`);
	n.count_exact && Pu(r.max_count_rows, "features.limits.max_count_rows");
	let i = Ru(e.collections, "features.collections"), a = /* @__PURE__ */ new Set();
	i.forEach((e, t) => {
		let n = `features.collections.${t}`;
		J(e, n);
		for (let t of [
			"id",
			"path",
			"label"
		]) Nu(e[t], `${n}.${t}`);
		if (Pu(e.limit, `${n}.limit`), a.has(e.id)) throw new q(n, "duplicate collection id");
		a.add(e.id);
	});
	let o = Ru(e.fields, "features.fields");
	if (!o.length) throw new q("features.fields", "expected published fields");
	let s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set();
	o.forEach((e, t) => {
		let n = `features.fields.${t}`;
		J(e, n);
		for (let t of [
			"id",
			"path",
			"label"
		]) Nu(e[t], `${n}.${t}`);
		Iu(e.type, Ud, `${n}.type`), Iu(e.encoding, [
			"json",
			"string",
			"decimal-string"
		], `${n}.encoding`);
		for (let t of [
			"nullable",
			"selectable",
			"sortable",
			"filterable",
			"groupable"
		]) Fu(e[t], `${n}.${t}`);
		if (Xd(e.operators, `${n}.operators`, Kd), e.operators.includes("on") && !Yu.has(e.type)) throw new q(n, "on requires a temporal field");
		if (Xd(e.aggregates, `${n}.aggregates`, Gd), Xd(e.group_formats, `${n}.group_formats`, Wd), Xd(e.buckets, `${n}.buckets`, qd), Xd(e.date_shortcuts, `${n}.date_shortcuts`), e.collection !== null && !a.has(e.collection)) throw new q(`${n}.collection`, "unknown collection");
		if (e.collection !== null && (e.operators.length || e.sortable || e.groupable || e.aggregates.length)) throw new q(n, "to-many fields are selectable only inside a collection");
		if (s.has(e.id) || c.has(e.path)) throw new q(n, "duplicate field id or path");
		s.add(e.id), c.add(e.path);
	}), J(e.query_library, "features.query_library"), e.query_library.segments !== void 0 && Ru(e.query_library.segments, "features.query_library.segments").forEach((e, t) => {
		J(e, `features.query_library.segments.${t}`), Nu(e.name, `features.query_library.segments.${t}.name`), Ru(e.parameters ?? [], `features.query_library.segments.${t}.parameters`).forEach((e, n) => {
			J(e, `features.query_library.segments.${t}.parameters.${n}`), Nu(e.name, `features.query_library.segments.${t}.parameters.${n}.name`);
		});
	}), J(e.services, "features.services");
	for (let [t, n] of Object.entries(e.services)) J(n, `features.services.${t}`), Mu(n.path);
	return e.default !== void 0 && J(e.default, "features.default"), e.links !== void 0 && J(e.links, "features.links"), e;
}
function Qd(e, t, n) {
	if (J(e, "features"), J(e.domain, "features.domain"), Nu(e.domain.fingerprint, "domain.fingerprint"), Lu(t, [
		"select",
		"filters",
		"group_by",
		"order_by",
		"segments",
		"parameters",
		"limit",
		"offset",
		"timezone",
		"row_format",
		"rollup",
		"complete",
		"count",
		"export",
		"as_of"
	], "query"), !Ru(t.select, "query.select").length) throw new q("query.select", "selection cannot be empty");
	t.limit !== void 0 && Pu(t.limit, "query.limit"), t.offset !== void 0 && Pu(t.offset, "query.offset"), t.row_format !== void 0 && Iu(t.row_format, ["arrays", "objects"], "query.row_format"), t.as_of !== void 0 && Qu(t.as_of), t.count !== void 0 && Iu(t.count, ["none", "exact"], "query.count");
	for (let e of ["rollup", "complete"]) t[e] !== void 0 && Fu(t[e], `query.${e}`);
	if (t.timezone !== void 0 && vd(t.timezone), Zu(t.filters, e.fields), !$u(t)) throw new q("query", "must contain finite JSON values");
	let r = {
		format: "selecto.explorer-query",
		format_version: 1,
		domain: { fingerprint: e.domain.fingerprint },
		features: { revision: e.revision },
		query: t
	};
	if (n !== void 0) {
		if (sd(Nu(n, "request_id"), "request_id", 128), n.length > 128) throw new q("request_id", "too long");
		r.request_id = n;
	}
	return r;
}
var $d = [...Ud, "collection"];
function ef(e, t, n) {
	if (e === null) {
		if (!t.nullable) throw new q(n, "null in non-nullable column");
		return;
	}
	let r;
	if (r = t.encoding === "decimal-string" ? typeof e == "string" && (t.type === "integer" ? /^-?(0|[1-9]\d*)$/ : /^-?(0|[1-9]\d*)(\.\d+)?$/).test(e) : t.type === "integer" ? Number.isSafeInteger(e) : t.type === "decimal" ? typeof e == "number" && Number.isFinite(e) : t.type === "boolean" ? typeof e == "boolean" : t.type === "date" ? typeof e == "string" && Ju(e) : t.type === "naive_datetime" ? typeof e == "string" && /^\d{4}-\d{2}-\d{2}[T ](?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?$/.test(e) && Ju(e.slice(0, 10)) : t.type === "utc_datetime" ? typeof e == "string" && /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(e) && Ju(e.slice(0, 10)) : typeof e == "string", !r) throw new q(n, `invalid ${t.type}/${t.encoding} value`);
}
function tf(e, { features: t, query: n = {}, requestId: r } = {}) {
	if (J(e, "response"), e.ok !== !0) throw new q("response.ok", "expected true");
	let i = J(e.data, "response.data");
	if (zu(i, "selecto.explorer-query-result", "response.data"), J(i.domain, "response.data.domain").fingerprint !== t.domain.fingerprint) throw new q("response.data.domain", "Domain fingerprint drift");
	if (J(i.features, "response.data.features").revision !== t.revision) throw new q("response.data.features", "explorer features revision drift");
	let a = Ru(i.columns, "response.data.columns"), o = /* @__PURE__ */ new Set();
	a.forEach((e, t) => {
		let n = `columns.${t}`;
		if (J(e, n), Nu(e.id, `${n}.id`), Nu(e.label, `${n}.label`), Iu(e.type, $d, `${n}.type`), Iu(e.encoding, [
			"json",
			"string",
			"decimal-string"
		], `${n}.encoding`), Fu(e.nullable, `${n}.nullable`), Iu(e.role, [
			"field",
			"group",
			"aggregate"
		], `${n}.role`), e.role === "aggregate" && Iu(e.aggregate, Gd, `${n}.aggregate`), o.has(e.id)) throw new q("columns", "duplicate column id");
		o.add(e.id);
	});
	let s = i.subtables === void 0 ? {} : J(i.subtables, "response.data.subtables");
	for (let e of a) if (e.type === "collection") {
		let t = J(s[e.id], `subtables.${e.id}`);
		if (Xd(t.columns, `subtables.${e.id}.columns`), Pu(t.limit, `subtables.${e.id}.limit`), t.complete !== !0) throw new q(`subtables.${e.id}.complete`, "collections are complete");
	}
	let c = i.row_format ?? "arrays";
	if (Iu(c, ["arrays", "objects"], "response.data.row_format"), c !== (n.row_format ?? "arrays")) throw new q("response.data.row_format", "does not match request");
	let l = Ru(i.rows, "response.data.rows"), u = (e, t, n) => c === "arrays" ? e[n] : e[t.id];
	if (l.forEach((e, t) => {
		if (c === "arrays") {
			if (!Array.isArray(e) || e.length !== a.length) throw new q(`rows.${t}`, "row width differs from columns");
		} else if (J(e, `rows.${t}`), Object.keys(e).length !== o.size || Object.keys(e).some((e) => !o.has(e))) throw new q(`rows.${t}`, "row keys differ from columns");
		a.forEach((n, r) => {
			let i = u(e, n, r);
			if (n.type !== "collection") {
				ef(i, n, `rows.${t}.${n.id}`);
				return;
			}
			Ru(i, `rows.${t}.${n.id}`).forEach((e, r) => {
				let i = s[n.id].columns.length;
				if (Array.isArray(e) ? e.length !== i : Object.keys(J(e, `rows.${t}.${n.id}.${r}`)).length !== i) throw new q(`rows.${t}.${n.id}.${r}`, "child width differs from subtable columns");
			});
		});
	}), Pu(i.row_count, "response.data.row_count") !== l.length) throw new q("row_count", "differs from returned rows");
	if (J(i.page, "response.data.page"), Pu(i.page.limit, "page.limit"), Pu(i.page.offset, "page.offset"), Fu(i.page.has_more, "page.has_more"), !n.export && (l.length > i.page.limit || n.limit !== void 0 && n.limit !== i.page.limit || (n.offset ?? 0) !== i.page.offset)) throw new q("page", "does not match requested page");
	if (n.complete === !0 && (i.complete !== !0 || i.page.has_more)) throw new q("response.data.complete", "a complete result never has more rows");
	if (i.total_count !== void 0 && Pu(i.total_count, "response.data.total_count"), n.count === "exact" && i.total_count === void 0) throw new q("response.data.total_count", "exact count requested");
	if (Array.isArray(n.group_by) && n.group_by.length > 0) {
		let e = Ru(i.row_meta, "response.data.row_meta");
		if (e.length !== l.length) throw new q("row_meta", "one entry per row required");
		e.forEach((e, t) => {
			if (J(e, `row_meta.${t}`), Pu(e.level, `row_meta.${t}.level`), Iu(e.kind, [
				"detail",
				"subtotal",
				"total"
			], `row_meta.${t}.kind`), e.drilldown === null) return;
			if (J(e.drilldown, `row_meta.${t}.drilldown`), !o.has(e.drilldown.column)) throw new q(`row_meta.${t}.drilldown.column`, "unknown column");
			let n = Ru(e.drilldown.filters, `row_meta.${t}.drilldown.filters`);
			if (!n.length) throw new q(`row_meta.${t}.drilldown.filters`, "expected leaves");
			n.forEach((e, n) => {
				let r = `row_meta.${t}.drilldown.filters.${n}`;
				Lu(e, [
					"field",
					"op",
					"value",
					"format"
				], r), Nu(e.field, `${r}.field`), Iu(e.op, ["eq", "is_null"], `${r}.op`), e.format !== void 0 && Iu(e.format, Wd, `${r}.format`);
			});
		});
	} else if (i.row_meta !== void 0) throw new q("row_meta", "present only with group_by");
	if (e.meta !== void 0 && (J(e.meta, "response.meta"), r !== void 0 && e.meta.request_id !== void 0 && e.meta.request_id !== r)) throw new q("response.meta.request_id", "request ID echo mismatch");
	return e;
}
//#endregion
//#region node_modules/@selecto/explorer-client/dist/index.js
var nf = {
	equals: "eq",
	not_equals: "ne",
	greater_than: "gt",
	greater_than_or_equal: "gte",
	less_than: "lt",
	less_than_or_equal: "lte",
	is_null: "is_null",
	is_not_null: "is_not_null",
	on: "on",
	between: "between",
	in: "in",
	not_in: "not_in"
}, rf = Object.fromEntries(Object.entries(nf).map(([e, t]) => [t, e])), { record: af, nonEmptyString: of, integer: sf, keys: cf, safePath: lf, CanonicalWireError: uf } = Du, df = class extends Error {
	constructor(e, t, n = "operation_unsupported") {
		super(`${e}: ${t}`), this.name = "ExplorerIntentError", this.path = e, this.code = n, this.details = { path: e };
	}
};
function Y(e, t, n) {
	throw new df(e, t, n);
}
function ff(e, t) {
	return e instanceof df || e instanceof uf ? ju(e, t) : e;
}
function pf(e, t, n, r) {
	throw ju(new df(e, t, n), r);
}
function mf(e) {
	return String(e).replaceAll("_", " ").split(/\s+/u).filter(Boolean).map((e) => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()).join(" ");
}
function hf(e) {
	return typeof e.label == "string" && e.label.trim() && e.label !== e.path && e.label !== e.id ? e.label : String(e.path ?? e.id).split(".").map(mf).join(" ");
}
function gf(e) {
	let t = e?.metadata?.canonical?.unsupported;
	return Array.isArray(t) ? t.filter((e) => e && typeof e.id == "string" && typeof e.label == "string" && typeof e.reason == "string") : [];
}
function _f(e, t) {
	return !gf(e).some((e) => e.id === t);
}
function vf(e, t) {
	if (e?.metadata?.canonical?.transport !== "canonical") return t;
	let n = (t, n) => {
		let r = gf(e).find((e) => e.id === t);
		r && Y(n, `${r.label} is not available: ${r.reason}`);
	};
	n(`view.${t.view}`, "request.view");
	let r = t.state ?? {};
	r.preventDenormalization === !1 && n("detail.denormalization", "request.state.preventDenormalization");
	for (let [e, t] of (r.aggregates ?? []).entries()) t.ignoreNulls === !0 && n("aggregate.nulls_zero", `request.state.aggregates.${e}.ignoreNulls`);
	r.graph?.measures?.length && n("graph.series_planning", "request.state.graph.measures"), r.columns?.length && n("columns.occurrences", "request.state.columns"), r.aggregateGrid && n("view.aggregate_grid", "request.state.aggregateGrid"), t.view === "aggregate" && r.rollup === !0 && n("aggregate.rollup", "request.state.rollup"), r.rowClickAction && r.rowClickAction !== "__default_modal__" && n("service.actions", "request.state.rowClickAction");
	let i = (e, t, r = 0) => {
		(r || e?.conjunction === "or") && n("filters.groups", t);
		for (let [a, o] of (e?.items ?? []).entries()) o.items ? i(o, `${t}.items.${a}`, r + 1) : n(`operator.${o.operator}`, `${t}.items.${a}.operator`);
	};
	i(t.filters, "request.filters");
	for (let [e, t] of Object.entries(r.groupConfigs ?? {})) t.groupFormat === "text_prefix" && n("group.text_prefix", `request.state.groupConfigs.${e}`), t.groupFormat && n(t.groupFormat.includes("bucket") ? "group.buckets" : "group.formats", `request.state.groupConfigs.${e}`);
	for (let [e, t] of (r.graph?.measures ?? []).entries()) t.transform && t.transform.type !== "none" && n("graph.series_planning", `request.state.graph.measures.${e}.transform`);
	return t;
}
function yf(e) {
	return e == null || e === !1 || Array.isArray(e) && !e.length || typeof e == "object" && !Object.keys(e).length;
}
function bf(e, t, n, r) {
	if (af(e, "metadata"), e.format !== "selecto.explorer-metadata" || e.format_version !== 1) throw new uf("metadata", "expected selecto.explorer-metadata version 1");
	if (af(e.domain, "metadata.domain"), of(e.domain.id, "metadata.domain.id"), of(e.domain.fingerprint, "metadata.domain.fingerprint"), of(e.domain.publication, "metadata.domain.publication"), t && t.domain.fingerprint !== e.domain.fingerprint) throw new uf("metadata.domain.fingerprint", "differs from manifest fingerprint");
	if (n && (n.id !== e.domain.id || n.publication !== e.domain.publication)) throw new uf("metadata.domain", "differs from catalog publication");
	if (of(e.label, "metadata.label"), !Array.isArray(e.fields) || !e.fields.length) throw new uf("metadata.fields", "expected non-empty fields");
	let i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
	if (e.fields.forEach((e, t) => {
		if (qu(e, `metadata.fields.${t}`), of(e.path, `metadata.fields.${t}.path`), r && (!r.source.fields.includes(e.path) || !Object.hasOwn(r.source.columns, e.path))) throw new uf(`metadata.fields.${t}.path`, "field absent from canonical publication");
		if (i.has(e.id) || a.has(e.path)) throw new uf("metadata.fields", "duplicate field id or path");
		i.add(e.id), a.add(e.path);
	}), !Array.isArray(e.default_select) || e.default_select.some((e) => !i.has(e)) || new Set(e.default_select).size !== e.default_select.length) throw new uf("metadata.default_select", "expected unique published field IDs");
	if (af(e.query, "metadata.query"), e.query.profile !== "remote_query.v1") throw new uf("metadata.query.profile", "requires remote_query.v1");
	if (!Array.isArray(e.query.operators) || e.query.operators.some((e) => typeof e != "string")) throw new uf("metadata.query.operators", "expected operator IDs");
	af(e.query.supports, "metadata.query.supports");
	for (let t of [
		"detail",
		"nested",
		"recursive_filters",
		"aggregates"
	]) if (typeof e.query.supports[t] != "boolean") throw new uf(`metadata.query.supports.${t}`, "expected boolean");
	if (!e.query.supports.detail) throw new uf("metadata.query.supports.detail", "Detail profile unavailable");
	if (af(e.query.limits, "metadata.query.limits"), sf(e.query.limits.max_limit, "metadata.query.limits.max_limit", 1), sf(e.query.limits.max_offset, "metadata.query.limits.max_offset"), sf(e.query.limits.max_filters, "metadata.query.limits.max_filters"), af(e.services, "metadata.services"), e.links !== void 0 && (af(e.links, "metadata.links"), e.links.api_console !== void 0 && (of(e.links.api_console, "metadata.links.api_console"), lf(e.links.api_console.split("?")[0]), e.links.api_console.includes("#")))) throw new uf("metadata.links.api_console", "fragments are reserved for request handoff");
	return e;
}
function xf(e) {
	return bf(e), {
		schema: "selecto.spa.domain-descriptor/v1",
		schemaVersion: 1,
		id: e.domain.id,
		name: e.label,
		source: e.label,
		capabilities: ["detail"],
		protocolFeatures: e.links?.api_console ? ["api_console"] : [],
		fields: e.fields.map((t) => ({
			id: t.id,
			label: hf(t),
			...t.description ? { metadata: { description: t.description } } : {},
			type: t.type === "string" || t.type === "binary" ? "text" : t.type,
			encoding: t.encoding,
			selectable: !0,
			sortable: !0,
			groupable: !1,
			aggregatable: !1,
			filterOperators: e.query.operators.filter((e) => e !== "on" || [
				"date",
				"datetime",
				"naive_datetime",
				"utc_datetime",
				"epoch_datetime"
			].includes(t.type)).map((e) => rf[e]).filter(Boolean)
		})),
		views: [{
			id: "detail",
			kind: "detail",
			label: "Detail"
		}],
		defaults: {
			selected: e.default_select.slice(),
			orderBy: [],
			groupBy: [],
			aggregates: [],
			rollup: !0,
			preventDenormalization: !0
		},
		release: {
			schema: "selecto.domain-publication/v1",
			id: e.domain.publication,
			version: e.domain.fingerprint,
			fingerprint: e.domain.fingerprint,
			status: "published"
		},
		...e.links?.api_console ? { artifacts: { apiConsole: e.links.api_console } } : {},
		metadata: { canonical: {
			transport: "canonical",
			profile: e.query.profile,
			fingerprint: e.domain.fingerprint,
			publication: e.domain.publication,
			supports: { ...e.query.supports },
			limits: { ...e.query.limits },
			services: { ...e.services ?? {} },
			unsupported: Sf(e)
		} }
	};
}
function Sf(e) {
	let t = e.query.supports, n = new Set(e.query.operators), r = "requires the remote_query.explorer.v1 profile", i = [
		{
			id: "view.aggregate",
			label: "Aggregate view",
			reason: r
		},
		{
			id: "view.graph",
			label: "Graph view",
			reason: r
		},
		{
			id: "view.aggregate_grid",
			label: "Aggregate grid",
			reason: r
		}
	];
	t.recursive_filters || i.push({
		id: "filters.groups",
		label: "OR and nested filter groups",
		reason: "this publication accepts flat AND filters only"
	}), i.push({
		id: "detail.denormalization",
		label: "Denormalized to-many rows",
		reason: "canonical detail keeps parent rows separate"
	}), i.push({
		id: "fields.joined",
		label: "Joined fields",
		reason: "explorer metadata v1 publishes root fields only"
	}), t.nested || i.push({
		id: "fields.collections",
		label: "Nested collection columns",
		reason: r
	}), i.push({
		id: "columns.occurrences",
		label: "Repeated columns",
		reason: r
	});
	for (let [e, t] of [
		["on", "on"],
		["between", "between"],
		["in", "in"],
		["not_in", "not_in"],
		["contains", "text_contains"],
		["contains_ci", "text_contains_ci"],
		["starts_with", "starts_with"],
		["starts_with_ci", "starts_with_ci"],
		["ends_with", "ends_with"],
		["ends_with_ci", "ends_with_ci"],
		["date_shortcut", "date_shortcut"]
	]) (!n.has(t) || !nf[e]) && i.push({
		id: `operator.${e}`,
		label: `Filter operator ${e.replaceAll("_", " ")}`,
		reason: "not advertised by this publication"
	});
	i.push({
		id: "page.total_rows",
		label: "Total row count",
		reason: "no implicit count; paging uses has_more"
	});
	for (let [t, n] of [
		["saved_views", "Saved views"],
		["export", "Export"],
		["actions", "Actions"],
		["canned_pages", "Canned pages"],
		["record_editors", "Record editors"],
		["row_refresh", "Row refresh"],
		["diagnostics", "SQL debug"],
		["localization", "Localized descriptors"]
	]) Object.hasOwn(e.services ?? {}, t) || i.push({
		id: `service.${t}`,
		label: n,
		reason: "host service not advertised"
	});
	return i;
}
function Cf(e, t) {
	bf(t), cf(e, [
		"schema",
		"domainId",
		"view",
		"state",
		"filters",
		"page",
		"presentation",
		"publication",
		"exportShape"
	], "request"), vf(xf(t), e), e.schema !== "selecto.spa.query-request/v1" && Y("request.schema", "unknown SPA request version", "invalid_query"), e.domainId !== t.domain.id && Y("request.domainId", "does not match publication", "invalid_query"), e.view !== "detail" && Y("request.view", "only Detail is supported"), e.publication !== void 0 && (cf(e.publication, ["fingerprint", "publication"], "request.publication"), (e.publication.fingerprint !== t.domain.fingerprint || e.publication.publication !== void 0 && e.publication.publication !== t.domain.publication) && Y("request.publication", "publication changed; reload the domain", "stale_domain_fingerprint")), e.exportShape !== void 0 && Y("request.exportShape", "export is not available");
	let n = af(e.state, "request.state");
	cf(n, [
		"selected",
		"preventDenormalization",
		"rowClickAction",
		"fieldConfigs",
		"orderBy",
		"groupBy",
		"groupConfigs",
		"rollup",
		"aggregateGrid",
		"aggregateGridColorize",
		"aggregateGridColorScale",
		"columns",
		"aggregates",
		"graph",
		"queryLibrary"
	], "request.state");
	for (let e of [
		"groupBy",
		"aggregates",
		"graph",
		"queryLibrary",
		"aggregateGrid",
		"aggregateGridColorize",
		"aggregateGridColorScale"
	]) yf(n[e]) || Y(`request.state.${e}`, "requires a richer profile");
	n.preventDenormalization !== void 0 && n.preventDenormalization !== !0 && Y("request.state.preventDenormalization", "denormalization is unavailable"), n.rowClickAction && n.rowClickAction !== "__default_modal__" && Y("request.state.rowClickAction", "configured row actions are unavailable"), n.columns !== void 0 && !yf(n.columns) && Y("request.state.columns", "repeated/formatted columns require a richer profile");
	for (let e of ["fieldConfigs", "groupConfigs"]) if (n[e] !== void 0) for (let [t, r] of Object.entries(af(n[e], `request.state.${e}`))) {
		let n = Object.keys(af(r, `request.state.${e}.${t}`)).filter((e) => !["alias", "format"].includes(e));
		n.length && Y(`request.state.${e}.${t}`, `unsupported members: ${n.join(", ")}; they change query semantics and require a richer profile`), r.alias !== void 0 && typeof r.alias != "string" && Y(`request.state.${e}.${t}.alias`, "expected text", "invalid_query"), r.format !== void 0 && typeof r.format != "string" && Y(`request.state.${e}.${t}.format`, "expected a display format", "invalid_query");
	}
	let r = new Map(t.fields.map((e) => [e.id, e]));
	function i(e, t) {
		let n = r.get(e);
		return n || Y(t, `unresolved field ${JSON.stringify(e)}`, "invalid_field"), n;
	}
	(!Array.isArray(n.selected) || !n.selected.length || new Set(n.selected).size !== n.selected.length) && Y("request.state.selected", "expected unique non-empty fields", "invalid_query");
	let a = { select: n.selected.map((e) => i(e, "request.state.selected").path) }, o = af(e.filters, "request.filters");
	return cf(o, ["conjunction", "items"], "request.filters"), (o.conjunction !== "and" || !Array.isArray(o.items)) && Y("request.filters", "only flat AND filters are supported"), o.items.length > t.query.limits.max_filters && Y("request.filters", "exceeds advertised filter limit", "invalid_query"), a.filters = o.items.map((e, n) => {
		let r = `request.filters.items.${n}`;
		(e?.items !== void 0 || e?.conjunction !== void 0) && Y(r, "recursive filters require a richer profile"), cf(e, [
			"id",
			"field",
			"operator",
			"value",
			"valueTo",
			"promoted",
			"groupConfig"
		], r), yf(e.groupConfig) || Y(r, "grouping semantics require a richer profile");
		let a = nf[e.operator];
		(!a || !t.query.operators.includes(a)) && Y(`${r}.operator`, "operator not supported by this profile"), e.valueTo !== void 0 && a !== "between" && Y(`${r}.valueTo`, "only between carries an end value", "invalid_query");
		let o = {
			field: i(e.field, `${r}.field`).path,
			op: a
		};
		return a === "on" ? o.value = Xu(e.value, i(e.field, `${r}.field`).type, `${r}.value`) : a === "between" ? ((!Object.hasOwn(e, "value") || !Object.hasOwn(e, "valueTo")) && Y(r, "between requires value and valueTo", "invalid_query"), o.value = e.value, o.end = e.valueTo) : a === "in" || a === "not_in" ? ((!Array.isArray(e.value) || !e.value.length) && Y(`${r}.value`, "a non-empty list is required", "invalid_query"), o.value = e.value) : ["is_null", "is_not_null"].includes(a) ? e.value !== void 0 && e.value !== null && e.value !== "" && Y(`${r}.value`, "null test cannot carry a value", "invalid_query") : (Object.hasOwn(e, "value") || Y(`${r}.value`, "a value is required", "invalid_query"), o.value = e.value), o;
	}), Array.isArray(n.orderBy) || Y("request.state.orderBy", "expected an array", "invalid_query"), a.order_by = n.orderBy.map((e, t) => (cf(e, ["field", "direction"], `request.state.orderBy.${t}`), ["asc", "desc"].includes(e.direction) || Y("request.state.orderBy", "invalid direction", "invalid_query"), {
		field: i(e.field, "request.state.orderBy").path,
		direction: e.direction
	})), cf(e.page, ["number", "size"], "request.page"), sf(e.page.number, "request.page.number", 1), sf(e.page.size, "request.page.size", 1), a.limit = e.page.size, a.offset = (e.page.number - 1) * e.page.size, (!Number.isSafeInteger(a.offset) || a.limit > t.query.limits.max_limit || a.offset > t.query.limits.max_offset) && Y("request.page", "exceeds advertised paging limits", "invalid_query"), e.presentation !== void 0 && (cf(e.presentation, ["timezone", "locale"], "request.presentation"), e.presentation.timezone !== void 0 && (of(e.presentation.timezone, "request.presentation.timezone"), a.timezone = e.presentation.timezone), e.presentation.locale !== void 0 && of(e.presentation.locale, "request.presentation.locale")), ad(t.domain.fingerprint, a), a;
}
function wf(e, t, n) {
	let r = Cf(t, n);
	td(e, n.domain.fingerprint, r);
	let i = new Map(n.fields.map((e) => [e.path, e])), a = e.data.columns.map((e) => {
		let t = i.get(e.field ?? e.id);
		if (!t) throw new uf("response.columns", "unresolved canonical field");
		return {
			id: t.id,
			label: hf(t),
			type: e.type === "string" || e.type === "binary" ? "text" : e.type,
			encoding: e.encoding
		};
	});
	if (a.length !== r.select.length || a.some((e, n) => e.id !== t.state.selected[n])) throw new uf("response.columns", "selection differs from requested fields");
	return {
		schema: "selecto.spa.query-response/v1",
		columns: a,
		rows: e.data.rows.map((t) => Object.fromEntries(e.data.columns.map((e, n) => [a[n].id, Array.isArray(t) ? t[n] : t[e.id]]))),
		page: {
			number: t.page.number,
			size: t.page.size
		},
		metadata: { canonical: {
			fingerprint: n.domain.fingerprint,
			publication: n.domain.publication,
			hasMore: e.data.page.has_more
		} }
	};
}
function Tf(e = {}) {
	let t = od(e);
	async function n(e, n) {
		let r = (await t.catalog(n)).domains.find((t) => t.id === e);
		r || Y("domainId", "domain is unavailable in the current publication", "operation_forbidden");
		let [i, a] = await Promise.all([t.manifest(r.manifest, n), t.metadata(r.explorer_metadata, n)]), o = await t.domain(i, n);
		return {
			entry: r,
			manifest: i,
			canonicalDomain: o,
			metadata: bf(a, i, r, o)
		};
	}
	async function r(e, r) {
		let i = await n(e, r), a = await t.rootPredicateFeatures(i.manifest, r);
		return hd(a, {
			...i,
			domain: i.metadata.domain
		}), {
			...i,
			features: a,
			binding: Qf(a)
		};
	}
	async function i(e, n) {
		try {
			let r = (await t.catalog(n)).domains.find((t) => t.id === e);
			r || Y("domainId", "domain unavailable in current publication", "operation_forbidden");
			let i = await t.manifest(r.manifest, n), a = await t.domain(i, n), o = await t.nestedDetailFeatures(i, n);
			return Dd(o, {
				entry: r,
				manifest: i,
				canonicalDomain: a
			}), {
				entry: r,
				manifest: i,
				canonicalDomain: a,
				features: o,
				binding: sp(o)
			};
		} catch (e) {
			throw e instanceof Ou && e.status === 401 && e.code === "authentication_required" ? ju(e, "authentication-required") : ff(e, "nested-unavailable");
		}
	}
	return {
		async getNestedDetailContext(e, t = {}) {
			return i(e, t.signal);
		},
		async executeNestedDetailIntent(e, n = {}) {
			let r = cd(JSON.stringify(e));
			lp(r);
			let a = await i(r.binding.domain_id, n.signal), o = pp(r, a);
			return vp(await t.queryNestedDetail(a.manifest, o, {
				...n,
				features: a.features,
				context: kd(a.features)
			}), r, a);
		},
		async getRootPredicateContext(e, t = {}) {
			return r(e, t.signal);
		},
		async executeRootPredicateIntent(e, n = {}) {
			let i = cd(JSON.stringify(e)), a = await r(i.binding.domain_id, n.signal), o = np(i, a);
			return op(await t.queryRootPredicate(a.manifest, o, {
				...n,
				features: a.features,
				fingerprint: i.binding.fingerprint
			}), i, a);
		},
		async listDomains() {
			let e = await t.catalog();
			return Promise.all(e.domains.map(async (e) => {
				let [n, r] = await Promise.all([t.manifest(e.manifest), t.metadata(e.explorer_metadata)]);
				return xf(bf(r, n, e, await t.domain(n)));
			}));
		},
		async getDomain(e) {
			return xf((await n(e)).metadata);
		},
		async execute(e, r = {}) {
			let { manifest: i, metadata: a } = await n(e.domainId, r.signal), o = Cf(e, a);
			return wf(await t.query(i, o, r), e, a);
		}
	};
}
async function Ef(e = {}) {
	let { mode: t = "auto", baseUrl: n = "/api/v1/selecto", catalogPath: r, signal: i } = e;
	if (t === "spa" || t === "canonical") return t;
	if (t !== "auto") throw TypeError("transport mode must be \"spa\", \"canonical\" or \"auto\"");
	let a = Mu(r ?? `${String(n).replace(/\/+$/, "")}/catalog`), o = new Headers(typeof e.headers == "function" ? e.headers() : e.headers);
	o.set("accept", "application/json");
	let s = await (e.fetch ?? globalThis.fetch)(a, {
		headers: o,
		credentials: "same-origin",
		redirect: "error",
		signal: i
	});
	if ([
		404,
		405,
		410
	].includes(s.status)) return "spa";
	if (!s.ok) throw new Ou(s.status, { error: {
		code: "transport_selection_failed",
		message: `canonical catalog probe failed (${s.status})`
	} });
	let c;
	try {
		c = JSON.parse(await s.text());
	} catch {
		return "spa";
	}
	return !c || typeof c != "object" || c.format !== "selecto.domain-catalog" ? "spa" : (Bu(c), "canonical");
}
var Df = class extends Error {
	constructor(e = "superseded by a newer request") {
		super(e), this.name = "AbortError", this.code = "stale_result", this.stale = !0;
	}
}, Of = Object.freeze({
	id: "remote_query.v1",
	accepts({ manifest: e, entry: t }) {
		return e.profiles.includes("remote_query.v1") && typeof t.explorer_metadata == "string";
	},
	async discover({ client: e, entry: t, manifest: n, canonicalDomain: r, signal: i }) {
		let a = bf(await e.metadata(t.explorer_metadata, i), n, t, r);
		return {
			profile: "remote_query.v1",
			entry: t,
			manifest: n,
			canonicalDomain: r,
			metadata: a,
			binding: {
				fingerprint: a.domain.fingerprint,
				publication: a.domain.publication
			}
		};
	},
	describe(e) {
		return xf(e.metadata);
	},
	translate(e, t) {
		return Cf(e, t.metadata);
	},
	run(e, t, n, r) {
		return e.query(t.manifest, n, r);
	},
	toResponse(e, t, n) {
		return wf(e, t, n.metadata);
	}
}), kf = {
	equals: "eq",
	not_equals: "ne",
	greater_than: "gt",
	greater_than_or_equal: "gte",
	less_than: "lt",
	less_than_or_equal: "lte",
	on: "on",
	between: "between",
	in: "in",
	not_in: "not_in",
	contains: "text_contains",
	contains_ci: "text_contains_ci",
	starts_with: "starts_with",
	starts_with_ci: "starts_with_ci",
	ends_with: "ends_with",
	ends_with_ci: "ends_with_ci",
	date_shortcut: "date_shortcut",
	is_null: "is_null",
	is_not_null: "not_null"
}, Af = Object.fromEntries(Object.entries(kf).map(([e, t]) => [t, e])), jf = {
	count: "Count",
	count_distinct: "Distinct count",
	sum: "Sum",
	avg: "Average",
	min: "Min",
	max: "Max",
	true_count: "True count",
	false_count: "False count",
	true_percentage: "True percentage"
}, Mf = /* @__PURE__ */ new Set([
	"day",
	"day_hour",
	"week",
	"month",
	"quarter",
	"year",
	"month_of_year",
	"day_of_month",
	"day_of_week",
	"hour"
]), Nf = {
	buckets: "numeric",
	age_buckets: "elapsed_days",
	custom_buckets: "relative_days",
	year_buckets: "year"
}, Pf = {
	buckets: "numeric",
	age_buckets: "elapsed_days"
}, Ff = [
	["saved_views", "Saved views"],
	["actions", "Actions"],
	["canned_pages", "Canned pages"],
	["record_editors", "Record editors"],
	["row_refresh", "Row refresh"],
	["diagnostics", "SQL debug"],
	["localization", "Localized descriptors"]
];
function If(e) {
	return e.path.includes(".") ? e.path : `source.${e.path}`;
}
function Lf(e) {
	return e === "string" ? "text" : e === "naive_datetime" || e === "utc_datetime" ? "datetime" : e;
}
function Rf(e, t) {
	let n = String(e).replace(/[^A-Za-z0-9_]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 56) || "c";
	/^[A-Za-z_]/.test(n) || (n = `c_${n}`.slice(0, 56));
	let r = n, i = 1;
	for (; t.has(r);) r = `${n}_${++i}`;
	return t.add(r), r;
}
function zf(e, t, n = {}) {
	(typeof e != "string" || !e.trim()) && Y("bucketRanges", "bucket ranges are required", "invalid_query");
	let r = e.trim(), i = /^\*\/([1-9]\d{0,8})$/.exec(r);
	if (i) return (n.allowStep === !1 || !["numeric", "year"].includes(t)) && Y("bucketRanges", "step buckets apply to numeric and year buckets only", "invalid_query"), {
		kind: t,
		step: Number(i[1])
	};
	let a = r.split(",").map((e) => e.trim()).map((e) => {
		if (t === "relative_days" && [
			"today",
			"yesterday",
			"tomorrow"
		].includes(e)) {
			let t = {
				today: 0,
				yesterday: -1,
				tomorrow: 1
			}[e];
			return {
				min: t,
				max: t,
				label: e
			};
		}
		let n;
		if (n = /^(\d{1,15})$/.exec(e)) return {
			min: Number(n[1]),
			max: Number(n[1]),
			label: e
		};
		if (n = /^(\d{1,15})-(\d{1,15})$/.exec(e)) {
			let [t, r] = [Number(n[1]), Number(n[2])];
			return t > r && Y("bucketRanges", `range ${e} is reversed`, "invalid_query"), {
				min: t,
				max: r,
				label: e
			};
		}
		if (n = /^(\d{1,15})\+$/.exec(e)) return {
			min: Number(n[1]),
			label: e
		};
		if (n = /^-(\d{1,15})$/.exec(e)) return {
			max: Number(n[1]),
			label: e
		};
		Y("bucketRanges", `unrecognized bucket range ${JSON.stringify(e)}`, "invalid_query");
	}), o = new Set(a.map((e) => e.label));
	return (o.size !== a.length || o.has("Other")) && Y("bucketRanges", "bucket labels must be unique and not Other", "invalid_query"), n.maxBuckets !== void 0 && a.length > n.maxBuckets && Y("bucketRanges", `at most ${n.maxBuckets} ranges are allowed`, "invalid_query"), {
		kind: t,
		ranges: a
	};
}
function Bf(e) {
	let t = e.supports, n = [], r = (e, t, r, i = "not advertised by this host's explorer features") => {
		e || n.push({
			id: t,
			label: r,
			reason: i
		});
	};
	r(t.aggregate, "view.aggregate", "Aggregate view"), r(t.graph, "view.graph", "Graph view"), r(t.grid, "view.aggregate_grid", "Aggregate grid"), r(t.rollup, "aggregate.rollup", "Rollup subtotals"), r(t.recursive_filters, "filters.groups", "OR and nested filter groups"), r(t.nested, "fields.collections", "Nested collection columns"), r(t.group_formats, "group.formats", "Date group formats"), r(t.buckets, "group.buckets", "Bucket groups and bucket measures"), r(t.boolean_aggregates, "aggregate.boolean", "True/false counts and percentages"), r(t.text_ops, "operator.text", "Text filter operators (contains, starts with, ends with)"), r(t.date_shortcuts, "operator.date_shortcut", "Date shortcut filters"), r(t.count_exact, "page.total_rows", "Total row count", "no exact count; paging uses has_more"), r(t.export.length > 0, "service.export", "Export"), n.push({
		id: "detail.denormalization",
		label: "Denormalized to-many rows",
		reason: "canonical collections are nested"
	}), n.push({
		id: "aggregate.nulls_zero",
		label: "Always-zero NULL sums",
		reason: "this profile provides SQL or automatic sum handling"
	}), n.push({
		id: "group.text_prefix",
		label: "Text prefix groups",
		reason: "not part of remote_query.explorer.v1"
	}), n.push({
		id: "graph.series_planning",
		label: "Host-planned graph series and transforms",
		reason: "series are built in the browser from the aggregate rows"
	});
	for (let [t, r] of Ff) Object.hasOwn(e.services ?? {}, t) || n.push({
		id: `service.${t}`,
		label: r,
		reason: "host service not advertised"
	});
	return n;
}
function Vf(e) {
	Zd(e);
	let t = e.supports, n = new Map(e.collections.map((e) => [e.id, e])), r = e.fields.filter((e) => e.collection === null || t.nested).map((e) => {
		let r = e.aggregates.filter((e) => e !== "bucket_count" && (t.boolean_aggregates || !e.startsWith("true_") && e !== "false_count"));
		if (t.buckets) for (let [t, n] of Object.entries(Pf)) e.buckets.includes(n) && r.push(t);
		let i = {
			id: If(e),
			label: hf(e),
			...e.description ? { metadata: { description: e.description } } : {},
			type: Lf(e.type),
			encoding: e.encoding,
			selectable: e.selectable,
			sortable: e.sortable,
			groupable: e.groupable,
			aggregatable: r.length > 0,
			aggregateFunctions: r,
			filterOperators: e.operators.map((e) => Af[e]).filter(Boolean)
		};
		if (i.metadata = {
			...i.metadata,
			canonical: {
				groupFormats: t.group_formats ? [...e.group_formats] : [],
				buckets: t.buckets ? [...e.buckets] : [],
				dateShortcuts: t.date_shortcuts ? [...e.date_shortcuts] : []
			}
		}, Array.isArray(e.choices) && (i.choices = e.choices), e.picker_hidden === !0 && (i.pickerHidden = !0), e.collection !== null) {
			let t = n.get(e.collection);
			i.relationship = {
				path: [t.path],
				cardinality: "many",
				collectionId: t.id,
				collectionLabel: hf(t),
				targetSchema: t.id,
				field: e.path.slice(t.path.length + 1)
			};
		}
		return i;
	}), i = new Map(e.fields.map((e) => [e.path, If(e)])), a = (e) => i.get(e) ?? e, o = [];
	t.detail && o.push({
		id: "detail",
		kind: "detail",
		label: "Detail"
	}), t.aggregate && o.push({
		id: "aggregate",
		kind: "aggregate",
		label: "Aggregate"
	}), t.graph && o.push({
		id: "graph",
		kind: "graph",
		label: "Graph"
	});
	let s = o.map((e) => e.id);
	t.grid && s.push("aggregate_grid"), t.export.length && s.push("export");
	let c = e.query_library.segments ?? [];
	c.length && s.push("query_library");
	let l = ["column_occurrences", "null_handling_auto"];
	e.fields.some((e) => e.operators.includes("not_in")) && l.push("not_in"), t.boolean_aggregates && l.push("true_percentage"), t.grid && l.push("grid_colorize"), t.grid && t.export.length && l.push("grid_export"), e.links?.api_console && l.push("api_console");
	let u = e.default ?? {}, d = {
		schema: "selecto.spa.domain-descriptor/v1",
		schemaVersion: 1,
		id: e.domain.id,
		name: hf({
			id: e.domain.id,
			label: e.label
		}),
		source: hf({
			id: e.domain.id,
			label: e.label
		}),
		capabilities: s,
		protocolFeatures: l,
		fields: r,
		views: o,
		defaults: {
			selected: (u.select ?? []).filter((e) => typeof e == "string").map(a),
			orderBy: (u.order_by ?? []).map((e) => ({
				field: a(e.field),
				direction: e.direction ?? "asc"
			})),
			groupBy: (u.group_by ?? []).filter((e) => typeof e == "string").map(a),
			aggregates: [],
			rollup: t.rollup && u.rollup !== !1,
			preventDenormalization: !0
		},
		release: {
			schema: "selecto.domain-publication/v1",
			id: e.domain.publication,
			version: e.domain.fingerprint,
			fingerprint: e.domain.fingerprint,
			status: "published"
		},
		metadata: { canonical: {
			transport: "canonical",
			profile: Vd,
			fingerprint: e.domain.fingerprint,
			publication: e.domain.publication,
			revision: e.revision,
			supports: {
				...t,
				export: [...t.export]
			},
			limits: { ...e.limits },
			services: { ...e.services },
			unsupported: Bf(e)
		} }
	};
	return c.length && (d.queryLibrary = {
		segments: c.map((e) => ({
			id: e.name,
			label: e.label ?? e.name,
			parameters: (e.parameters ?? []).map((e) => ({
				id: e.name,
				label: e.label ?? e.name,
				type: e.type ?? "string",
				required: e.required === !0
			}))
		})),
		views: (e.query_library.views ?? []).map((e) => ({
			id: e.name,
			label: e.label ?? e.name,
			segments: [...e.segments ?? []],
			preset: {
				selected: d.defaults.selected.slice(),
				orderBy: []
			}
		}))
	}), e.links?.api_console && (d.artifacts = { apiConsole: e.links.api_console }), d;
}
function Hf(e, t, n) {
	if (t.type === "integer") {
		if (Number.isSafeInteger(e)) return e;
		if (typeof e == "string" && /^-?(0|[1-9]\d*)$/.test(e.trim()) && Number.isSafeInteger(Number(e.trim()))) return Number(e.trim());
		Y(n, "expected an integer within the exact JSON number range", "invalid_query");
	}
	if (t.type === "decimal") {
		if (typeof e == "number" && Number.isFinite(e)) return e;
		if (typeof e == "string" && /^-?\d{1,30}(\.\d{1,30})?$/.test(e.trim())) return e.trim();
		Y(n, "expected a decimal number", "invalid_query");
	}
	if (t.type === "boolean") {
		if (typeof e == "boolean") return e;
		if (e === "true" || e === "false") return e === "true";
		Y(n, "expected true or false", "invalid_query");
	}
	return (typeof e != "string" || e === "" && t.type !== "string") && Y(n, "expected a text value", "invalid_query"), t.type === "naive_datetime" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(e) ? `${e}:00` : e;
}
function Uf(e, t, n = {}) {
	try {
		return Wf(e, t, n);
	} catch (e) {
		throw e instanceof uf ? new df(e.path, e.message.replace(/^[^:]*: /, ""), "invalid_query") : e;
	}
}
function Wf(e, t, n) {
	cf(e, [
		"schema",
		"domainId",
		"view",
		"state",
		"filters",
		"page",
		"presentation",
		"publication",
		"exportShape"
	], "request"), e.schema !== "selecto.spa.query-request/v1" && Y("request.schema", "unknown SPA request version", "invalid_query"), e.domainId !== t.domain.id && Y("request.domainId", "does not match publication", "invalid_query"), e.publication !== void 0 && (cf(e.publication, ["fingerprint", "publication"], "request.publication"), (e.publication.fingerprint !== t.domain.fingerprint || e.publication.publication !== void 0 && e.publication.publication !== t.domain.publication) && Y("request.publication", "publication changed; reload the domain", "stale_domain_fingerprint")), vf(Vf(t), e);
	let r = t.supports, i = t.limits, a = e.view;
	(![
		"detail",
		"aggregate",
		"graph"
	].includes(a) || !r[a]) && Y("request.view", `the ${a} view is not available on this host`);
	let o = af(e.state, "request.state");
	cf(o, [
		"selected",
		"preventDenormalization",
		"rowClickAction",
		"fieldConfigs",
		"orderBy",
		"groupBy",
		"groupConfigs",
		"rollup",
		"aggregateGrid",
		"aggregateGridColorize",
		"aggregateGridColorScale",
		"columns",
		"aggregates",
		"graph",
		"queryLibrary"
	], "request.state"), o.rowClickAction && o.rowClickAction !== "__default_modal__" && Y("request.state.rowClickAction", "configured row actions are unavailable");
	let s = new Map(t.fields.map((e) => [If(e), e])), c = (e, t) => {
		let n = s.get(e);
		return n || Y(t, `unresolved field ${JSON.stringify(e)}`, "invalid_field"), n;
	}, l = {
		select: [],
		row_format: "arrays"
	}, u = [], d = /* @__PURE__ */ new Set(), f = 0;
	function p(e, t, n) {
		if (e && typeof e == "object" && Object.hasOwn(e, "items")) {
			cf(e, [
				"conjunction",
				"items",
				"id"
			], n), t > i.max_filter_depth && Y(n, `filters nest deeper than ${i.max_filter_depth} groups`, "invalid_query"), (!["and", "or"].includes(e.conjunction ?? "and") || !Array.isArray(e.items)) && Y(n, "invalid filter group", "invalid_query");
			let a = e.items.map((e, r) => p(e, t + 1, `${n}.items.${r}`)).filter(Boolean);
			return a.length ? a.length === 1 ? a[0] : (r.recursive_filters || Y(n, "OR and nested filter groups are not available on this host"), { [(e.conjunction ?? "and") === "or" ? "any" : "all"]: a }) : null;
		}
		cf(e, [
			"id",
			"field",
			"operator",
			"value",
			"valueTo",
			"promoted",
			"groupConfig"
		], n), ++f > i.max_filters && Y("request.filters", `more than ${i.max_filters} filters`, "invalid_query");
		let a = c(e.field, `${n}.field`);
		!a.filterable && !e.groupConfig?.groupFormat && Y(`${n}.field`, "field is not filterable", "invalid_field");
		let o = e.groupConfig && !yf(e.groupConfig) ? af(e.groupConfig, `${n}.groupConfig`) : null;
		if (o) return (Object.keys(o).filter((e) => ![
			"groupFormat",
			"alias",
			"format"
		].includes(e)).length || !Mf.has(o.groupFormat)) && Y(`${n}.groupConfig`, "only date group formats can be drilled into on this profile"), ["equals", "is_null"].includes(e.operator) || Y(`${n}.operator`, "a group drilldown compares with equals or is null", "invalid_query"), e.operator === "is_null" ? {
			field: a.path,
			format: o.groupFormat,
			op: "is_null"
		} : (typeof e.value != "string" && Y(`${n}.value`, "a formatted group value is text", "invalid_query"), {
			field: a.path,
			format: o.groupFormat,
			op: "eq",
			value: e.value
		});
		let s = kf[e.operator];
		(!s || !a.operators.includes(s)) && Y(`${n}.operator`, `operator ${e.operator} is not available for ${hf(a)}`), e.valueTo !== void 0 && e.valueTo !== null && e.valueTo !== "" && s !== "between" && Y(`${n}.valueTo`, "only between carries an end value", "invalid_query");
		let l = {
			field: a.path,
			op: s
		};
		if (s === "on") l.value = Xu(e.value, a.type, `${n}.value`);
		else if (s === "between") l.value = Hf(e.value, a, `${n}.value`), l.end = Hf(e.valueTo, a, `${n}.valueTo`);
		else if (s === "in" || s === "not_in") {
			let t = Array.isArray(e.value) ? e.value : typeof e.value == "string" ? e.value.split(",").map((e) => e.trim()).filter(Boolean) : null;
			t?.length || Y(`${n}.value`, "a non-empty list is required", "invalid_query"), t.length > i.max_filter_values && Y(`${n}.value`, `at most ${i.max_filter_values} values`, "invalid_query"), l.value = t.map((e, t) => Hf(e, a, `${n}.value.${t}`));
		} else s === "date_shortcut" ? (a.date_shortcuts.includes(e.value) || Y(`${n}.value`, "unknown date shortcut", "invalid_query"), l.value = e.value) : s !== "is_null" && s !== "not_null" ? l.value = Hf(e.value, a, `${n}.value`) : e.value !== void 0 && e.value !== null && e.value !== "" && Y(`${n}.value`, "null test cannot carry a value", "invalid_query");
		return l;
	}
	let m = p(af(e.filters, "request.filters"), 0, "request.filters");
	if (l.filters = m ? Object.hasOwn(m, "all") ? m.all : [m] : [], o.queryLibrary !== void 0 && !yf(o.queryLibrary)) {
		cf(o.queryLibrary, [
			"view",
			"segments",
			"parameters"
		], "request.state.queryLibrary");
		let e = new Set((t.query_library.segments ?? []).map((e) => e.name)), n = [.../* @__PURE__ */ new Set([...o.queryLibrary.segments ?? [], ...(t.query_library.views ?? []).find((e) => e.name === o.queryLibrary.view)?.segments ?? []])];
		o.queryLibrary.view !== void 0 && !(t.query_library.views ?? []).some((e) => e.name === o.queryLibrary.view) && Y("request.state.queryLibrary.view", "unknown query library view", "invalid_query"), n.forEach((t) => {
			e.has(t) || Y("request.state.queryLibrary.segments", `unknown segment ${JSON.stringify(t)}`, "invalid_query");
		}), n.length && (l.segments = n), o.queryLibrary.parameters !== void 0 && !yf(o.queryLibrary.parameters) && (l.parameters = { ...af(o.queryLibrary.parameters, "request.state.queryLibrary.parameters") });
	}
	e.presentation !== void 0 && (cf(e.presentation, ["timezone", "locale"], "request.presentation"), e.presentation.timezone !== void 0 && (l.timezone = vd(e.presentation.timezone))), cf(e.page, ["number", "size"], "request.page"), (!Number.isSafeInteger(e.page.number) || e.page.number < 1) && Y("request.page.number", "expected a page number of at least 1", "invalid_query"), (!Number.isSafeInteger(e.page.size) || e.page.size < 1) && Y("request.page.size", "expected a page size of at least 1", "invalid_query");
	let h = e.page.size, g = (e.page.number - 1) * e.page.size, _ = l.timezone ?? "UTC", v = (e, t) => {
		e.type === "utc_datetime" && r.timezones === "utc" && _ !== "UTC" && Y(t, "this host converts instants to UTC only");
	}, y = !1, b = !1, x = [], S = [];
	if (a === "detail") {
		o.preventDenormalization === !1 && t.fields.some((e) => e.collection !== null) && Y("request.state.preventDenormalization", "denormalized to-many rows are unavailable; collections are nested"), (!Array.isArray(o.selected) || !o.selected.length || new Set(o.selected).size !== o.selected.length) && Y("request.state.selected", "expected unique non-empty fields", "invalid_query");
		let e = o.selected.map((e) => ({ field: e }));
		if (o.columns !== void 0 && !yf(o.columns)) {
			Array.isArray(o.columns) || Y("request.state.columns", "expected an array", "invalid_query");
			let t = [...new Set(o.columns.map((e) => af(e, "request.state.columns").field))];
			(t.length !== o.selected.length || t.some((e, t) => e !== o.selected[t])) && Y("request.state.columns", "columns must list the selected fields", "invalid_query"), e = o.columns;
		}
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
		for (let n of e) {
			cf(n, [
				"field",
				"alias",
				"format"
			], "request.state.columns");
			let e = c(n.field, "request.state.selected");
			e.collection !== null && !r.nested && Y("request.state.selected", "nested collection columns are not available on this host"), e.selectable || Y("request.state.selected", `${e.label} is not selectable`, "invalid_field");
			let o = typeof n.alias == "string" && n.alias.trim() ? n.alias : hf(e);
			if (e.collection !== null) {
				let n = a.get(e.collection);
				if (!n) {
					let r = t.collections.find((t) => t.id === e.collection);
					n = {
						children: [],
						column: {
							kind: "collection",
							collection: r,
							wire: null,
							spa: {
								id: r.id,
								label: hf(r),
								type: "nested",
								nestedFields: []
							}
						}
					}, a.set(e.collection, n), l.select.push(n.children), n.column.wire = r.path, u.push(n.column);
				}
				if (n.children.includes(e.path)) continue;
				n.children.push(e.path), n.column.spa.nestedFields.push({
					id: If(e),
					key: If(e),
					label: o,
					type: Lf(e.type),
					encoding: e.encoding,
					nullable: e.nullable
				});
				continue;
			}
			let s = (i.get(If(e)) ?? 0) + 1;
			i.set(If(e), s);
			let f = s === 1 && !d.has(e.path) ? e.path : Rf(`${e.path}_${s}`, d);
			d.add(f), l.select.push(f === e.path ? e.path : {
				field: e.path,
				alias: f
			});
			let p = {
				id: s === 1 ? If(e) : `${If(e)}~${s}`,
				label: o,
				type: Lf(e.type),
				encoding: e.encoding
			};
			typeof n.format == "string" && (p.format = n.format), s > 1 && Object.assign(p, {
				field: If(e),
				occurrence: s
			}), u.push({
				kind: "field",
				field: e,
				wire: f,
				spa: p
			});
		}
		Array.isArray(o.orderBy) || Y("request.state.orderBy", "expected an array", "invalid_query"), l.order_by = o.orderBy.map((e, t) => {
			cf(e, ["field", "direction"], `request.state.orderBy.${t}`);
			let n = c(e.field, `request.state.orderBy.${t}.field`);
			return n.sortable || Y(`request.state.orderBy.${t}.field`, `${n.label} is not sortable`, "invalid_field"), {
				field: n.path,
				direction: Kf(e, `request.state.orderBy.${t}.direction`)
			};
		}), l.limit = h, l.offset = g, r.count_exact && !n.export && (l.count = "exact");
	} else {
		let e = o.groupBy ?? [];
		(!Array.isArray(e) || new Set(e).size !== e.length) && Y("request.state.groupBy", "expected unique group fields", "invalid_query"), e.length > i.max_group_by && Y("request.state.groupBy", `at most ${i.max_group_by} groups`, "invalid_query");
		let t = o.aggregates ?? [];
		Array.isArray(t) || Y("request.state.aggregates", "expected an array", "invalid_query"), !e.length && !t.length && Y("request.state", "choose a group or an aggregate", "invalid_query");
		let f = o.groupConfigs ?? {};
		x = e;
		let p = e.map((e, t) => {
			let n = c(e, `request.state.groupBy.${t}`);
			n.groupable || Y(`request.state.groupBy.${t}`, `${n.label} cannot be grouped`, "invalid_field");
			let a = f[e] ?? {}, o = {
				id: e,
				label: typeof a.alias == "string" && a.alias.trim() ? a.alias : hf(n),
				type: Lf(n.type),
				encoding: n.encoding
			};
			typeof a.format == "string" && (o.format = a.format);
			let s = a.groupFormat;
			if (!s) return d.add(n.path), {
				entry: n.path,
				wire: n.path,
				column: {
					kind: "group",
					field: n,
					wire: n.path,
					spa: o
				}
			};
			let l = Rf(`${n.path}_${s}`, d);
			if (Mf.has(s)) return (!r.group_formats || !n.group_formats.includes(s)) && Y(`request.state.groupConfigs.${e}.groupFormat`, `grouping by ${s} is not available for ${hf(n)}`), v(n, `request.state.groupConfigs.${e}`), Object.assign(o, {
				type: "text",
				encoding: "string"
			}), delete o.format, {
				entry: {
					field: n.path,
					alias: l,
					format: s
				},
				wire: l,
				column: {
					kind: "group",
					field: n,
					wire: l,
					format: s,
					spa: o
				}
			};
			let u = Nf[s];
			return u || Y(`request.state.groupConfigs.${e}.groupFormat`, `group format ${s} is not part of remote_query.explorer.v1`), (!r.buckets || !n.buckets.includes(u)) && Y(`request.state.groupConfigs.${e}.groupFormat`, `${s} are not available for ${hf(n)}`), v(n, `request.state.groupConfigs.${e}`), Object.assign(o, {
				type: "text",
				encoding: "string"
			}), delete o.format, {
				entry: {
					field: n.path,
					alias: l,
					buckets: zf(a.bucketRanges, u, { maxBuckets: i.max_buckets })
				},
				wire: l,
				column: {
					kind: "group",
					field: n,
					wire: l,
					bucket: !0,
					spa: o
				}
			};
		});
		p.length && (l.group_by = p.map((e) => e.entry));
		for (let e of p) l.select.push(typeof e.entry == "string" ? e.entry : { group: e.wire }), u.push(e.column);
		t.length > i.max_aggregates && Y("request.state.aggregates", `at most ${i.max_aggregates} measures`, "invalid_query");
		let m = new Set(e);
		for (let [e, n] of t.entries()) {
			cf(n, [
				"field",
				"function",
				"alias",
				"format",
				"ignoreNulls",
				"bucketRanges"
			], `request.state.aggregates.${e}`);
			let t = c(n.field, `request.state.aggregates.${e}.field`), a = typeof n.alias == "string" && n.alias !== "", o = a ? n.alias : `${n.function}_${n.field.replace(/\./g, "_")}`;
			(m.has(o) || s.has(o)) && Y(`request.state.aggregates.${e}.alias`, "duplicate aggregate alias", "invalid_query"), m.add(o), S.push({
				id: o,
				function: n.function
			});
			let f = Pf[n.function];
			if (f) {
				(!r.buckets || !t.buckets.includes(f)) && Y(`request.state.aggregates.${e}.function`, `${n.function} are not available for ${hf(t)}`), v(t, `request.state.aggregates.${e}`);
				let s = zf(n.bucketRanges, f, {
					allowStep: !1,
					maxBuckets: i.max_buckets
				}), c = Rf(o, d);
				l.select.push({
					aggregate: "bucket_count",
					field: t.path,
					alias: c,
					buckets: s
				});
				let p = a ? n.alias : hf(t);
				s.ranges.forEach((e, t) => {
					let r = n.function === "age_buckets" ? e.label === "1" ? "1 day" : `${e.label} days` : e.label;
					u.push({
						kind: "aggregate",
						wire: `${c}__bucket_${t + 1}`,
						spa: {
							id: `${o}__bucket_${t + 1}`,
							label: `${p}: ${r}`,
							type: "integer",
							encoding: "json"
						}
					});
				});
				continue;
			}
			let p = n.function;
			(!jf[p] || !t.aggregates.includes(p)) && Y(`request.state.aggregates.${e}.function`, `${p} is not available for ${hf(t)}`), (p.startsWith("true_") || p === "false_count") && (r.boolean_aggregates || Y(`request.state.aggregates.${e}.function`, "boolean aggregates are not available on this host"));
			let h = Rf(o, d), g = {
				aggregate: p,
				field: t.path,
				alias: h
			};
			n.ignoreNulls !== void 0 && n.ignoreNulls !== !1 && ((p !== "sum" || n.ignoreNulls !== !0 && n.ignoreNulls !== "auto") && Y(`request.state.aggregates.${e}.ignoreNulls`, "null handling applies to sums only", "invalid_query"), g.ignore_nulls = "auto"), l.select.push(g);
			let _ = {
				id: o,
				label: a ? n.alias : `${jf[p]} of ${hf(t)}`,
				type: [
					"count",
					"count_distinct",
					"true_count",
					"false_count"
				].includes(p) ? "integer" : ["avg", "true_percentage"].includes(p) ? "decimal" : Lf(t.type)
			};
			typeof n.format == "string" && (_.format = n.format), u.push({
				kind: "aggregate",
				wire: h,
				spa: _
			});
		}
		l.select.length > i.max_select && Y("request.state", `at most ${i.max_select} result columns`, "invalid_query"), y = a === "aggregate" && o.aggregateGrid === !0, y && (r.grid || Y("request.state.aggregateGrid", "the aggregate grid is not available on this host"), (e.length !== 2 || t.length !== 1 || Pf[t[0].function]) && Y("request.state.aggregateGrid", "the grid needs two groups and one measure", "invalid_query")), b = a === "aggregate" && !y && e.length > 0 && o.rollup !== !1, b && !r.rollup && (b = !1);
		let _ = Array.isArray(o.orderBy) ? o.orderBy : [];
		_.forEach((e, t) => Kf(e ?? {}, `request.state.orderBy.${t}.direction`));
		let C = new Map([...u.filter((e) => e.kind === "group").map((e) => [e.spa.id, e.wire]), ...u.filter((e) => e.kind === "aggregate").map((e) => [e.spa.id, e.wire])]);
		l.order_by = b ? [] : _.filter((e) => C.has(e?.field)).slice(0, i.max_orders).map((e) => ({
			field: C.get(e.field),
			direction: e.direction === "desc" ? "desc" : "asc"
		})), e.length ? (b && (l.rollup = !0), y ? (l.complete = !0, l.limit = Math.min(i.max_groups, i.max_limit), l.offset = 0) : (l.limit = h, l.offset = g, !b && r.count_exact && !n.export && (l.count = "exact"))) : (l.limit = h, l.offset = g);
	}
	if (l.select.length > i.max_select && Y("request.state", `at most ${i.max_select} result columns`, "invalid_query"), !n.export && l.limit > i.max_limit && Y("request.page.size", `at most ${i.max_limit} rows per page`, "invalid_query"), !n.export && l.offset > i.max_offset && Y("request.page", `pages beyond row ${i.max_offset} are unavailable`, "invalid_query"), l.filters.length || delete l.filters, l.order_by?.length || delete l.order_by, n.export) {
		let t = e.exportShape ?? "rows";
		["rows", "grid"].includes(t) || Y("request.exportShape", "unknown export shape", "invalid_query"), t === "grid" && !y && Y("request.exportShape", "the grid shape exports the aggregate grid", "invalid_query"), delete l.count, delete l.complete, delete l.limit, delete l.offset, t === "grid" && delete l.rollup, l.export = {
			all_rows: !0,
			shape: t
		};
	} else e.exportShape !== void 0 && Y("request.exportShape", "export shapes apply to downloads only", "invalid_query");
	return {
		query: l,
		columns: u,
		view: a,
		grid: y,
		rollup: b,
		groupIds: x,
		aggregateIds: S,
		page: {
			number: e.page.number,
			size: e.page.size
		}
	};
}
function Gf(e, t, n = {}) {
	return Uf(e, t, n).query;
}
function Kf(e, t) {
	let n = e.direction ?? "asc";
	return n !== "asc" && n !== "desc" && Y(t, "sort direction must be asc or desc", "invalid_query"), n;
}
function qf(e, t, n) {
	let r = e.map((e) => e[t]).map((e) => typeof e == "number" ? e : typeof e == "string" && e.trim() !== "" ? Number(e) : NaN).filter(Number.isFinite), i = r.filter((e) => e > 0);
	return {
		scale: n === "log" ? "log" : "linear",
		measure: t,
		minimum: r.length ? Math.min(...r) : null,
		maximum: r.length ? Math.max(...r) : null,
		minimumPositive: i.length ? Math.min(...i) : null
	};
}
function Jf(e, t, n) {
	let r = Uf(t, n);
	tf(e, {
		features: n,
		query: r.query
	});
	let i = e.data;
	if (i.columns.length !== r.columns.length) throw new uf("response.columns", "result columns differ from the requested selection");
	let a = new Map(n.fields.map((e) => [e.path, e])), o = /* @__PURE__ */ new Map(), s = r.columns.map((e, t) => {
		let n = i.columns[t];
		if (n.id !== e.wire) throw new uf(`response.columns.${t}`, "column differs from the requested selection");
		let r = { ...e.spa };
		return e.kind !== "collection" && (!e.bucket && !e.format && (r.type = Lf(n.type)), r.encoding = n.encoding), o.set(n.id, r.id), r;
	}), c = i.rows.map((e) => Object.fromEntries(r.columns.map((t, n) => {
		let r = Array.isArray(e) ? e[n] : e[i.columns[n].id];
		if (t.kind !== "collection") return [s[n].id, r];
		let a = i.subtables[i.columns[n].id].columns;
		return [s[n].id, r.map((e) => Object.fromEntries(s[n].nestedFields.map((t, n) => [t.id, Array.isArray(e) ? e[n] : e[a[n]]])))];
	}))), l = {
		schema: "selecto.spa.query-response/v1",
		columns: s,
		rows: c,
		page: {
			...r.page,
			...i.total_count === void 0 ? {} : { totalRows: i.total_count }
		},
		metadata: { canonical: {
			profile: Vd,
			fingerprint: n.domain.fingerprint,
			publication: n.domain.publication,
			revision: n.revision,
			hasMore: i.page.has_more,
			...i.complete ? { complete: !0 } : {}
		} }
	};
	return Array.isArray(i.row_meta) && (l.rowMeta = i.row_meta.map((e) => ({
		rollupLevel: e.level,
		rollupKind: e.kind,
		drilldowns: e.drilldown === null ? [] : [{
			columnId: o.get(e.drilldown.column) ?? e.drilldown.column,
			constraints: e.drilldown.filters.map((e) => {
				let t = a.get(e.field);
				if (!t) throw new uf("response.row_meta", "drilldown names an unpublished field");
				return {
					field: If(t),
					operator: e.op === "is_null" ? "is_null" : "equals",
					...e.op === "eq" ? { value: e.value } : {},
					...e.format ? { groupConfig: { groupFormat: e.format } } : {}
				};
			})
		}]
	}))), r.grid && t.state.aggregateGridColorize === !0 && (l.gridColor = qf(c, s[2].id, t.state.aggregateGridColorScale)), l;
}
var Yf = Object.freeze({
	id: Vd,
	accepts({ manifest: e }) {
		return e.profiles.includes("remote_query.explorer.v1") && ["getExplorerFeatures", "queryExplorer"].every((t) => e.routes.some((e) => e.operation_id === t));
	},
	async discover({ client: e, entry: t, manifest: n, canonicalDomain: r, signal: i }) {
		let a = await e.explorerFeatures(n, i, t);
		return {
			profile: Vd,
			entry: t,
			manifest: n,
			canonicalDomain: r,
			features: a,
			binding: {
				fingerprint: a.domain.fingerprint,
				publication: a.domain.publication,
				revision: a.revision
			}
		};
	},
	describe(e) {
		return Vf(e.features);
	},
	translate(e, t) {
		return Gf(e, t.features);
	},
	run(e, t, n, r) {
		return e.queryExplorer(t.manifest, t.features, n, r);
	},
	toResponse(e, t, n) {
		return Jf(e, t, n.features);
	},
	async export(e, t, n, r, i) {
		let a = Gf(n, t.features, { export: !0 });
		return t.features.supports.export.includes(r) || Y("export", `${r} export is not available on this host`), e.exportExplorer(t.manifest, t.features, a, r, i);
	}
});
function Xf(e = {}) {
	let { profiles: t = [Yf, Of], supersede: n = !1, ...r } = e;
	if (!Array.isArray(t) || !t.length) throw TypeError("At least one canonical profile strategy is required");
	if (![
		!1,
		"domain",
		"adapter"
	].includes(n)) throw TypeError("supersede must be false, \"domain\" or \"adapter\"");
	let i = od(r), a = Tf(r), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
	async function l(e, n) {
		let r = (await i.catalog(n)).domains.find((t) => t.id === e);
		r || Y("domainId", "domain is unavailable in the current publication", "operation_forbidden");
		let a = await i.manifest(r.manifest, n), o = t.find((e) => e.accepts({
			entry: r,
			manifest: a
		}));
		o || Y("domainId", "the host advertises no supported canonical explorer profile", "operation_unsupported");
		let s = await i.domain(a, n);
		return {
			strategy: o,
			context: await o.discover({
				client: i,
				entry: r,
				manifest: a,
				canonicalDomain: s,
				signal: n
			})
		};
	}
	function u(e, { strategy: t, context: n }) {
		let r = t.describe(n);
		return o.set(e, {
			profile: n.profile,
			...n.binding
		}), r;
	}
	async function d(e, t) {
		let { strategy: n, context: r } = await l(e.domainId, t), i = o.get(e.domainId);
		i && i.profile !== r.profile && Y("request", "the host's explorer profile changed; reload the domain", "stale_domain_fingerprint"), i && i.revision !== void 0 && i.revision !== r.binding.revision && Y("request", "the host's explorer features changed; reload the domain", "stale_explorer_features");
		let a = e.publication ?? (i ? {
			fingerprint: i.fingerprint,
			publication: i.publication
		} : void 0), s = a ? {
			...e,
			publication: a
		} : e;
		return i || o.set(e.domainId, {
			profile: r.profile,
			...r.binding
		}), {
			strategy: n,
			context: r,
			effective: s
		};
	}
	function f(e, t) {
		return t.channel === void 0 ? n === "adapter" ? "*" : n === "domain" ? `domain:${e.domainId}` : null : String(t.channel);
	}
	return {
		transport: "canonical",
		profiles: t.map((e) => e.id),
		binding(e) {
			let t = o.get(e);
			return t ? { ...t } : void 0;
		},
		async listDomains(e = {}) {
			let t = await i.catalog(e.signal);
			return Promise.all(t.domains.map(async (t) => u(t.id, await l(t.id, e.signal))));
		},
		async getDomain(e, t = {}) {
			return u(e, await l(e, t.signal));
		},
		async execute(e, t = {}) {
			let n = f(e, t), r = (s.get(n) ?? 0) + 1;
			n !== null && (s.set(n, r), c.get(n)?.abort(new Df()));
			let a = new AbortController(), o = () => a.abort(t.signal.reason);
			t.signal?.aborted ? o() : t.signal?.addEventListener("abort", o, { once: !0 }), n !== null && c.set(n, a);
			try {
				let { strategy: o, context: c, effective: l } = await d(e, a.signal), u = o.translate(l, c), f = await o.run(i, c, u, {
					signal: a.signal,
					requestId: t.requestId
				});
				if (n !== null && s.get(n) !== r) throw new Df();
				if (a.signal.aborted) throw a.signal.reason ?? new Df("request cancelled");
				return o.toResponse(f, l, c);
			} finally {
				t.signal?.removeEventListener("abort", o), n !== null && c.get(n) === a && c.delete(n);
			}
		},
		async export(e, t, n = {}) {
			let { strategy: r, context: a, effective: o } = await d(e, n.signal);
			typeof r.export != "function" && Y("export", "export requires the remote_query.explorer.v1 profile");
			let s = await r.export(i, a, o, t, {
				signal: n.signal,
				requestId: n.requestId
			});
			return {
				data: new Blob([s.bytes], { type: s.contentType }),
				filename: s.filename ?? `${e.domainId}-export.${t}`,
				contentType: s.contentType
			};
		},
		getRootPredicateContext: a.getRootPredicateContext,
		executeRootPredicateIntent: a.executeRootPredicateIntent,
		getNestedDetailContext: a.getNestedDetailContext,
		executeNestedDetailIntent: a.executeNestedDetailIntent
	};
}
function Zf(e, t, n) {
	cf(e, t, n), t.some((t) => !Object.hasOwn(e, t)) && Y(n, "missing required member", "invalid_query");
}
function Qf(e) {
	return hd(e), {
		domain_id: e.domain.id,
		fingerprint: e.domain.fingerprint,
		publication: e.domain.publication,
		wire_profile: e.wire_profile,
		feature_profile: e.profile,
		feature_revision: e.revision
	};
}
function $f(e) {
	Zf(e, [
		"format",
		"format_version",
		"mode",
		"binding",
		"select",
		"predicate",
		"order_by",
		"limit",
		"offset",
		"presentation"
	], "intent"), (e.format !== "selecto.root-predicate-ui-intent" || e.format_version !== 1 || e.mode !== "recursive") && Y("intent", "unknown root intent format/version/mode", "invalid_query"), Zf(e.binding, [
		"domain_id",
		"fingerprint",
		"publication",
		"wire_profile",
		"feature_profile",
		"feature_revision"
	], "intent.binding"), Object.values(e.binding).forEach((e) => sd(of(e, "intent.binding"), "intent.binding", 16384)), (e.binding.wire_profile !== "remote_query.v2" || e.binding.feature_profile !== "canonical_root_predicates.v1") && Y("intent.binding", "unsupported bound profile", "invalid_query"), (!Array.isArray(e.select) || !e.select.length || e.select.length > 100 || new Set(e.select).size !== e.select.length) && Y("intent.select", "unique nonempty selection required", "invalid_query"), e.select.forEach((e) => sd(of(e, "intent.select"), "intent.select", 16384)), Zf(e.predicate, e.predicate?.kind === "absent" ? ["kind"] : ["kind", "tree"], "intent.predicate"), ["absent", "tree"].includes(e.predicate.kind) || Y("intent.predicate", "unknown predicate kind", "invalid_query");
	let t = 0;
	function n(e, r) {
		af(e, "intent.predicate.tree"), (++t > 20 || r > 4) && Y("intent.predicate.tree", "node/depth bound exceeded", "invalid_query");
		let i = ["and", "or"].filter((t) => Object.hasOwn(e, t));
		if (i.length) {
			i.length !== 1 && Y("intent.predicate.tree", "mixed group kinds", "invalid_query"), Zf(e, i, "intent.predicate.tree"), (!Array.isArray(e[i[0]]) || !e[i[0]].length) && Y("intent.predicate.tree", "empty executable group", "invalid_query"), e[i[0]].forEach((e) => n(e, r + 1));
			return;
		}
		let a = ["is_null", "is_not_null"].includes(e.op);
		Zf(e, a ? ["field", "op"] : [
			"field",
			"op",
			"value"
		], "intent.predicate.tree"), [
			"eq",
			"ne",
			"gt",
			"gte",
			"lt",
			"lte",
			"is_null",
			"is_not_null"
		].includes(e.op) || Y("intent.predicate.tree.op", "unsupported operator"), sd(of(e.field, "intent.predicate.tree.field"), "intent.predicate.tree.field", 16384), !a && typeof e.value != "string" && typeof e.value != "boolean" && Y("intent.predicate.tree.value", "typed text or boolean required", "invalid_query"), typeof e.value == "string" && sd(e.value, "intent.predicate.tree.value", 16384);
	}
	e.predicate.kind === "tree" && n(e.predicate.tree, 1), (!Array.isArray(e.order_by) || e.order_by.length > 10) && Y("intent.order_by", "order bound exceeded", "invalid_query");
	let r = /* @__PURE__ */ new Set();
	e.order_by.forEach((e) => {
		Zf(e, ["field", "direction"], "intent.order_by"), sd(of(e.field, "intent.order_by.field"), "intent.order_by.field", 16384), (r.has(e.field) || !["asc", "desc"].includes(e.direction)) && Y("intent.order_by", "duplicate or invalid order", "invalid_query"), r.add(e.field);
	}), sf(e.limit, "intent.limit", 1), sf(e.offset, "intent.offset"), (e.limit > 100 || e.offset > 1e5) && Y("intent", "paging bound exceeded", "invalid_query"), Zf(e.presentation, ["timezone", "locale"], "intent.presentation"), vd(e.presentation.timezone), sd(of(e.presentation.locale, "intent.presentation.locale"), "intent.presentation.locale", 16384);
	try {
		new Intl.NumberFormat(e.presentation.locale);
	} catch {
		Y("intent.presentation.locale", "unknown locale", "invalid_query");
	}
	return e;
}
function ep(e) {
	let t = e?.features;
	return t || Y("features", "recursive mode unavailable"), hd(t, e.canonical_fields ? e : {
		domain: e.metadata?.domain ?? t.domain,
		manifest: e.manifest,
		canonicalDomain: e.canonicalDomain
	}), t;
}
function tp(e, t) {
	$f(e);
	let n = ep(t), r = Qf(n);
	Object.keys(r).some((t) => e.binding[t] !== r[t]) && Y("intent.binding", "publication or feature revision changed; retain state and reload", "stale_domain_fingerprint");
	let i = new Map(n.fields.map((e) => [e.id, e])), a = (e) => {
		let t = i.get(e);
		return t || Y("intent.field", "unresolved opaque field ID", "invalid_field"), t;
	};
	e.select.forEach(a), e.order_by.forEach((e) => a(e.field));
	function o(e) {
		if (Object.hasOwn(e, "and") || Object.hasOwn(e, "or")) {
			(e.and ?? e.or).forEach(o);
			return;
		}
		let t = a(e.field);
		t.operators.includes(e.op) || Y("intent.predicate.tree.op", "operator unavailable for field"), ["is_null", "is_not_null"].includes(e.op) || gd(e.value, t, "intent.predicate.tree.value", !0);
	}
	return e.predicate.kind === "tree" && o(e.predicate.tree), e;
}
function np(e, t) {
	tp(e, t);
	let n = new Map(t.features.fields.map((e) => [e.id, e]));
	function r(e) {
		if (Object.hasOwn(e, "and")) return { and: e.and.map(r) };
		if (Object.hasOwn(e, "or")) return { or: e.or.map(r) };
		let t = {
			field: n.get(e.field).path,
			op: e.op
		};
		return Object.hasOwn(e, "value") && (t.value = e.value), t;
	}
	let i = {
		select: e.select.map((e) => n.get(e).path),
		order_by: e.order_by.map((e) => ({
			field: n.get(e.field).path,
			direction: e.direction
		})),
		limit: e.limit,
		offset: e.offset,
		timezone: e.presentation.timezone
	};
	return e.predicate.kind === "tree" && (i.where = r(e.predicate.tree)), _d(i, t.features), i;
}
function rp(e, t) {
	let { value: n, numberTokens: r } = cd(e, {
		tokens: !0,
		maxBytes: 65536
	});
	return Zf(n, [
		"format",
		"format_version",
		"intent"
	], "state"), (n.format !== "selecto.root-predicate-state" || n.format_version !== 1 || r.get("/format_version") !== "1" || r.get("/intent/format_version") !== "1") && Y("state", "unknown/noninteger root state version", "invalid_query"), $f(n.intent), t && tp(n.intent, t), n;
}
function ip(e) {
	let t = JSON.stringify(e);
	rp(t);
	let n = encodeURIComponent(t);
	return n.length > 65536 && Y("state", "encoded state exceeds 64KiB", "invalid_query"), n;
}
function ap(e, t) {
	(typeof e != "string" || e.length > 65536) && Y("state", "encoded state exceeds 64KiB", "invalid_query");
	let n = e;
	if (!n.trimStart().startsWith("{")) try {
		n = decodeURIComponent(n);
	} catch {
		Y("state", "invalid URI escaping", "invalid_query");
	}
	return rp(n, t);
}
function op(e, t, n) {
	let r = np(t, n);
	Sd(e, {
		fingerprint: t.binding.fingerprint,
		query: r,
		features: n.features
	});
	let i = new Map(n.features.fields.map((e) => [e.path, e])), a = e.data.columns.map((e) => ({
		id: i.get(e.field).id,
		label: e.label,
		type: e.type === "string" ? "text" : e.type,
		encoding: e.encoding
	}));
	return {
		schema: "selecto.spa.query-response/v1",
		columns: a,
		rows: e.data.rows.map((t) => Object.fromEntries(e.data.columns.map((e, n) => [a[n].id, Array.isArray(t) ? t[n] : t[e.id]]))),
		page: {
			number: Math.floor(t.offset / t.limit) + 1,
			size: t.limit
		},
		metadata: { canonical: {
			fingerprint: t.binding.fingerprint,
			publication: t.binding.publication,
			hasMore: e.data.page.has_more
		} }
	};
}
function sp(e) {
	return Dd(e), {
		domain_id: e.domain.id,
		fingerprint: e.domain.fingerprint,
		publication: e.domain.publication,
		wire_profile: "remote_query.v1",
		feature_profile: "canonical_nested_detail.v1",
		feature_revision: e.revision
	};
}
function cp(e, t, n = 256) {
	return sd(of(e, t), t, n), /[\r\n]/.test(e) && Y(t, "line breaks unavailable", "invalid_query"), e;
}
function lp(e) {
	try {
		Zf(e, [
			"format",
			"format_version",
			"mode",
			"binding",
			"collection_id",
			"select",
			"filters",
			"order_by",
			"limit",
			"offset",
			"row_format",
			"presentation",
			...Object.hasOwn(e, "as_of") ? ["as_of"] : []
		], "nested.intent"), Object.hasOwn(e, "as_of") && Qu(e.as_of);
	} catch (t) {
		throw e && typeof e == "object" && !Array.isArray(e) && [
			"where",
			"child_order_by",
			"formatter"
		].some((t) => Object.hasOwn(e, t)) ? ff(t, "closed-intent-violation") : t;
	}
	(e.format !== "selecto.nested-detail-ui-intent" || e.format_version !== 1 || e.mode !== "nested") && Y("nested.intent", "unknown nested mode/version", "invalid_query"), Zf(e.binding, [
		"domain_id",
		"fingerprint",
		"publication",
		"wire_profile",
		"feature_profile",
		"feature_revision"
	], "nested.intent.binding");
	for (let t of Object.values(e.binding)) cp(t, "nested.intent.binding", 1024);
	(e.binding.wire_profile !== "remote_query.v1" || e.binding.feature_profile !== "canonical_nested_detail.v1") && Y("nested.intent.binding", "unsupported bound profile"), cp(e.collection_id, "nested.intent.collection_id"), (!Array.isArray(e.select) || e.select.length < 2 || e.select.length > 21) && Y("nested.intent.select", "selection bound", "invalid_query");
	let t = /* @__PURE__ */ new Set(), n = 0;
	e.select.forEach((e) => {
		Array.isArray(e) ? (n++, (!e.length || e.length > 20 || new Set(e).size !== e.length) && Y("nested.intent.select", "child selection bound/duplicate", "invalid_query"), e.forEach((e) => cp(e, "nested.intent.child"))) : (cp(e, "nested.intent.select"), t.has(e) && Y("nested.intent.select", "duplicate root ID", "invalid_query"), t.add(e));
	}), (n !== 1 || !t.size || t.size > 20) && Y("nested.intent.select", "one collection and root selection required", "invalid_query"), (!Array.isArray(e.filters) || e.filters.length > 20) && Y("nested.intent.filters", "filter bound", "invalid_query");
	let r = /* @__PURE__ */ new Set();
	e.filters.forEach((e) => {
		let t = ["is_null", "is_not_null"].includes(e?.op);
		Zf(e, t ? [
			"id",
			"field",
			"op"
		] : [
			"id",
			"field",
			"op",
			"value"
		], "nested.intent.filter"), cp(e.id, "nested.intent.filter.id", 128), (/[\u0000-\u001f\u007f]/.test(e.id) || r.has(e.id)) && Y("nested.intent.filter.id", "control/duplicate filter ID", "invalid_query"), r.add(e.id), cp(e.field, "nested.intent.filter.field"), [
			"eq",
			"ne",
			"gt",
			"gte",
			"lt",
			"lte",
			"is_null",
			"is_not_null",
			"on"
		].includes(e.op) || Y("nested.intent.filter.op", "unknown operator"), t || (typeof e.value != "string" && typeof e.value != "boolean" && Y("nested.intent.filter.value", "typed text/boolean required", "invalid_query"), typeof e.value == "string" && sd(e.value, "nested.intent.filter.value", 16384));
	}), (!Array.isArray(e.order_by) || e.order_by.length > 10) && Y("nested.intent.order_by", "order bound", "invalid_query");
	let i = /* @__PURE__ */ new Set();
	return e.order_by.forEach((e) => {
		Zf(e, ["field", "direction"], "nested.intent.order"), cp(e.field, "nested.intent.order.field"), (i.has(e.field) || !["asc", "desc"].includes(e.direction)) && Y("nested.intent.order", "duplicate/direction", "invalid_query"), i.add(e.field);
	}), sf(e.limit, "nested.intent.limit", 1), sf(e.offset, "nested.intent.offset"), (e.limit > 25 || e.offset > 1e5) && Y("nested.intent.page", "page bound", "invalid_query"), ["arrays", "objects"].includes(e.row_format) || Y("nested.intent.row_format", "unknown format", "invalid_query"), Zf(e.presentation, ["timezone", "locale"], "nested.intent.presentation"), (e.presentation.timezone !== "UTC" || e.presentation.locale !== "en-US") && Y("nested.intent.presentation", "first browser presentation is UTC/en-US"), e;
}
function up(e) {
	let t = sp(e), n = e.collections[0], r = new Map(e.root_fields.map((e) => [e.path, e.id])), i = new Map(n.fields.map((e) => [e.path, e.id]));
	return {
		format: "selecto.nested-detail-ui-intent",
		format_version: 1,
		mode: "nested",
		binding: t,
		collection_id: n.id,
		select: e.defaults.select.map((e) => Array.isArray(e) ? e.map((e) => i.get(e)) : r.get(e)),
		filters: [],
		order_by: [],
		limit: 25,
		offset: 0,
		row_format: "arrays",
		presentation: {
			timezone: "UTC",
			locale: "en-US"
		}
	};
}
function dp(e, t, n = {}) {
	try {
		return fp(e, t);
	} catch (e) {
		throw ff(e, n.origin === "state" ? "invalid-nested-state" : "invalid-nested-intent");
	}
}
function fp(e, t) {
	lp(e);
	let n = t?.features;
	n || pf("nested.features", "nested detail unavailable", "operation_unsupported", "nested-unavailable");
	try {
		Dd(n, t);
	} catch (e) {
		throw ff(e, "nested-unavailable");
	}
	let r = sp(n);
	Object.keys(r).some((t) => e.binding[t] !== r[t]) && pf("nested.intent.binding", "publication/revision changed; retain state", "stale_nested_detail_context", "stale-nested-context");
	let i = n.collections[0], a = new Map(n.root_fields.map((e) => [e.id, e])), o = new Map(i.fields.map((e) => [e.id, e]));
	e.collection_id !== i.id && pf("nested.intent.collection_id", "unpublished collection", "invalid_field", "unpublished-field-id");
	let s = (e, t) => {
		let n = t.get(e);
		return n || pf("nested.intent.field", "unpublished opaque ID", "invalid_field", "unpublished-field-id"), n;
	};
	return e.select.forEach((e) => Array.isArray(e) ? e.forEach((e) => s(e, o)) : s(e, a)), e.order_by.forEach((e) => s(e.field, a)), e.filters.forEach((e) => {
		let t = s(e.field, a);
		t.operators.includes(e.op) || Y("nested.intent.filter.op", "unavailable operator"), e.op === "on" ? Xu(e.value, t.type, "nested.intent.filter.value") : Object.hasOwn(e, "value") && Nd(e.value, t, "nested.intent.filter.value", { author: !0 });
	}), e;
}
function pp(e, t) {
	dp(e, t);
	let n = t.features.collections[0], r = new Map(t.features.root_fields.map((e) => [e.id, e])), i = new Map(n.fields.map((e) => [e.id, e])), a = {
		select: e.select.map((e) => Array.isArray(e) ? e.map((e) => i.get(e).path) : r.get(e).path),
		filters: e.filters.map((e) => ({
			field: r.get(e.field).path,
			op: e.op,
			...Object.hasOwn(e, "value") ? { value: e.op === "on" ? Xu(e.value, r.get(e.field).type) : e.value } : {}
		})),
		order_by: e.order_by.map((e) => ({
			field: r.get(e.field).path,
			direction: e.direction
		})),
		limit: e.limit,
		offset: e.offset,
		row_format: e.row_format,
		timezone: e.presentation.timezone
	};
	return e.as_of !== void 0 && (a.as_of = e.as_of), Pd(a, t.features), a;
}
function mp(e, t) {
	try {
		let { value: n, numberTokens: r } = cd(e, {
			tokens: !0,
			maxBytes: 65536
		});
		Zf(n, [
			"format",
			"format_version",
			"intent"
		], "nested.state"), (n.format !== "selecto.nested-detail-state" || n.format_version !== 1 || r.get("/format_version") !== "1" || r.get("/intent/format_version") !== "1") && Y("nested.state", "unknown/noninteger version", "invalid_query");
		for (let e of ["limit", "offset"]) /^(?:0|[1-9]\d*)$/.test(r.get(`/intent/${e}`) ?? "") || Y("nested.state", "noninteger page token", "invalid_query");
		return lp(n.intent), t && dp(n.intent, t, { origin: "state" }), n;
	} catch (e) {
		throw ff(e, e instanceof uf && e.path === "JSON" && e.validationReason === "utf8-byte-limit" ? "state-limit" : "invalid-nested-state");
	}
}
function hp(e) {
	let t = JSON.stringify(e);
	mp(t);
	let n = encodeURIComponent(t);
	return n.length > 65536 && pf("nested.state", "encoded state exceeds64KiB", "invalid_query", "state-limit"), n;
}
function gp(e, t) {
	typeof e != "string" && pf("nested.state", "state exceeds64KiB", "invalid_query", "invalid-nested-state"), e.length > 65536 && pf("nested.state", "state exceeds64KiB", "invalid_query", "state-limit");
	let n = e;
	if (!n.trimStart().startsWith("{")) try {
		n = decodeURIComponent(n);
	} catch {
		pf("nested.state", "invalid URI layer", "invalid_query", "invalid-nested-state");
	}
	return mp(n, t);
}
function _p(e, t) {
	of(e, "nested.console.path"), e.includes("#") && Y("nested.console.path", "fragment reserved for nested handoff"), lf(e.split("?")[0]);
	let n = new URLSearchParams();
	return n.set("nested_request", hp(t)), `${e}#${n}`;
}
function vp(e, t, n, r = {}) {
	let i = pp(t, n), a = n.features;
	Bd(e, {
		query: i,
		features: a,
		context: kd(a),
		pinDomain: r.pinDomain
	});
	let o = a.collections[0], s = new Map(a.root_fields.map((e) => [e.path, e])), c = new Map(o.fields.map((e) => [e.path, e])), l = (e) => ({
		id: e.id,
		key: e.id,
		path: e.path,
		label: e.label,
		type: e.type === "string" ? "text" : e.type,
		encoding: e.encoding,
		nullable: e.nullable
	}), u = i.select.find(Array.isArray).map((e) => c.get(e)), d = i.select.map((e) => Array.isArray(e) ? {
		id: o.id,
		path: o.path,
		label: o.label,
		type: "nested",
		encoding: "json",
		nullable: !1,
		nestedFields: u.map(l),
		complete: !0,
		limit: 20
	} : l(s.get(e)));
	return {
		schema: "selecto.spa.query-response/v1",
		columns: d,
		rows: e.data.rows.map((t) => Object.fromEntries(d.map((n, r) => {
			let i = e.data.columns[r], a = Array.isArray(t) ? t[r] : t[i.id];
			return [n.id, n.type === "nested" ? a.map((e) => Object.fromEntries(u.map((t, n) => [t.id, Array.isArray(e) ? e[n] : e[t.path]]))) : a];
		}))),
		page: {
			number: Math.floor(t.offset / t.limit) + 1,
			size: t.limit
		},
		metadata: { canonical: {
			profile: "canonical_nested_detail.v1",
			fingerprint: t.binding.fingerprint,
			publication: t.binding.publication,
			hasMore: e.data.page.has_more,
			nestedContext: kd(a),
			completeChildren: !0
		} }
	};
}
//#endregion
//#region src/api/validation.ts
var yp = class extends Error {
	issues;
	constructor(e) {
		super(e.map((e) => e.message).join("; ")), this.name = "SelectoProtocolError", this.issues = e;
	}
};
function bp(e, t) {
	let n = [];
	try {
		vf(e, t);
	} catch (e) {
		n.push(X("unsupported_protocol", "request", e instanceof Error ? e.message : String(e)));
	}
	t.state.aggregateGrid && (!e.capabilities.includes("aggregate_grid") || t.view !== "aggregate" || t.state.groupBy.length !== 2 || t.state.aggregates.length !== 1 || t.state.rollup !== !1) && n.push(X("invalid_grid_shape", "state.aggregateGrid", "Grid requires host support, two groups, one measure and rollup disabled."));
	let r = new Set(e.fields.map((e) => e.id));
	t.schema !== El.queryRequest && n.push(X("unsupported_protocol", "schema", `Expected query schema '${El.queryRequest}', got '${t.schema}'.`)), t.domainId !== e.id && n.push(X("domain_mismatch", "domainId", `Expected domain '${e.id}', got '${t.domainId}'.`)), e.views.some((e) => e.id === t.view) || n.push(X("unknown_view", "view", `Unknown view '${t.view}'.`)), t.state.selected.forEach((t, i) => {
		if (!r.has(t)) {
			n.push(X("unknown_field", `state.selected.${i}`, `Unknown selected field '${t}'.`));
			return;
		}
		Np(e, t)?.selectable === !1 && n.push(X("field_not_selectable", `state.selected.${i}`, `Field '${t}' is not selectable.`));
	}), Ep(e, t.state.fieldConfigs, new Set(t.state.selected), "state.fieldConfigs", n, !1), t.state.orderBy.forEach((t, r) => {
		Cp(e, t, `state.orderBy.${r}`, n);
	});
	let i = /* @__PURE__ */ new Set();
	t.state.groupBy.forEach((t, r) => {
		let a = Mp(e, t, `state.groupBy.${r}`, n, "field_not_groupable", "groupable");
		if (a?.dimension) {
			let e = `${a.dimension.keyField}\u0000${a.dimension.displayField}`;
			i.has(e) && n.push(X("duplicate_dimension_group", `state.groupBy.${r}`, `Dimension '${a.dimension.label ?? a.label}' can only be grouped once.`)), i.add(e);
		}
	}), Ep(e, t.state.groupConfigs, new Set(t.state.groupBy), "state.groupConfigs", n, !0), t.state.aggregates.forEach((t, r) => {
		wp(e, t, `state.aggregates.${r}`, n);
	}), zp(e, t, n), Up(e, t, n), Wp(t, n);
	let a = t.state.rowClickAction, o = /* @__PURE__ */ new Set([
		"",
		"__default_modal__",
		...(e.detailActions ?? []).map((e) => e.id),
		...(e.rowActions ?? []).map((e) => e.id)
	]);
	return a !== void 0 && !o.has(a) && n.push(X("unknown_row_click_action", "state.rowClickAction", `Unknown row click action '${a}'.`)), xp(e, t, n), Ap(e, t.filters, "filters", n), (!Number.isInteger(t.page.number) || t.page.number < 1) && n.push(X("invalid_page", "page.number", "Page number must be a positive integer.")), (!Number.isInteger(t.page.size) || t.page.size < 1 || t.page.size > 500) && n.push(X("invalid_page", "page.size", "Page size must be between 1 and 500.")), n;
}
function xp(e, t, n) {
	let r = t.state.queryLibrary;
	if (!r) return;
	let i = e.queryLibrary ?? {
		views: [],
		segments: []
	}, a = r.view ? i.views.find((e) => e.id === r.view) : void 0;
	r.view && !a && n.push(X("unknown_query_library_view", "state.queryLibrary.view", `Unknown query-library view '${r.view}'.`)), r.segments.forEach((e, t) => {
		i.segments.some((t) => t.id === e) || n.push(X("unknown_query_library_segment", `state.queryLibrary.segments.${t}`, `Unknown query-library segment '${e}'.`));
	});
	let o = /* @__PURE__ */ new Set([...a?.segments ?? [], ...r.segments]), s = i.segments.filter((e) => o.has(e.id)).flatMap((e) => e.parameters).filter((e, t, n) => n.findIndex((t) => t.id === e.id) === t), c = new Set(s.map((e) => e.id));
	Object.keys(r.parameters).forEach((e) => {
		c.has(e) || n.push(X("unknown_query_library_parameter", `state.queryLibrary.parameters.${e}`, `Unknown or inactive query-library parameter '${e}'.`));
	}), s.forEach((e) => {
		let t = r.parameters[e.id];
		e.required && (t == null || t === "") && n.push(X("missing_query_library_parameter", `state.queryLibrary.parameters.${e.id}`, `Query-library parameter '${e.id}' is required.`));
	});
}
function Sp(e, t) {
	let n = bp(e, t);
	if (n.length > 0) throw new yp(n);
}
function Cp(e, t, n, r) {
	Mp(e, t.field, `${n}.field`, r, "field_not_sortable", "sortable"), t.direction !== "asc" && t.direction !== "desc" && r.push(X("invalid_sort_direction", `${n}.direction`, "Sort direction must be 'asc' or 'desc'."));
}
function wp(e, t, n, r) {
	let i = Mp(e, t.field, `${n}.field`, r, "field_not_aggregatable", "aggregatable");
	i && ((i.aggregateFunctions ?? ["count"]).includes(t.function) || r.push(X("unsupported_aggregate_function", `${n}.function`, `Field '${t.field}' does not support '${t.function}'.`)), t.format && kp([
		"count",
		"count_distinct",
		"true_count",
		"false_count",
		"buckets",
		"age_buckets"
	].includes(t.function) ? "integer" : t.function === "avg" || t.function === "true_percentage" ? "decimal" : i.type, t.format, `${n}.format`, r), t.ignoreNulls !== void 0 && t.ignoreNulls !== !0 && t.ignoreNulls !== !1 && t.ignoreNulls !== "auto" && r.push(X("unsupported_aggregate_option", `${n}.ignoreNulls`, "NULL handling must be true, false, or \"auto\".")), t.ignoreNulls !== void 0 && t.function !== "sum" && r.push(X("unsupported_aggregate_option", `${n}.ignoreNulls`, "NULL handling can only be configured for SUM measures.")), ["buckets", "age_buckets"].includes(t.function) ? Tp(t.bucketRanges) || r.push(X("unsupported_aggregate_option", `${n}.bucketRanges`, "Bucket measures require explicit ranges such as '0-10, 11-25, 26+'.")) : t.bucketRanges !== void 0 && r.push(X("unsupported_aggregate_option", `${n}.bucketRanges`, "Bucket ranges can only be configured for bucket measures.")));
}
function Tp(e) {
	return e?.trim() ? e.split(",").every((e) => {
		let t = e.trim();
		if (/^\d+$/.test(t) || /^\d+\+$/.test(t) || /^-\d+$/.test(t)) return !0;
		let n = /^(\d+)-(\d+)$/.exec(t);
		return n !== null && Number(n[1]) <= Number(n[2]);
	}) : !1;
}
function Ep(e, t, n, r, i, a) {
	Object.entries(t ?? {}).forEach(([t, o]) => {
		let s = Np(e, t);
		if (!s || !n.has(t)) {
			if (!a) return;
			i.push(X("inactive_field_configuration", `${r}.${t}`, `Configuration references inactive field '${t}'.`));
			return;
		}
		o.format && kp(s.type, o.format, `${r}.${t}.format`, i), a ? Dp(s, o, `${r}.${t}`, i) : (o.groupFormat || o.bucketRanges || o.prefixLength || o.excludeArticles) && i.push(X("invalid_group_configuration", `${r}.${t}`, "Grouping options are only valid for active group fields."));
	});
}
function Dp(e, t, n, r) {
	let i = t.groupFormat;
	if (!i) return;
	if (e.dimension) {
		r.push(X("unsupported_group_format", `${n}.groupFormat`, `Dimension '${e.dimension.label ?? e.label}' uses its governed display field and cannot be reformatted.`));
		return;
	}
	let a = e.type;
	if (!Pl(e).some((e) => e.value === i)) {
		r.push(X("unsupported_group_format", `${n}.groupFormat`, `Group format '${i}' is not supported for '${a}' values.`));
		return;
	}
	let o = [
		"buckets",
		"age_buckets",
		"custom_buckets",
		"year_buckets"
	].includes(i);
	o && !Op(t.bucketRanges, i === "custom_buckets", i === "buckets" || i === "year_buckets") && r.push(X("invalid_group_configuration", `${n}.bucketRanges`, "Enter comma-separated ranges such as 0-10, 11+, -5, or */10.")), !o && t.bucketRanges !== void 0 && r.push(X("invalid_group_configuration", `${n}.bucketRanges`, "Bucket ranges require a bucket group format.")), i === "text_prefix" ? t.prefixLength !== void 0 && (!Number.isInteger(t.prefixLength) || t.prefixLength < 1 || t.prefixLength > 10) && r.push(X("invalid_group_configuration", `${n}.prefixLength`, "Prefix length must be an integer from 1 to 10.")) : (t.prefixLength !== void 0 || t.excludeArticles !== void 0) && r.push(X("invalid_group_configuration", n, "Prefix options require the Text prefix group format."));
}
function Op(e, t, n) {
	return e?.trim() ? n && /^\s*\*\/[1-9]\d*\s*$/.test(e) ? !0 : e.split(",").every((e) => {
		let n = e.trim();
		return /^\d+$/.test(n) || /^\d+-\d+$/.test(n) || /^\d+\+$/.test(n) || /^-\d+$/.test(n) ? !0 : t && /^(today|yesterday|tomorrow)$/i.test(n);
	}) : !1;
}
function kp(e, t, n, r) {
	Ml(e).some((e) => e.value === t) || r.push(X("unsupported_display_format", n, `Display format '${t}' is not supported for '${e}' values.`));
}
function Ap(e, t, n, r) {
	t.conjunction !== "and" && t.conjunction !== "or" && r.push(X("invalid_filter_conjunction", `${n}.conjunction`, "Filter conjunction must be 'and' or 'or'.")), t.items.forEach((t, i) => {
		let a = `${n}.items.${i}`;
		if (Pp(t)) {
			Ap(e, t, a, r);
			return;
		}
		jp(e, t, a, r);
	});
}
function jp(e, t, n, r) {
	let i = Np(e, t.field);
	if (!i) {
		r.push(X("unknown_field", `${n}.field`, `Unknown filter field '${t.field}'.`));
		return;
	}
	if ((i.filterOperators ?? []).includes(t.operator) || r.push(X("unsupported_filter_operator", `${n}.operator`, `Field '${t.field}' does not support '${t.operator}'.`)), t.groupConfig && Dp(i, t.groupConfig, `${n}.groupConfig`, r), t.operator === "on") try {
		Xu(t.value, i.type);
	} catch (e) {
		r.push(X("invalid_filter_value", `${n}.value`, e instanceof Error ? e.message : String(e)));
	}
	if ((t.operator === "in" || t.operator === "not_in") && !t.groupConfig) {
		let e = Array.isArray(t.value) ? t.value : [t.value];
		(e.length < 1 || e.length > 1e3 || e.some((e) => !Rp(e))) && r.push(X("invalid_filter_value", `${n}.value`, "Choose between 1 and 1000 values."));
	}
	if (i.choices && i.choices.length > 0 && !t.groupConfig && Fp.has(t.operator)) {
		let e = new Set(i.choices.map((e) => Lp(e.value))), a = Array.isArray(t.value) ? t.value : [t.value];
		(t.operator !== "equals" && t.operator !== "not_equals" || t.value !== "" && t.value !== null && t.value !== void 0) && a.some((t) => !e.has(Lp(t))) && r.push(X("invalid_filter_choice", `${n}.value`, `Choose an available value for '${i.label}'.`));
	}
	let a = new Set(kl(i).flatMap((e) => e.choices.map((e) => e.value)));
	t.operator === "date_shortcut" && (typeof t.value != "string" || !a.has(t.value)) && r.push(X("invalid_date_shortcut", `${n}.value`, `Date shortcut '${String(t.value ?? "")}' is not available.`));
}
function Mp(e, t, n, r, i, a) {
	let o = Np(e, t);
	return o ? (o[a] || r.push(X(i, n, `Field '${t}' is not ${a}.`)), o) : (r.push(X("unknown_field", n, `Unknown field '${t}'.`)), null);
}
function Np(e, t) {
	return e.fields.find((e) => e.id === t);
}
function Pp(e) {
	return "conjunction" in e;
}
function X(e, t, n) {
	return {
		code: e,
		path: t,
		message: n
	};
}
var Fp = /* @__PURE__ */ new Set([
	"equals",
	"not_equals",
	"in",
	"not_in"
]), Ip = /* @__PURE__ */ new Set([
	...Sl.map((e) => e.value),
	"number",
	"plain",
	"percent",
	"date_short",
	"date_medium",
	"date_long",
	"datetime_short",
	"datetime_medium",
	"time_short",
	"time_medium",
	"yes_no"
]);
function Lp(e) {
	return typeof e == "string" ? e : JSON.stringify(e ?? null);
}
function Rp(e) {
	return typeof e == "string" ? e.length > 0 : typeof e == "number" && Number.isFinite(e) || typeof e == "boolean";
}
function zp(e, t, n) {
	let r = t.state.columns;
	if (r === void 0) return;
	if (!Array.isArray(r) || r.length < 1 || r.length > 200) {
		n.push(X("invalid_columns", "state.columns", "Detail columns must list 1 to 200 entries."));
		return;
	}
	let i = [], a = /* @__PURE__ */ new Map();
	r.forEach((t, r) => {
		let o = `state.columns.${r}`, s = Np(e, t.field);
		s ? s.selectable === !1 && n.push(X("field_not_selectable", `${o}.field`, `Field '${t.field}' is not selectable.`)) : n.push(X("unknown_field", `${o}.field`, `Unknown column field '${t.field}'.`)), i.includes(t.field) || i.push(t.field), a.set(t.field, (a.get(t.field) ?? 0) + 1), s?.relationship?.cardinality === "many" && (a.get(t.field) ?? 0) > 1 && n.push(X("unsupported_repeated_column", o, `To-many field '${t.field}' can appear only once.`)), t.alias !== void 0 && (t.alias.length > 80 || /[\u0000-\u001f\u007f]/u.test(t.alias)) && n.push(X("invalid_column_alias", `${o}.alias`, "Column labels are limited to 80 printable characters.")), t.format !== void 0 && !Ip.has(t.format) && n.push(X("unsupported_column_format", `${o}.format`, `Display format '${t.format}' is not supported.`));
	}), i.join("\0") !== t.state.selected.join("\0") && n.push(X("columns_mismatch", "state.columns", "Distinct column fields must equal the selected fields in order."));
}
var Bp = /^[a-z][a-z0-9_]{0,63}$/u, Vp = /^[a-z][a-z0-9_]{0,31}$/u, Hp = /^#[0-9a-f]{6}$/iu;
function Up(e, t, n) {
	let r = t.state.graph;
	if (!r) return;
	r.seriesGroup !== void 0 && !t.state.groupBy.includes(r.seriesGroup) && n.push(X("invalid_series_group", "state.graph.seriesGroup", "The series group must be one of the selected groups."));
	let i = r.measures ?? [];
	i.length > Math.min(12, t.state.aggregates.length) && n.push(X("invalid_graph_series", "state.graph.measures", "Graph series options must align with at most 12 measures."));
	let a = /* @__PURE__ */ new Set();
	i.forEach((r, i) => {
		let o = `state.graph.measures.${i}`;
		if (r.seriesId !== void 0 && (Bp.test(r.seriesId) ? a.has(r.seriesId) && n.push(X("duplicate_series_id", `${o}.seriesId`, `Duplicate series id '${r.seriesId}'.`)) : n.push(X("invalid_series_id", `${o}.seriesId`, "Series ids use lowercase letters, digits, and underscores.")), a.add(r.seriesId)), r.chartType !== void 0 && ![
			"auto",
			"bar",
			"line",
			"area",
			"tail"
		].includes(r.chartType) && n.push(X("unsupported_series_chart_type", `${o}.chartType`, "Series style must be auto, bar, line, area, or tail.")), r.axis !== void 0 && ![
			"auto",
			"left",
			"right"
		].includes(r.axis) && n.push(X("unsupported_series_axis", `${o}.axis`, "Series axis must be auto, left, or right.")), r.stack !== void 0 && r.stack !== "" && !Vp.test(r.stack) && n.push(X("invalid_series_stack", `${o}.stack`, "Stack groups use lowercase letters, digits, and underscores.")), r.color !== void 0 && r.color !== "" && !Hp.test(r.color) && n.push(X("invalid_series_color", `${o}.color`, "Series colors must be #RRGGBB.")), r.transform) {
			let a = t.state.aggregates[i];
			(a ? Np(e, a.field)?.graphTransforms?.[a.function] ?? [] : []).includes(r.transform.type) || n.push(X("unsupported_transform", `${o}.transform.type`, `Transform '${r.transform.type}' is not available for this measure.`));
			let { window: s, alpha: c } = r.transform;
			(s !== void 0 && (!Number.isInteger(s) || s < 2 || s > 365) || c !== void 0 && (!(c > 0) || c > 1)) && n.push(X("invalid_transform_parameters", `${o}.transform`, "Window must be 2-365 and alpha in (0, 1]."));
		}
	});
}
function Wp(e, t) {
	let { aggregateGridColorize: n, aggregateGridColorScale: r, aggregateGrid: i } = e.state;
	n && !i && t.push(X("invalid_grid_colorize", "state.aggregateGridColorize", "Colorize requires the aggregate grid.")), r !== void 0 && r !== "linear" && r !== "log" && t.push(X("unsupported_grid_color_scale", "state.aggregateGridColorScale", "Color scale must be linear or log."));
}
//#endregion
//#region src/lib/columnOccurrences.ts
function Gp(e, t = !0) {
	return t && e.columns && e.columns.length > 0 ? e.columns.map((e) => ({ ...e })) : e.selected.map((t) => Xp({
		field: t,
		alias: e.fieldConfigs?.[t]?.alias,
		format: e.fieldConfigs?.[t]?.format
	}));
}
function Kp(e, t = {}) {
	let n = [], r = {}, i = !1;
	return e.forEach((e) => {
		if (n.includes(e.field)) {
			i = !0;
			return;
		}
		n.push(e.field);
		let a = {
			...Zp(t[e.field]),
			...e.alias ? { alias: e.alias } : {},
			...e.format ? { format: e.format } : {}
		};
		Object.keys(a).length > 0 && (r[e.field] = a);
	}), {
		selected: n,
		fieldConfigs: r,
		...i ? { columns: e.map(Xp) } : {}
	};
}
function qp(e, t) {
	let n = e[t].field, r = e.slice(0, t + 1).filter((e) => e.field === n).length;
	return r === 1 ? n : `${n}~${r}`;
}
function Jp(e) {
	return Object.fromEntries(e.flatMap((t, n) => {
		let { field: r, ...i } = Xp(t);
		return Object.keys(i).length > 0 ? [[qp(e, n), i]] : [];
	}));
}
function Yp(e, t, n) {
	return t.map((t, r) => t === null || e[t] === void 0 ? n(r) : e[t]);
}
function Xp(e) {
	return {
		field: e.field,
		...e.alias ? { alias: e.alias } : {},
		...e.format ? { format: e.format } : {}
	};
}
function Zp(e) {
	if (!e) return {};
	let { alias: t, format: n, ...r } = e;
	return r;
}
var Qp = "Add a column again to show it twice with its own label and format.", $p = "Each column can be added once; this host does not support repeated columns.", em = "Already set; this host does not support adding it again";
function tm(e, t) {
	if (t || e.columns === void 0) return e;
	let { columns: n, ...r } = e;
	return r;
}
//#endregion
//#region src/lib/filterChoices.ts
var nm = /* @__PURE__ */ new Set([
	"equals",
	"not_equals",
	"in",
	"not_in"
]);
function rm(e) {
	return e === "in" || e === "not_in";
}
function im(e, t) {
	return (e?.choices?.length ?? 0) > 0 && nm.has(t.operator) && !t.groupConfig;
}
function am(e, t) {
	let n = new Set(cm(t).map(Lp)), r = /* @__PURE__ */ new Set(), i = (e.choices ?? []).map((e) => {
		let t = Lp(e.value);
		return r.add(t), {
			key: t,
			label: e.label,
			selected: n.has(t),
			unavailable: !1
		};
	});
	return cm(t).forEach((e) => {
		let t = Lp(e);
		r.has(t) || i.push({
			key: t,
			label: "Unavailable option",
			selected: !0,
			unavailable: !0
		});
	}), i;
}
function om(e, t, n) {
	let r = new Map((e.choices ?? []).map((e) => [Lp(e.value), e.value])), i = new Map(cm(n).map((e) => [Lp(e), e]));
	return t.filter((e) => e !== "").map((e) => r.has(e) ? r.get(e) : i.get(e) ?? e);
}
function sm(e, t) {
	return e?.choices?.find((e) => Lp(e.value) === Lp(t))?.label ?? String(t ?? "");
}
function cm(e) {
	return Array.isArray(e) ? e : e == null || e === "" ? [] : [e];
}
function lm(e) {
	return (e.choices?.length ?? 0) > 0 ? "choice" : /date|time/iu.test(e.type) ? "date" : e.type === "integer" || e.type === "decimal" || e.type === "float" ? "number" : e.type === "boolean" ? "boolean" : "text";
}
var um = new Map(Dl.flatMap((e) => e.choices.map((e) => [e.value, e.label])));
function dm(e) {
	let t = String(e ?? "");
	return um.get(t) ?? t;
}
var fm = {
	equals: "",
	not_equals: "≠ ",
	greater_than: "> ",
	greater_than_or_equal: "≥ ",
	less_than: "< ",
	less_than_or_equal: "≤ ",
	in: "",
	not_in: "not ",
	contains: "contains ",
	starts_with: "starts with ",
	ends_with: "ends with "
};
function pm(e, t) {
	let n = t.operator ?? "equals";
	if (n === "is_null") return "Empty";
	if (n === "is_not_null") return "Not empty";
	if (n === "date_shortcut") return dm(t.value);
	if (n === "between") {
		let e = mm(t.value), n = mm(t.valueTo);
		return !e && !n ? "Any" : n ? e ? `${e} – ${n}` : `until ${n}` : `from ${e}`;
	}
	let r = hm(t.value);
	if (r.length === 0) return "Any";
	let i;
	if ((e?.choices?.length ?? 0) > 0) {
		let t = r.map((t) => sm(e, t));
		i = t.length > 2 ? `${t.slice(0, 2).join(", ")} +${t.length - 2}` : t.join(", ");
	} else i = r.map(mm).join(", ");
	return (fm[n] ?? "") + i;
}
function mm(e) {
	return e == null ? "" : typeof e == "boolean" ? e ? "True" : "False" : String(e);
}
function hm(e) {
	return e == null ? [] : (Array.isArray(e) ? e : typeof e == "string" ? e.split(",").map((e) => e.trim()) : [e]).filter((e) => e != null && String(e) !== "");
}
function gm(e) {
	return "field" in e;
}
function _m(e) {
	return e.conjunction !== "and" && e.items.length > 1 ? [] : e.items.flatMap((e) => gm(e) ? [e] : _m(e));
}
function vm(e) {
	return e.promoted === !0 && !e.groupConfig;
}
function ym(e) {
	let t = /* @__PURE__ */ new Set();
	return _m(e).filter((e) => !vm(e) || t.has(e.field) ? !1 : (t.add(e.field), !0));
}
function bm(e, t) {
	let n = new Map(e.fields.map((e) => [e.id, e]));
	return ym(t).flatMap((e) => {
		let t = n.get(e.field);
		return t ? [{
			field: e.field,
			label: t.label,
			type: t.type,
			kind: lm(t),
			rule: e,
			summary: pm(t, e)
		}] : [];
	});
}
function xm(e, t) {
	let n = /* @__PURE__ */ new Map();
	return t.forEach((t) => {
		bm(e, t.filters).forEach((e) => {
			let r = n.get(e.field);
			r ? r.viewIds.push(t.id) : n.set(e.field, {
				...e,
				viewIds: [t.id]
			});
		});
	}), [...n.values()];
}
function Sm(e, t) {
	let n = new Set(ym(e).filter((e) => Object.prototype.hasOwnProperty.call(t, e.field)));
	if (n.size === 0) return e;
	let r = (e) => ({
		...e,
		items: e.items.map((e) => {
			if (!gm(e)) return r(e);
			if (!n.has(e)) return e;
			let i = t[e.field], { value: a, valueTo: o, ...s } = e;
			return {
				...s,
				operator: i.operator ?? e.operator,
				...i.value === void 0 ? {} : { value: i.value },
				...i.valueTo === void 0 ? {} : { valueTo: i.valueTo }
			};
		})
	});
	return r(e);
}
function Cm(e) {
	return {
		operator: e.operator,
		...e.value === void 0 ? {} : { value: e.value },
		...e.valueTo === void 0 ? {} : { valueTo: e.valueTo }
	};
}
function wm(e, t = {}, n = {}) {
	let r = e.view === "graph" ? n.graphLimit ?? 30 : n.rowLimit ?? 5;
	return {
		schema: El.queryRequest,
		domainId: e.domainId,
		view: e.view,
		state: Tu(e.state),
		filters: Sm(e.filters, t),
		page: {
			number: 1,
			size: r
		},
		...n.presentation ? { presentation: n.presentation } : {}
	};
}
function Tm(e) {
	let t = e.state;
	if (e.view === "detail") return {
		...t.fieldConfigs ?? {},
		...Jp(Gp(t))
	};
	let n = { ...t.groupConfigs ?? {} };
	return t.aggregates.forEach((e) => {
		n[e.alias || `${e.function}:${e.field}`] = {
			...e.alias ? { alias: e.alias } : {},
			...e.format ? { format: e.format } : {}
		};
	}), n;
}
function Em(e) {
	return e.scope ?? (e.readonly ? "client" : "user");
}
function Dm(e) {
	return e.readonly === !0 || Em(e) !== "user";
}
function Om(e) {
	let t = Em(e);
	return t === "priv" ? "Privilege" : t === "client" ? "Client" : "Personal";
}
function km(e, t) {
	if (t) {
		let n = new Map(e.map((e) => [e.id, e]));
		return t.flatMap((e) => n.get(e) ?? []);
	}
	return [...e].sort((e, t) => (e.folder ?? "").localeCompare(t.folder ?? "") || e.name.localeCompare(t.name));
}
//#endregion
//#region node_modules/lucide-vue-next/dist/esm/shared/src/utils.js
var Am = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), jm = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), Mm = (e) => {
	let t = jm(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, Nm = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), Pm = (e) => e === "", Fm = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, Im = ({ name: e, iconNode: t, absoluteStrokeWidth: n, "absolute-stroke-width": r, strokeWidth: i, "stroke-width": a, size: o = Fm.width, color: s = Fm.stroke, ...c }, { slots: l }) => Ga("svg", {
	...Fm,
	...c,
	width: o,
	height: o,
	stroke: s,
	"stroke-width": Pm(n) || Pm(r) || n === !0 || r === !0 ? Number(i || a || Fm["stroke-width"]) * 24 / Number(o) : i || a || Fm["stroke-width"],
	class: Nm("lucide", c.class, ...e ? [`lucide-${Am(Mm(e))}-icon`, `lucide-${Am(e)}`] : ["lucide-icon"])
}, [...t.map((e) => Ga(...e)), ...l.default ? [l.default()] : []]), Lm = (e, t) => (n, { slots: r, attrs: i }) => Ga(Im, {
	...i,
	...n,
	iconNode: t,
	name: e
}, r), Rm = Lm("arrow-down", [["path", {
	d: "M12 5v14",
	key: "s699le"
}], ["path", {
	d: "m19 12-7 7-7-7",
	key: "1idqje"
}]]), zm = Lm("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]), Bm = Lm("chart-column", [
	["path", {
		d: "M3 3v16a2 2 0 0 0 2 2h16",
		key: "c24i48"
	}],
	["path", {
		d: "M18 17V9",
		key: "2bz60n"
	}],
	["path", {
		d: "M13 17V5",
		key: "1frdt8"
	}],
	["path", {
		d: "M8 17v-3",
		key: "17ska0"
	}]
]), Vm = Lm("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]), Hm = Lm("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]), Um = Lm("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]), Wm = Lm("download", [
	["path", {
		d: "M12 15V3",
		key: "m9g1x1"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["path", {
		d: "m7 10 5 5 5-5",
		key: "brsn70"
	}]
]), Gm = Lm("external-link", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "M10 14 21 3",
		key: "gplh6r"
	}],
	["path", {
		d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
		key: "a6xqqp"
	}]
]), Km = Lm("folder-plus", [
	["path", {
		d: "M12 10v6",
		key: "1bos4e"
	}],
	["path", {
		d: "M9 13h6",
		key: "1uhe8q"
	}],
	["path", {
		d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
		key: "1kt360"
	}]
]), qm = Lm("grip-vertical", [
	["circle", {
		cx: "9",
		cy: "12",
		r: "1",
		key: "1vctgf"
	}],
	["circle", {
		cx: "9",
		cy: "5",
		r: "1",
		key: "hp0tcf"
	}],
	["circle", {
		cx: "9",
		cy: "19",
		r: "1",
		key: "fkjjf6"
	}],
	["circle", {
		cx: "15",
		cy: "12",
		r: "1",
		key: "1tmaij"
	}],
	["circle", {
		cx: "15",
		cy: "5",
		r: "1",
		key: "19l28e"
	}],
	["circle", {
		cx: "15",
		cy: "19",
		r: "1",
		key: "f4zoj3"
	}]
]), Jm = Lm("list-tree", [
	["path", {
		d: "M8 5h13",
		key: "1pao27"
	}],
	["path", {
		d: "M13 12h8",
		key: "h98zly"
	}],
	["path", {
		d: "M13 19h8",
		key: "c3s6r1"
	}],
	["path", {
		d: "M3 10a2 2 0 0 0 2 2h3",
		key: "1npucw"
	}],
	["path", {
		d: "M3 5v12a2 2 0 0 0 2 2h3",
		key: "x1gjn2"
	}]
]), Ym = Lm("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]), Xm = Lm("map", [
	["path", {
		d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
		key: "169xi5"
	}],
	["path", {
		d: "M15 5.764v15",
		key: "1pn4in"
	}],
	["path", {
		d: "M9 3.236v15",
		key: "1uimfh"
	}]
]), Zm = Lm("play", [["path", {
	d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
	key: "10ikf1"
}]]), Qm = Lm("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]), $m = Lm("rows-3", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}],
	["path", {
		d: "M21 9H3",
		key: "1338ky"
	}],
	["path", {
		d: "M21 15H3",
		key: "9uk58r"
	}]
]), eh = Lm("shield-check", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]), th = Lm("trash-2", [
	["path", {
		d: "M10 11v6",
		key: "nco0om"
	}],
	["path", {
		d: "M14 11v6",
		key: "outv1u"
	}],
	["path", {
		d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
		key: "miytrc"
	}],
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
		key: "e791ji"
	}]
]), nh = Lm("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]), rh = /* @__PURE__ */ cr({
	__name: "CustomRendererHost",
	props: { render: { type: Function } },
	setup(e) {
		let t = e, n = /* @__PURE__ */ F(null), r = null;
		function i() {
			if (r) try {
				r();
			} finally {
				r = null;
			}
		}
		return Or(() => {
			Vn(() => {
				let e = n.value;
				if (!e) return;
				i(), e.replaceChildren();
				let a = t.render();
				if (a != null) {
					if (typeof a == "function") {
						let t = a(e);
						typeof t == "function" && (r = t);
					} else typeof a == "string" ? e.textContent = a : a instanceof Node && e.appendChild(a);
				}
			});
		}), jr(() => {
			i();
		}), (e, t) => (z(), B("span", {
			ref_key: "host",
			ref: n,
			class: "selecto-custom-renderer"
		}, null, 512));
	}
}), ih = /* @__PURE__ */ new Map(), ah = /* @__PURE__ */ new Map(), oh = /* @__PURE__ */ Zt(0);
function sh(e, t) {
	if (!e || typeof t != "function") throw TypeError("Selecto cell renderer requires a non-empty name and a renderer function.");
	ih.set(e, t), oh.value += 1;
}
function ch(e) {
	let t = ih.delete(e);
	return t && (oh.value += 1), t;
}
function lh(e, t) {
	if (!e || typeof t != "function") throw TypeError("Selecto filter renderer requires a non-empty name and a renderer function.");
	ah.set(e, t), oh.value += 1;
}
function uh(e) {
	let t = ah.delete(e);
	return t && (oh.value += 1), t;
}
function dh(e) {
	if (oh.value, ih.size !== 0) return e.htmlFormat && ih.has(e.htmlFormat) ? ih.get(e.htmlFormat) : e.format && ih.has(e.format) ? ih.get(e.format) : ih.get(e.id);
}
function fh(e, t) {
	if (oh.value, ah.size === 0) return;
	let n = e?.metadata && typeof e.metadata.renderer == "string" ? e.metadata.renderer : void 0;
	return n && ah.has(n) ? ah.get(n) : ah.get(t);
}
function ph() {
	(ih.size !== 0 || ah.size !== 0) && (ih.clear(), ah.clear(), oh.value += 1);
}
function mh(e) {
	let t = e.replace(/^field:/u, ""), n = t.indexOf(".");
	if (n <= 0) return "";
	let r = t.slice(0, n);
	return r === "source" ? "" : r;
}
function hh(e, t = "Main record") {
	let n = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		let r = mh(e.sectionFieldId), i = n.get(r);
		i || (i = {
			key: r,
			label: r === "" ? t : gh(r, e.field),
			items: []
		}, n.set(r, i)), i.items.push(e);
	}), [...n.values()].sort((e, t) => e.key === "" ? -1 : t.key === "" ? 1 : e.label.localeCompare(t.label, void 0, { sensitivity: "base" }));
}
function gh(e, t) {
	let n = t?.relationship;
	return n?.collectionLabel && n.path[0] === e ? n.collectionLabel : _h(e);
}
function _h(e) {
	return e.replace(/([a-z])([A-Z])/gu, "$1 $2").replace(/[_-]+/gu, " ").trim().replace(/\b\p{L}/gu, (e) => e.toLocaleUpperCase());
}
function vh(e, t) {
	if (!t) return e;
	let n = e.toLocaleLowerCase(), r = t.toLocaleLowerCase();
	if (!n.startsWith(r)) return e;
	let i = e.slice(t.length).replace(/^\s*[-:·]?\s*/u, "");
	return i.length > 0 && i !== e ? i : e;
}
function yh(e) {
	let t = 2166136261;
	for (let n of e) t = Math.imul(t ^ n.charCodeAt(0), 16777619);
	return t ^= t >>> 16, (t >>> 0) % 8;
}
function bh(e, t) {
	return t ? ["selecto-is-picked", `selecto-pick-tone-${yh(e)}`] : [];
}
//#endregion
//#region src/components/FilterRuleEditor.vue?vue&type=script&setup=true&lang.ts
var xh = { class: "selecto-filter-card__header" }, Sh = ["aria-label"], Ch = { class: "selecto-filter-card__controls" }, wh = { key: 0 }, Th = ["value"], Eh = ["value"], Dh = ["value", "aria-label"], Oh = ["value"], kh = {
	key: 1,
	class: "selecto-filter-card__value-wide"
}, Ah = {
	key: 2,
	class: "selecto-filter-card__no-value"
}, jh = {
	key: 3,
	class: "selecto-filter-card__value-wide"
}, Mh = ["value", "aria-label"], Nh = ["label"], Ph = ["value"], Fh = {
	key: 4,
	class: "selecto-filter-card__value-wide"
}, Ih = [
	"multiple",
	"size",
	"aria-label"
], Lh = ["selected"], Rh = ["value", "selected"], zh = {
	key: 5,
	class: "selecto-filter-card__value-wide"
}, Bh = ["value", "aria-label"], Vh = {
	key: 6,
	class: "selecto-filter-card__range"
}, Hh = [
	"value",
	"type",
	"aria-label"
], Uh = [
	"value",
	"type",
	"aria-label"
], Wh = {
	key: 7,
	class: "selecto-filter-card__value-wide"
}, Gh = [
	"value",
	"type",
	"placeholder",
	"aria-label"
], Kh = {
	key: 8,
	class: "selecto-filter-card__promotion"
}, qh = ["checked", "aria-label"], Jh = /* @__PURE__ */ cr({
	__name: "FilterRuleEditor",
	props: {
		fields: {},
		modelValue: {},
		allowFieldChange: {
			type: Boolean,
			default: !1
		},
		showPromotion: {
			type: Boolean,
			default: !0
		},
		showRemove: {
			type: Boolean,
			default: !0
		},
		appearance: { default: "builder" }
	},
	emits: ["update:modelValue", "remove"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = K(() => n.fields.find((e) => e.id === n.modelValue.field)), a = K(() => fh(i.value, n.modelValue.field)), o = K(() => i.value?.filterOperators ?? ["equals"]), s = K(() => {
			if (n.modelValue.operator === "on" || rm(n.modelValue.operator)) return "text";
			let e = i.value?.type;
			return i.value?.encoding === "decimal-string" ? "text" : e === "date" ? "date" : e === "datetime" ? "datetime-local" : e === "time" ? "time" : e === "integer" || e === "decimal" || e === "float" ? "number" : "text";
		});
		function c(e) {
			let t = b(e), i = n.fields.find((e) => e.id === t);
			if (!i) return;
			let a = Il(i);
			r("update:modelValue", {
				...n.modelValue,
				field: t,
				operator: a,
				value: v(a) ? void 0 : _(i.type),
				valueTo: void 0
			});
		}
		function l(e) {
			let t = b(e), r = n.modelValue.operator === "date_shortcut", a = n.modelValue.value;
			if (v(t)) a = void 0;
			else if (t === "date_shortcut") {
				let e = kl(i.value).flatMap((e) => e.choices), t = i.value?.metadata?.canonical?.dateShortcuts;
				a = e.some((e) => e.value === a) ? a : t?.[0] ?? "this_week";
			} else r ? a = _(i.value?.type ?? "text") : rm(t) && !Array.isArray(a) ? a = a === "" || a === void 0 ? [] : [a] : !rm(t) && Array.isArray(a) && (a = a[0] ?? "");
			p({
				operator: t,
				value: a,
				valueTo: t === "between" ? n.modelValue.valueTo : void 0
			});
		}
		function u(e, t) {
			let r = b(t), i = rm(n.modelValue.operator) && e === "value" ? r.split(",").map((e) => h(e.trim())).filter((e) => e !== "") : h(r);
			p({ [e]: i });
		}
		let d = K(() => i.value ? am(i.value, n.modelValue.value) : []);
		function f(e) {
			if (!i.value) return;
			let t = e.target, r = Array.from(t.selectedOptions, (e) => e.value), a = om(i.value, r, n.modelValue.value);
			p({ value: rm(n.modelValue.operator) ? a : a[0] ?? "" });
		}
		function p(e) {
			r("update:modelValue", m({
				...n.modelValue,
				...e
			}));
		}
		function m(e) {
			return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
		}
		function h(e) {
			if (n.modelValue.operator === "date_shortcut" || i.value?.encoding === "decimal-string") return e;
			let t = i.value?.type;
			return t === "integer" ? e === "" ? "" : Number.parseInt(e, 10) : t === "float" || t === "decimal" ? e === "" ? "" : Number(e) : e;
		}
		function g(e) {
			return Array.isArray(e) ? e.join(", ") : i.value?.type === "datetime" && typeof e == "string" ? e.slice(0, 16) : String(e ?? "");
		}
		function _(e) {
			return e === "boolean" || "";
		}
		function v(e) {
			return e === "is_null" || e === "is_not_null";
		}
		function y(e) {
			let t = i.value?.type === "date" || i.value?.type === "datetime";
			return {
				equals: t ? "on" : "equals",
				not_equals: t ? "not on" : "does not equal",
				contains: "contains",
				contains_ci: "contains (ignore case)",
				starts_with_ci: "starts with (ignore case)",
				ends_with_ci: "ends with (ignore case)",
				starts_with: "starts with",
				ends_with: "ends with",
				greater_than: t ? "after" : "greater than",
				greater_than_or_equal: t ? "on or after" : "at least",
				less_than: t ? "before" : "less than",
				less_than_or_equal: t ? "on or before" : "at most",
				in: "one of",
				not_in: "not one of",
				between: "between",
				on: "in calendar period",
				date_shortcut: "quick select",
				is_null: "is empty",
				is_not_null: "is not empty"
			}[e] ?? e.replaceAll("_", " ");
		}
		function b(e) {
			return e.target.value;
		}
		return (t, n) => (z(), B("article", { class: A(["selecto-filter-card", [{ "selecto-filter-card--promoted": e.appearance === "promoted" }, e.appearance === "promoted" ? [] : I(bh)(e.modelValue.field, !0)]]) }, [H("header", xh, [H("span", null, [H("strong", null, j(i.value?.label ?? e.modelValue.field), 1), H("small", null, j(i.value?.type ?? "unknown") + " · " + j(e.modelValue.field), 1)]), e.showRemove ? (z(), B("button", {
			key: 0,
			class: "selecto-icon-button",
			type: "button",
			"aria-label": `Remove ${i.value?.label ?? e.modelValue.field} filter`,
			title: "Remove filter",
			onClick: n[0] ||= (e) => t.$emit("remove")
		}, [U(I(th), { "aria-hidden": "true" })], 8, Sh)) : G("", !0)]), H("div", Ch, [
			e.allowFieldChange ? (z(), B("label", wh, [n[7] ||= H("span", null, "Field", -1), H("select", {
				value: e.modelValue.field,
				"aria-label": "Filter field",
				onChange: c
			}, [(z(!0), B(R, null, L(e.fields, (e) => (z(), B("option", {
				key: e.id,
				value: e.id
			}, j(e.label), 9, Eh))), 128))], 40, Th)])) : G("", !0),
			H("label", null, [n[8] ||= H("span", null, "Match", -1), H("select", {
				value: e.modelValue.operator,
				"aria-label": e.appearance === "promoted" ? `Match mode for ${i.value?.label ?? e.modelValue.field}` : "Filter operator",
				onChange: l
			}, [(z(!0), B(R, null, L(o.value, (e) => (z(), B("option", {
				key: e,
				value: e
			}, j(y(e)), 9, Oh))), 128))], 40, Dh)]),
			a.value ? (z(), B("div", kh, [U(rh, { render: () => a.value({
				rule: e.modelValue,
				field: i.value,
				onChange: (e) => r("update:modelValue", e)
			}) }, null, 8, ["render"])])) : v(e.modelValue.operator) ? (z(), B("div", Ah, " No value needed ")) : e.modelValue.operator === "date_shortcut" ? (z(), B("label", jh, [n[9] ||= H("span", null, "Period", -1), H("select", {
				value: String(e.modelValue.value ?? "this_week"),
				"aria-label": e.appearance === "promoted" ? `Period for ${i.value?.label ?? e.modelValue.field}` : "Filter period",
				onChange: n[1] ||= (e) => u("value", e)
			}, [(z(!0), B(R, null, L(I(kl)(i.value), (e) => (z(), B("optgroup", {
				key: e.group,
				label: e.group
			}, [(z(!0), B(R, null, L(e.choices, (e) => (z(), B("option", {
				key: e.value,
				value: e.value
			}, j(e.label), 9, Ph))), 128))], 8, Nh))), 128))], 40, Mh)])) : i.value && I(im)(i.value, e.modelValue) ? (z(), B("label", Fh, [H("span", null, j(I(rm)(e.modelValue.operator) ? "Values" : "Value"), 1), H("select", {
				multiple: I(rm)(e.modelValue.operator),
				size: I(rm)(e.modelValue.operator) ? Math.min(8, Math.max(3, i.value.choices.length)) : void 0,
				"aria-label": `Choices for ${i.value.label}`,
				onChange: f
			}, [I(rm)(e.modelValue.operator) ? G("", !0) : (z(), B("option", {
				key: 0,
				value: "",
				selected: d.value.every((e) => !e.selected)
			}, "Choose a value", 8, Lh)), (z(!0), B(R, null, L(d.value, (e) => (z(), B("option", {
				key: e.key,
				value: e.key,
				selected: e.selected
			}, j(e.label), 9, Rh))), 128))], 40, Ih)])) : i.value?.type === "boolean" ? (z(), B("label", zh, [n[11] ||= H("span", null, "Value", -1), H("select", {
				value: String(e.modelValue.value ?? !0),
				"aria-label": e.appearance === "promoted" ? `Value for ${i.value.label}` : "Filter value",
				onChange: n[2] ||= (e) => p({ value: b(e) === "true" })
			}, [...n[10] ||= [H("option", { value: "true" }, "True", -1), H("option", { value: "false" }, "False", -1)]], 40, Bh)])) : e.modelValue.operator === "between" ? (z(), B("div", Vh, [H("label", null, [n[12] ||= H("span", null, "Start", -1), H("input", {
				value: g(e.modelValue.value),
				type: s.value,
				"aria-label": e.appearance === "promoted" ? `Start value for ${i.value?.label ?? e.modelValue.field}` : "Filter value from",
				onInput: n[3] ||= (e) => u("value", e)
			}, null, 40, Hh)]), H("label", null, [n[13] ||= H("span", null, "End", -1), H("input", {
				value: g(e.modelValue.valueTo),
				type: s.value,
				"aria-label": e.appearance === "promoted" ? `End value for ${i.value?.label ?? e.modelValue.field}` : "Filter value to",
				onInput: n[4] ||= (e) => u("valueTo", e)
			}, null, 40, Uh)])])) : (z(), B("label", Wh, [n[14] ||= H("span", null, "Value", -1), H("input", {
				value: g(e.modelValue.value),
				type: s.value,
				placeholder: I(rm)(e.modelValue.operator) ? "Comma-separated values" : void 0,
				"aria-label": e.appearance === "promoted" ? `Value for ${i.value?.label ?? e.modelValue.field}` : "Filter value",
				onInput: n[5] ||= (e) => u("value", e)
			}, null, 40, Gh)])),
			e.showPromotion ? (z(), B("label", Kh, [H("input", {
				type: "checkbox",
				checked: e.modelValue.promoted === !0,
				"aria-label": `Promote ${i.value?.label ?? e.modelValue.field} to View Controller`,
				onChange: n[6] ||= (e) => p({ promoted: e.target.checked || void 0 })
			}, null, 40, qh), n[15] ||= H("span", null, [H("strong", null, "Promote to View Controller"), H("small", null, "Show this as a quick filter above the results.")], -1)])) : G("", !0)
		])], 2));
	}
}), Yh = {
	"explorer.brand": "SELECTO",
	"explorer.product": "Web Explorer",
	"explorer.connected": "Domain connected",
	"explorer.connecting": "Connecting",
	"explorer.loadingDomains": "Loading domains",
	"explorer.defaultDescription": "Compose governed queries against a host-owned Selecto domain.",
	"explorer.domain": "Domain",
	"explorer.permalink": "Permalink",
	"explorer.privateUrl": "Private URL mode",
	"explorer.exportAll": "Export all",
	"explorer.preparing": "Preparing…",
	"explorer.queryBuilder": "Query builder",
	"explorer.expandBuilder": "Expand query builder",
	"explorer.collapseBuilder": "Collapse query builder",
	"explorer.tabView": "View",
	"explorer.tabFilters": "Filters",
	"explorer.tabSaved": "Saved queries",
	"explorer.readyToQuery": "Ready to query",
	"explorer.applyTogether": "View and filter changes apply together.",
	"explorer.runQuery": "Run query",
	"explorer.running": "Running",
	"explorer.runningQuery": "Running query",
	"explorer.preparingResults": "Preparing your results…",
	"pagination.previous": "Previous",
	"pagination.next": "Next",
	"pagination.page": "Page {number}",
	"pagination.totalRows": "{count} total rows",
	"pagination.loadingPage": "Loading page {number}…",
	"results.detail": "Detail Results",
	"results.aggregate": "Aggregate Results",
	"results.graph": "Graph Results",
	"results.noQuery": "No query has run yet.",
	"results.rendered": "{count} rendered rows",
	"results.configure": "Configure the view and run a query.",
	"results.noRows": "The query returned no rows.",
	"results.refresh": "Refresh results",
	"picker.available": "Available",
	"picker.set": "Set",
	"picker.close": "Close",
	"saved.title": "Saved queries",
	"saved.none": "No saved queries yet.",
	"saved.saveNew": "Save new view",
	"saved.saveCurrent": "Save current query",
	"saved.update": "Update this view",
	"saved.readOnly": "This shared view is read-only for you. Save a new view to keep your changes."
};
function Xh(e, t = {}) {
	return e.replace(/\{(\w+)\}/gu, (e, n) => n in t ? String(t[n]) : e);
}
function Zh(e) {
	return (t, n) => Xh(e?.[t] ?? Yh[t], n);
}
//#endregion
//#region src/composables/useMessages.ts
var Qh = Symbol("selecto-messages");
function $h(e) {
	let t = K(() => Zh(e()));
	return Ln(Qh, t), t;
}
function eg() {
	return Rn(Qh, K(() => Zh(void 0)));
}
//#endregion
//#region src/lib/sqlPresentation.ts
var tg = /* @__PURE__ */ new Set(/* @__PURE__ */ "ALL.AND.AS.ASC.BETWEEN.BY.CASE.CAST.CROSS.DESC.DISTINCT.ELSE.END.EXCEPT.EXISTS.FALSE.FETCH.FIRST.FROM.FULL.GROUP.HAVING.ILIKE.IN.INNER.INTERSECT.IS.JOIN.LAST.LEFT.LIKE.LIMIT.NOT.NULL.NULLS.OFFSET.ON.OR.ORDER.OUTER.OVER.PARTITION.RECURSIVE.RIGHT.SELECT.THEN.TRUE.UNION.USING.WHEN.WHERE.WINDOW.WITH".split(".")), ng = /(--[^\n]*|\/\*[\s\S]*?\*\/)|('(?:''|[^'])*')|("(?:""|[^"])*")|(\$\d+|\?(?:\d+)?|:[A-Za-z_][A-Za-z0-9_]*|@[A-Za-z_][A-Za-z0-9_]*)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)/gu;
function rg(e) {
	let t = og(e.trim());
	return sg(ag(t.sql.replace(/\s+/gu, " ")).replace(/\s+(FROM|(?:LEFT|RIGHT|FULL|INNER|CROSS) JOIN|WHERE|GROUP BY|ORDER BY|HAVING|LIMIT|OFFSET)\s+/giu, "\n$1 ").replace(/\s+(AND|OR)\s+/giu, "\n  $1 ").replace(/\s+ON\s+/giu, "\n  ON "), t.segments);
}
function ig(e) {
	let t = rg(e), n = [], r = 0;
	for (let e of t.matchAll(ng)) {
		let i = e.index;
		i > r && n.push({
			kind: "text",
			text: t.slice(r, i)
		}), n.push({
			kind: cg(e),
			text: e[0]
		}), r = i + e[0].length;
	}
	return r < t.length && n.push({
		kind: "text",
		text: t.slice(r)
	}), n;
}
function ag(e) {
	let t = 0, n = !1, r = !1, i = "";
	for (let a = 0; a < e.length; a += 1) {
		let o = e[a], s = e[a + 1] ?? "";
		if (i += o, n) {
			o === "'" && (s === "'" ? (i += s, a += 1) : n = !1);
			continue;
		}
		if (r) {
			o === "\"" && (s === "\"" ? (i += s, a += 1) : r = !1);
			continue;
		}
		if (o === "'") n = !0;
		else if (o === "\"") r = !0;
		else if (o === "(") t += 1;
		else if (o === ")") t = Math.max(0, t - 1);
		else if (o === "," && t === 0) {
			for (; /\s/u.test(e[a + 1] ?? "");) a += 1;
			i += "\n  ";
		}
	}
	return i;
}
function og(e) {
	let t = [];
	return {
		sql: e.replace(/--[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|"(?:""|[^"])*"/gu, (e) => {
			let n = `\uE000${t.length}\uE001`;
			return t.push(e), n;
		}),
		segments: t
	};
}
function sg(e, t) {
	return e.replace(/\uE000(\d+)\uE001/gu, (e, n) => t[Number(n)] ?? "");
}
function cg(e) {
	return e[1] ? "comment" : e[2] ? "string" : e[3] ? "identifier" : e[4] ? "parameter" : e[5] ? "number" : e[6] && tg.has(e[6].toUpperCase()) ? "keyword" : "text";
}
//#endregion
//#region src/components/SqlCode.vue?vue&type=script&setup=true&lang.ts
var lg = {
	class: "selecto-sql",
	"aria-label": "Formatted SQL"
}, ug = /* @__PURE__ */ cr({
	__name: "SqlCode",
	props: { sql: {} },
	setup(e) {
		let t = e, n = K(() => ig(t.sql));
		return (e, t) => (z(), B("pre", null, [H("code", lg, [(z(!0), B(R, null, L(n.value, (e, t) => (z(), B("span", {
			key: t,
			class: A(e.kind === "text" ? void 0 : `selecto-sql-${e.kind}`)
		}, j(e.text), 3))), 128))])]));
	}
});
//#endregion
//#region src/lib/debugPresentation.ts
function dg(e) {
	return e == null ? "NULL" : JSON.stringify(typeof e == "object" ? e : String(e));
}
function fg(e) {
	return typeof e == "number" && Number.isFinite(e) ? `${e} ms` : "—";
}
function pg(e) {
	return typeof e == "number" && Number.isFinite(e) ? new Intl.NumberFormat().format(e) : "—";
}
function mg(e) {
	let t = e.debug?.timings ?? {};
	return [
		["Total query time", fg(t.total)],
		["Data execution", fg(t.data ?? t.execution)],
		["Count execution", fg(t.count)],
		["Query construction", fg(t.build)],
		["Server total", fg(t.server)],
		["Rows returned", pg(e.debug?.rowCount)],
		["Rows matched", pg(e.page?.totalRows)]
	];
}
//#endregion
//#region src/lib/rowTemplates.ts
function hg(e) {
	let t = {};
	return Object.entries(e).forEach(([e, n]) => {
		t[e] = n;
		let r = e.split(".").at(-1);
		r in t || (t[r] = n);
	}), t;
}
function gg(e, t, n) {
	let r = hg(t);
	return e.replace(/\{\{\s*([^}]+?)\s*\}\}/gu, (e, t) => {
		let i = r[t.trim()];
		if (i == null || typeof i == "object") return "";
		let a = String(i);
		return n ? encodeURIComponent(a) : a;
	});
}
function _g(e, t = globalThis.location?.href ?? "http://localhost/") {
	let n = e.trim(), r = n.toLowerCase();
	if (!n || n.includes("\0") || n.includes("\\") || /\s/u.test(n) || n.startsWith("//") || r.startsWith("javascript:") || r.startsWith("data:") || r.startsWith("vbscript:")) return null;
	try {
		let e = new URL(n, t);
		return e.protocol !== "http:" && e.protocol !== "https:" ? null : n;
	} catch {
		return null;
	}
}
function vg(e, t = "_self") {
	if (t === "_blank") {
		globalThis.open?.(e, "_blank", "noopener");
		return;
	}
	((t === "_parent" ? globalThis.parent : t === "_top" ? globalThis.top : globalThis) ?? globalThis).location.assign(e);
}
function yg(e) {
	return e === !0 || e === 1 || e === "1" || e === "true" || e === "t";
}
//#endregion
//#region src/lib/rowRefresh.ts
function bg(e) {
	return `${typeof e}:${String(e)}`;
}
function xg(e, t) {
	let { exportShape: n, ...r } = e;
	return {
		schema: "selecto.spa.row-refresh-request/v1",
		query: r,
		rowIds: t.slice(0, 100)
	};
}
function Sg(e, t) {
	let n = new Set(e.state.orderBy.map((e) => e.field));
	return t.some((e) => n.has(e));
}
function Cg(e, t, n = /* @__PURE__ */ new Map()) {
	let r = t.primaryKey, i = new Map(t.rows.map((e) => [bg(e[r]), e])), a = new Map(t.tombstones.map((e) => [bg(e.rowId), e.reason === "unavailable" ? "unavailable" : "filtered_out"])), o = (e, t) => e.get(bg(t)) ?? e.get(bg(String(t))) ?? (typeof t == "string" && t.trim() !== "" && Number.isFinite(Number(t)) ? e.get(bg(Number(t))) : void 0), s = new Map(n), c = 0, l = e.rows.map((e, t) => {
		let n = o(a, e[r]);
		n && !s.has(t) && (s.set(t, n), c += 1);
		let l = o(i, e[r]);
		return l ? {
			...e,
			...l
		} : e;
	}), u = e.page?.totalRows;
	return {
		response: {
			...e,
			rows: l,
			...e.page && u !== void 0 ? { page: {
				...e.page,
				totalRows: Math.max(0, u - c)
			} } : {}
		},
		tombstones: s
	};
}
function wg(e) {
	return e === "unavailable" ? "Updated — no longer available" : "Updated — no longer matches this result";
}
//#endregion
//#region src/lib/chartModel.ts
var Tg = [
	"#55d6be",
	"#5b8ff9",
	"#f6bd16",
	"#e8684a",
	"#9270ca",
	"#6dc8ec",
	"#ff9d4d",
	"#269a99",
	"#ff99c3",
	"#5d7092",
	"#f08bb4",
	"#78d3f8"
], Eg = "All rows";
function Dg(e, t) {
	if (e.graph) return Pg(e, e.graph, t);
	let n = e.columns.filter((e) => !e.hidden && e.type !== "nested");
	if (e.rows.length === 0 || n.length === 0) return kg(e);
	let r = new Set(t.groupBy), i = n.filter((e) => r.has(e.id));
	i.length === 0 && t.groupBy.length > 0 && (i = n.slice(0, Math.min(t.groupBy.length, n.length - 1)));
	let a = new Set(i), o = n.filter((e) => !a.has(e));
	if (o.length === 0) return kg(e);
	let s = t.columnLabel ?? ((e) => e.label), c = t.formatValue ?? ((e) => e == null ? "[NULL]" : String(e)), l = i.find((e) => e.id === t.seriesGroup), u = l ? i.filter((e) => e !== l) : i, d = l ? t.groupBy.indexOf(l.id) : -1, f = [], p = /* @__PURE__ */ new Map(), m = [], h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map();
	e.rows.forEach((t, n) => {
		let r = e.rowMeta?.[n];
		if (r?.rollupKind === "subtotal" || r?.rollupKind === "total") return;
		let i = u.map((e) => t[e.id]), a = JSON.stringify(i), o = p.get(a), s = r?.drilldowns?.find((e) => e.constraints.length > 0) ?? r?.drilldowns?.[0];
		if (s && _.set(n, s), o === void 0) {
			o = f.length, p.set(a, o);
			let e = i[0], t = Og(s, d), n = u.length > 0 && jg(e) ? Number(e) : void 0;
			f.push({
				key: a,
				label: u.length === 0 ? Eg : u.map((e, t) => c(i[t], e)).join(" · "),
				...t ? { axisDrilldown: t } : {},
				...n === void 0 ? {} : { x: n }
			});
		}
		let v = "__all";
		if (l) {
			let e = t[l.id];
			v = JSON.stringify([e]), h.has(v) || (h.set(v, m.length), m.push({
				key: v,
				label: c(e, l)
			}));
		}
		g.set(`${o}\u0000${v}`, n);
	}), l || m.push({
		key: "__all",
		label: ""
	});
	let v = [];
	return o.forEach((t) => {
		m.forEach((n) => {
			let r = f.map((e, t) => g.get(`${t}\u0000${n.key}`) ?? null);
			v.push({
				id: l ? `${t.id}::${n.key}` : t.id,
				label: l ? o.length > 1 ? `${s(t)} · ${n.label}` : n.label : s(t),
				color: Tg[v.length % Tg.length],
				values: r.map((n) => n === null ? null : Ag(e.rows[n][t.id])),
				rowIndices: r
			});
		});
	}), {
		points: f,
		series: v,
		drilldowns: _,
		...l ? { seriesGroup: l.id } : {}
	};
}
function Og(e, t) {
	if (!e || e.constraints.length === 0) return;
	if (t < 0) return e;
	let n = e.constraints.filter((e, n) => n !== t);
	return n.length > 0 ? {
		columnId: e.columnId,
		constraints: n
	} : void 0;
}
function kg(e) {
	let t = e.chart;
	return t ? {
		points: t.labels.map((e, t) => ({
			key: `${t}`,
			label: e
		})),
		series: t.series.map((e, n) => ({
			id: `chart-${n}`,
			label: e.name,
			color: Tg[n % Tg.length],
			values: t.labels.map((t, n) => Ag(e.values[n])),
			rowIndices: t.labels.map(() => null)
		})),
		drilldowns: /* @__PURE__ */ new Map()
	} : {
		points: [],
		series: [],
		drilldowns: /* @__PURE__ */ new Map()
	};
}
function Ag(e) {
	if (typeof e == "number") return Number.isFinite(e) ? e : null;
	if (typeof e == "string" && e.trim() !== "") {
		let t = Number(e);
		return Number.isFinite(t) ? t : null;
	}
	return null;
}
function jg(e) {
	return Ag(e) !== null && typeof e != "boolean";
}
function Mg(e, t, n = 5) {
	let r = Math.min(0, e), i = Math.max(0, t);
	r === i && (i = r + 1);
	let a = (i - r) / Math.max(1, n), o = 10 ** Math.floor(Math.log10(a)), s = [
		1,
		2,
		2.5,
		5,
		10
	].map((e) => e * o).find((e) => e >= a) ?? 10 * o;
	r = Math.floor(r / s) * s, i = Math.ceil(i / s) * s;
	let c = [];
	for (let e = r; e <= i + s / 2; e += s) c.push(Number(e.toPrecision(12)));
	return c;
}
function Ng(e, t) {
	let n = e > 0 && Number.isFinite(e) ? e : 1, r = t > n && Number.isFinite(t) ? t : n * 10, i = Math.floor(Math.log10(n)), a = Math.ceil(Math.log10(r)), o = Math.max(1, a - i), s = [];
	for (let e = i; e <= a; e++) {
		let t = 10 ** e;
		s.push(Number(t.toPrecision(12))), o <= 2 && e < a && (s.push(Number((2 * t).toPrecision(12))), s.push(Number((5 * t).toPrecision(12))));
	}
	return s;
}
function Pg(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	e.rowMeta?.forEach((e, t) => {
		let n = e?.drilldowns?.find((e) => e.constraints.length > 0);
		n && e.rollupKind !== "subtotal" && e.rollupKind !== "total" && r.set(t, n);
	});
	let i = t.seriesGroup?.field, a = i ? n.groupBy.indexOf(i) : -1, o = t.labels.map((e, n) => {
		let i = t.labelFields.length === 0 && e === "" ? Eg : e, o = t.series.map((e) => e.rows[n]).find((e) => e != null), s = o == null ? void 0 : Og(r.get(o), a), c = Number(i);
		return {
			key: `${n}:${i}`,
			label: i,
			...s ? { axisDrilldown: s } : {},
			...i.trim() !== "" && Number.isFinite(c) ? { x: c } : {}
		};
	}), s = t.series.map((e, t) => ({
		id: e.id,
		label: e.name,
		color: e.color && /^#[0-9a-f]{6}$/iu.test(e.color) ? e.color : Tg[t % Tg.length],
		values: e.values.map(Ag),
		rawValues: e.rawValues?.map(Ag),
		rowIndices: e.rows.map((e) => typeof e == "number" ? e : null),
		axis: e.axis === "right" ? "right" : "left",
		...e.chartType === "bar" || e.chartType === "line" || e.chartType === "area" || e.chartType === "tail" ? { chartType: e.chartType } : {},
		...e.stack ? { stack: e.stack } : {},
		...e.unit ? { unit: e.unit } : {},
		...e.transform ? { transform: e.transform.type } : {}
	})), c = {};
	return t.axes.forEach((e) => {
		c[e.id] = e.unit;
	}), {
		points: o,
		series: s,
		drilldowns: r,
		axes: c,
		...i ? { seriesGroup: i } : {},
		...t.valueScale ? { valueScale: t.valueScale } : {},
		...t.xScale ? { xScale: t.xScale } : {},
		...t.showValues === void 0 ? {} : { showValues: t.showValues },
		...t.relativeMultiplier ? { relativeMultiplier: t.relativeMultiplier } : {},
		...t.pointColors ? { pointColors: t.pointColors } : {},
		...t.pointPatterns ? { pointPatterns: t.pointPatterns } : {},
		...t.referenceLines ? { referenceLines: t.referenceLines } : {}
	};
}
function Fg(e) {
	return e ? e.kind === "percentage" ? "%" : e.kind === "currency" ? e.code ?? "Currency" : e.code ? `${e.code.charAt(0).toUpperCase()}${e.code.slice(1)}s` : e.kind.charAt(0).toUpperCase() + e.kind.slice(1) : "";
}
function Ig(e, t, n = !1) {
	let r = n && Math.abs(e) >= 1e4 ? {
		notation: "compact",
		maximumFractionDigits: 1
	} : { maximumFractionDigits: 2 };
	if (t?.kind === "currency" && t.code && /^[A-Z]{3}$/u.test(t.code)) try {
		return new Intl.NumberFormat(void 0, {
			...r,
			style: "currency",
			currency: t.code
		}).format(e);
	} catch {}
	let i = new Intl.NumberFormat(void 0, r).format(e);
	return t?.kind === "percentage" ? `${i}%` : i;
}
//#endregion
//#region src/components/GraphChart.vue?vue&type=script&setup=true&lang.ts
var Lg = ["aria-label"], Rg = {
	key: 0,
	class: "selecto-chart-legend",
	"aria-label": "Chart legend"
}, zg = [
	"aria-pressed",
	"aria-label",
	"onClick"
], Bg = {
	key: 1,
	class: "selecto-empty"
}, Vg = {
	key: 2,
	class: "selecto-chart__canvas"
}, Hg = ["viewBox", "aria-label"], Ug = { key: 0 }, Wg = [
	"d",
	"fill",
	"tabindex",
	"role",
	"aria-label",
	"onClick",
	"onKeydown",
	"onMouseenter",
	"onFocus"
], Gg = {
	class: "selecto-chart-axis",
	"aria-hidden": "true"
}, Kg = [
	"x1",
	"x2",
	"y1",
	"y2"
], qg = [
	"x1",
	"x2",
	"y1",
	"y2"
], Jg = ["x", "y"], Yg = ["x", "y"], Xg = ["x", "y"], Zg = ["y", "transform"], Qg = [
	"x",
	"y",
	"transform"
], $g = [
	"x1",
	"x2",
	"y1",
	"y2"
], e_ = [
	"x1",
	"x2",
	"y1",
	"y2"
], t_ = {
	key: 0,
	class: "selecto-chart-reflines",
	"aria-hidden": "true"
}, n_ = [
	"x1",
	"x2",
	"y1",
	"y2",
	"stroke"
], r_ = [
	"x1",
	"x2",
	"y1",
	"y2",
	"stroke"
], i_ = [
	"x",
	"y",
	"text-anchor",
	"fill"
], a_ = { class: "selecto-chart-axis selecto-chart-axis--category" }, o_ = [
	"x",
	"y",
	"text-anchor",
	"transform",
	"tabindex",
	"role",
	"aria-label",
	"onClick",
	"onKeydown"
], s_ = {
	key: 1,
	class: "selecto-chart-dumbbells"
}, c_ = [
	"x1",
	"x2",
	"y1",
	"y2",
	"stroke"
], l_ = [
	"cx",
	"cy",
	"fill",
	"tabindex",
	"role",
	"aria-label",
	"onClick",
	"onKeydown",
	"onMouseenter",
	"onFocus"
], u_ = [
	"cx",
	"cy",
	"tabindex",
	"role",
	"aria-label",
	"onClick",
	"onKeydown",
	"onMouseenter",
	"onFocus"
], d_ = ["d", "fill"], f_ = ["d", "stroke"], p_ = {
	key: 0,
	class: "selecto-chart-tails",
	"aria-hidden": "true"
}, m_ = [
	"x1",
	"x2",
	"y1",
	"y2",
	"stroke"
], h_ = [
	"x1",
	"x2",
	"y1",
	"y2",
	"stroke"
], g_ = {
	key: 3,
	class: "selecto-chart-annotations",
	"aria-hidden": "true"
}, __ = [
	"x",
	"y",
	"font-weight",
	"fill",
	"fill-opacity"
], v_ = {
	key: 3,
	class: "selecto-chart-hint"
}, y_ = 760, b_ = /* @__PURE__ */ cr({
	__name: "GraphChart",
	props: {
		model: {},
		chartType: {},
		axisLabel: {}
	},
	emits: ["drilldown"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ F(null), a = /* @__PURE__ */ F(/* @__PURE__ */ new Set());
		Hn(() => n.model, () => {
			a.value = /* @__PURE__ */ new Set();
		});
		let o = K(() => n.chartType.replaceAll("_", " ")), s = K(() => n.chartType === "pie" || n.chartType === "doughnut"), c = K(() => n.chartType === "horizontal_bar"), l = K(() => n.chartType === "dumbbell"), u = K(() => c.value || l.value), d = K(() => [
			"bar",
			"line",
			"area",
			"stacked_bar",
			"horizontal_bar"
		].includes(n.chartType)), f = K(() => n.model.series.map((e) => e.label).join(", ") || "values"), p = K(() => n.axisLabel || "group"), m = K(() => n.model.drilldowns.size > 0), h = K(() => Math.max(0, ...n.model.points.map((e) => e.label.length))), g = K(() => !u.value && n.model.points.length > 6 && h.value > 6), _ = K(() => !!n.model.pointPatterns?.some((e) => e === "hatch")), v = K(() => u.value ? Math.max(340, n.model.points.length * 26 + 72) : 340), y = K(() => n.model.series.flatMap((e, t) => a.value.has(e.id) ? [] : [t])), b = K(() => y.value.filter((e) => ne(e) === "tail")), x = K(() => y.value.filter((e) => ne(e) !== "tail")), S = K(() => d.value && !u.value && y.value.some((e) => T(e) === "right")), C = K(() => u.value && (!!n.model.showValues || !!n.model.relativeMultiplier)), w = K(() => {
			let e = u.value ? Math.min(200, Math.max(124, 36 + Math.min(h.value, 24) * 7.4)) : 72, t = S.value ? 72 : C.value ? 124 : 24, r = u.value && (n.model.referenceLines?.length ?? 0) > 0 ? 28 : 22, i = v.value - (u.value ? 34 : g.value ? 84 : 40);
			return {
				left: e,
				right: y_ - t,
				top: r,
				bottom: i
			};
		}), ee = K(() => s.value ? n.model.points.map((e, t) => ({
			key: e.key,
			label: e.label || "[blank]",
			color: Oe(t),
			hidden: a.value.has(e.key),
			marker: "square"
		})) : n.model.series.map((e, t) => ({
			key: e.id,
			label: e.label,
			color: e.color,
			hidden: a.value.has(e.id),
			marker: l.value ? t === 0 ? "dot" : "ring" : "square"
		})));
		function te(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t, i.value = null;
		}
		function T(e) {
			return d.value && !u.value && n.model.series[e]?.axis === "right" ? "right" : "left";
		}
		function ne(e) {
			if (n.chartType === "scatter") return "scatter";
			let t = n.model.series[e]?.chartType;
			return t === "tail" ? "tail" : n.chartType === "line" || n.chartType === "area" ? t ?? n.chartType : n.chartType === "bar" || n.chartType === "stacked_bar" || n.chartType === "horizontal_bar" ? t ?? "bar" : "bar";
		}
		function re(e) {
			let t = n.model.series[e];
			return t.stack ? `${T(e)}:${t.stack}` : n.chartType === "stacked_bar" ? `${T(e)}:__all` : null;
		}
		let ie = K(() => y.value.filter((e) => ne(e) === "bar")), ae = K(() => y.value.filter((e) => ne(e) === "line" || ne(e) === "area")), oe = K(() => {
			let e = [];
			return ie.value.forEach((t) => {
				let n = re(t) ?? `series:${t}`;
				e.includes(n) || e.push(n);
			}), e;
		});
		function se(e, t, r) {
			let i = re(e), a = n.model.series[e].values[t] ?? 0, o = 0;
			for (let s of ie.value) {
				if (s === e && r) break;
				if (re(s) !== i) continue;
				let c = n.model.series[s].values[t] ?? 0;
				if (c >= 0 == a >= 0 && (o += c), s === e) break;
			}
			return o;
		}
		let E = K(() => {
			let e = {
				left: {
					min: 0,
					max: 0,
					minPos: Infinity,
					used: !1
				},
				right: {
					min: 0,
					max: 0,
					minPos: Infinity,
					used: !1
				}
			};
			y.value.forEach((t) => {
				let r = T(t), i = ne(t) === "bar" && re(t) !== null;
				n.model.series[t].values.forEach((n, a) => {
					if (n === null) return;
					let o = i ? se(t, a, !1) : n;
					e[r].used = !0, e[r].max = Math.max(e[r].max, o), e[r].min = Math.min(e[r].min, o), o > 0 && (e[r].minPos = Math.min(e[r].minPos, o));
				});
			});
			for (let t of n.model.referenceLines ?? []) {
				let n = t.axis === "right" ? "right" : "left";
				e[n].used && Number.isFinite(t.value) && (e[n].max = Math.max(e[n].max, t.value), e[n].min = Math.min(e[n].min, t.value), t.value > 0 && (e[n].minPos = Math.min(e[n].minPos, t.value)));
			}
			return e;
		});
		function D(e) {
			return n.model.valueScale === "log" && E.value[e].minPos < Infinity && E.value[e].max > 0;
		}
		let O = K(() => ({
			left: D("left") ? Ng(E.value.left.minPos, E.value.left.max) : Mg(E.value.left.min, E.value.left.max),
			right: D("right") ? Ng(E.value.right.minPos, E.value.right.max) : Mg(E.value.right.min, E.value.right.max)
		}));
		function k(e, t) {
			let n = O.value[t], r = n[0] ?? 0, i = n.at(-1) ?? 1, a;
			if (D(t)) {
				let t = Math.log10(Math.max(r, 1e-12)), n = Math.log10(Math.max(i, r * 10, 1e-11));
				a = (Math.log10(Math.max(e, r)) - t) / (n - t || 1);
			} else a = (e - r) / (i - r || 1);
			return u.value ? w.value.left + a * (w.value.right - w.value.left) : w.value.bottom - a * (w.value.bottom - w.value.top);
		}
		let ce = K(() => D("left") ? O.value.left[0] ?? 1 : 0), le = K(() => k(ce.value, "left")), ue = K(() => k(ce.value, "left")), de = K(() => (n.model.referenceLines ?? []).filter((e) => Number.isFinite(e.value) && (!D(e.axis === "right" ? "right" : "left") || e.value > 0)).map((e) => ({
			pos: k(e.value, e.axis === "right" ? "right" : "left"),
			label: e.label ?? "",
			color: e.color ?? "#f59e0b"
		})));
		function fe(e) {
			let t = n.model.axes?.[e];
			if (t) return t;
			let r = y.value.find((t) => T(t) === e);
			return r === void 0 ? void 0 : n.model.series[r].unit;
		}
		function me(e) {
			return Fg(fe(e));
		}
		let he = K(() => {
			let e = n.model.points.map((e) => e.x);
			if (n.chartType !== "scatter" && n.model.xScale !== "log" || e.some((e) => e === void 0)) return null;
			let t = e, r = Math.min(...t), i = Math.max(...t), a = n.model.xScale === "log" && r > 0;
			return {
				min: r,
				max: i === r ? r + 1 : i,
				log: a
			};
		});
		function ge() {
			return (u.value ? w.value.bottom - w.value.top : w.value.right - w.value.left) / Math.max(1, n.model.points.length);
		}
		function _e(e) {
			let t = he.value;
			if (t && !u.value) {
				let r = n.model.points[e], i = t.log ? (Math.log2(r.x) - Math.log2(t.min)) / (Math.log2(t.max) - Math.log2(t.min) || 1) : (r.x - t.min) / (t.max - t.min);
				return w.value.left + 16 + i * (w.value.right - w.value.left - 32);
			}
			return (u.value ? w.value.top : w.value.left) + ge() * (e + .5);
		}
		function ve(e, t) {
			let r = n.model.pointColors?.[t];
			return r && ie.value.length <= 1 ? r : n.model.series[e].color;
		}
		function ye(e) {
			return ie.value.length <= 1 && n.model.pointPatterns?.[e] === "hatch";
		}
		function be(e, t) {
			let r = n.model.series[e]?.rowIndices[t];
			return r != null && n.model.drilldowns.has(r);
		}
		function xe(e) {
			let t = n.model.series[e], r = T(e), i = ne(e), a = ge(), o = D(r) ? O.value[r][0] ?? 1 : 0, s = [];
			return t.values.forEach((t, n) => {
				if (t === null || D(r) && t <= 0) return;
				let l = _e(n), u = be(e, n), d = ve(e, n);
				if (i !== "bar") {
					let e = k(t, r);
					s.push({
						pointIndex: n,
						shape: "circle",
						attributes: {
							cx: l,
							cy: e,
							r: i === "scatter" ? 5 : 4
						},
						color: d,
						hatched: !1,
						drillable: u,
						tipX: l,
						tipY: e
					});
					return;
				}
				let f = re(e), p = f ?? `series:${e}`, m = Math.max(1, oe.value.length), h = Math.max(0, oe.value.indexOf(p)), g = a * .8 / m, _ = Math.max(2, g - 2), v = l - a * .8 / 2 + g * h + (g - _) / 2, y = k(f ? se(e, n, !0) : o, r), b = k(f ? se(e, n, !1) : t, r), x = Math.min(y, b), S = Math.max(2, Math.abs(b - y) - (f ? 2 : 0)), C = c.value ? {
					x,
					y: v,
					width: S,
					height: _,
					rx: 3
				} : {
					x: v,
					y: x + +!!f,
					width: _,
					height: S,
					rx: 3
				};
				s.push({
					pointIndex: n,
					shape: "rect",
					attributes: C,
					color: d,
					hatched: ye(n),
					drillable: u,
					tipX: c.value ? b : v + _ / 2,
					tipY: c.value ? v : b
				});
			}), s;
		}
		let Se = K(() => {
			if (!c.value || b.value.length === 0 || ie.value.length === 0) return [];
			let e = ie.value[0], t = n.model.series[e], r = [];
			for (let i of b.value) {
				let a = n.model.series[i], o = T(i);
				a.values.forEach((n, a) => {
					let s = t.values[a];
					n !== null && s != null && (D(o) && (n <= 0 || s <= 0) || n <= s || r.push({
						seriesIndex: i,
						pointIndex: a,
						startX: k(s, o),
						endX: k(n, o),
						y: _e(a),
						color: ve(e, a)
					}));
				});
			}
			return r;
		}), Ce = K(() => {
			if (!l.value || y.value.length === 0) return [];
			let e = y.value[0], t = y.value.length > 1 ? y.value[1] : null, r = n.model.series[e], i = t === null ? null : n.model.series[t], a = [];
			return n.model.points.forEach((o, s) => {
				let c = r.values[s];
				if (c == null || D("left") && c <= 0) return;
				let l = i?.values[s] ?? null, u = l !== null && (!D("left") || l > 0);
				a.push({
					pointIndex: s,
					startSeries: e,
					endSeries: u ? t : null,
					startX: k(c, "left"),
					endX: u ? k(l, "left") : null,
					y: _e(s),
					color: n.model.pointColors?.[s] ?? r.color,
					drillable: be(e, s)
				});
			}), a;
		}), we = K(() => {
			if (!C.value || y.value.length === 0) return [];
			let e = l.value ? y.value[0] : ie.value[0] ?? y.value[0], t = n.model.series[e], r = n.model.relativeMultiplier ?? null, i = t.values.filter((e) => typeof e == "number" && Number.isFinite(e) && e > 0), a = r === "min" ? i.length ? Math.min(...i) : null : r === "max" && i.length ? Math.max(...i) : null, o = [];
			return t.values.forEach((e, i) => {
				if (e == null || D("left") && e <= 0) return;
				let s = k(e, "left");
				for (let e of Se.value) e.pointIndex === i && (s = Math.max(s, e.endX));
				if (l.value) {
					let e = Ce.value.find((e) => e.pointIndex === i);
					e && e.endX !== null && (s = Math.max(s, e.endX + 4));
				}
				let c = [];
				n.model.showValues && c.push(Ig(e, t.unit, !0));
				let u = !1;
				if (a !== null && e > 0) {
					let t = r === "min" ? e / a : a / e;
					u = t <= 1.005, c.push(`${t.toFixed(t >= 10 ? 1 : 2)}×`);
				}
				c.length > 0 && o.push({
					pointIndex: i,
					x: Math.min(s + 6, 752),
					y: _e(i) + 4,
					text: c.join(" · "),
					isBest: u
				});
			}), o;
		});
		function Te(e) {
			let t = T(e), r = [], i = [];
			return n.model.series[e].values.forEach((e, n) => {
				if (e === null || D(t) && e <= 0) {
					i.length > 0 && r.push(i), i = [];
					return;
				}
				i.push([_e(n), k(e, t)]);
			}), i.length > 0 && r.push(i), r;
		}
		function Ee(e) {
			return e.map(([e, t], n) => `${n === 0 ? "M" : "L"}${e.toFixed(1)},${t.toFixed(1)}`).join(" ");
		}
		function M(e, t) {
			let n = T(t), r = k(D(n) ? O.value[n][0] ?? 1 : 0, n).toFixed(1), i = e[0], a = e.at(-1);
			return `${Ee(e)} L${a[0].toFixed(1)},${r} L${i[0].toFixed(1)},${r} Z`;
		}
		let De = K(() => {
			let e = y_ / 2, t = v.value / 2, r = Math.min(y_, v.value) / 2 - 12, i = n.chartType === "doughnut" ? r * .45 : 0, o = y.value, s = (r - i) / Math.max(1, o.length);
			return o.map((c, l) => {
				let u = n.model.series[c], d = r - s * l, f = Math.max(i, d - s + (o.length > 1 ? 2 : 0)), p = (e) => !a.value.has(n.model.points[e].key), m = u.values.reduce((e, t, n) => e + (p(n) ? Math.max(0, t ?? 0) : 0), 0) || 1, h = -Math.PI / 2;
				return {
					seriesIndex: c,
					slices: u.values.flatMap((n, r) => {
						let i = p(r) ? Math.max(0, n ?? 0) / m : 0;
						if (i <= 0) return [];
						let a = h;
						h += i * Math.PI * 2;
						let o = (a + h) / 2, s = (d + f) / 2;
						return [{
							pointIndex: r,
							path: N(e, t, d, f, a, h),
							drillable: be(c, r),
							tipX: e + Math.cos(o) * s,
							tipY: t + Math.sin(o) * s
						}];
					})
				};
			});
		});
		function N(e, t, n, r, i, a) {
			a - i >= Math.PI * 2 - 1e-6 && (a = i + Math.PI * 2 - 1e-4);
			let o = +(a - i > Math.PI), s = (n, r) => `${(e + Math.cos(r) * n).toFixed(2)},${(t + Math.sin(r) * n).toFixed(2)}`;
			return r <= 0 ? `M${e},${t} L${s(n, i)} A${n},${n} 0 ${o} 1 ${s(n, a)} Z` : `M${s(n, i)} A${n},${n} 0 ${o} 1 ${s(n, a)} L${s(r, a)} A${r},${r} 0 ${o} 0 ${s(r, i)} Z`;
		}
		function Oe(e) {
			return Tg[e % Tg.length];
		}
		function ke(e, t) {
			return Ig(e, fe(t), !0);
		}
		function Ae(e, t) {
			let r = n.model.series[e], i = r.values[t];
			if (i == null) return "—";
			let a = Ig(i, r.unit), o = r.rawValues?.[t];
			return r.transform && o != null && o !== i ? `${a} (${Ig(o, void 0)} before transform)` : a;
		}
		function je(e, t) {
			let r = n.model.series[e], i = n.model.points[t]?.label || "[blank]", a = r.label || "Value", o = be(e, t) ? ". Drill down to Detail" : "";
			return `${i}, ${a}: ${Ae(e, t)}${o}`;
		}
		function Me(e) {
			let t = u.value ? 24 : g.value ? 16 : Math.max(6, Math.floor(ge() / 7)), n = e || "[blank]";
			return n.length > t ? `${n.slice(0, Math.max(1, t - 1))}…` : n;
		}
		function P(e, t, r, a) {
			let o = n.model.series[e];
			i.value = {
				x: r,
				y: a,
				point: n.model.points[t]?.label || "[blank]",
				series: o.label || "Value",
				value: Ae(e, t),
				color: s.value ? Oe(t) : ve(e, t)
			};
		}
		function Ne() {
			i.value = null;
		}
		function Pe(e, t) {
			let i = n.model.series[e]?.rowIndices[t], a = i == null ? void 0 : n.model.drilldowns.get(i);
			a && r("drilldown", a);
		}
		function Fe(e) {
			let t = n.model.points[e]?.axisDrilldown;
			t && r("drilldown", t);
		}
		return (t, n) => (z(), B("div", {
			class: A(["selecto-chart", `selecto-chart--${e.chartType}`]),
			role: "group",
			"aria-label": `${o.value} graph results`
		}, [
			ee.value.length > 0 ? (z(), B("ul", Rg, [(z(!0), B(R, null, L(ee.value, (e) => (z(), B("li", { key: e.key }, [H("button", {
				type: "button",
				class: A(["selecto-chart-legend__item", { "is-hidden": e.hidden }]),
				"aria-pressed": e.hidden ? "false" : "true",
				"aria-label": `${e.hidden ? "Show" : "Hide"} ${e.label}`,
				onClick: (t) => te(e.key)
			}, [H("span", {
				class: A(["selecto-chart-legend__swatch", {
					"selecto-chart-legend__swatch--dot": e.marker === "dot",
					"selecto-chart-legend__swatch--ring": e.marker === "ring"
				}]),
				style: pe(e.marker === "ring" ? { borderColor: e.color } : { background: e.color }),
				"aria-hidden": "true"
			}, null, 6), W(" " + j(e.label), 1)], 10, zg)]))), 128))])) : G("", !0),
			e.model.points.length === 0 || e.model.series.length === 0 ? (z(), B("p", Bg, " The query returned no chartable rows. ")) : (z(), B("div", Vg, [(z(), B("svg", {
				viewBox: `0 0 ${y_} ${v.value}`,
				class: "selecto-chart__svg",
				role: "img",
				"aria-label": `${o.value} chart of ${f.value} by ${p.value}`,
				preserveAspectRatio: "xMidYMid meet"
			}, [_.value ? (z(), B("defs", Ug, [...n[0] ||= [H("pattern", {
				id: "selecto-chart-hatch",
				patternUnits: "userSpaceOnUse",
				width: "6",
				height: "6",
				patternTransform: "rotate(45)"
			}, [H("line", {
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "6",
				stroke: "rgba(255,255,255,0.45)",
				"stroke-width": "2.2"
			})], -1)]])) : G("", !0), s.value ? (z(!0), B(R, { key: 1 }, L(De.value, (e) => (z(), B("g", { key: e.seriesIndex }, [(z(!0), B(R, null, L(e.slices, (t) => (z(), B("path", {
				key: t.pointIndex,
				class: A(["selecto-chart-mark", { "is-drillable": t.drillable }]),
				d: t.path,
				fill: Oe(t.pointIndex),
				tabindex: t.drillable ? 0 : void 0,
				role: t.drillable ? "button" : void 0,
				"aria-label": je(e.seriesIndex, t.pointIndex),
				onClick: (n) => Pe(e.seriesIndex, t.pointIndex),
				onKeydown: [os(is((n) => Pe(e.seriesIndex, t.pointIndex), ["prevent"]), ["enter"]), os(is((n) => Pe(e.seriesIndex, t.pointIndex), ["prevent"]), ["space"])],
				onMouseenter: (n) => P(e.seriesIndex, t.pointIndex, t.tipX, t.tipY),
				onFocus: (n) => P(e.seriesIndex, t.pointIndex, t.tipX, t.tipY),
				onMouseleave: Ne,
				onBlur: Ne
			}, [H("title", null, j(je(e.seriesIndex, t.pointIndex)), 1)], 42, Wg))), 128))]))), 128)) : (z(), B(R, { key: 2 }, [
				H("g", Gg, [
					(z(!0), B(R, null, L(O.value.left, (e) => (z(), B(R, { key: `l${e}` }, [u.value ? (z(), B("line", {
						key: 0,
						x1: k(e, "left"),
						x2: k(e, "left"),
						y1: w.value.top,
						y2: w.value.bottom,
						class: "selecto-chart-grid"
					}, null, 8, Kg)) : (z(), B("line", {
						key: 1,
						x1: w.value.left,
						x2: w.value.right,
						y1: k(e, "left"),
						y2: k(e, "left"),
						class: "selecto-chart-grid"
					}, null, 8, qg)), u.value ? (z(), B("text", {
						key: 2,
						x: k(e, "left"),
						y: w.value.bottom + 16,
						"text-anchor": "middle"
					}, j(ke(e, "left")), 9, Jg)) : (z(), B("text", {
						key: 3,
						x: w.value.left - 8,
						y: k(e, "left") + 4,
						"text-anchor": "end"
					}, j(ke(e, "left")), 9, Yg))], 64))), 128)),
					S.value ? (z(!0), B(R, { key: 0 }, L(O.value.right, (e) => (z(), B("text", {
						key: `r${e}`,
						x: w.value.right + 8,
						y: k(e, "right") + 4,
						"text-anchor": "start"
					}, j(ke(e, "right")), 9, Xg))), 128)) : G("", !0),
					me("left") && !u.value ? (z(), B("text", {
						key: 1,
						class: "selecto-chart-axis__title",
						x: "18",
						y: (w.value.top + w.value.bottom) / 2,
						transform: `rotate(-90 18 ${(w.value.top + w.value.bottom) / 2})`,
						"text-anchor": "middle"
					}, j(me("left")), 9, Zg)) : G("", !0),
					S.value && me("right") ? (z(), B("text", {
						key: 2,
						class: "selecto-chart-axis__title",
						x: 742,
						y: (w.value.top + w.value.bottom) / 2,
						transform: `rotate(90 742 ${(w.value.top + w.value.bottom) / 2})`,
						"text-anchor": "middle"
					}, j(me("right")), 9, Qg)) : G("", !0),
					u.value ? (z(), B("line", {
						key: 3,
						x1: le.value,
						x2: le.value,
						y1: w.value.top,
						y2: w.value.bottom,
						class: "selecto-chart-baseline"
					}, null, 8, $g)) : (z(), B("line", {
						key: 4,
						x1: w.value.left,
						x2: w.value.right,
						y1: ue.value,
						y2: ue.value,
						class: "selecto-chart-baseline"
					}, null, 8, e_))
				]),
				de.value.length > 0 ? (z(), B("g", t_, [(z(!0), B(R, null, L(de.value, (e, t) => (z(), B(R, { key: `ref-${t}` }, [u.value ? (z(), B("line", {
					key: 0,
					x1: e.pos,
					x2: e.pos,
					y1: w.value.top,
					y2: w.value.bottom,
					stroke: e.color,
					"stroke-width": "1.5",
					"stroke-dasharray": "4 3"
				}, null, 8, n_)) : (z(), B("line", {
					key: 1,
					x1: w.value.left,
					x2: w.value.right,
					y1: e.pos,
					y2: e.pos,
					stroke: e.color,
					"stroke-width": "1.5",
					"stroke-dasharray": "4 3"
				}, null, 8, r_)), e.label ? (z(), B("text", {
					key: 2,
					x: u.value ? e.pos : w.value.right - 4,
					y: u.value ? w.value.top - 7 : e.pos - 4,
					"text-anchor": u.value ? "middle" : "end",
					fill: e.color,
					"font-size": "11",
					"font-weight": "600"
				}, j(e.label), 9, i_)) : G("", !0)], 64))), 128))])) : G("", !0),
				H("g", a_, [(z(!0), B(R, null, L(e.model.points, (e, t) => (z(), B("text", {
					key: e.key,
					class: A({ "is-drillable": !!e.axisDrilldown }),
					x: u.value ? w.value.left - 8 : _e(t),
					y: u.value ? _e(t) + 4 : w.value.bottom + 16,
					"text-anchor": u.value || g.value ? "end" : "middle",
					transform: !u.value && g.value ? `rotate(-35 ${_e(t)} ${w.value.bottom + 16})` : void 0,
					tabindex: e.axisDrilldown ? 0 : void 0,
					role: e.axisDrilldown ? "button" : void 0,
					"aria-label": e.axisDrilldown ? `Drill down to Detail for ${e.label || "[blank]"}` : void 0,
					onClick: (e) => Fe(t),
					onKeydown: [os(is((e) => Fe(t), ["prevent"]), ["enter"]), os(is((e) => Fe(t), ["prevent"]), ["space"])]
				}, [W(j(Me(e.label)), 1), H("title", null, j(e.label), 1)], 42, o_))), 128))]),
				l.value ? (z(), B("g", s_, [(z(!0), B(R, null, L(Ce.value, (e) => (z(), B(R, { key: `db-${e.pointIndex}` }, [
					e.endX === null ? G("", !0) : (z(), B("line", {
						key: 0,
						x1: e.startX,
						x2: e.endX,
						y1: e.y,
						y2: e.y,
						stroke: e.color,
						"stroke-width": "2.5",
						"stroke-opacity": "0.7"
					}, null, 8, c_)),
					H("circle", {
						class: A(["selecto-chart-mark selecto-chart-mark--start", { "is-drillable": e.drillable }]),
						cx: e.startX,
						cy: e.y,
						r: "4.5",
						fill: e.color,
						tabindex: e.drillable ? 0 : void 0,
						role: e.drillable ? "button" : void 0,
						"aria-label": je(e.startSeries, e.pointIndex),
						onClick: (t) => Pe(e.startSeries, e.pointIndex),
						onKeydown: [os(is((t) => Pe(e.startSeries, e.pointIndex), ["prevent"]), ["enter"]), os(is((t) => Pe(e.startSeries, e.pointIndex), ["prevent"]), ["space"])],
						onMouseenter: (t) => P(e.startSeries, e.pointIndex, e.startX, e.y),
						onFocus: (t) => P(e.startSeries, e.pointIndex, e.startX, e.y),
						onMouseleave: Ne,
						onBlur: Ne
					}, [H("title", null, j(je(e.startSeries, e.pointIndex)), 1)], 42, l_),
					e.endX !== null && e.endSeries !== null ? (z(), B("circle", {
						key: 1,
						class: A(["selecto-chart-mark selecto-chart-mark--end", { "is-drillable": e.drillable }]),
						cx: e.endX,
						cy: e.y,
						r: "5",
						style: pe({ stroke: e.color }),
						tabindex: e.drillable ? 0 : void 0,
						role: e.drillable ? "button" : void 0,
						"aria-label": je(e.endSeries, e.pointIndex),
						onClick: (t) => Pe(e.endSeries, e.pointIndex),
						onKeydown: [os(is((t) => Pe(e.endSeries, e.pointIndex), ["prevent"]), ["enter"]), os(is((t) => Pe(e.endSeries, e.pointIndex), ["prevent"]), ["space"])],
						onMouseenter: (t) => P(e.endSeries, e.pointIndex, e.endX, e.y),
						onFocus: (t) => P(e.endSeries, e.pointIndex, e.endX, e.y),
						onMouseleave: Ne,
						onBlur: Ne
					}, [H("title", null, j(je(e.endSeries, e.pointIndex)), 1)], 46, u_)) : G("", !0)
				], 64))), 128))])) : (z(), B(R, { key: 2 }, [
					(z(!0), B(R, null, L(ae.value, (t) => (z(), B(R, { key: `line-${t}` }, [(z(!0), B(R, null, L(Te(t), (n, r) => Fn((z(), B("path", {
						key: `area-${r}`,
						class: "selecto-chart-area",
						d: M(n, t),
						fill: e.model.series[t].color,
						"aria-hidden": "true"
					}, null, 8, d_)), [[ao, ne(t) === "area"]])), 128)), (z(!0), B(R, null, L(Te(t), (n, r) => (z(), B("path", {
						key: `stroke-${r}`,
						class: "selecto-chart-line",
						d: Ee(n),
						stroke: e.model.series[t].color,
						"aria-hidden": "true"
					}, null, 8, f_))), 128))], 64))), 128)),
					(z(!0), B(R, null, L(x.value, (t) => (z(), B("g", { key: e.model.series[t].id }, [(z(!0), B(R, null, L(xe(t), (e) => (z(), B(R, { key: e.pointIndex }, [(z(), V(Br(e.shape), Ca({ ref_for: !0 }, e.attributes, {
						class: ["selecto-chart-mark", { "is-drillable": e.drillable }],
						fill: e.color,
						tabindex: e.drillable ? 0 : void 0,
						role: e.drillable ? "button" : void 0,
						"aria-label": je(t, e.pointIndex),
						onClick: (n) => Pe(t, e.pointIndex),
						onKeydown: [os(is((n) => Pe(t, e.pointIndex), ["prevent"]), ["enter"]), os(is((n) => Pe(t, e.pointIndex), ["prevent"]), ["space"])],
						onMouseenter: (n) => P(t, e.pointIndex, e.tipX, e.tipY),
						onFocus: (n) => P(t, e.pointIndex, e.tipX, e.tipY),
						onMouseleave: Ne,
						onBlur: Ne
					}), {
						default: Pn(() => [H("title", null, j(je(t, e.pointIndex)), 1)]),
						_: 2
					}, 1040, [
						"class",
						"fill",
						"tabindex",
						"role",
						"aria-label",
						"onClick",
						"onKeydown",
						"onMouseenter",
						"onFocus"
					])), e.shape === "rect" && e.hatched ? (z(), B("rect", Ca({
						key: 0,
						ref_for: !0
					}, e.attributes, {
						fill: "url(#selecto-chart-hatch)",
						"pointer-events": "none",
						"aria-hidden": "true"
					}), null, 16)) : G("", !0)], 64))), 128))]))), 128)),
					Se.value.length > 0 ? (z(), B("g", p_, [(z(!0), B(R, null, L(Se.value, (e) => (z(), B(R, { key: `tail-${e.seriesIndex}-${e.pointIndex}` }, [H("line", {
						x1: e.startX,
						x2: e.endX,
						y1: e.y,
						y2: e.y,
						stroke: e.color,
						"stroke-width": "1.6",
						"stroke-opacity": "0.85"
					}, null, 8, m_), H("line", {
						x1: e.endX,
						x2: e.endX,
						y1: e.y - 4,
						y2: e.y + 4,
						stroke: e.color,
						"stroke-width": "1.6",
						"stroke-opacity": "0.9"
					}, null, 8, h_)], 64))), 128))])) : G("", !0)
				], 64)),
				we.value.length > 0 ? (z(), B("g", g_, [(z(!0), B(R, null, L(we.value, (e) => (z(), B("text", {
					key: `ann-${e.pointIndex}`,
					x: e.x,
					y: e.y,
					"text-anchor": "start",
					"font-size": "11",
					"font-weight": e.isBest ? "700" : "400",
					fill: e.isBest ? "#22c55e" : "currentColor",
					"fill-opacity": e.isBest ? "1" : "0.8"
				}, j(e.text), 9, __))), 128))])) : G("", !0)
			], 64))], 8, Hg)), i.value ? (z(), B("div", {
				key: 0,
				class: "selecto-chart-tooltip",
				role: "presentation",
				style: pe({
					left: `${i.value.x / y_ * 100}%`,
					top: `${i.value.y / v.value * 100}%`
				})
			}, [H("strong", null, j(i.value.point), 1), H("span", null, [H("i", {
				style: pe({ background: i.value.color }),
				"aria-hidden": "true"
			}, null, 4), W(j(i.value.series) + ": " + j(i.value.value), 1)])], 4)) : G("", !0)])),
			m.value ? (z(), B("p", v_, " Click a data point or horizontal-axis label to drill down to detail rows. ")) : G("", !0)
		], 10, Lg));
	}
}), x_ = { class: "selecto-table-wrap" }, S_ = {
	class: "selecto-table selecto-nested-detail-table",
	"aria-label": "Nested detail query results"
}, C_ = ["aria-label"], w_ = { key: 0 }, T_ = ["colspan"], E_ = ["aria-label"], D_ = { key: 0 }, O_ = ["colspan"], k_ = /* @__PURE__ */ cr({
	__name: "NestedDetailResults",
	props: { response: {} },
	setup(e) {
		function t(e) {
			return e === null ? "NULL" : String(e);
		}
		function n(e, t) {
			return e[t];
		}
		return (r, i) => (z(), B("div", x_, [H("table", S_, [H("thead", null, [H("tr", null, [(z(!0), B(R, null, L(e.response.columns, (e) => (z(), B("th", { key: e.id }, [W(j(e.label) + " ", 1), e.type === "nested" ? (z(), B("table", {
			key: 0,
			class: "selecto-nested-table selecto-child-schema",
			"aria-label": `${e.label} child schema`
		}, [H("thead", null, [H("tr", null, [(z(!0), B(R, null, L(e.nestedFields, (e) => (z(), B("th", { key: e.id }, j(e.label), 1))), 128))])])], 8, C_)) : G("", !0)]))), 128))])]), H("tbody", null, [e.response.rows.length === 0 ? (z(), B("tr", w_, [H("td", { colspan: e.response.columns.length }, "No rows", 8, T_)])) : G("", !0), (z(!0), B(R, null, L(e.response.rows, (r, i) => (z(), B("tr", { key: i }, [(z(!0), B(R, null, L(e.response.columns, (e) => (z(), B("td", { key: e.id }, [e.type === "nested" ? (z(), B("table", {
			key: 0,
			class: "selecto-nested-table",
			"aria-label": `${e.label} related rows`
		}, [H("thead", null, [H("tr", null, [(z(!0), B(R, null, L(e.nestedFields, (e) => (z(), B("th", { key: e.id }, j(e.label), 1))), 128))])]), H("tbody", null, [(z(!0), B(R, null, L(n(r, e.id), (n, r) => (z(), B("tr", { key: r }, [(z(!0), B(R, null, L(e.nestedFields, (e) => (z(), B("td", { key: e.id }, j(t(n[e.key])), 1))), 128))]))), 128)), n(r, e.id).length === 0 ? (z(), B("tr", D_, [H("td", { colspan: e.nestedFields.length }, "No children", 8, O_)])) : G("", !0)])], 8, E_)) : (z(), B(R, { key: 1 }, [W(j(t(r[e.key])), 1)], 64))]))), 128))]))), 128))])])]));
	}
}), A_ = { class: "selecto-results" }, j_ = { class: "selecto-results__header" }, M_ = { key: 0 }, N_ = {
	key: 0,
	class: "selecto-empty selecto-empty--large"
}, P_ = {
	key: 1,
	class: "selecto-empty selecto-empty--large"
}, F_ = {
	key: 4,
	class: "selecto-empty selecto-empty--large"
}, I_ = {
	class: "selecto-table",
	"aria-label": "Selecto query results"
}, L_ = {
	key: 0,
	class: "selecto-action-select-all"
}, R_ = [
	"checked",
	".indeterminate",
	"disabled",
	"aria-label",
	"onChange"
], z_ = {
	key: 0,
	class: "selecto-row-retired",
	"aria-disabled": "true"
}, B_ = ["colspan"], V_ = { class: "selecto-row-retired-identity" }, H_ = {
	class: "selecto-row-retired-badge",
	role: "status"
}, U_ = [
	"tabindex",
	"aria-label",
	"onClick",
	"onKeydown"
], W_ = [
	"disabled",
	"title",
	"checked",
	"aria-label",
	"onChange"
], G_ = ["aria-label"], K_ = [
	"aria-label",
	"aria-pressed",
	"onClick"
], q_ = {
	key: 1,
	class: "selecto-action-target-missing",
	title: "The host did not return this action's target field"
}, J_ = [
	"disabled",
	"title",
	"aria-label",
	"onClick"
], Y_ = {
	key: 0,
	class: "selecto-nested-result"
}, X_ = ["aria-label"], Z_ = { key: 0 }, Q_ = [
	"href",
	"target",
	"rel",
	"onClick"
], $_ = { class: "selecto-vin-suffix" }, ev = { class: "selecto-vin-suffix" }, tv = { key: 0 }, nv = ["colspan"], rv = {
	key: 1,
	class: "selecto-nested-empty"
}, iv = ["aria-label", "onClick"], av = [
	"href",
	"target",
	"rel",
	"onClick"
], ov = { class: "selecto-vin-suffix" }, sv = { class: "selecto-vin-suffix" }, cv = {
	key: 2,
	class: "selecto-row-retired-notice"
}, lv = ["colspan"], uv = {
	class: "selecto-row-retired-badge",
	role: "status"
}, dv = {
	key: 6,
	class: "selecto-debug"
}, fv = { class: "selecto-debug-stats" }, pv = { class: "selecto-debug-parameters" }, mv = {
	key: 0,
	class: "selecto-debug-params"
}, hv = {
	key: 1,
	class: "selecto-debug-no-params"
}, gv = /* @__PURE__ */ cr({
	__name: "ResultsSurface",
	props: {
		response: {},
		activeView: {},
		chartType: {},
		columnConfigs: {},
		fields: {},
		loading: { type: Boolean },
		exactScalars: { type: Boolean },
		nestedDetailResponse: {},
		rowClickEnabled: { type: Boolean },
		bulkActions: {},
		actionSelections: {},
		actionGroupAssignments: {},
		inlineActions: {},
		tombstones: {},
		recordIdField: {},
		groupBy: {},
		seriesGroup: {},
		showGraphTable: { type: Boolean }
	},
	emits: [
		"drilldown",
		"rowclick",
		"toggleaction",
		"assignaction",
		"selectpage",
		"rowaction",
		"openlink",
		"refreshresults"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = K(() => n.response?.columns.filter((e) => !e.hidden) ?? []), a = K(() => n.activeView === "detail" ? n.bulkActions ?? [] : []), o = K(() => n.activeView === "detail" ? n.inlineActions ?? [] : []);
		function s(e, t) {
			let n = e.selection.eligibilityField;
			return n !== void 0 && !yg(t[n]);
		}
		function c(e, t) {
			let r = O(t, e);
			return r === null || s(e, t) ? !1 : k(e.id, r) ? !0 : (n.actionSelections?.[e.id]?.length ?? 0) < e.selection.maxSelected;
		}
		function l(e) {
			return (n.response?.rows ?? []).flatMap((t, r) => {
				let i = O(t, e);
				return i !== null && !s(e, t) && !n.tombstones?.has(r) ? [i] : [];
			});
		}
		function u(e) {
			let t = l(e), n = t.filter((t) => k(e.id, t)).length;
			return n === 0 ? "none" : n === t.length ? "all" : "some";
		}
		function d(e, t, n) {
			let i = n.link?.modalTitle;
			i && (e.preventDefault(), r("openlink", {
				href: t,
				title: i
			}));
		}
		let f = K(() => a.value.find((e) => e.selection.mode === "groups" && Object.keys(n.actionGroupAssignments?.[e.id] ?? {}).length > 0)), p = K(() => {
			let e = (n.response?.rows ?? []).map((e, t) => ({
				row: e,
				sourceIndex: t
			})), t = f.value;
			if (!t) return e;
			let r = new Map(t.selection.palette.slice(0, t.selection.maxGroups).map((e, t) => [e.id, t]));
			return e.sort((e, t) => {
				let n = ue(e.row), i = ue(t.row);
				return (n === void 0 ? 2 ** 53 - 1 : r.get(n) ?? 2 ** 53 - 1) - (i === void 0 ? 2 ** 53 - 1 : r.get(i) ?? 2 ** 53 - 1) || e.sourceIndex - t.sourceIndex;
			});
		}), m = K(() => {
			let e = n.response?.debug;
			return e ? [...e.sql ? [{
				title: "Data query",
				sql: e.sql,
				params: e.params ?? []
			}] : [], ...e.countSql ? [{
				title: "Count query",
				sql: e.countSql,
				params: e.countParams ?? []
			}] : []] : [];
		}), h = eg(), g = (e, t) => h.value(e, t), _ = K(() => n.activeView === "aggregate" ? g("results.aggregate") : n.activeView === "graph" ? g("results.graph") : g("results.detail")), v = K(() => n.response ? g("results.rendered", { count: n.response.rows.length }) : g("results.noQuery")), y = K(() => n.response ? Dg(n.response, {
			groupBy: n.groupBy ?? [],
			seriesGroup: n.seriesGroup,
			columnLabel: te,
			formatValue: (e, t) => e == null ? "[NULL]" : we(e, t)
		}) : {
			points: [],
			series: [],
			drilldowns: /* @__PURE__ */ new Map()
		}), b = K(() => {
			let e = y.value.seriesGroup;
			return i.value.filter((t) => (n.groupBy ?? []).includes(t.id) && t.id !== e).map(te).join(" and ");
		}), x = K(() => !!n.response && !n.loading && ((n.response?.rows.length ?? 0) > 0 || n.exactScalars === !0) && (n.activeView !== "graph" || n.showGraphTable === !0)), S = K(() => Math.max(0, ...n.response?.rowMeta?.map((e) => e.rollupLevel ?? 0) ?? [])), C = K(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of n.fields ?? []) t.format && e.set(t.id, t.format);
			return e;
		});
		function w(e) {
			if (n.activeView === "detail") return !1;
			if (n.groupBy && n.groupBy.length > 0) return n.groupBy.includes(e.id);
			if (S.value > 0) {
				let t = i.value.findIndex((t) => t.id === e.id);
				return t >= 0 && t < S.value;
			}
			return !1;
		}
		function ee(e) {
			if (n.activeView === "detail" || w(e)) return C.value.get(e.field ?? e.id);
		}
		function te(e) {
			return n.columnConfigs?.[e.id]?.alias || e.label;
		}
		function T(e, t) {
			return n.response?.rowMeta?.[e]?.drilldowns?.find((e) => e.columnId === t);
		}
		function ne(e, t, r) {
			let a = n.response?.rowMeta?.[t], o = i.value.findIndex((e) => e.id === r.id);
			return a?.rollupKind === "total" && o === 0 ? "Total" : a?.rollupLevel !== void 0 && o >= a.rollupLevel && o < S.value ? "" : re(e[r.id], r, o >= 0 && o < S.value);
		}
		function re(e, t, r) {
			return n.activeView === "detail" || e != null ? we(e, t) : r ? "[NULL]" : "—";
		}
		function ie(e, t) {
			return e == null ? "[NULL]" : we(e, t);
		}
		function ae(e) {
			let t = n.response?.rowMeta?.[e]?.rollupKind;
			return t ? `selecto-rollup-row selecto-rollup-row--${t}` : void 0;
		}
		let oe = K(() => a.value.length + o.value.length + i.value.length);
		function se(e, t) {
			let r = n.recordIdField ? e[n.recordIdField] : void 0;
			return String(r ?? t + 1);
		}
		function E(e) {
			return !n.tombstones?.has(e) && n.rowClickEnabled === !0 && n.activeView === "detail" && !n.response?.rowMeta?.[e]?.rollupKind;
		}
		function D(e) {
			E(e) && r("rowclick", e);
		}
		function O(e, t) {
			let n = e[t.selection.targetField];
			return typeof n == "string" || typeof n == "number" ? n : null;
		}
		function k(e, t) {
			return (n.actionSelections?.[e] ?? []).some((e) => me(e) === me(t));
		}
		function ce(e, t, n) {
			r("toggleaction", e.id, t, n.target.checked);
		}
		function le(e, t) {
			return n.actionGroupAssignments?.[e]?.[me(t)];
		}
		function ue(e) {
			let t = f.value;
			if (!t) return;
			let n = O(e, t);
			return n === null ? void 0 : le(t.id, n);
		}
		function de(e, t) {
			let r = le(e.id, t);
			if (r) return e.selection.palette.filter((e) => e.id === r);
			let i = new Set(Object.values(n.actionGroupAssignments?.[e.id] ?? {})), a = e.selection.palette.slice(0, e.selection.maxGroups), o = a.find((e) => !i.has(e.id));
			return a.filter((e) => i.has(e.id) || e.id === o?.id);
		}
		function fe(e, t, n) {
			r("assignaction", e.id, t, le(e.id, t) === n ? null : n);
		}
		function me(e) {
			return `${typeof e}:${String(e)}`;
		}
		function he(e, t) {
			let n = e[t.id];
			return Array.isArray(n) ? n.filter((e) => typeof e == "object" && !!e) : [];
		}
		function ge(e) {
			return e.nestedFields?.filter((e) => !e.hidden) ?? [];
		}
		function _e(e) {
			return n.columnConfigs?.[e.id]?.alias || e.label;
		}
		function ve(e, t) {
			return we(e[t.key], {
				id: t.id,
				label: t.label,
				type: t.type,
				format: t.format,
				encoding: t.encoding
			});
		}
		function ye(e, t) {
			let n = t.link, r = n ? e[n.targetField] : void 0;
			if (!(!n || typeof r != "string" && typeof r != "number" || String(r).length === 0) && !(!n.urlTemplate.startsWith("/") || n.urlTemplate.startsWith("//") || !n.urlTemplate.includes("{{id}}"))) return n.urlTemplate.replaceAll("{{id}}", encodeURIComponent(String(r)));
		}
		function be(e, t) {
			return t.htmlFormat === "vin_last_six" && typeof e == "string" && /^[A-Za-z0-9]{17}$/u.test(e);
		}
		function xe(e, t, n) {
			let r = dh(n);
			return r ? r({
				value: e[n.id],
				row: e,
				rowIndex: t,
				column: n,
				formatted: ne(e, t, n)
			}) : null;
		}
		function Se(e) {
			return typeof e == "string" ? e.slice(0, 11) : "";
		}
		function Ce(e) {
			return typeof e == "string" ? e.slice(11) : "";
		}
		function we(e, t) {
			if (n.exactScalars) return e === null ? "NULL" : e === void 0 ? "" : String(e);
			if (e == null) return "";
			if (t.encoding === "decimal-string") return String(e);
			let r = n.columnConfigs?.[t.id]?.format ?? t.format ?? ee(t), i = Tl(e, t.type, r);
			if (i !== void 0) return i;
			if (r === "yes_no" && typeof e == "boolean") return e ? "Yes" : "No";
			if (r === "plain" && typeof e != "object") return String(e);
			if (Te(t.type) || r === "number" || r === "percent") {
				let n = typeof e == "number" ? e : Number(e);
				if (Number.isFinite(n)) {
					let e = r === "percent" || t.type === "decimal" || t.type === "float" ? 2 : 0;
					return new Intl.NumberFormat(void 0, {
						...r === "percent" ? { style: "percent" } : {},
						minimumFractionDigits: e,
						maximumFractionDigits: e
					}).format(n);
				}
			}
			if (r?.startsWith("date") || r?.startsWith("datetime") || r?.startsWith("time")) {
				let t = Ee(e, r.startsWith("time"));
				if (t) return M(t, r);
			}
			return typeof e == "object" ? JSON.stringify(e) : String(e);
		}
		function Te(e) {
			return e === "integer" || e === "decimal" || e === "float";
		}
		function Ee(e, t) {
			if (e instanceof Date && !Number.isNaN(e.getTime())) return e;
			if (typeof e != "string" && typeof e != "number") return null;
			if (typeof e == "string" && /^\d{4}-\d{2}-\d{2}$/.test(e)) {
				let [t, n, r] = e.split("-").map(Number), i = new Date(t, n - 1, r);
				return Number.isNaN(i.getTime()) ? null : i;
			}
			let n = t && typeof e == "string" ? `1970-01-01T${e}` : e, r = new Date(n);
			return Number.isNaN(r.getTime()) ? null : r;
		}
		function M(e, t) {
			return t === "date_short" ? new Intl.DateTimeFormat(void 0, { dateStyle: "short" }).format(e) : t === "date_medium" ? new Intl.DateTimeFormat(void 0, { dateStyle: "medium" }).format(e) : t === "date_long" ? new Intl.DateTimeFormat(void 0, { dateStyle: "long" }).format(e) : t === "datetime_short" ? new Intl.DateTimeFormat(void 0, {
				dateStyle: "short",
				timeStyle: "short"
			}).format(e) : t === "datetime_medium" ? new Intl.DateTimeFormat(void 0, {
				dateStyle: "medium",
				timeStyle: "short"
			}).format(e) : t === "time_short" ? new Intl.DateTimeFormat(void 0, { timeStyle: "short" }).format(e) : t === "time_medium" ? new Intl.DateTimeFormat(void 0, { timeStyle: "medium" }).format(e) : String(e);
		}
		return (t, n) => (z(), B("section", A_, [
			H("div", j_, [H("div", null, [H("h2", null, j(_.value), 1), H("p", null, j(v.value), 1)]), e.response?.page?.totalRows === void 0 ? G("", !0) : (z(), B("span", M_, j(e.response.page.totalRows) + " rows", 1))]),
			e.loading ? (z(), B("div", N_, j(g("explorer.runningQuery")), 1)) : e.response ? e.nestedDetailResponse ? (z(), V(k_, {
				key: 2,
				response: e.nestedDetailResponse
			}, null, 8, ["response"])) : e.activeView === "graph" ? (z(), V(b_, {
				key: 3,
				model: y.value,
				"chart-type": e.chartType,
				"axis-label": b.value,
				onDrilldown: n[0] ||= (e) => r("drilldown", e)
			}, null, 8, [
				"model",
				"chart-type",
				"axis-label"
			])) : e.response.rows.length === 0 ? (z(), B("div", F_, j(g("results.noRows")), 1)) : G("", !0) : (z(), B("div", P_, j(g("results.configure")), 1)),
			x.value && !e.nestedDetailResponse ? (z(), B("div", {
				key: 5,
				class: A(["selecto-table-wrap", { "selecto-graph-table": e.activeView === "graph" }])
			}, [H("table", I_, [H("thead", null, [H("tr", null, [
				(z(!0), B(R, null, L(a.value, (e) => (z(), B("th", {
					key: `action-${e.id}`,
					class: "selecto-action-column"
				}, [e.selection.mode === "multiple" ? (z(), B("label", L_, [H("input", {
					type: "checkbox",
					checked: u(e) === "all",
					".indeterminate": u(e) === "some",
					disabled: l(e).length === 0,
					"aria-label": `${e.label}: select all rows on this page`,
					onChange: (t) => r("selectpage", e.id, l(e), t.target.checked)
				}, null, 40, R_), H("span", null, j(e.label), 1)])) : (z(), B(R, { key: 1 }, [W(j(e.label), 1)], 64))]))), 128)),
				(z(!0), B(R, null, L(o.value, (e) => (z(), B("th", {
					key: `inline-${e.id}`,
					class: "selecto-action-column"
				}, j(e.label), 1))), 128)),
				(z(!0), B(R, null, L(i.value, (e) => (z(), B("th", {
					key: e.id,
					class: A({ "selecto-numeric": Te(e.type) })
				}, j(te(e)), 3))), 128))
			])]), H("tbody", null, [(z(!0), B(R, null, L(p.value, ({ row: t, sourceIndex: l }, u) => (z(), B(R, { key: `${l}:${ue(t) ?? "unassigned"}` }, [e.tombstones?.get(l) === "unavailable" ? (z(), B("tr", z_, [H("td", { colspan: oe.value }, [
				H("span", V_, "Record " + j(se(t, l)), 1),
				H("span", H_, j(I(wg)("unavailable")), 1),
				H("button", {
					class: "selecto-button selecto-button--small",
					type: "button",
					onClick: n[1] ||= (e) => r("refreshresults")
				}, j(g("results.refresh")), 1)
			], 8, B_)])) : (z(), B("tr", {
				key: 1,
				class: A([ae(l), {
					"selecto-row-retired": e.tombstones?.has(l),
					"selecto-row-clickable": E(l),
					"selecto-action-grouped-row": ue(t) !== void 0
				}]),
				tabindex: E(l) ? 0 : void 0,
				"aria-label": E(l) ? `Open record ${l + 1} details` : void 0,
				onClick: (e) => D(l),
				onKeydown: [os((e) => D(l), ["enter"]), os(is((e) => D(l), ["prevent"]), ["space"])]
			}, [
				(z(!0), B(R, null, L(a.value, (e) => (z(), B("td", {
					key: `action-${e.id}`,
					class: "selecto-action-column",
					onClick: n[2] ||= is(() => {}, ["stop"]),
					onKeydown: n[3] ||= is(() => {}, ["stop"])
				}, [O(t, e) === null ? (z(), B("span", q_, "—")) : (z(), B(R, { key: 0 }, [e.selection.mode === "multiple" ? (z(), B("input", {
					key: 0,
					type: "checkbox",
					disabled: !c(e, t),
					title: s(e, t) ? "Not available for this row" : void 0,
					checked: k(e.id, O(t, e)),
					"aria-label": `${e.label}: select row ${l + 1}`,
					onChange: (n) => ce(e, O(t, e), n)
				}, null, 40, W_)) : (z(), B("span", {
					key: 1,
					class: "selecto-action-marker-choices",
					"aria-label": `${e.label}: assign row ${l + 1} to a group`
				}, [(z(!0), B(R, null, L(de(e, O(t, e)), (n) => (z(), B("button", {
					key: n.id,
					class: A(["selecto-action-marker", { "selecto-action-marker--filled": le(e.id, O(t, e)) === n.id }]),
					style: pe({ "--selecto-marker-color": n.color }),
					type: "button",
					"aria-label": `${le(e.id, O(t, e)) === n.id ? "Remove from" : "Assign to"} ${n.label}`,
					"aria-pressed": le(e.id, O(t, e)) === n.id,
					onClick: (r) => fe(e, O(t, e), n.id)
				}, j(n.symbol), 15, K_))), 128))], 8, G_))], 64))], 32))), 128)),
				(z(!0), B(R, null, L(o.value, (i) => (z(), B("td", {
					key: `inline-${i.id}`,
					class: "selecto-action-column",
					onClick: n[4] ||= is(() => {}, ["stop"]),
					onKeydown: n[5] ||= is(() => {}, ["stop"])
				}, [O(t, i) === null ? G("", !0) : (z(), B("button", {
					key: 0,
					class: "selecto-button selecto-button--small",
					type: "button",
					disabled: s(i, t) || e.tombstones?.has(l),
					title: s(i, t) ? "Not available for this row" : void 0,
					"aria-label": `${i.label}: row ${l + 1}`,
					onClick: (e) => r("rowaction", i, O(t, i), l)
				}, j(i.label), 9, J_))], 32))), 128)),
				(z(!0), B(R, null, L(i.value, (e) => (z(), B("td", {
					key: e.id,
					class: A({ "selecto-numeric": Te(e.type) })
				}, [e.type === "nested" ? (z(), B("div", Y_, [ge(e).length > 0 ? (z(), B("table", {
					key: 0,
					class: "selecto-nested-table",
					"aria-label": `${te(e)} related rows`,
					style: pe({ minWidth: `${Math.max(ge(e).length * 120, 300)}px` })
				}, [
					H("colgroup", null, [(z(!0), B(R, null, L(ge(e), (t) => (z(), B("col", {
						key: t.id,
						style: pe({ width: `${100 / Math.max(ge(e).length, 1)}%` })
					}, null, 4))), 128))]),
					u === 0 ? (z(), B("thead", Z_, [H("tr", null, [(z(!0), B(R, null, L(ge(e), (e) => (z(), B("th", {
						key: e.id,
						class: A({ "selecto-numeric": Te(e.type) })
					}, j(_e(e)), 3))), 128))])])) : G("", !0),
					H("tbody", null, [(z(!0), B(R, null, L(he(t, e), (t, n) => (z(), B("tr", { key: n }, [(z(!0), B(R, null, L(ge(e), (e) => (z(), B("td", {
						key: e.id,
						class: A({ "selecto-numeric": Te(e.type) })
					}, [ye(t, e) ? (z(), B("a", {
						key: 0,
						class: "selecto-object-link",
						href: ye(t, e),
						target: e.link?.target,
						rel: e.link?.target === "_blank" ? "noopener" : void 0,
						onClick: is((n) => d(n, ye(t, e), e), ["stop"])
					}, [be(t[e.key], e) ? (z(), B(R, { key: 0 }, [W(j(Se(t[e.key])), 1), H("strong", $_, j(Ce(t[e.key])), 1)], 64)) : (z(), B(R, { key: 1 }, [W(j(ve(t, e)), 1)], 64))], 8, Q_)) : be(t[e.key], e) ? (z(), B(R, { key: 1 }, [W(j(Se(t[e.key])), 1), H("strong", ev, j(Ce(t[e.key])), 1)], 64)) : (z(), B(R, { key: 2 }, [W(j(ve(t, e)), 1)], 64))], 2))), 128))]))), 128)), he(t, e).length === 0 ? (z(), B("tr", tv, [H("td", {
						class: "selecto-nested-empty",
						colspan: Math.max(ge(e).length, 1)
					}, "No data", 8, nv)])) : G("", !0)])
				], 12, X_)) : (z(), B("span", rv, "No data"))])) : (z(), B(R, { key: 1 }, [T(l, e.id) ? (z(), B("button", {
					key: 0,
					class: "selecto-drilldown-link",
					type: "button",
					"aria-label": `Drill down to Detail for ${ie(t[e.id], e)}`,
					onClick: is((t) => r("drilldown", T(l, e.id)), ["stop"])
				}, j(ie(t[e.id], e)), 9, iv)) : ye(t, e) ? (z(), B("a", {
					key: 1,
					class: "selecto-object-link",
					href: ye(t, e),
					target: e.link?.target,
					rel: e.link?.target === "_blank" ? "noopener" : void 0,
					onClick: is((n) => d(n, ye(t, e), e), ["stop"])
				}, [be(t[e.id], e) ? (z(), B(R, { key: 0 }, [W(j(Se(t[e.id])), 1), H("strong", ov, j(Ce(t[e.id])), 1)], 64)) : (z(), B(R, { key: 1 }, [W(j(ne(t, l, e)), 1)], 64))], 8, av)) : I(dh)(e) ? (z(), V(rh, {
					key: 2,
					render: () => xe(t, l, e)
				}, null, 8, ["render"])) : be(t[e.id], e) ? (z(), B(R, { key: 3 }, [W(j(Se(t[e.id])), 1), H("strong", sv, j(Ce(t[e.id])), 1)], 64)) : (z(), B(R, { key: 4 }, [W(j(ne(t, l, e)), 1)], 64))], 64))], 2))), 128))
			], 42, U_)), e.tombstones?.get(l) === "filtered_out" ? (z(), B("tr", cv, [H("td", { colspan: oe.value }, [H("span", uv, j(I(wg)("filtered_out")), 1), H("button", {
				class: "selecto-button selecto-button--small",
				type: "button",
				onClick: n[6] ||= (e) => r("refreshresults")
			}, j(g("results.refresh")), 1)], 8, lv)])) : G("", !0)], 64))), 128))])])], 2)) : G("", !0),
			e.response?.debug && (e.response.debug.sql || e.response.debug.countSql) ? (z(), B("details", dv, [
				n[8] ||= H("summary", null, "SQL and timing", -1),
				H("div", fv, [(z(!0), B(R, null, L(I(mg)(e.response), ([e, t]) => (z(), B("article", {
					key: e,
					class: "selecto-debug-stat"
				}, [H("span", null, j(e), 1), H("strong", null, j(t), 1)]))), 128))]),
				(z(!0), B(R, null, L(m.value, (e) => (z(), B(R, { key: e.title }, [
					H("h3", null, j(e.title), 1),
					U(ug, { sql: e.sql }, null, 8, ["sql"]),
					H("div", pv, [n[7] ||= H("h4", null, "Bound parameters", -1), e.params.length > 0 ? (z(), B("ol", mv, [(z(!0), B(R, null, L(e.params, (e, t) => (z(), B("li", { key: t }, [H("span", null, "$" + j(t + 1), 1), H("code", null, j(I(dg)(e)), 1)]))), 128))])) : (z(), B("p", hv, "No bound parameters."))])
				], 64))), 128))
			])) : G("", !0)
		]));
	}
}), _v = ["aria-labelledby", "data-selecto-color-scheme"], vv = { class: "selecto-dashboard-header" }, yv = { class: "selecto-eyebrow" }, bv = ["id"], xv = {
	key: 0,
	role: "status"
}, Sv = {
	key: 1,
	class: "selecto-alert selecto-dashboard-alert",
	role: "alert"
}, Cv = {
	key: 2,
	class: "selecto-note",
	role: "status",
	"aria-live": "polite"
}, wv = ["aria-labelledby"], Tv = { class: "selecto-dashboard-filters__heading" }, Ev = ["id"], Dv = { class: "selecto-dashboard-filters__grid" }, Ov = ["data-selecto-dashboard-filter"], kv = { class: "selecto-dashboard-filter__summary" }, Av = { class: "selecto-dashboard-filter__value" }, jv = {
	key: 1,
	class: "selecto-note selecto-dashboard-empty"
}, Mv = {
	key: 2,
	class: "selecto-dashboard-tiles"
}, Nv = [
	"aria-labelledby",
	"aria-busy",
	"data-selecto-dashboard-tile"
], Pv = { class: "selecto-dashboard-tile__header" }, Fv = ["id"], Iv = { class: "selecto-dashboard-tile__meta" }, Lv = {
	key: 0,
	class: "selecto-dashboard-tile__folder"
}, Rv = ["title"], zv = { class: "selecto-dashboard-badge__scope" }, Bv = { class: "selecto-dashboard-tile__kind" }, Vv = { class: "selecto-dashboard-tile__body" }, Hv = {
	class: "selecto-dashboard-tile__status",
	role: "status",
	"aria-live": "polite"
}, Uv = {
	key: 0,
	class: "selecto-alert selecto-dashboard-tile__error",
	role: "alert"
}, Wv = {
	key: 1,
	class: "selecto-empty selecto-dashboard-tile__empty"
}, Gv = { class: "selecto-dashboard-tile__footer" }, Kv = ["href", "aria-label"], qv = /* @__PURE__ */ cr({
	__name: "SelectoDashboard",
	props: {
		adapter: {},
		domainId: {},
		savedViewIds: {},
		explorerHref: {},
		theme: {},
		title: { default: "Dashboard" },
		rowLimit: { default: 5 },
		graphLimit: { default: 30 }
	},
	setup(e) {
		let t = e, n = `selecto-dashboard-${lr() ?? "0"}`, r = K(() => (bs(t.theme), ys(t.theme)));
		hs(r);
		let i = /* @__PURE__ */ F(null), a = /* @__PURE__ */ F([]), o = /* @__PURE__ */ F(!0), s = /* @__PURE__ */ F(null), c = /* @__PURE__ */ F({}), l = /* @__PURE__ */ F({}), u = /* @__PURE__ */ F([]), d = /* @__PURE__ */ F({}), f = /* @__PURE__ */ new Map(), p = 0, m = K(() => i.value ? xm(i.value, a.value) : []);
		function h() {
			l.value = Object.fromEntries(m.value.map((e) => [e.field, e.rule])), u.value = [];
		}
		function g(e, t) {
			l.value = {
				...l.value,
				[e]: t
			}, u.value.includes(e) || (u.value = [...u.value, e]);
		}
		function _() {
			let e = { ...d.value };
			u.value.forEach((t) => {
				let n = l.value[t];
				n && (e[t] = Cm(n));
			}), d.value = e, C();
		}
		function v() {
			d.value = {}, h(), C();
		}
		function y(e) {
			let t = i.value?.fields.find((t) => t.id === e.field), n = d.value[e.field];
			return n ? pm(t, n) : e.summary;
		}
		function b(e) {
			let t = a.value.length;
			return e.viewIds.length === t ? t === 1 ? "Applies to this view" : `Applies to all ${t} views` : `Applies to ${e.viewIds.length} of ${t} views`;
		}
		function x() {
			let e = Intl.DateTimeFormat().resolvedOptions();
			return {
				locale: e.locale,
				timezone: e.timeZone
			};
		}
		function S() {
			f.forEach((e) => e.abort()), f.clear();
		}
		function C() {
			S();
			let e = i.value;
			if (!e) return;
			let n = {};
			a.value.forEach((r) => {
				let i = wm(r, d.value, {
					rowLimit: t.rowLimit,
					graphLimit: t.graphLimit,
					presentation: x()
				}), a = r.domainId === e.id ? bp(e, i) : [{ message: `This view belongs to domain '${r.domainId}'.` }];
				n[r.id] = a.length > 0 ? {
					request: i,
					loading: !1,
					response: null,
					errors: a.map((e) => e.message)
				} : {
					request: i,
					loading: !0,
					response: null,
					errors: null
				};
			}), c.value = n, Object.entries(n).forEach(([e, t]) => {
				t.loading && w(e, t.request);
			});
		}
		async function w(e, n) {
			let r = new AbortController();
			f.set(e, r);
			try {
				let i = await t.adapter.execute(n, { signal: r.signal });
				if (r.signal.aborted) return;
				ee(e, {
					loading: !1,
					response: i,
					errors: null
				});
			} catch (t) {
				if (r.signal.aborted) return;
				ee(e, {
					loading: !1,
					response: null,
					errors: [te(t)]
				});
			} finally {
				f.get(e) === r && f.delete(e);
			}
		}
		function ee(e, t) {
			let n = c.value[e];
			n && (c.value = {
				...c.value,
				[e]: {
					...n,
					...t
				}
			});
		}
		function te(e) {
			return e instanceof Error && e.message ? e.message : "This view could not be shown.";
		}
		function T(e, n) {
			let r = e.view === "graph" ? n.rows.length : t.rowLimit;
			return {
				...n,
				rows: n.rows.slice(0, r),
				...n.rowMeta ? { rowMeta: n.rowMeta.slice(0, r).map(({ drilldowns: e, ...t }) => t) } : {},
				debug: void 0
			};
		}
		function ne(e) {
			return `${e.toLocaleString()} ${e === 1 ? "row" : "rows"}`;
		}
		function re(e) {
			return i.value?.views.find((t) => t.id === e)?.label ?? e;
		}
		function ie(e) {
			let { presentation: n, ...r } = c.value[e.id]?.request ?? wm(e, d.value, {
				rowLimit: t.rowLimit,
				graphLimit: t.graphLimit
			}), i = {
				...Bl(r),
				page: {
					number: 1,
					size: e.view === "graph" ? t.graphLimit : 30
				}
			};
			if (t.explorerHref) return t.explorerHref(i, e);
			let a = globalThis.location === void 0 ? "" : globalThis.location.pathname, o = Wl(i);
			return o.set(zl, e.id), `${a}?${o.toString()}`;
		}
		async function ae() {
			if (!t.adapter.listSavedViews) {
				o.value = !1;
				return;
			}
			let e = ++p;
			S(), o.value = !0, s.value = null, c.value = {}, d.value = {};
			try {
				let [n, r] = await Promise.all([t.adapter.getDomain(t.domainId), t.adapter.listSavedViews ? t.adapter.listSavedViews(t.domainId) : Promise.resolve([])]);
				if (e !== p) return;
				i.value = n, a.value = km(r.filter((e) => e.domainId === t.domainId), t.savedViewIds), h(), o.value = !1, C();
			} catch (t) {
				if (e !== p) return;
				s.value = te(t), o.value = !1;
			}
		}
		return Hn(() => [
			t.adapter,
			t.domainId,
			t.savedViewIds?.join("\0")
		], () => void ae()), Or(() => void ae()), jr(S), (t, u) => (z(), B("section", {
			class: "selecto-dashboard selecto-theme-scope",
			"aria-labelledby": `${n}-title`,
			style: pe(r.value.style),
			"data-selecto-color-scheme": r.value.scheme
		}, [H("header", vv, [H("p", yv, j(i.value?.name ?? "Loading domain"), 1), H("h1", { id: `${n}-title` }, j(e.title), 9, bv)]), e.adapter.listSavedViews ? s.value ? (z(), B("p", Sv, j(s.value), 1)) : o.value ? (z(), B("p", Cv, "Loading saved views…")) : i.value ? (z(), B(R, { key: 3 }, [m.value.length > 0 ? (z(), B("form", {
			key: 0,
			class: "selecto-dashboard-filters",
			role: "region",
			"aria-labelledby": `${n}-filters`,
			onSubmit: is(_, ["prevent"])
		}, [H("div", Tv, [H("div", null, [u[0] ||= H("small", null, "Dashboard", -1), H("h2", { id: `${n}-filters` }, "Shared filters", 8, Ev)]), H("div", { class: "selecto-dashboard-filters__actions" }, [u[1] ||= H("button", {
			class: "selecto-button selecto-button--primary",
			type: "submit"
		}, "Apply to all views", -1), H("button", {
			class: "selecto-button",
			type: "button",
			onClick: v
		}, "Reset")])]), H("div", Dv, [(z(!0), B(R, null, L(m.value, (e) => (z(), B("div", {
			key: e.field,
			class: "selecto-dashboard-filter",
			"data-selecto-dashboard-filter": e.field
		}, [U(Jh, {
			appearance: "promoted",
			fields: i.value.fields,
			"model-value": l.value[e.field] ?? e.rule,
			"show-promotion": !1,
			"show-remove": !1,
			"onUpdate:modelValue": (t) => g(e.field, t)
		}, null, 8, [
			"fields",
			"model-value",
			"onUpdate:modelValue"
		]), H("p", kv, [H("span", Av, j(y(e)), 1), H("small", null, j(b(e)), 1)])], 8, Ov))), 128))])], 40, wv)) : G("", !0), a.value.length === 0 ? (z(), B("p", jv, "No saved views to show.")) : (z(), B("div", Mv, [(z(!0), B(R, null, L(a.value, (e, t) => (z(), B("article", {
			key: e.id,
			class: "selecto-dashboard-tile",
			"aria-labelledby": `${n}-tile-${t}`,
			"aria-busy": c.value[e.id]?.loading === !0,
			"data-selecto-dashboard-tile": e.id
		}, [
			H("header", Pv, [H("h2", { id: `${n}-tile-${t}` }, j(e.name), 9, Fv), H("div", Iv, [
				e.folder ? (z(), B("span", Lv, j(e.folder), 1)) : G("", !0),
				I(Dm)(e) ? (z(), B("span", {
					key: 1,
					class: "selecto-dashboard-badge",
					title: `${I(Om)(e)}${e.readonly ? ", read-only" : ""}`
				}, [u[2] ||= W("Shared", -1), H("span", zv, " · " + j(I(Om)(e)), 1)], 8, Rv)) : G("", !0),
				H("span", Bv, j(re(e.view)), 1)
			])]),
			H("div", Vv, [H("p", Hv, [c.value[e.id]?.loading ? (z(), B(R, { key: 0 }, [W("Loading…")], 64)) : c.value[e.id]?.response?.page?.totalRows === void 0 ? G("", !0) : (z(), B(R, { key: 1 }, [W(j(ne(c.value[e.id].response.page.totalRows)), 1)], 64))]), c.value[e.id]?.errors ? (z(), B("div", Uv, [H("ul", null, [(z(!0), B(R, null, L(c.value[e.id].errors, (e, t) => (z(), B("li", { key: t }, j(e), 1))), 128))])])) : c.value[e.id]?.response && e.view !== "graph" && c.value[e.id].response.rows.length === 0 ? (z(), B("p", Wv, "No rows match.")) : c.value[e.id]?.response ? (z(), V(gv, {
				key: 2,
				class: "selecto-dashboard-result",
				response: T(e, c.value[e.id].response),
				"active-view": e.view,
				"chart-type": c.value[e.id].request.state.graph?.chartType ?? "bar",
				"column-configs": I(Tm)(c.value[e.id].request),
				fields: i.value.fields,
				loading: !1,
				"group-by": c.value[e.id].request.state.groupBy,
				"series-group": c.value[e.id].request.state.graph?.seriesGroup,
				"show-graph-table": !1
			}, null, 8, [
				"response",
				"active-view",
				"chart-type",
				"column-configs",
				"fields",
				"group-by",
				"series-group"
			])) : G("", !0)]),
			H("footer", Gv, [H("a", {
				class: "selecto-dashboard-tile__link",
				href: ie(e),
				"aria-label": `Open ${e.name} in Explorer`
			}, "Open in Explorer", 8, Kv)])
		], 8, Nv))), 128))]))], 64)) : G("", !0) : (z(), B("p", xv, "Saved views are unavailable for this host."))], 12, _v));
	}
}), Jv = 0;
function Yv(e, t, n) {
	return Jv += 1, {
		selecto: !0,
		selectoKey: `selecto-${Date.now().toString(36)}-${Jv}`,
		snapshot: ey(e),
		executed: t,
		...n ? { savedView: {
			id: n.id,
			name: n.name
		} } : {}
	};
}
function Xv(e) {
	if (!e || typeof e != "object") return null;
	let t = e;
	if (t.selecto !== !0 || typeof t.selectoKey != "string") return null;
	let n = t.snapshot;
	if (!n || typeof n != "object" || typeof n.domainId != "string") return null;
	let r = t.savedView;
	return {
		selecto: !0,
		selectoKey: t.selectoKey,
		snapshot: n,
		executed: t.executed === !0,
		...r && typeof r.id == "string" && typeof r.name == "string" ? { savedView: {
			id: r.id,
			name: r.name
		} } : {}
	};
}
function Zv(e, t) {
	return {
		...e && typeof e == "object" ? { ...e } : {},
		...t
	};
}
function Qv(e, t) {
	return e.domainId === t.domainId && e.view === t.view && ty(e.state) === ty(t.state) && ty(e.filters) === ty(t.filters);
}
var $v = class {
	limit;
	#e = /* @__PURE__ */ new Map();
	constructor(e = 24) {
		this.limit = e;
	}
	get(e) {
		let t = this.#e.get(e);
		if (t !== void 0) return this.#e.delete(e), this.#e.set(e, t), t;
	}
	set(e, t) {
		for (this.#e.delete(e), this.#e.set(e, t); this.#e.size > this.limit;) {
			let e = this.#e.keys().next().value;
			if (e === void 0) break;
			this.#e.delete(e);
		}
	}
	get size() {
		return this.#e.size;
	}
};
function ey(e) {
	return JSON.parse(JSON.stringify(e));
}
function ty(e) {
	return JSON.stringify(ny(e));
}
function ny(e) {
	return Array.isArray(e) ? e.map(ny) : e && typeof e == "object" ? Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0).sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => [e, ny(t)])) : e;
}
//#endregion
//#region src/lib/graphMeasures.ts
function ry(e, t, n) {
	return n ? n.map((t) => t === null ? {} : e[t] ?? {}) : Array.from({ length: t }, (t, n) => e[n] ?? {});
}
function iy(e) {
	let t = e.map(ay), n = t.length;
	for (; n > 0 && Object.keys(t[n - 1]).length === 0;) --n;
	return t.slice(0, n);
}
function ay(e) {
	let t = {};
	return e.seriesId && (t.seriesId = e.seriesId), e.chartType && e.chartType !== "auto" && (t.chartType = e.chartType), e.axis && e.axis !== "auto" && (t.axis = e.axis), e.stack && (t.stack = e.stack), e.color && (t.color = e.color.toLowerCase()), e.transform?.type && (t.transform = { ...e.transform }), t;
}
var oy = [
	"percent_of_total",
	"percent_change",
	"index_to_first",
	"cumulative",
	"moving_average"
];
function sy(e, t, n) {
	return (t?.graphTransforms?.[e.function] ?? []).filter((e) => oy.includes(e)).map((e) => n.find((t) => t.id === e) ?? {
		id: e,
		label: e.replaceAll("_", " "),
		result: "preserve",
		requiresOrderedAxis: !1,
		parameters: {}
	});
}
function cy(e) {
	return {
		type: e.id,
		...e.parameters.window || e.id === "moving_average" ? { window: 3 } : {}
	};
}
//#endregion
//#region src/composables/useSelectoExplorer.ts
function ly(e) {
	let t = /* @__PURE__ */ F([]), n = /* @__PURE__ */ F(null), r = /* @__PURE__ */ F("detail"), i = /* @__PURE__ */ F({
		selected: [],
		preventDenormalization: !0,
		rowClickAction: "__default_modal__",
		fieldConfigs: {},
		orderBy: [],
		groupBy: [],
		groupConfigs: {},
		rollup: !0,
		aggregates: []
	}), a = /* @__PURE__ */ F(Al()), o = /* @__PURE__ */ F({
		number: 1,
		size: e.pageSize ?? 30
	}), s = /* @__PURE__ */ F({
		locale: Intl.DateTimeFormat().resolvedOptions().locale,
		timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
	}), c = /* @__PURE__ */ F(), l = /* @__PURE__ */ F(null), u = /* @__PURE__ */ F(!1), d = /* @__PURE__ */ F(!1), f = /* @__PURE__ */ F(null), p = /* @__PURE__ */ F([]), m = /* @__PURE__ */ F(null), h = /* @__PURE__ */ F([]), g = /* @__PURE__ */ F(!1), _ = 0, v = 0, y = null, b = null, x = !1, S = K(() => n.value?.fields ?? []), C = K(() => n.value?.views.find((e) => e.id === r.value)), w = K(() => u.value || d.value), ee = K(() => o.value.number > 1), te = K(() => {
		let e = l.value?.page?.totalRows, t = l.value?.page?.hasMore;
		if (e === void 0 && typeof t == "boolean") return t;
		let n = l.value?.metadata?.canonical?.hasMore;
		return e === void 0 && typeof n == "boolean" ? n : e === void 0 ? (l.value?.rows.length ?? 0) >= o.value.size : o.value.number * o.value.size < e;
	});
	async function T() {
		let n = ++_;
		u.value = !0, f.value = null;
		try {
			let r = await e.adapter.listDomains();
			if (n !== _) return;
			t.value = r;
			let i = e.initialSnapshot, a = e.domainId ?? i?.domainId ?? r[0]?.id;
			if (!a) throw Error("No Selecto domains were returned by the host.");
			let o = await e.adapter.getDomain(a);
			n === _ && (Me(o, i), await Ce());
		} catch (e) {
			n === _ && (f.value = ze(e));
		} finally {
			n === _ && (u.value = !1);
		}
	}
	async function ne(t) {
		let n = ++_;
		Re(), u.value = !0, f.value = null;
		try {
			let r = await e.adapter.getDomain(t);
			n === _ && (Me(r), await Ce());
		} catch (e) {
			n === _ && (f.value = ze(e));
		} finally {
			n === _ && (u.value = !1);
		}
	}
	function re(e) {
		r.value = e, e !== "aggregate" && (i.value = {
			...i.value,
			aggregateGrid: !1
		}), Ie(), l.value = null;
	}
	function ie(e) {
		let { columns: t, ...n } = i.value;
		i.value = {
			...n,
			selected: e,
			fieldConfigs: Le(i.value.fieldConfigs, e)
		}, Ie();
	}
	function ae(e) {
		let { columns: t, ...n } = i.value;
		i.value = {
			...n,
			...Kp(e, i.value.fieldConfigs)
		}, Ie();
	}
	function oe(e) {
		let { columns: t, ...n } = i.value;
		i.value = {
			...n,
			fieldConfigs: Le(e, i.value.selected)
		}, l.value = null;
	}
	function se(e) {
		i.value = {
			...i.value,
			preventDenormalization: e
		}, Ie(), l.value = null;
	}
	function E(e) {
		i.value = {
			...i.value,
			rowClickAction: e
		}, l.value = null;
	}
	function D(e) {
		let t = i.value.graph, n = t?.seriesGroup !== void 0 && e.includes(t.seriesGroup);
		i.value = {
			...i.value,
			...t?.seriesGroup !== void 0 && !n ? { graph: be(t) } : {},
			groupBy: e,
			aggregateGrid: e.length === 2 && i.value.aggregateGrid === !0,
			groupConfigs: Le(i.value.groupConfigs, e)
		}, Ie();
	}
	function O(e) {
		i.value = {
			...i.value,
			groupConfigs: Le(e, i.value.groupBy)
		}, l.value = null;
	}
	function k(e) {
		let { aggregateGridColorize: t, ...n } = i.value;
		i.value = {
			...e ? i.value : n,
			aggregateGrid: e,
			rollup: !e && i.value.rollup
		}, l.value = null, Ie();
	}
	function ce(e) {
		let { aggregateGridColorize: t, ...n } = i.value;
		i.value = e && i.value.aggregateGrid ? {
			...n,
			aggregateGridColorize: !0
		} : n;
	}
	function le(e) {
		let { aggregateGridColorScale: t, ...n } = i.value;
		i.value = e === "log" ? {
			...n,
			aggregateGridColorScale: "log"
		} : n;
	}
	function ue(e) {
		i.value = {
			...i.value,
			rollup: e,
			aggregateGrid: !e && i.value.aggregateGrid
		}, Ie();
	}
	function de(e, t) {
		let n = i.value.graph, r = n?.measures ? iy(ry(n.measures, e.length, t)) : void 0, { measures: a, ...o } = n ?? {};
		i.value = {
			...i.value,
			...n ? { graph: r && r.length > 0 ? {
				...o,
				measures: r
			} : o } : {},
			aggregates: e,
			aggregateGrid: e.length === 1 && i.value.aggregateGrid === !0
		}, Ie();
	}
	function fe(e) {
		a.value = e, Ie();
	}
	function pe(e) {
		i.value = {
			...i.value,
			orderBy: e
		}, Ie();
	}
	async function me(t, r) {
		let a = { ...i.value.queryOptions ?? {} }, o = n.value?.queryOptions?.find((e) => e.name === t);
		o && r === o.default ? delete a[t] : a[t] = r;
		let { queryOptions: s, ...c } = i.value;
		if (i.value = Object.keys(a).length > 0 ? {
			...c,
			queryOptions: a
		} : c, Ie(), l.value = null, n.value) try {
			let t = await e.adapter.getDomain(n.value.id, { queryOptions: a });
			n.value = t;
		} catch {}
	}
	function he(e, t = !1) {
		let a = n.value?.queryLibrary?.views.find((t) => t.id === e.view), { columns: o, ...s } = i.value;
		i.value = {
			...t && a ? s : i.value,
			...t && a ? {
				selected: a.preset.selected,
				fieldConfigs: Le(i.value.fieldConfigs, a.preset.selected),
				orderBy: a.preset.orderBy
			} : {},
			queryLibrary: e
		}, t && a && (r.value = "detail"), Ie(), l.value = null;
	}
	function ge(e) {
		i.value = {
			...i.value,
			graph: {
				...i.value.graph,
				chartType: e
			}
		}, l.value = null;
	}
	function _e(e) {
		let t = i.value.graph ?? {};
		i.value = {
			...i.value,
			graph: e && i.value.groupBy.includes(e) ? {
				...be(t),
				seriesGroup: e
			} : be(t)
		};
	}
	function A(e) {
		let { showTable: t, ...n } = i.value.graph ?? {};
		i.value = {
			...i.value,
			graph: e ? {
				...n,
				showTable: e
			} : n
		};
	}
	function ve(e, t) {
		let n = { ...i.value.graph ?? {} };
		t == null || t === !1 || t === "" || e === "valueScale" && t === "linear" || e === "xScale" && t === "linear" ? delete n[e] : n[e] = t, i.value = {
			...i.value,
			graph: n
		}, l.value = null;
	}
	function ye(e) {
		let { measures: t, ...n } = i.value.graph ?? {}, r = iy(e);
		i.value = {
			...i.value,
			graph: r.length > 0 ? {
				...n,
				measures: r
			} : n
		}, l.value = null;
	}
	function be(e) {
		let { series: t, seriesGroup: n, ...r } = e;
		return r;
	}
	function xe(e) {
		o.value = {
			...o.value,
			number: Math.max(1, Math.trunc(e))
		};
	}
	function Se(e) {
		o.value = {
			number: 1,
			size: Math.min(500, Math.max(1, Math.trunc(e)))
		};
	}
	async function Ce() {
		let t = n.value;
		if (m.value = null, we(t), !t?.capabilities.includes("saved_views") || !e.adapter.listSavedViews) {
			p.value = [];
			return;
		}
		g.value = !0;
		try {
			p.value = Fe(await e.adapter.listSavedViews(t.id));
		} catch (e) {
			m.value = ze(e);
		} finally {
			g.value = !1;
		}
	}
	async function we(t) {
		if (h.value = [], !(!t?.protocolFeatures?.includes("saved_views_v2") || !e.adapter.listSavedViewTargets)) try {
			let r = await e.adapter.listSavedViewTargets(t.id);
			n.value?.id === t.id && (h.value = r);
		} catch {
			h.value = [];
		}
	}
	async function j(t, n = {}) {
		let r = Ae();
		if (!r || !e.adapter.saveView) throw Error("Saved queries are not available.");
		m.value = null;
		let i = await e.adapter.saveView({
			domainId: r.domainId,
			name: t,
			view: r.view,
			state: r.state,
			filters: r.filters,
			...n.operation ? { operation: n.operation } : {},
			...n.id ? { id: n.id } : {},
			...n.revision ? { revision: n.revision } : {},
			...n.target ? { target: n.target } : {}
		});
		return p.value = Fe([...p.value.filter((e) => e.id !== i.id && (n.operation !== void 0 || e.name !== i.name)), i]), i;
	}
	async function Te(t, r) {
		if (!n.value || !e.adapter.deleteSavedView) throw Error("Saved queries are not available.");
		m.value = null, await e.adapter.deleteSavedView(n.value.id, t, r), p.value = p.value.filter((e) => e.id !== t);
	}
	function Ee(e) {
		if (!n.value || e.domainId !== n.value.id) throw Error("Saved query belongs to another domain.");
		let t = {
			schema: El.queryRequest,
			domainId: e.domainId,
			view: e.view,
			state: Tu(e.state),
			filters: e.filters,
			page: {
				number: 1,
				size: o.value.size
			}
		};
		Sp(n.value, t), r.value = e.view, i.value = t.state, a.value = e.filters, o.value = t.page, l.value = null;
	}
	async function M() {
		let t = Ae();
		if (!t) return null;
		try {
			Pe(n.value, t), Sp(n.value, t);
		} catch (e) {
			return Re(), f.value = ze(e), null;
		}
		y?.abort(), b?.abort(), b = null;
		let i = new AbortController();
		y = i;
		let a = ++v;
		d.value = !0, f.value = null;
		let o = r.value === "detail" && n.value?.protocolFeatures?.includes("defer_count") === !0 && e.adapter.countQuery !== void 0 ? {
			...t,
			deferCount: !0
		} : t;
		try {
			let n = await e.adapter.execute(o, { signal: i.signal });
			if (a !== v) return null;
			if (l.value = n, n.page?.countDeferred && e.adapter.countQuery) {
				let n = new AbortController();
				b = n, e.adapter.countQuery(t, { signal: n.signal }).then((e) => {
					if (a !== v || !l.value) return;
					let t = l.value, n = e.debug ? {
						...t.debug ?? {},
						...e.debug.countSql === void 0 ? {} : { countSql: e.debug.countSql },
						...e.debug.countParams === void 0 ? {} : { countParams: e.debug.countParams }
					} : t.debug;
					l.value = {
						...t,
						page: t.page ? {
							...t.page,
							totalRows: e.totalRows,
							countDeferred: !1
						} : t.page,
						...n ? { debug: n } : {}
					};
				}).catch(() => {
					a === v && l.value?.page?.countDeferred && (l.value = {
						...l.value,
						page: {
							...l.value.page,
							countDeferred: !1
						}
					});
				}).finally(() => {
					b === n && (b = null);
				});
			}
			return n;
		} catch (e) {
			return a === v && !Be(e) && (f.value = ze(e)), null;
		} finally {
			a === v && (d.value = !1, y === i && (y = null));
		}
	}
	async function De(t) {
		if (Re(), f.value = null, n.value?.id === t.domainId) try {
			return P(n.value, t), !0;
		} catch (e) {
			return f.value = ze(e), !1;
		}
		let r = ++_;
		u.value = !0;
		try {
			let n = await e.adapter.getDomain(t.domainId);
			return r === _ && (Me(n, t), await Ce(), !0);
		} catch (e) {
			return r === _ && (f.value = ze(e)), !1;
		} finally {
			r === _ && (u.value = !1);
		}
	}
	function N(e) {
		Re(), l.value = e;
	}
	function ke() {
		let e = Ae();
		return e ? Bl(e) : null;
	}
	function Ae() {
		return n.value ? {
			schema: El.queryRequest,
			domainId: n.value.id,
			view: r.value,
			state: n.value.metadata?.canonical ? i.value : tm(je(i.value), n.value.protocolFeatures?.includes("column_occurrences") === !0),
			filters: a.value,
			page: o.value,
			presentation: s.value,
			...c.value ? { publication: c.value } : {}
		} : null;
	}
	function je(e) {
		let t = e.fieldConfigs === void 0 ? e : {
			...e,
			fieldConfigs: Le(e.fieldConfigs, e.selected)
		};
		if (t.aggregateGrid) return t;
		let { aggregateGridColorize: n, aggregateGridColorScale: r, ...i } = t;
		return i;
	}
	function Me(t, u) {
		n.value = t, r.value = t.views[0]?.id ?? "detail", i.value = jl(t), a.value = Al(), o.value = {
			number: 1,
			size: e.pageSize ?? 30
		}, l.value = null, p.value = [], m.value = null, c.value = Ne(t);
		let d = (t.metadata?.canonical)?.supports?.timezones === "utc";
		s.value = {
			locale: Intl.DateTimeFormat().resolvedOptions().locale,
			timezone: d ? "UTC" : t.asOf?.defaultTimezone ?? Intl.DateTimeFormat().resolvedOptions().timeZone,
			...t.asOf?.defaultAsOf ? { asOf: t.asOf.defaultAsOf } : {}
		}, u && u.domainId === t.id && P(t, u);
	}
	function P(e, t) {
		let n = Vl(t);
		r.value = n.view, i.value = n.state, a.value = n.filters, o.value = n.page, c.value = n.publication ?? Ne(e), n.presentation && (s.value = n.presentation), l.value = null, Pe(e, Ae()), Sp(e, n);
	}
	function Ne(e) {
		if (!e.release) return;
		let t = e.metadata?.canonical;
		return {
			fingerprint: e.release.fingerprint,
			...t?.publication ? { publication: t.publication } : {}
		};
	}
	function Pe(e, t) {
		let n = Ne(e);
		if (t.publication && n && (t.publication.fingerprint !== n.fingerprint || t.publication.publication !== void 0 && t.publication.publication !== n.publication)) throw Error("Unresolved saved state: the domain publication changed. Reload the domain before running this query.");
	}
	function Fe(e) {
		return [...e].sort((e, t) => (e.folder ?? "").localeCompare(t.folder ?? "", void 0, { sensitivity: "base" }) || e.name.localeCompare(t.name, void 0, { sensitivity: "base" }));
	}
	function Ie() {
		o.value.number !== 1 && (o.value = {
			...o.value,
			number: 1
		});
	}
	function Le(e, t) {
		let n = new Set(t);
		return Object.fromEntries(Object.entries(e ?? {}).filter(([e]) => n.has(e)));
	}
	function Re() {
		y?.abort(), y = null, b?.abort(), b = null, v += 1, d.value = !1;
	}
	function ze(e) {
		return e instanceof Error ? e.message : String(e);
	}
	function Be(e) {
		return e instanceof Error && e.name === "AbortError";
	}
	let Ve = e.adapter.subscribeInvalidations?.(() => {
		!l.value || x || (x = !0, queueMicrotask(() => {
			x = !1, M();
		}));
	});
	return Oe(() => {
		Re(), Ve?.();
	}), {
		domains: t,
		domain: n,
		activeView: r,
		activeViewDescriptor: C,
		state: i,
		filters: a,
		fields: S,
		page: o,
		canPreviousPage: ee,
		canNextPage: te,
		result: l,
		loading: w,
		error: f,
		savedViews: p,
		savedViewError: m,
		savedViewTargets: h,
		loadingSavedViews: g,
		load: T,
		selectDomain: ne,
		setView: re,
		setSelected: ie,
		setColumns: ae,
		setFieldConfigs: oe,
		setPreventDenormalization: se,
		setRowClickAction: E,
		setGroupBy: D,
		setGroupConfigs: O,
		setRollup: ue,
		setAggregateGrid: k,
		setGridColorize: ce,
		setGridColorScale: le,
		setAggregates: de,
		setFilters: fe,
		setOrderBy: pe,
		setQueryOption: me,
		setQueryLibrary: he,
		setChartType: ge,
		setGraphSeries: _e,
		setGraphShowTable: A,
		setGraphOption: ve,
		setGraphMeasures: ye,
		setPage: xe,
		setPageSize: Se,
		refreshSavedViews: Ce,
		saveCurrentView: j,
		deleteSavedView: Te,
		applySavedView: Ee,
		presentation: s,
		setTimezone: (e) => {
			s.value = {
				...s.value,
				timezone: e
			}, Ie(), l.value = null;
		},
		setAsOf: (e) => {
			let t = e?.trim(), { asOf: n, ...r } = s.value;
			s.value = t ? {
				...r,
				asOf: t
			} : r, Ie(), l.value = null;
		},
		currentRequest: Ae,
		currentSnapshot: ke,
		restoreSnapshot: De,
		showResult: N,
		cancel: Re,
		execute: M
	};
}
//#endregion
//#region src/lib/apiConsole.ts
var uy = /^\/(?!\/)[A-Za-z0-9/_.-]+(?:\?[^#\s]*)?$/u;
function dy(e, t) {
	if (!e || !fy(e) || !t) return null;
	let { exportShape: n, ...r } = t;
	return `${e}#request=${encodeURIComponent(JSON.stringify(r))}`;
}
function fy(e) {
	if (!uy.test(e)) return !1;
	let [t, n] = e.split("?", 2);
	if (t?.split("/").some((e) => e === "." || e === "..")) return !1;
	if (n !== void 0) {
		let e = new URLSearchParams(n), t = Array.from(e.entries());
		if (t.length !== 1 || t[0]?.[0] !== "api" || !/^\/(?!\/)[A-Za-z0-9/_-]+$/u.test(t[0][1])) return !1;
	}
	return !0;
}
//#endregion
//#region src/api/authTransport.ts
function py(e, t) {
	let n = e.fetch ?? globalThis.fetch;
	return (async (r, i) => {
		let a = new Headers(i?.headers), o = typeof e.bearerToken == "function" ? await e.bearerToken() : e.bearerToken;
		o && a.set("authorization", `Bearer ${o}`);
		let s = t ? new URL(String(r), t).href : r;
		if (t && new URL(String(s)).origin !== t) throw Error("Selecto route escaped the configured host origin");
		return n(s, {
			...i,
			headers: a,
			credentials: e.credentials ?? "same-origin",
			redirect: "error"
		});
	});
}
//#endregion
//#region src/api/wireValidation.ts
var Z = class extends Error {
	path;
	constructor(e, t) {
		super(`${e}: ${t}`), this.name = "SelectoWireError", this.path = e;
	}
};
function my(e) {
	let t = Q(e, "domain");
	if (wy(t.schema, El.domainDescriptor, "domain.schema"), t.schemaVersion !== 1) throw new Z("domain.schemaVersion", "expected 1");
	$(t.id, "domain.id"), $(t.name, "domain.name"), Cy(t.source, "domain.source"), ky(t.capabilities, "domain.capabilities");
	let n = xy(t.fields, "domain.fields"), r = /* @__PURE__ */ new Set();
	n.forEach((e, t) => {
		let n = Q(e, `domain.fields.${t}`), i = $(n.id, `domain.fields.${t}.id`);
		if (r.has(i)) throw new Z(`domain.fields.${t}.id`, `duplicate field '${i}'`);
		if (r.add(i), $(n.label, `domain.fields.${t}.label`), $(n.type, `domain.fields.${t}.type`), Ey(n.selectable, `domain.fields.${t}.selectable`), Ey(n.sortable, `domain.fields.${t}.sortable`), Ey(n.groupable, `domain.fields.${t}.groupable`), Ey(n.aggregatable, `domain.fields.${t}.aggregatable`), Ay(n.filterOperators, `domain.fields.${t}.filterOperators`), Ay(n.aggregateFunctions, `domain.fields.${t}.aggregateFunctions`), Ey(n.pickerHidden, `domain.fields.${t}.pickerHidden`), Ty(n.format, `domain.fields.${t}.format`), n.choices !== void 0 && xy(n.choices, `domain.fields.${t}.choices`).forEach((e, n) => {
			let r = `domain.fields.${t}.choices.${n}`, i = Q(e, r);
			if (typeof i.value != "string" && typeof i.value != "boolean" && !Py(i.value)) throw new Z(`${r}.value`, "expected a string, boolean, or finite number");
			$(i.label, `${r}.label`);
		}), n.dimension !== void 0) {
			let e = `domain.fields.${t}.dimension`, r = Q(n.dimension, e);
			$(r.keyField, `${e}.keyField`), $(r.displayField, `${e}.displayField`), Ty(r.label, `${e}.label`);
		}
		if (n.relationship !== void 0) {
			let e = `domain.fields.${t}.relationship`, r = Q(n.relationship, e), i = ky(r.path, `${e}.path`);
			if (i.length === 0 || i.some((e) => e.length === 0)) throw new Z(`${e}.path`, "expected at least one non-empty relationship segment");
			if (Oy(r.cardinality, ["one", "many"], `${e}.cardinality`), $(r.collectionId, `${e}.collectionId`), $(r.collectionLabel, `${e}.collectionLabel`), $(r.targetSchema, `${e}.targetSchema`), $(r.field, `${e}.field`), r.cardinality === "many" && n.sortable !== !1) throw new Z(`domain.fields.${t}.sortable`, "expected false for a to-many field that cannot order root detail rows");
		}
	});
	let i = xy(t.views, "domain.views"), a = /* @__PURE__ */ new Set();
	if (i.forEach((e, t) => {
		let n = Q(e, `domain.views.${t}`), r = $(n.id, `domain.views.${t}.id`);
		if (a.has(r)) throw new Z(`domain.views.${t}.id`, `duplicate view '${r}'`);
		a.add(r), $(n.label, `domain.views.${t}.label`), $(n.kind, `domain.views.${t}.kind`);
	}), t.detailActions !== void 0 && Iy(t.detailActions, "domain.detailActions", r, ["modal", "iframe_modal"]), t.rowActions !== void 0 && Iy(t.rowActions, "domain.rowActions", r, [
		"modal",
		"iframe_modal",
		"external_link",
		"record_editor"
	]), t.aggregatePresets !== void 0) {
		let e = /* @__PURE__ */ new Set();
		xy(t.aggregatePresets, "domain.aggregatePresets").forEach((t, n) => {
			let i = `domain.aggregatePresets.${n}`, a = Q(t, i), o = $(a.id, `${i}.id`);
			if (e.has(o)) throw new Z(`${i}.id`, `duplicate aggregate preset '${o}'`);
			e.add(o), $(a.label, `${i}.label`);
			let s = $(a.field, `${i}.field`);
			if (!r.has(s)) throw new Z(`${i}.field`, `unknown field '${s}'`);
			$(a.function, `${i}.function`), Ty(a.alias, `${i}.alias`);
		});
	}
	if (t.bulkActions !== void 0 && Ly(t.bulkActions, "domain.bulkActions", r, !1), t.actions !== void 0 && Ly(t.actions, "domain.actions", r, !0), t.protocolFeatures !== void 0 && ky(t.protocolFeatures, "domain.protocolFeatures"), t.recordEditors !== void 0 && xy(t.recordEditors, "domain.recordEditors").forEach((e, t) => {
		let n = `domain.recordEditors.${t}`, r = Q(e, n);
		$(r.id, `${n}.id`), $(r.title, `${n}.title`), xy(r.fields, `${n}.fields`).forEach((e, t) => {
			let r = Q(e, `${n}.fields.${t}`);
			$(r.field, `${n}.fields.${t}.field`), Oy(r.control, [
				"text",
				"textarea",
				"number",
				"select",
				"checkbox",
				"date",
				"datetime-local"
			], `${n}.fields.${t}.control`);
		});
	}), t.queryLibrary !== void 0) {
		let e = Q(t.queryLibrary, "domain.queryLibrary"), n = /* @__PURE__ */ new Set();
		xy(e.segments, "domain.queryLibrary.segments").forEach((e, t) => {
			let r = Q(e, `domain.queryLibrary.segments.${t}`), i = $(r.id, `domain.queryLibrary.segments.${t}.id`);
			if (n.has(i)) throw new Z(`domain.queryLibrary.segments.${t}.id`, `duplicate segment '${i}'`);
			n.add(i), $(r.label, `domain.queryLibrary.segments.${t}.label`), Ty(r.description, `domain.queryLibrary.segments.${t}.description`), xy(r.parameters, `domain.queryLibrary.segments.${t}.parameters`).forEach((e, n) => {
				let r = Q(e, `domain.queryLibrary.segments.${t}.parameters.${n}`);
				$(r.id, `domain.queryLibrary.segments.${t}.parameters.${n}.id`), $(r.label, `domain.queryLibrary.segments.${t}.parameters.${n}.label`), $(r.type, `domain.queryLibrary.segments.${t}.parameters.${n}.type`), Dy(r.required, `domain.queryLibrary.segments.${t}.parameters.${n}.required`);
			});
		});
		let i = /* @__PURE__ */ new Set();
		xy(e.views, "domain.queryLibrary.views").forEach((e, t) => {
			let a = Q(e, `domain.queryLibrary.views.${t}`), o = $(a.id, `domain.queryLibrary.views.${t}.id`);
			if (i.has(o)) throw new Z(`domain.queryLibrary.views.${t}.id`, `duplicate query-library view '${o}'`);
			i.add(o), $(a.label, `domain.queryLibrary.views.${t}.label`), Ty(a.description, `domain.queryLibrary.views.${t}.description`), ky(a.segments, `domain.queryLibrary.views.${t}.segments`).forEach((e, r) => {
				if (!n.has(e)) throw new Z(`domain.queryLibrary.views.${t}.segments.${r}`, `unknown segment '${e}'`);
			});
			let s = Q(a.preset, `domain.queryLibrary.views.${t}.preset`);
			ky(s.selected, `domain.queryLibrary.views.${t}.preset.selected`).forEach((e, n) => {
				if (!r.has(e)) throw new Z(`domain.queryLibrary.views.${t}.preset.selected.${n}`, `unknown field '${e}'`);
			}), xy(s.orderBy, `domain.queryLibrary.views.${t}.preset.orderBy`).forEach((e, n) => {
				let i = Q(e, `domain.queryLibrary.views.${t}.preset.orderBy.${n}`), a = $(i.field, `domain.queryLibrary.views.${t}.preset.orderBy.${n}.field`);
				if (!r.has(a)) throw new Z(`domain.queryLibrary.views.${t}.preset.orderBy.${n}.field`, `unknown field '${a}'`);
				Oy(i.direction, ["asc", "desc"], `domain.queryLibrary.views.${t}.preset.orderBy.${n}.direction`);
			});
		});
	}
	if (t.release !== void 0) {
		let e = Q(t.release, "domain.release");
		$(e.schema, "domain.release.schema"), $(e.id, "domain.release.id"), $(e.version, "domain.release.version"), Fy(e.fingerprint, "domain.release.fingerprint"), Ty(e.status, "domain.release.status");
	}
	if (t.artifacts !== void 0) {
		let e = Q(t.artifacts, "domain.artifacts");
		Object.entries(e).forEach(([e, t]) => {
			$(t, `domain.artifacts.${e}`);
		});
	}
}
function hy(e) {
	let t = Q(e, "response");
	wy(t.schema, El.queryResponse, "response.schema");
	let n = xy(t.columns, "response.columns"), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
	n.forEach((e, t) => {
		let n = Q(e, `response.columns.${t}`), a = $(n.id, `response.columns.${t}.id`);
		r.add(a), $(n.label, `response.columns.${t}.label`);
		let o = $(n.type, `response.columns.${t}.type`);
		Ey(n.hidden, `response.columns.${t}.hidden`), gy(n, `response.columns.${t}`), o === "nested" && (i.add(a), xy(n.nestedFields, `response.columns.${t}.nestedFields`).forEach((e, n) => {
			let r = `response.columns.${t}.nestedFields.${n}`, i = Q(e, r);
			$(i.id, `${r}.id`), $(i.key, `${r}.key`), $(i.label, `${r}.label`), $(i.type, `${r}.type`), i.encoding !== void 0 && Oy(i.encoding, [
				"json",
				"decimal-string",
				"string",
				"rfc3339",
				"base64"
			], `${r}.encoding`), Ey(i.nullable, `${r}.nullable`), Ey(i.hidden, `${r}.hidden`), gy(i, r);
		}));
	});
	let a = xy(t.rows, "response.rows");
	if (a.forEach((e, t) => {
		let n = Q(e, `response.rows.${t}`);
		i.forEach((e) => {
			e in n && xy(n[e], `response.rows.${t}.${e}`);
		});
	}), t.rowMeta !== void 0) {
		let e = xy(t.rowMeta, "response.rowMeta");
		if (e.length !== a.length) throw new Z("response.rowMeta", "expected one metadata entry per result row");
		e.forEach((e, t) => {
			let n = Q(e, `response.rowMeta.${t}`);
			My(n.rollupLevel, `response.rowMeta.${t}.rollupLevel`), n.rollupKind !== void 0 && Oy(n.rollupKind, [
				"detail",
				"subtotal",
				"total"
			], `response.rowMeta.${t}.rollupKind`), n.drilldowns !== void 0 && xy(n.drilldowns, `response.rowMeta.${t}.drilldowns`).forEach((e, n) => {
				let i = `response.rowMeta.${t}.drilldowns.${n}`, a = Q(e, i), o = $(a.columnId, `${i}.columnId`);
				if (!r.has(o)) throw new Z(`${i}.columnId`, `unknown result column '${o}'`);
				xy(a.constraints, `${i}.constraints`).forEach((e, t) => {
					let n = `${i}.constraints.${t}`, r = Q(e, n);
					if ($(r.field, `${n}.field`), Oy(r.operator, ["equals", "is_null"], `${n}.operator`), r.operator === "equals" && !("value" in r)) throw new Z(`${n}.value`, "expected a value for equals");
				});
			});
		});
	}
	if (t.page !== void 0) {
		let e = Q(t.page, "response.page");
		jy(e.number, "response.page.number"), jy(e.size, "response.page.size"), My(e.totalRows, "response.page.totalRows"), Ey(e.hasMore, "response.page.hasMore"), Ey(e.countDeferred, "response.page.countDeferred");
	}
	if (t.chart !== void 0) {
		let e = Q(t.chart, "response.chart");
		xy(e.labels, "response.chart.labels").forEach((e, t) => Cy(e, `response.chart.labels.${t}`)), xy(e.series, "response.chart.series").forEach((e, t) => {
			let n = Q(e, `response.chart.series.${t}`);
			$(n.name, `response.chart.series.${t}.name`), xy(n.values, `response.chart.series.${t}.values`).forEach((e, n) => {
				if (typeof e != "number" || !Number.isFinite(e)) throw new Z(`response.chart.series.${t}.values.${n}`, "expected a finite number");
			});
		});
	}
}
function gy(e, t) {
	if (Ty(e.format, `${t}.format`), e.htmlFormat !== void 0 && Oy(e.htmlFormat, ["vin_last_six"], `${t}.htmlFormat`), e.link === void 0) return;
	let n = Q(e.link, `${t}.link`), r = $(n.urlTemplate, `${t}.link.urlTemplate`);
	if ($(n.targetField, `${t}.link.targetField`), !r.startsWith("/") || r.startsWith("//") || !r.includes("{{id}}") || r.includes("\\")) throw new Z(`${t}.link.urlTemplate`, "expected a same-application path containing {{id}}");
}
function _y(e) {
	let t = Q(e, "actionPreview");
	wy(t.schema, El.actionPreview, "actionPreview.schema"), $(t.actionId, "actionPreview.actionId"), $(t.status, "actionPreview.status"), Ty(t.summary, "actionPreview.summary"), My(t.selectedCount, "actionPreview.selectedCount"), Sy(t.inputs, "actionPreview.inputs", !0), $(t.previewToken, "actionPreview.previewToken"), Ty(t.expiresAt, "actionPreview.expiresAt");
}
function vy(e) {
	let t = Q(e, "actionResult");
	wy(t.schema, El.actionResult, "actionResult.schema"), $(t.actionId, "actionResult.actionId"), $(t.status, "actionResult.status"), My(t.appliedCount, "actionResult.appliedCount"), Ty(t.message, "actionResult.message"), t.receipt !== void 0 && Q(t.receipt, "actionResult.receipt");
}
function yy(e) {
	return !by(e) || e.schema !== El.error || !by(e.error) || typeof e.error.code != "string" || e.error.code.length === 0 || typeof e.error.message != "string" || e.error.message.length === 0 ? null : e;
}
function Q(e, t) {
	if (!by(e)) throw new Z(t, "expected an object");
	return e;
}
function by(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function xy(e, t) {
	if (!Array.isArray(e)) throw new Z(t, "expected an array");
	return e;
}
function Sy(e, t, n = !1) {
	let r = /* @__PURE__ */ new Set();
	xy(e, t).forEach((e, i) => {
		let a = `${t}.${i}`, o = Q(e, a), s = $(o.id, `${a}.id`);
		if (r.has(s)) throw new Z(`${a}.id`, `duplicate action input '${s}'`);
		if (r.add(s), $(o.label, `${a}.label`), Oy(o.type, [
			"text",
			"textarea",
			"number",
			"select",
			"boolean",
			"date",
			"datetime",
			...n ? ["lookup"] : []
		], `${a}.type`), o.type === "lookup") {
			let e = Q(o.lookup, `${a}.lookup`);
			My(e.minimumQueryLength, `${a}.lookup.minimumQueryLength`), jy(e.resultLimit, `${a}.lookup.resultLimit`);
		}
		Dy(o.required, `${a}.required`), o.maxLength !== void 0 && jy(o.maxLength, `${a}.maxLength`), Ny(o.minimum, `${a}.minimum`), Ny(o.maximum, `${a}.maximum`), Ty(o.choiceSource, `${a}.choiceSource`), xy(o.choices, `${a}.choices`).forEach((e, t) => {
			let n = `${a}.choices.${t}`, r = Q(e, n);
			if (typeof r.value != "string" && !Py(r.value)) throw new Z(`${n}.value`, "expected a string or finite number");
			$(r.label, `${n}.label`);
		});
	});
}
function $(e, t) {
	if (typeof e != "string" || e.length === 0) throw new Z(t, "expected a non-empty string");
	return e;
}
function Cy(e, t) {
	if (typeof e != "string") throw new Z(t, "expected a string");
	return e;
}
function wy(e, t, n) {
	if (e !== t) throw new Z(n, `expected '${t}'`);
}
function Ty(e, t) {
	e !== void 0 && Cy(e, t);
}
function Ey(e, t) {
	if (e !== void 0 && typeof e != "boolean") throw new Z(t, "expected a boolean");
}
function Dy(e, t) {
	if (typeof e != "boolean") throw new Z(t, "expected a boolean");
}
function Oy(e, t, n) {
	if (typeof e != "string" || !t.includes(e)) throw new Z(n, `expected one of ${t.join(", ")}`);
}
function ky(e, t) {
	return xy(e, t).map((e, n) => $(e, `${t}.${n}`));
}
function Ay(e, t) {
	e !== void 0 && ky(e, t);
}
function jy(e, t) {
	if (!Number.isInteger(e) || e < 1) throw new Z(t, "expected a positive integer");
	return e;
}
function My(e, t) {
	if (e !== void 0 && (!Number.isInteger(e) || e < 0)) throw new Z(t, "expected a non-negative integer");
}
function Ny(e, t) {
	if (e !== void 0 && !Py(e)) throw new Z(t, "expected a finite number");
}
function Py(e) {
	return typeof e == "number" && Number.isFinite(e);
}
function Fy(e, t) {
	let n = $(e, t);
	if (!/^sha256:[0-9a-f]{64}$/u.test(n)) throw new Z(t, "expected a sha256 fingerprint");
}
function Iy(e, t, n, r) {
	let i = /* @__PURE__ */ new Set();
	xy(e, t).forEach((e, a) => {
		let o = `${t}.${a}`, s = Q(e, o), c = $(s.id, `${o}.id`);
		if (i.has(c)) throw new Z(`${o}.id`, `duplicate detail action '${c}'`);
		i.add(c), $(s.name, `${o}.name`), Ty(s.description, `${o}.description`);
		let l = $(s.type, `${o}.type`);
		Oy(l, r, `${o}.type`), ky(s.requiredFields, `${o}.requiredFields`).forEach((e, t) => {
			if (!n.has(e)) throw new Z(`${o}.requiredFields.${t}`, `unknown field '${e}'`);
		});
		let u = Q(s.payload, `${o}.payload`);
		Ty(u.title, `${o}.payload.title`), Ty(u.subtitleField, `${o}.payload.subtitleField`), u.size !== void 0 && Oy(u.size, [
			"sm",
			"md",
			"lg",
			"xl",
			"full",
			"third",
			"fullscreen"
		], `${o}.payload.size`), Ey(u.navigationEnabled, `${o}.payload.navigationEnabled`), Ty(u.urlTemplate, `${o}.payload.urlTemplate`), Ty(u.sandbox, `${o}.payload.sandbox`), Ty(u.referrerPolicy, `${o}.payload.referrerPolicy`), Ty(u.allow, `${o}.payload.allow`), (l === "iframe_modal" || l === "external_link") && $(u.urlTemplate, `${o}.payload.urlTemplate`), u.target !== void 0 && Oy(u.target, [
			"_self",
			"_blank",
			"_parent",
			"_top"
		], `${o}.payload.target`), l === "record_editor" && ($(u.editor, `${o}.payload.editor`), $(u.targetField, `${o}.payload.targetField`));
	});
}
function Ly(e, t, n, r) {
	let i = /* @__PURE__ */ new Set();
	xy(e, t).forEach((e, a) => {
		let o = `${t}.${a}`, s = Q(e, o), c = $(s.id, `${o}.id`);
		if (i.has(c)) throw new Z(`${o}.id`, `duplicate bulk action '${c}'`);
		i.add(c), $(s.label, `${o}.label`), Ty(s.description, `${o}.description`), $(s.submitLabel, `${o}.submitLabel`), Dy(s.destructive, `${o}.destructive`), Dy(s.previewRequired, `${o}.previewRequired`), Sy(s.inputs, `${o}.inputs`, r);
		let l = Q(s.selection, `${o}.selection`);
		Oy(l.mode, ["multiple", "groups"], `${o}.selection.mode`);
		let u = $(l.targetField, `${o}.selection.targetField`);
		if (!n.has(u)) throw new Z(`${o}.selection.targetField`, `unknown field '${u}'`);
		let d = jy(l.maxSelected, `${o}.selection.maxSelected`);
		if (l.presentation !== void 0 && Oy(l.presentation, [
			"toolbar",
			"row_dialog",
			"row_inline"
		], `${o}.selection.presentation`), l.minSelected !== void 0 && jy(l.minSelected, `${o}.selection.minSelected`) > d) throw new Z(`${o}.selection.minSelected`, "expected at most maxSelected");
		if (l.eligibilityField !== void 0) {
			let e = $(l.eligibilityField, `${o}.selection.eligibilityField`);
			if (!n.has(e)) throw new Z(`${o}.selection.eligibilityField`, `unknown field '${e}'`);
		}
		jy(l.maxGroups, `${o}.selection.maxGroups`), Sy(l.groupInputs, `${o}.selection.groupInputs`);
		let f = /* @__PURE__ */ new Set();
		xy(l.palette, `${o}.selection.palette`).forEach((e, t) => {
			let n = `${o}.selection.palette.${t}`, r = Q(e, n), i = $(r.id, `${n}.id`);
			if (f.has(i)) throw new Z(`${n}.id`, `duplicate action marker '${i}'`);
			f.add(i), $(r.label, `${n}.label`);
			let a = $(r.color, `${n}.color`);
			if (!/^#[0-9a-f]{6}$/iu.test(a)) throw new Z(`${n}.color`, "expected a six-digit hex color");
			$(r.symbol, `${n}.symbol`);
		});
		let p = /* @__PURE__ */ new Set();
		xy(l.rowDetails, `${o}.selection.rowDetails`).forEach((e, t) => {
			let r = `${o}.selection.rowDetails.${t}`, i = Q(e, r), a = $(i.id, `${r}.id`);
			if (p.has(a)) throw new Z(`${r}.id`, `duplicate row detail '${a}'`);
			p.add(a);
			let s = $(i.field, `${r}.field`);
			if (!n.has(s)) throw new Z(`${r}.field`, `unknown field '${s}'`);
			$(i.label, `${r}.label`);
		});
	});
}
function Ry(e) {
	let t = Q(e, "lookup");
	wy(t.schema, "selecto.spa.lookup-results/v1", "lookup.schema"), xy(t.results, "lookup.results").forEach((e, t) => {
		let n = Q(e, `lookup.results.${t}`);
		Cy(n.value, `lookup.results.${t}.value`), Cy(n.label, `lookup.results.${t}.label`), Ty(n.description, `lookup.results.${t}.description`);
	});
}
function zy(e) {
	let t = Q(e, "targets");
	wy(t.schema, "selecto.spa.saved-view-targets/v1", "targets.schema"), xy(t.targets, "targets.targets").forEach((e, t) => {
		let n = Q(e, `targets.targets.${t}`);
		$(n.id, `targets.targets.${t}.id`), $(n.label, `targets.targets.${t}.label`), Ey(n.default, `targets.targets.${t}.default`);
	});
}
function By(e) {
	let t = Q(e, "page");
	wy(t.schema, "selecto.spa.page-descriptor/v1", "page.schema"), $(t.id, "page.id"), $(t.title, "page.title"), $(t.domainId, "page.domainId"), jy(t.pageSize, "page.pageSize"), jy(t.maxPageSize, "page.maxPageSize"), xy(t.views, "page.views").forEach((e, t) => {
		let n = Q(e, `page.views.${t}`);
		$(n.id, `page.views.${t}.id`), $(n.label, `page.views.${t}.label`);
	}), xy(t.controls, "page.controls").forEach((e, t) => {
		let n = Q(e, `page.controls.${t}`);
		$(n.id, `page.controls.${t}.id`), Oy(n.kind, [
			"facet",
			"range",
			"search"
		], `page.controls.${t}.kind`), $(n.field, `page.controls.${t}.field`);
	});
}
function Vy(e) {
	let t = Q(e, "pageResponse");
	if (wy(t.schema, "selecto.spa.page-query-response/v1", "pageResponse.schema"), Q(t.view, "pageResponse.view"), hy(t.result), Q(t.facets, "pageResponse.facets"), t.layout !== void 0 && t.layout !== null) {
		let e = Q(t.layout, "pageResponse.layout");
		xy(e.columns, "pageResponse.layout.columns"), xy(e.rows, "pageResponse.layout.rows");
	}
}
function Hy(e) {
	let t = Q(e, "recordEditor");
	wy(t.schema, "selecto.spa.record-editor/v1", "recordEditor.schema"), Q(t.editor, "recordEditor.editor"), Q(t.values, "recordEditor.values"), $(t.originalToken, "recordEditor.originalToken");
}
function Uy(e) {
	let t = Q(e, "recordSave");
	wy(t.schema, "selecto.spa.record-save-result/v1", "recordSave.schema"), $(t.status, "recordSave.status"), Dy(t.authorized, "recordSave.authorized"), t.authorized === !0 && $(t.originalToken, "recordSave.originalToken");
}
function Wy(e) {
	let t = Q(e, "rowRefresh");
	wy(t.schema, "selecto.spa.row-refresh/v1", "rowRefresh.schema"), $(t.primaryKey, "rowRefresh.primaryKey"), xy(t.rows, "rowRefresh.rows"), xy(t.tombstones, "rowRefresh.tombstones").forEach((e, t) => {
		$(Q(e, `rowRefresh.tombstones.${t}`).reason, `rowRefresh.tombstones.${t}.reason`);
	});
}
//#endregion
//#region src/api/httpClient.ts
var Gy = class extends Error {
	status;
	code;
	issues;
	requestId;
	constructor(e, t) {
		super(t.error.message), this.name = "SelectoHttpError", this.status = e, this.code = t.error.code, this.issues = t.error.issues, this.requestId = t.error.requestId;
	}
};
function Ky(e = {}) {
	let t = qy(e.baseUrl ?? "/api/selecto"), n = py(e), r = e.validateResponses ?? !0, i = e.wsUrl, a, o = /* @__PURE__ */ new Set(), s = null, c = null;
	function l(e, t) {
		if (typeof WebSocket > "u") return null;
		try {
			let n = typeof window < "u" && window.location ? window.location.href : "http://localhost", r = new URL(e, n);
			return r.protocol === "http:" ? r.protocol = "ws:" : r.protocol === "https:" && (r.protocol = "wss:"), r.protocol !== "ws:" && r.protocol !== "wss:" ? null : (t && !r.searchParams.has("domain") && r.searchParams.set("domain", t), r.toString());
		} catch {
			return null;
		}
	}
	function u() {
		if (o.size === 0 || !i) return;
		let e = l(i, a);
		if (!(!e || s && c === e && (s.readyState === WebSocket.OPEN || s.readyState === WebSocket.CONNECTING))) {
			if (s) {
				try {
					s.close();
				} catch {}
				s = null, c = null;
			}
			try {
				let t = new WebSocket(e);
				s = t, c = e, t.addEventListener("message", (e) => {
					try {
						let t = JSON.parse(String(e.data));
						if (t?.type !== "invalidate" || t.domainId && a && t.domainId !== a) return;
						o.forEach((e) => e());
					} catch {}
				}), t.addEventListener("close", () => {
					s === t && (s = null, c = null);
				});
			} catch {
				s = null, c = null;
			}
		}
	}
	async function d(r, i) {
		let a = typeof e.headers == "function" ? e.headers() : e.headers, o = new Headers(a);
		o.set("accept", "application/json"), i?.body !== void 0 && o.set("content-type", "application/json");
		let s = typeof e.locale == "function" ? e.locale() : e.locale;
		s && o.set("x-selecto-locale", s), new Headers(i?.headers).forEach((e, t) => o.set(t, e));
		let c = await n(`${t}${r}`, {
			...i,
			headers: o
		}), l = await c.json().catch(() => null);
		if (!c.ok) {
			let e = yy(l) ?? {
				schema: El.error,
				error: {
					code: "http_error",
					message: `Selecto request failed: ${c.status} ${c.statusText}`.trim()
				}
			};
			throw new Gy(c.status, e);
		}
		return l;
	}
	return {
		async listDomains() {
			let e = await d("/domains");
			if (!Array.isArray(e)) throw Error("Selecto domains response must be an array.");
			return r && e.forEach(my), e;
		},
		async getDomain(t, n) {
			let o = new URLSearchParams();
			if (n?.queryOptions) for (let [e, t] of Object.entries(n.queryOptions)) t != null && t !== "" && o.set(e, t);
			let s = o.toString() ? `?${o.toString()}` : "", c = await d(`/domains/${encodeURIComponent(t)}${s}`);
			r && my(c);
			let l = c;
			return a = l.id, !e.wsUrl && l.artifacts?.websocket && (i = l.artifacts.websocket), u(), l;
		},
		execute(t, n) {
			return e.validateRequests ? this.getDomain(t.domainId).then((e) => (Sp(e, t), f(t, n?.signal))) : f(t, n?.signal);
		},
		async countQuery(e, t) {
			let n = await d("/query/count", {
				method: "POST",
				body: JSON.stringify(e),
				signal: t?.signal
			});
			if (!n || typeof n.totalRows != "number" || !Number.isInteger(n.totalRows) || n.totalRows < 0) throw Error("Selecto query count response must include a non-negative integer totalRows.");
			return {
				...n.schema ? { schema: n.schema } : {},
				totalRows: n.totalRows,
				...n.debug ? { debug: n.debug } : {}
			};
		},
		subscribeInvalidations(e) {
			return o.add(e), u(), () => {
				if (o.delete(e), o.size === 0 && s) {
					try {
						s.close();
					} catch {}
					s = null, c = null;
				}
			};
		},
		async listSavedViews(e) {
			return await d(`/saved-views?domain=${encodeURIComponent(e)}`);
		},
		async saveView(e) {
			return await d("/saved-views", {
				method: "POST",
				body: JSON.stringify(e)
			});
		},
		async deleteSavedView(e, t, n) {
			let r = new URLSearchParams({ domain: e });
			n && r.set("revision", n), await d(`/saved-views/${encodeURIComponent(t)}?${r}`, { method: "DELETE" });
		},
		async listSavedViewTargets(e) {
			let t = await d(`/saved-views/targets?domain=${encodeURIComponent(e)}`);
			return r && zy(t), t.targets;
		},
		async lookupActionInput(e, t) {
			let n = new URLSearchParams({
				domain: e.domainId,
				q: e.query
			});
			e.selectedIds.forEach((e) => n.append("selectedIds[]", String(e)));
			let i = await d(`/actions/${encodeURIComponent(e.actionId)}/lookups/${encodeURIComponent(e.inputId)}?${n}`, { signal: t?.signal });
			return r && Ry(i), i;
		},
		async listPages() {
			let e = await d("/pages");
			if (!e || !Array.isArray(e.pages)) throw Error("Selecto page list must contain a pages array.");
			return e.pages;
		},
		async getPage(e) {
			let t = await d(`/pages/${encodeURIComponent(e)}`);
			return r && By(t), t;
		},
		async queryPage(e, t) {
			let n = await d(`/pages/${encodeURIComponent(e.pageId)}/query`, {
				method: "POST",
				body: JSON.stringify(e),
				signal: t?.signal
			});
			return r && Vy(n), n;
		},
		async loadRecordEditor(e) {
			let t = new URLSearchParams({
				domain: e.domainId,
				editor: e.editorId
			}), n = await d(`/records/${encodeURIComponent(String(e.recordId))}/editor?${t}`);
			return r && Hy(n), n;
		},
		async saveRecord(e) {
			let t = await d(`/records/${encodeURIComponent(String(e.recordId))}/editor`, {
				method: "POST",
				body: JSON.stringify(e)
			});
			return r && Uy(t), t;
		},
		async refreshRows(e) {
			let t = await d("/rows/refresh", {
				method: "POST",
				body: JSON.stringify(e)
			});
			return r && Wy(t), t;
		},
		async previewAction(e, t) {
			let n = await d(`/actions/${encodeURIComponent(e)}/preview`, {
				method: "POST",
				body: JSON.stringify(t)
			});
			return r && _y(n), n;
		},
		async applyAction(e, t) {
			let n = await d(`/actions/${encodeURIComponent(e)}/apply`, {
				method: "POST",
				body: JSON.stringify(t)
			});
			return r && vy(n), n;
		},
		async export(t, n) {
			return e.validateRequests && Sp(await this.getDomain(t.domainId), t), await p(t, n);
		}
	};
	async function f(e, t) {
		let n = await d("/query", {
			method: "POST",
			body: JSON.stringify(e),
			signal: t
		});
		return r && hy(n), n;
	}
	async function p(r, i) {
		let a = typeof e.headers == "function" ? e.headers() : e.headers, o = new Headers(a);
		o.set("accept", "*/*");
		let s = typeof e.locale == "function" ? e.locale() : e.locale;
		s && o.set("x-selecto-locale", s), o.set("content-type", "application/json");
		let c = await n(`${t}/exports/${i}`, {
			method: "POST",
			body: JSON.stringify(r),
			headers: o
		});
		if (!c.ok) {
			let e = yy(await c.json().catch(() => null)) ?? {
				schema: El.error,
				error: {
					code: "http_error",
					message: `Selecto export failed: ${c.status} ${c.statusText}`.trim()
				}
			};
			throw new Gy(c.status, e);
		}
		return {
			data: await c.blob(),
			filename: Jy(c, `${r.domainId}-export.${i}`),
			contentType: c.headers.get("content-type") ?? "application/octet-stream"
		};
	}
}
function qy(e) {
	return e.endsWith("/") ? e.slice(0, -1) : e;
}
function Jy(e, t) {
	let n = e.headers.get("content-disposition") ?? "", r = n.match(/filename\*=UTF-8''([^;]+)/iu)?.[1];
	return r ? decodeURIComponent(r) : n.match(/filename="([^"]+)"/u)?.[1] ?? t;
}
//#endregion
//#region src/adapters/canonical.ts
function Yy(e) {
	let t = Xf(Zy(e));
	return {
		transport: "canonical",
		async listDomains() {
			let e = await t.listDomains();
			return e.forEach(my), e;
		},
		async getDomain(e) {
			let n = await t.getDomain(e);
			return my(n), n;
		},
		async execute(e, n) {
			let r = await t.execute({
				...e,
				state: { ...e.state }
			}, n);
			return hy(r), r;
		},
		async export(e, n) {
			return t.export({
				...e,
				state: { ...e.state }
			}, n);
		},
		getRootPredicateContext(e, n) {
			return t.getRootPredicateContext(e, n);
		},
		async executeRootPredicateIntent(e, n) {
			let r = await t.executeRootPredicateIntent(e, n);
			return hy(r), r;
		},
		getNestedDetailContext(e, n) {
			return t.getNestedDetailContext(e, n);
		},
		async executeNestedDetailIntent(e, n) {
			return t.executeNestedDetailIntent(e, n);
		}
	};
}
async function Xy(e) {
	let t = e.baseUrl.replace(/\/+$/, ""), n = (e.canonicalBaseUrl ?? (e.mode === "canonical" ? t : `${t}/canonical`)).replace(/\/+$/, ""), r = e.catalogPath ?? `${n}/catalog`;
	return await Ef({
		...Zy({
			...e,
			baseUrl: n,
			catalogPath: r
		}),
		mode: e.mode ?? "auto"
	}) === "canonical" ? Yy({
		...e,
		baseUrl: n,
		catalogPath: r
	}) : Ky({
		...e,
		baseUrl: t
	});
}
function Zy(e) {
	if (!/^https?:\/\//u.test(e.baseUrl)) return {
		...e,
		fetch: py(e)
	};
	let t = new URL(e.baseUrl);
	if (t.username || t.password || t.search || t.hash) throw Error("Invalid canonical base URL");
	let n = new URL(e.catalogPath ?? `${t.pathname.replace(/\/+$/, "")}/catalog`, t.origin);
	if (n.origin !== t.origin || n.username || n.password || n.search || n.hash) throw Error("Canonical catalog must use the configured host origin");
	return {
		...e,
		baseUrl: t.pathname,
		catalogPath: n.pathname,
		fetch: py(e, t.origin)
	};
}
//#endregion
//#region src/lib/rootPredicateState.ts
function Qy(e) {
	if (globalThis.location === void 0 || e === "disabled") return null;
	if (e === "private") {
		let e = globalThis.history?.state;
		return e?.selectoRoot === !0 && typeof e.rootStateRaw == "string" ? e.rootStateRaw : null;
	}
	let t = new URLSearchParams(globalThis.location.search).get(Rl);
	if (!t) return null;
	try {
		let e = JSON.parse(decodeURIComponent(t));
		if (e && typeof e == "object" && ("format" in e || "intent" in e)) return t;
	} catch {}
	return null;
}
function $y(e, t) {
	if (!e || !fy(e)) return null;
	try {
		return `${e}#request=${ip(t)}`;
	} catch {
		return null;
	}
}
//#endregion
//#region src/lib/nestedDetailState.ts
var eb = "nested_state";
function tb(e, t, n) {
	return {
		raw: e,
		error: t,
		refusal: Au(ju(Error(t), n))
	};
}
function nb(e) {
	if (!e || typeof e != "object" || !("selectoNested" in e) || e.selectoNested !== !0) return {
		raw: null,
		error: null
	};
	let t = e, n = typeof t.nestedStateRaw == "string" ? t.nestedStateRaw : JSON.stringify(t.nestedStateRaw ?? null);
	return t.selectoRoot === !0 ? tb(n, "Conflicting saved query modes.", "invalid-nested-state") : typeof t.nestedStateRaw == "string" ? {
		raw: n,
		error: null
	} : tb(n, "Invalid private nested state.", "invalid-nested-state");
}
function rb(e) {
	if (e === "disabled" || typeof location > "u") return {
		raw: null,
		error: null
	};
	if (e === "private") return nb(globalThis.history?.state);
	let t = new URLSearchParams(location.search), n = t.getAll(eb);
	return n.length ? n.length === 1 ? t.has("selecto_state") ? tb(n[0], "Conflicting saved query modes.", "invalid-nested-state") : {
		raw: n[0],
		error: null
	} : tb(n[0], "Duplicate nested state slots.", "duplicate-state-slot") : {
		raw: null,
		error: null
	};
}
function ib(e, t) {
	if (!e) return null;
	try {
		return _p(e, t);
	} catch {
		return null;
	}
}
//#endregion
//#region src/components/RootPredicateNodeEditor.vue?vue&type=script&setup=true&lang.ts
var ab = ["data-node-kind", "data-node-path"], ob = { class: "selecto-control" }, sb = ["value", "aria-label"], cb = { key: 0 }, lb = { class: "selecto-root-node__actions" }, ub = { class: "selecto-control" }, db = ["value", "aria-label"], fb = ["value"], pb = ["value"], mb = { class: "selecto-control" }, hb = ["value", "aria-label"], gb = ["value"], _b = {
	key: 0,
	class: "selecto-control"
}, vb = ["value", "aria-label"], yb = [
	"value",
	"aria-label",
	"inputmode",
	"placeholder"
], bb = ["aria-label"], xb = /* @__PURE__ */ cr({
	__name: "RootPredicateNodeEditor",
	props: {
		modelValue: {},
		fields: {},
		path: { default: "root" },
		removable: {
			type: Boolean,
			default: !0
		}
	},
	emits: ["update:modelValue", "remove"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = K(() => "and" in n.modelValue ? "and" : "or" in n.modelValue ? "or" : "leaf"), a = K(() => "and" in n.modelValue ? n.modelValue.and : "or" in n.modelValue ? n.modelValue.or : []), o = K(() => "field" in n.modelValue ? n.modelValue : null), s = K(() => n.fields.find((e) => e.id === o.value?.field));
		function c(e) {
			return e.target.value;
		}
		function l(e) {
			return e === "is_null" || e === "is_not_null";
		}
		function u() {
			let e = n.fields[0];
			return {
				field: e?.id ?? "",
				op: "eq",
				value: e?.type === "boolean" || ""
			};
		}
		function d(e) {
			r("update:modelValue", i.value === "and" ? { and: e } : { or: e });
		}
		function f(e) {
			r("update:modelValue", e === "and" ? { and: a.value } : { or: a.value });
		}
		function p(e) {
			d([...a.value, e]);
		}
		function m(e, t) {
			d(a.value.map((n, r) => r === e ? t : n));
		}
		function h(e) {
			d(a.value.filter((t, n) => n !== e));
		}
		function g(e) {
			let t = n.fields.find((t) => t.id === e);
			r("update:modelValue", {
				field: e,
				op: "eq",
				value: t?.type === "boolean" || ""
			});
		}
		function _(e) {
			o.value && r("update:modelValue", l(e) ? {
				field: o.value.field,
				op: e
			} : {
				field: o.value.field,
				op: e,
				value: "value" in o.value ? o.value.value : s.value?.type === "boolean" || ""
			});
		}
		function v(e) {
			o.value && r("update:modelValue", {
				...o.value,
				value: e
			});
		}
		return (t, n) => {
			let d = Rr("RootPredicateNodeEditor", !0);
			return z(), B("fieldset", {
				class: "selecto-root-node",
				"data-node-kind": i.value,
				"data-node-path": e.path
			}, [
				H("legend", null, j(i.value === "leaf" ? "Condition" : i.value.toUpperCase()), 1),
				i.value === "leaf" ? o.value ? (z(), B(R, { key: 1 }, [
					H("label", ub, [n[11] ||= H("span", null, "Field", -1), H("select", {
						value: o.value.field,
						"aria-label": `Field at ${e.path}`,
						onChange: n[4] ||= (e) => g(c(e))
					}, [s.value ? G("", !0) : (z(), B("option", {
						key: 0,
						value: o.value.field
					}, j(o.value.field) + " (unresolved)", 9, fb)), (z(!0), B(R, null, L(e.fields, (e) => (z(), B("option", {
						key: e.id,
						value: e.id
					}, j(e.label), 9, pb))), 128))], 40, db)]),
					H("label", mb, [n[12] ||= H("span", null, "Operator", -1), H("select", {
						value: o.value.op,
						"aria-label": `Operator at ${e.path}`,
						onChange: n[5] ||= (e) => _(c(e))
					}, [(z(!0), B(R, null, L(s.value?.operators ?? [o.value.op], (e) => (z(), B("option", {
						key: e,
						value: e
					}, j(e), 9, gb))), 128))], 40, hb)]),
					l(o.value.op) ? G("", !0) : (z(), B("label", _b, [n[14] ||= H("span", null, "Value", -1), s.value?.type === "boolean" ? (z(), B("select", {
						key: 0,
						value: String(o.value.value),
						"aria-label": `Value at ${e.path}`,
						onChange: n[6] ||= (e) => v(c(e) === "true")
					}, [...n[13] ||= [H("option", { value: "true" }, "true", -1), H("option", { value: "false" }, "false", -1)]], 40, vb)) : (z(), B("input", {
						key: 1,
						type: "text",
						value: String(o.value.value ?? ""),
						"aria-label": `Value at ${e.path}`,
						inputmode: s.value?.type === "integer" || s.value?.type === "decimal" ? "decimal" : "text",
						placeholder: s.value?.type === "date" ? "YYYY-MM-DD" : void 0,
						onInput: n[7] ||= (e) => v(c(e))
					}, null, 40, yb))]))
				], 64)) : G("", !0) : (z(), B(R, { key: 0 }, [
					H("label", ob, [n[10] ||= H("span", null, "Group", -1), H("select", {
						value: i.value,
						"aria-label": `Group at ${e.path}`,
						onChange: n[0] ||= (e) => f(c(e))
					}, [...n[9] ||= [H("option", { value: "and" }, "AND", -1), H("option", { value: "or" }, "OR", -1)]], 40, sb)]),
					a.value.length === 0 ? (z(), B("p", cb, "Empty " + j(i.value.toUpperCase()) + " group: add a condition before running.", 1)) : G("", !0),
					(z(!0), B(R, null, L(a.value, (t, n) => (z(), V(d, {
						key: n,
						"model-value": t,
						fields: e.fields,
						path: `${e.path}.${n}`,
						"onUpdate:modelValue": (e) => m(n, e),
						onRemove: (e) => h(n)
					}, null, 8, [
						"model-value",
						"fields",
						"path",
						"onUpdate:modelValue",
						"onRemove"
					]))), 128)),
					H("div", lb, [
						H("button", {
							type: "button",
							class: "selecto-button",
							onClick: n[1] ||= (e) => p(u())
						}, "Add condition"),
						H("button", {
							type: "button",
							class: "selecto-button",
							onClick: n[2] ||= (e) => p({ and: [u()] })
						}, "Add AND group"),
						H("button", {
							type: "button",
							class: "selecto-button",
							onClick: n[3] ||= (e) => p({ or: [u()] })
						}, "Add OR group")
					])
				], 64)),
				e.removable ? (z(), B("button", {
					key: 2,
					type: "button",
					class: "selecto-button",
					"aria-label": `Remove node at ${e.path}`,
					onClick: n[8] ||= (e) => r("remove")
				}, "Remove", 8, bb)) : G("", !0)
			], 8, ab);
		};
	}
}), Sb = { class: "selecto-root-predicate-editor" }, Cb = { class: "selecto-control" }, wb = ["value"], Tb = ["disabled"], Eb = { key: 0 }, Db = /* @__PURE__ */ cr({
	__name: "RootPredicateEditor",
	props: {
		modelValue: {},
		fields: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = K(() => n.modelValue.kind === "absent" ? "absent" : "and" in n.modelValue.tree ? "and" : "or" in n.modelValue.tree ? "or" : "leaf");
		function a(e) {
			let t = n.modelValue.kind === "tree" ? n.modelValue.tree : null;
			r("update:modelValue", t && "and" in t && t.and.length === 1 && "and" in e && e.and.length === 0 ? { kind: "absent" } : {
				kind: "tree",
				tree: e
			});
		}
		function o(e) {
			if (e === i.value) return;
			if (e === "absent") {
				r("update:modelValue", { kind: "absent" });
				return;
			}
			let t = n.fields[0], a = {
				field: t?.id ?? "",
				op: "eq",
				value: t?.type === "boolean" || ""
			}, o = n.modelValue.kind === "absent" ? [a] : "and" in n.modelValue.tree ? n.modelValue.tree.and : "or" in n.modelValue.tree ? n.modelValue.tree.or : [n.modelValue.tree];
			r("update:modelValue", {
				kind: "tree",
				tree: e === "and" ? { and: o } : e === "or" ? { or: o } : a
			});
		}
		return (t, n) => (z(), B("div", Sb, [H("label", Cb, [n[4] ||= H("span", null, "Predicate root", -1), H("select", {
			value: i.value,
			"aria-label": "Predicate root",
			onChange: n[0] ||= (e) => o(e.target.value)
		}, [
			n[1] ||= H("option", { value: "absent" }, "No predicate", -1),
			H("option", {
				value: "leaf",
				disabled: i.value === "and" || i.value === "or"
			}, "Condition", 8, Tb),
			n[2] ||= H("option", { value: "and" }, "AND", -1),
			n[3] ||= H("option", { value: "or" }, "OR", -1)
		], 40, wb)]), e.modelValue.kind === "absent" ? (z(), B("p", Eb, "No predicate. All authorized rows may match.")) : (z(), V(xb, {
			key: 1,
			"model-value": e.modelValue.tree,
			fields: e.fields,
			removable: !1,
			"onUpdate:modelValue": a
		}, null, 8, ["model-value", "fields"]))]));
	}
}), Ob = {
	class: "selecto-root-workspace",
	"aria-label": "Recursive query workspace"
}, kb = { class: "selecto-root-workspace__actions" }, Ab = ["href"], jb = ["href"], Mb = {
	key: 0,
	role: "alert",
	class: "selecto-alert"
}, Nb = { key: 1 }, Pb = {
	key: 2,
	class: "selecto-root-run"
}, Fb = {
	key: 3,
	class: "selecto-root-workspace__body"
}, Ib = { "aria-label": "Recursive query controls" }, Lb = { class: "selecto-root-selection" }, Rb = [
	"value",
	"checked",
	"aria-label",
	"onChange"
], zb = { "aria-label": "Column order" }, Bb = [
	"disabled",
	"aria-label",
	"onClick"
], Vb = [
	"disabled",
	"aria-label",
	"onClick"
], Hb = { class: "selecto-control" }, Ub = [
	"value",
	"aria-label",
	"onChange"
], Wb = ["value"], Gb = { class: "selecto-control" }, Kb = [
	"value",
	"aria-label",
	"onChange"
], qb = ["aria-label", "onClick"], Jb = { class: "selecto-root-paging" }, Yb = { class: "selecto-control" }, Xb = ["value"], Zb = { class: "selecto-control" }, Qb = ["value"], $b = { class: "selecto-control" }, ex = ["value"], tx = { class: "selecto-control" }, nx = ["value"], rx = { class: "selecto-root-run" }, ix = { role: "status" }, ax = {
	key: 0,
	"aria-label": "Recursive results pagination",
	class: "selecto-root-pagination"
}, ox = ["disabled"], sx = ["disabled"], cx = {
	open: "",
	class: "selecto-root-state"
}, lx = { class: "selecto-control" }, ux = ["value"], dx = /* @__PURE__ */ cr({
	__name: "RootPredicateExplorer",
	props: {
		adapter: {},
		domainId: {},
		context: {},
		initialStateRaw: {},
		initialExecuted: { type: Boolean },
		consolePath: {},
		urlState: {}
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ F(t.context), r = /* @__PURE__ */ F(null), i = /* @__PURE__ */ F(t.initialStateRaw ?? ""), a = /* @__PURE__ */ F(!!t.initialStateRaw), o = /* @__PURE__ */ F(!1), s = /* @__PURE__ */ F(null), c = /* @__PURE__ */ F(null), l = /* @__PURE__ */ F(!1), u = 0, d = null, f = !1, p = null, m = null, h = K(() => s.value?.metadata?.canonical?.hasMore === !0), g = K(() => r.value && !o.value ? $y(t.consolePath, v()) : null), _ = K(() => {
			if (!r.value || o.value || typeof location > "u") return null;
			try {
				let e = new URL(location.href);
				return e.searchParams.set(Rl, ip(v())), e.searchParams.delete(zl), e.searchParams.delete(eb), e.toString();
			} catch {
				return null;
			}
		});
		function v() {
			return {
				format: "selecto.root-predicate-state",
				format_version: 1,
				intent: r.value
			};
		}
		function y(e) {
			return e.target.value;
		}
		function b(e) {
			E(), i.value = y(e), a.value = !0, o.value = !0, c.value = null;
		}
		function x(e) {
			return Number(y(e));
		}
		function S(e) {
			return n.value?.features.fields.find((t) => t.id === e)?.label ?? e;
		}
		function C() {
			i.value = JSON.stringify(v(), null, 2), a.value = !1;
		}
		function w(e) {
			r.value && (E(), r.value = {
				...r.value,
				...e
			}, o.value = !1, c.value = null, C());
		}
		function ee(e, t) {
			r.value && w({
				select: t ? [...r.value.select, e] : r.value.select.filter((t) => t !== e),
				offset: 0
			});
		}
		function te(e, t) {
			let n = r.value?.select.slice();
			if (!n) return;
			let i = e + t;
			i < 0 || i >= n.length || ([n[e], n[i]] = [n[i], n[e]], w({ select: n }));
		}
		function T(e, t) {
			r.value && w({
				order_by: r.value.order_by.map((n, r) => r === e ? {
					...n,
					...t
				} : n),
				offset: 0
			});
		}
		function ne() {
			let e = n.value?.features.fields[0];
			r.value && e && w({
				order_by: [...r.value.order_by, {
					field: e.id,
					direction: "asc"
				}],
				offset: 0
			});
		}
		function re(e) {
			n.value = e, r.value = {
				format: "selecto.root-predicate-ui-intent",
				format_version: 1,
				mode: "recursive",
				binding: { ...e.binding },
				select: e.features.default_select.slice(),
				predicate: { kind: "absent" },
				order_by: [],
				limit: e.features.limits.default_limit,
				offset: e.features.limits.default_offset,
				presentation: {
					timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
					locale: Intl.DateTimeFormat().resolvedOptions().locale
				}
			}, o.value = !1, c.value = null, s.value = null, C();
		}
		async function ie() {
			E();
			let e = u;
			c.value = null;
			let n = new AbortController();
			d = n;
			try {
				if (!t.adapter.getRootPredicateContext) throw Error("Recursive predicates are unavailable for this publication.");
				let r = await t.adapter.getRootPredicateContext(t.domainId, { signal: n.signal });
				e === u && re(r);
			} catch (t) {
				e === u && (c.value = ue(t));
			} finally {
				d === n && (d = null);
			}
		}
		function ae() {
			let e = oe();
			return m = e, e.finally(() => {
				m === e && (m = null);
			});
		}
		async function oe() {
			E(), c.value = null, s.value = null;
			let e = u, l = new AbortController();
			d = l, o.value = !0;
			try {
				let s = ap(i.value);
				if (r.value = s.intent, !t.adapter.getRootPredicateContext) throw Error("Recursive predicates are unavailable for this publication.");
				let c = await t.adapter.getRootPredicateContext(s.intent.binding.domain_id, { signal: l.signal });
				return e === u && (n.value = c, tp(s.intent, c), o.value = !1, a.value = !1, i.value.trimStart().startsWith("{") || C(), !0);
			} catch (t) {
				return e === u && (o.value = !0, c.value = `Unresolved saved state: ${ue(t)}`), !1;
			} finally {
				d === l && (d = null);
			}
		}
		async function se(e = !0) {
			if ((a.value || o.value) && !await (m ?? ae())) return null;
			if (c.value = null, o.value || !r.value) return c.value ??= "Unresolved saved state: import a valid bound recursive state before running.", null;
			d?.abort();
			let i = new AbortController();
			d = i;
			let f = ++u;
			l.value = !0;
			let p = JSON.parse(JSON.stringify(r.value));
			try {
				if (!t.adapter.getRootPredicateContext || !t.adapter.executeRootPredicateIntent) throw Error("Recursive predicates are unavailable for this publication.");
				let r = await t.adapter.getRootPredicateContext(p.binding.domain_id, { signal: i.signal });
				if (f !== u) return null;
				n.value = r, tp(p, r), ce(e, !0);
				let a = await t.adapter.executeRootPredicateIntent(p, { signal: i.signal });
				return f === u ? (s.value = a, a) : null;
			} catch (e) {
				return f === u && !(e instanceof Error && e.name === "AbortError") && (c.value = ue(e)), null;
			} finally {
				f === u && (l.value = !1, d === i && (d = null));
			}
		}
		function E() {
			d?.abort(), d = null, m = null, u += 1, l.value = !1;
		}
		async function D() {
			r.value && (w({ offset: Math.max(0, r.value.offset - r.value.limit) }), await se());
		}
		async function O() {
			r.value && h.value && (w({ offset: r.value.offset + r.value.limit }), await se());
		}
		async function k() {
			(a.value || o.value) && !await (m ?? ae()) || (c.value = null, !o.value && r.value && ce(!1, !1));
		}
		function ce(e, n) {
			if (!(t.urlState === "disabled" || typeof history > "u" || !r.value)) try {
				let r = ip(v()), i = new URL(location.href);
				i.searchParams.delete(Rl), i.searchParams.delete(zl), i.searchParams.delete(eb), t.urlState === "shareable" && i.searchParams.set(Rl, r);
				let a = {
					...history.state && typeof history.state == "object" ? { ...history.state } : {},
					selectoRoot: !0,
					selectoNested: !1,
					rootStateRaw: JSON.stringify(v()),
					rootExecuted: n
				};
				delete a.nestedStateRaw, e ? history.pushState(a, "", i) : history.replaceState(a, "", i);
			} catch (e) {
				c.value = ue(e);
			}
		}
		async function le(e) {
			!e.state?.selectoRoot || typeof e.state.rootStateRaw != "string" || (i.value = e.state.rootStateRaw, a.value = !0, await ae() && !o.value && e.state.rootExecuted === !0 && await se(!1));
		}
		function ue(e) {
			return e instanceof Error ? e.message : String(e);
		}
		return Hn(() => t.context, (e) => {
			n.value = e, !f && (t.initialStateRaw !== void 0 && t.initialStateRaw !== null ? (f = !0, p = ae()) : e && (f = !0, re(e)));
		}, { immediate: !0 }), Or(async () => {
			t.urlState !== "disabled" && window.addEventListener("popstate", le), !(p && !await p) && t.initialExecuted && !o.value && se(!1);
		}), jr(() => {
			E(), window.removeEventListener("popstate", le);
		}), yr(() => {
			t.urlState !== "disabled" && window.addEventListener("popstate", le);
		}), br(() => {
			E(), window.removeEventListener("popstate", le);
		}), (t, a) => (z(), B("section", Ob, [
			H("div", kb, [
				H("button", {
					type: "button",
					class: "selecto-button",
					onClick: ie
				}, "New recursive query"),
				e.urlState === "disabled" ? G("", !0) : (z(), B("button", {
					key: 0,
					type: "button",
					class: "selecto-button",
					onClick: k
				}, j(e.urlState === "private" ? "Save private state" : "Update permalink"), 1)),
				e.urlState === "shareable" && _.value ? (z(), B("a", {
					key: 1,
					class: "selecto-button",
					href: _.value
				}, "Permalink", 8, Ab)) : G("", !0),
				e.urlState === "shareable" && g.value ? (z(), B("a", {
					key: 2,
					class: "selecto-button",
					href: g.value,
					target: "_blank",
					rel: "noopener",
					"data-selecto-api-console": ""
				}, "API", 8, jb)) : G("", !0)
			]),
			c.value ? (z(), B("div", Mb, j(c.value), 1)) : G("", !0),
			n.value ? G("", !0) : (z(), B("p", Nb, "Recursive predicates are unavailable for this publication.")),
			r.value ? G("", !0) : (z(), B("div", Pb, [H("button", {
				type: "button",
				class: "selecto-button selecto-button--primary",
				onClick: a[0] ||= (e) => se()
			}, "Run query")])),
			r.value ? (z(), B("div", Fb, [H("aside", Ib, [
				H("fieldset", Lb, [
					a[7] ||= H("legend", null, "Selected columns", -1),
					(z(!0), B(R, null, L(n.value?.features.fields ?? [], (e) => (z(), B("label", { key: e.id }, [H("input", {
						type: "checkbox",
						value: e.id,
						checked: r.value.select.includes(e.id),
						"aria-label": `Select ${e.label}`,
						onChange: (t) => ee(e.id, t.target.checked)
					}, null, 40, Rb), W(" " + j(e.label), 1)]))), 128)),
					H("ol", zb, [(z(!0), B(R, null, L(r.value.select, (e, t) => (z(), B("li", { key: e }, [
						W(j(S(e)) + " ", 1),
						H("button", {
							type: "button",
							disabled: t === 0,
							"aria-label": `Move ${S(e)} column earlier`,
							onClick: (e) => te(t, -1)
						}, "↑", 8, Bb),
						H("button", {
							type: "button",
							disabled: t === r.value.select.length - 1,
							"aria-label": `Move ${S(e)} column later`,
							onClick: (e) => te(t, 1)
						}, "↓", 8, Vb)
					]))), 128))])
				]),
				U(Db, {
					"model-value": r.value.predicate,
					fields: n.value?.features.fields ?? [],
					"onUpdate:modelValue": a[1] ||= (e) => w({
						predicate: e,
						offset: 0
					})
				}, null, 8, ["model-value", "fields"]),
				H("fieldset", null, [
					a[11] ||= H("legend", null, "Sort order", -1),
					(z(!0), B(R, null, L(r.value.order_by, (e, t) => (z(), B("div", {
						key: t,
						class: "selecto-root-order"
					}, [
						H("label", Hb, [a[8] ||= H("span", null, "Sort field", -1), H("select", {
							value: e.field,
							"aria-label": `Sort field ${t + 1}`,
							onChange: (e) => T(t, { field: y(e) })
						}, [(z(!0), B(R, null, L(n.value?.features.fields ?? [], (e) => (z(), B("option", {
							key: e.id,
							value: e.id
						}, j(e.label), 9, Wb))), 128))], 40, Ub)]),
						H("label", Gb, [a[10] ||= H("span", null, "Direction", -1), H("select", {
							value: e.direction,
							"aria-label": `Sort direction ${t + 1}`,
							onChange: (e) => T(t, { direction: y(e) })
						}, [...a[9] ||= [H("option", { value: "asc" }, "asc", -1), H("option", { value: "desc" }, "desc", -1)]], 40, Kb)]),
						H("button", {
							type: "button",
							"aria-label": `Remove sort ${t + 1}`,
							onClick: (e) => w({
								order_by: r.value.order_by.filter((e, n) => n !== t),
								offset: 0
							})
						}, "Remove sort", 8, qb)
					]))), 128)),
					H("button", {
						type: "button",
						class: "selecto-button",
						onClick: ne
					}, "Add sort")
				]),
				H("div", Jb, [
					H("label", Yb, [a[12] ||= H("span", null, "Limit", -1), H("input", {
						type: "number",
						min: "1",
						max: "100",
						value: r.value.limit,
						"aria-label": "Recursive limit",
						onInput: a[2] ||= (e) => w({
							limit: x(e),
							offset: 0
						})
					}, null, 40, Xb)]),
					H("label", Zb, [a[13] ||= H("span", null, "Offset", -1), H("input", {
						type: "number",
						min: "0",
						max: "100000",
						value: r.value.offset,
						"aria-label": "Recursive offset",
						onInput: a[3] ||= (e) => w({ offset: x(e) })
					}, null, 40, Qb)]),
					H("label", $b, [a[14] ||= H("span", null, "Timezone", -1), H("input", {
						type: "text",
						value: r.value.presentation.timezone,
						"aria-label": "Execution timezone",
						onInput: a[4] ||= (e) => w({ presentation: {
							...r.value.presentation,
							timezone: y(e)
						} })
					}, null, 40, ex)]),
					H("label", tx, [a[15] ||= H("span", null, "Locale", -1), H("input", {
						type: "text",
						value: r.value.presentation.locale,
						"aria-label": "Presentation locale",
						onInput: a[5] ||= (e) => w({ presentation: {
							...r.value.presentation,
							locale: y(e)
						} })
					}, null, 40, nx)])
				])
			]), H("main", null, [
				H("div", rx, [
					H("button", {
						type: "button",
						class: "selecto-button selecto-button--primary",
						onClick: a[6] ||= (e) => se()
					}, "Run query"),
					l.value ? (z(), B("button", {
						key: 0,
						type: "button",
						class: "selecto-button",
						onClick: E
					}, "Cancel")) : G("", !0),
					H("span", ix, j(l.value ? "Running…" : ""), 1)
				]),
				U(gv, {
					response: s.value,
					"active-view": "detail",
					"chart-type": "bar",
					loading: l.value,
					"exact-scalars": !0
				}, null, 8, ["response", "loading"]),
				s.value ? (z(), B("nav", ax, [
					H("button", {
						type: "button",
						class: "selecto-button",
						disabled: r.value.offset === 0 || l.value,
						onClick: D
					}, "Previous", 8, ox),
					H("span", null, j(h.value ? "More rows available" : "No more rows"), 1),
					H("button", {
						type: "button",
						class: "selecto-button",
						disabled: !h.value || l.value,
						onClick: O
					}, "Next", 8, sx)
				])) : G("", !0)
			])])) : G("", !0),
			H("details", cx, [
				a[17] ||= H("summary", null, "Recursive state", -1),
				H("label", lx, [a[16] ||= H("span", null, "Recursive state JSON", -1), H("textarea", {
					value: i.value,
					"aria-label": "Recursive state JSON",
					rows: "10",
					spellcheck: "false",
					onInput: b
				}, null, 40, ux)]),
				H("button", {
					type: "button",
					class: "selecto-button",
					onClick: ae
				}, "Import state"),
				a[18] ||= H("p", null, "State includes the publication binding, full predicate tree, column and sort order, pagination and presentation.", -1)
			])
		]));
	}
});
//#endregion
//#region src/lib/nestedDetailResult.ts
function fx(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error(`${t}: expected object`);
	return e;
}
function px(e, t, n) {
	if (Object.keys(e).length !== t.length || t.some((t) => !Object.hasOwn(e, t))) throw Error(`${n}: unexpected or missing members`);
}
function mx(e, t) {
	if (!Array.isArray(e)) throw Error(`${t}: expected array`);
	return e;
}
function hx(e, t, n) {
	dp(t, n);
	let r = fx(e, "nested response");
	if (px(r, [
		"schema",
		"columns",
		"rows",
		"page",
		"metadata"
	], "nested response"), r.schema !== "selecto.spa.query-response/v1") throw Error("Invalid nested result schema.");
	let i = fx(fx(r.metadata, "metadata").canonical, "canonical");
	px(fx(r.metadata, "metadata"), ["canonical"], "metadata"), px(i, [
		"profile",
		"fingerprint",
		"publication",
		"hasMore",
		"nestedContext",
		"completeChildren"
	], "canonical");
	let a = kd(n.features), o = fx(i.nestedContext, "nested context");
	if (px(o, Object.keys(a), "nested context"), i.profile !== "canonical_nested_detail.v1" || i.completeChildren !== !0 || typeof i.hasMore != "boolean" || i.fingerprint !== t.binding.fingerprint || i.publication !== t.binding.publication || Object.entries(a).some(([e, t]) => o[e] !== t)) throw Error("Nested result context or completeness changed.");
	let s = n.features.collections[0], c = new Map(n.features.root_fields.map((e) => [e.id, e])), l = new Map(s.fields.map((e) => [e.id, e])), u = t.select.find(Array.isArray), d = (e) => ({
		id: e.id,
		key: e.id,
		path: e.path,
		label: e.label,
		type: e.type === "string" ? "text" : e.type,
		encoding: e.encoding,
		nullable: e.nullable
	}), f = t.select.map((e) => Array.isArray(e) ? {
		id: s.id,
		path: s.path,
		label: s.label,
		type: "nested",
		encoding: "json",
		nullable: !1,
		nestedFields: e.map((e) => d(l.get(e))),
		complete: !0,
		limit: 20
	} : d(c.get(e)));
	function p(e, t, n) {
		let r = fx(e, n);
		px(r, Object.keys(t), n);
		for (let [e, i] of Object.entries(t)) if (e === "nestedFields") {
			let t = mx(r[e], n), a = i;
			if (t.length !== a.length) throw Error("Nested child descriptors changed.");
			t.forEach((e, t) => p(e, a[t], `${n}.${t}`));
		} else if (r[e] !== i) throw Error(`${n}.${e}: descriptor changed`);
	}
	let m = mx(r.columns, "columns");
	if (m.length !== f.length) throw Error("Nested selected columns changed.");
	m.forEach((e, t) => p(e, f[t], `columns.${t}`));
	let h = fx(r.page, "page");
	if (px(h, ["number", "size"], "page"), h.number !== Math.floor(t.offset / t.limit) + 1 || h.size !== t.limit) throw Error("Nested result page changed.");
	let g = mx(r.rows, "rows");
	if (g.length > t.limit) throw Error("Nested parent limit exceeded.");
	let _ = 0;
	if (g.forEach((e, n) => {
		let r = fx(e, `rows.${n}`);
		px(r, f.map((e) => e.id), `rows.${n}`), t.select.forEach((e) => {
			if (!Array.isArray(e)) {
				Nd(r[e], c.get(e), `rows.${n}.${e}`);
				return;
			}
			let t = mx(r[s.id], `rows.${n}.${s.id}`);
			if (t.length > 20) throw Error("Nested child limit exceeded.");
			_ += t.length, t.forEach((e, t) => {
				let n = fx(e, `children.${t}`);
				px(n, u, `children.${t}`), u.forEach((e) => Nd(n[e], l.get(e), `children.${t}.${e}`));
			});
		});
	}), _ > 500) throw Error("Nested total child limit exceeded.");
}
//#endregion
//#region src/components/NestedDetailEditor.vue?vue&type=script&setup=true&lang.ts
var gx = { "aria-label": "Nested detail controls" }, _x = [
	"checked",
	"aria-label",
	"onChange"
], vx = { class: "selecto-control" }, yx = ["value"], bx = ["value"], xx = [
	"checked",
	"aria-label",
	"onChange"
], Sx = { "aria-label": "Child column order" }, Cx = [
	"disabled",
	"aria-label",
	"onClick"
], wx = [
	"disabled",
	"aria-label",
	"onClick"
], Tx = { "aria-label": "Nested column order" }, Ex = [
	"disabled",
	"aria-label",
	"onClick"
], Dx = [
	"disabled",
	"aria-label",
	"onClick"
], Ox = { class: "selecto-control" }, kx = [
	"value",
	"aria-label",
	"onChange"
], Ax = ["value"], jx = { class: "selecto-control" }, Mx = [
	"value",
	"aria-label",
	"onChange"
], Nx = ["value"], Px = {
	key: 0,
	class: "selecto-control"
}, Fx = [
	"value",
	"aria-label",
	"onChange"
], Ix = [
	"value",
	"aria-label",
	"onInput"
], Lx = ["aria-label", "onClick"], Rx = ["disabled"], zx = { class: "selecto-control" }, Bx = [
	"value",
	"aria-label",
	"onChange"
], Vx = ["value"], Hx = { class: "selecto-control" }, Ux = [
	"value",
	"aria-label",
	"onChange"
], Wx = ["aria-label", "onClick"], Gx = ["disabled"], Kx = { class: "selecto-control" }, qx = ["value"], Jx = { class: "selecto-control" }, Yx = ["value"], Xx = { class: "selecto-control" }, Zx = ["value"], Qx = /* @__PURE__ */ cr({
	__name: "NestedDetailEditor",
	props: {
		modelValue: {},
		features: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = K(() => n.features.collections[0]), a = K(() => n.modelValue.select.find(Array.isArray) ?? []);
		function o(e) {
			return e.target.value;
		}
		function s(e) {
			return e.target.checked;
		}
		function c(e) {
			return n.features.root_fields.find((t) => t.id === e);
		}
		function l(e) {
			return [...n.features.root_fields, ...i.value.fields].find((t) => t.id === e)?.label ?? e;
		}
		function u(e, t = !0) {
			r("update:modelValue", {
				...n.modelValue,
				...t ? { offset: 0 } : {},
				...e
			});
		}
		function d(e, t) {
			u({ select: t ? [...n.modelValue.select, e] : n.modelValue.select.filter((t) => t !== e) });
		}
		function f(e, t) {
			let r = t ? [...a.value, e] : a.value.filter((t) => t !== e);
			u({ select: n.modelValue.select.map((e) => Array.isArray(e) ? r : e) });
		}
		function p(e, t, n) {
			let r = e.slice(), i = t + n;
			return i >= 0 && i < r.length && ([r[t], r[i]] = [r[i], r[t]]), r;
		}
		function m(e, t) {
			u({ select: p(n.modelValue.select, e, t) }, !1);
		}
		function h(e, t) {
			u({ select: n.modelValue.select.map((n) => Array.isArray(n) ? p(n, e, t) : n) }, !1);
		}
		function g(e) {
			return c(e)?.type === "boolean" || "";
		}
		function _(e, t) {
			u({ filters: n.modelValue.filters.map((n, r) => r === e ? t : n) });
		}
		function v(e, t) {
			let r = n.modelValue.filters[e];
			_(e, {
				id: r.id,
				field: t,
				op: "eq",
				value: g(t)
			});
		}
		function y(e, t) {
			let r = n.modelValue.filters[e], i = {
				id: r.id,
				field: r.field
			};
			_(e, t === "is_null" || t === "is_not_null" ? {
				...i,
				op: t
			} : {
				...i,
				op: t,
				value: "value" in r ? r.value : g(r.field)
			});
		}
		function b(e, t) {
			let r = n.modelValue.filters[e];
			"value" in r && _(e, {
				...r,
				value: t
			});
		}
		function x() {
			let e = n.features.root_fields[0];
			if (!e) return;
			let t = 1;
			for (; n.modelValue.filters.some((e) => e.id === `nested-filter-${t}`);) t++;
			u({ filters: [...n.modelValue.filters, {
				id: `nested-filter-${t}`,
				field: e.id,
				op: "eq",
				value: g(e.id)
			}] });
		}
		function S(e, t) {
			u({ order_by: n.modelValue.order_by.map((n, r) => r === e ? {
				...n,
				...t
			} : n) });
		}
		function C() {
			let e = n.features.root_fields.find((e) => !n.modelValue.order_by.some((t) => t.field === e.id));
			e && u({ order_by: [...n.modelValue.order_by, {
				field: e.id,
				direction: "asc"
			}] });
		}
		return (t, n) => (z(), B("aside", gx, [
			H("fieldset", null, [n[4] ||= H("legend", null, "Parent columns", -1), (z(!0), B(R, null, L(e.features.root_fields, (t) => (z(), B("label", {
				key: t.id,
				class: "selecto-nested-choice"
			}, [H("input", {
				type: "checkbox",
				checked: e.modelValue.select.includes(t.id),
				"aria-label": `Select parent ${t.label}`,
				onChange: (e) => d(t.id, s(e))
			}, null, 40, _x), W(" " + j(t.label), 1)]))), 128))]),
			H("fieldset", null, [
				n[6] ||= H("legend", null, "Child collection", -1),
				H("label", vx, [n[5] ||= H("span", null, "Collection", -1), H("select", {
					value: e.modelValue.collection_id,
					"aria-label": "Nested collection",
					onChange: n[0] ||= (e) => u({ collection_id: o(e) })
				}, [(z(!0), B(R, null, L(e.features.collections, (e) => (z(), B("option", {
					key: e.id,
					value: e.id
				}, j(e.label), 9, bx))), 128))], 40, yx)]),
				(z(!0), B(R, null, L(i.value.fields, (e) => (z(), B("label", {
					key: e.id,
					class: "selecto-nested-choice"
				}, [H("input", {
					type: "checkbox",
					checked: a.value.includes(e.id),
					"aria-label": `Select child ${e.label}`,
					onChange: (t) => f(e.id, s(t))
				}, null, 40, xx), W(" " + j(e.label), 1)]))), 128)),
				H("ol", Sx, [(z(!0), B(R, null, L(a.value, (e, t) => (z(), B("li", { key: e }, [
					W(j(l(e)) + " ", 1),
					H("button", {
						type: "button",
						disabled: t === 0,
						"aria-label": `Move ${l(e)} child earlier`,
						onClick: (e) => h(t, -1)
					}, "↑", 8, Cx),
					H("button", {
						type: "button",
						disabled: t === a.value.length - 1,
						"aria-label": `Move ${l(e)} child later`,
						onClick: (e) => h(t, 1)
					}, "↓", 8, wx)
				]))), 128))])
			]),
			H("fieldset", null, [n[7] ||= H("legend", null, "Parent and collection order", -1), H("ol", Tx, [(z(!0), B(R, null, L(e.modelValue.select, (t, n) => (z(), B("li", { key: Array.isArray(t) ? i.value.id : t }, [
				W(j(Array.isArray(t) ? i.value.label : l(t)) + " ", 1),
				H("button", {
					type: "button",
					disabled: n === 0,
					"aria-label": `Move column ${n + 1} earlier`,
					onClick: (e) => m(n, -1)
				}, "↑", 8, Ex),
				H("button", {
					type: "button",
					disabled: n === e.modelValue.select.length - 1,
					"aria-label": `Move column ${n + 1} later`,
					onClick: (e) => m(n, 1)
				}, "↓", 8, Dx)
			]))), 128))])]),
			H("fieldset", null, [
				n[12] ||= H("legend", null, "Parent filters (AND)", -1),
				(z(!0), B(R, null, L(e.modelValue.filters, (t, r) => (z(), B("div", {
					key: t.id,
					class: "selecto-nested-filter"
				}, [
					H("label", Ox, [n[8] ||= H("span", null, "Field", -1), H("select", {
						value: t.field,
						"aria-label": `Nested filter field ${r + 1}`,
						onChange: (e) => v(r, o(e))
					}, [(z(!0), B(R, null, L(e.features.root_fields, (e) => (z(), B("option", {
						key: e.id,
						value: e.id
					}, j(e.label), 9, Ax))), 128))], 40, kx)]),
					H("label", jx, [n[9] ||= H("span", null, "Operator", -1), H("select", {
						value: t.op,
						"aria-label": `Nested filter operator ${r + 1}`,
						onChange: (e) => y(r, o(e))
					}, [(z(!0), B(R, null, L(c(t.field)?.operators ?? [], (e) => (z(), B("option", {
						key: e,
						value: e
					}, j(e), 9, Nx))), 128))], 40, Mx)]),
					"value" in t ? (z(), B("label", Px, [n[11] ||= H("span", null, "Value", -1), c(t.field)?.type === "boolean" ? (z(), B("select", {
						key: 0,
						value: String(t.value),
						"aria-label": `Nested filter value ${r + 1}`,
						onChange: (e) => b(r, o(e) === "true")
					}, [...n[10] ||= [H("option", { value: "true" }, "true", -1), H("option", { value: "false" }, "false", -1)]], 40, Fx)) : (z(), B("input", {
						key: 1,
						type: "text",
						value: t.value,
						"aria-label": `Nested filter value ${r + 1}`,
						onInput: (e) => b(r, o(e))
					}, null, 40, Ix))])) : G("", !0),
					H("button", {
						type: "button",
						"aria-label": `Remove nested filter ${r + 1}`,
						onClick: (t) => u({ filters: e.modelValue.filters.filter((e, t) => t !== r) })
					}, "Remove filter", 8, Lx)
				]))), 128)),
				H("button", {
					type: "button",
					class: "selecto-button",
					disabled: e.modelValue.filters.length >= 20,
					onClick: x
				}, "Add parent filter", 8, Rx)
			]),
			H("fieldset", null, [
				n[16] ||= H("legend", null, "Parent sort order", -1),
				(z(!0), B(R, null, L(e.modelValue.order_by, (t, r) => (z(), B("div", { key: r }, [
					H("label", zx, [n[13] ||= H("span", null, "Field", -1), H("select", {
						value: t.field,
						"aria-label": `Nested sort field ${r + 1}`,
						onChange: (e) => S(r, { field: o(e) })
					}, [(z(!0), B(R, null, L(e.features.root_fields, (e) => (z(), B("option", {
						key: e.id,
						value: e.id
					}, j(e.label), 9, Vx))), 128))], 40, Bx)]),
					H("label", Hx, [n[15] ||= H("span", null, "Direction", -1), H("select", {
						value: t.direction,
						"aria-label": `Nested sort direction ${r + 1}`,
						onChange: (e) => S(r, { direction: o(e) })
					}, [...n[14] ||= [H("option", { value: "asc" }, "asc", -1), H("option", { value: "desc" }, "desc", -1)]], 40, Ux)]),
					H("button", {
						type: "button",
						"aria-label": `Remove nested sort ${r + 1}`,
						onClick: (t) => u({ order_by: e.modelValue.order_by.filter((e, t) => t !== r) })
					}, "Remove sort", 8, Wx)
				]))), 128)),
				H("button", {
					type: "button",
					class: "selecto-button",
					disabled: e.modelValue.order_by.length >= 10,
					onClick: C
				}, "Add parent sort", 8, Gx)
			]),
			H("div", null, [
				H("label", Kx, [n[17] ||= H("span", null, "Limit", -1), H("input", {
					type: "number",
					min: "1",
					max: "25",
					value: e.modelValue.limit,
					"aria-label": "Nested limit",
					onInput: n[1] ||= (e) => u({ limit: Number(o(e)) }, !0)
				}, null, 40, qx)]),
				H("label", Jx, [n[18] ||= H("span", null, "Offset", -1), H("input", {
					type: "number",
					min: "0",
					max: "100000",
					value: e.modelValue.offset,
					"aria-label": "Nested offset",
					onInput: n[2] ||= (e) => u({ offset: Number(o(e)) }, !1)
				}, null, 40, Yx)]),
				H("label", Xx, [n[20] ||= H("span", null, "Row format", -1), H("select", {
					value: e.modelValue.row_format,
					"aria-label": "Nested row format",
					onChange: n[3] ||= (e) => u({ row_format: o(e) }, !1)
				}, [...n[19] ||= [H("option", { value: "arrays" }, "arrays", -1), H("option", { value: "objects" }, "objects", -1)]], 40, Zx)]),
				n[21] ||= H("p", null, "UTC · en-US", -1)
			])
		]));
	}
}), $x = {
	class: "selecto-root-workspace selecto-nested-workspace",
	"aria-label": "Nested detail workspace"
}, eS = { class: "selecto-root-workspace__actions" }, tS = ["href"], nS = ["href"], rS = ["data-selecto-refusal-reason", "data-selecto-refusal-family"], iS = ["data-selecto-refusal-reason", "data-selecto-refusal-family"], aS = {
	key: 2,
	"data-selecto-refusal-reason": "nested-unavailable",
	"data-selecto-refusal-family": "nested-unavailable"
}, oS = { class: "selecto-root-workspace__body" }, sS = { class: "selecto-root-run" }, cS = { role: "status" }, lS = {
	key: 0,
	"aria-label": "Nested results pagination",
	class: "selecto-root-pagination"
}, uS = ["disabled"], dS = ["disabled"], fS = {
	open: "",
	class: "selecto-root-state"
}, pS = { class: "selecto-control" }, mS = ["value"], hS = /* @__PURE__ */ cr({
	__name: "NestedDetailExplorer",
	props: {
		adapter: {},
		domainId: {},
		context: {},
		initialStateRaw: {},
		initialStateError: {},
		initialStateRefusal: {},
		consolePath: {},
		urlState: {}
	},
	setup(e, { expose: t }) {
		let n = e, r = /* @__PURE__ */ F(n.context), i = /* @__PURE__ */ F(null), a = /* @__PURE__ */ F(n.initialStateRaw ?? ""), o = /* @__PURE__ */ F(n.initialStateRaw !== null && n.initialStateRaw !== void 0), s = /* @__PURE__ */ F(o.value || !!n.initialStateError), c = /* @__PURE__ */ F(n.initialStateError ?? null), l = /* @__PURE__ */ F(n.initialStateRefusal ?? null), u = /* @__PURE__ */ F(c.value), d = /* @__PURE__ */ F(l.value), f = /* @__PURE__ */ F(null), p = /* @__PURE__ */ F(null), m = /* @__PURE__ */ Zt(null), h = /* @__PURE__ */ F(!1), g = 0, _ = null, v = !1;
		function y() {
			return {
				format: "selecto.nested-detail-state",
				format_version: 1,
				intent: i.value
			};
		}
		let b = K(() => i.value && !s.value ? ib(n.consolePath, y()) : null), x = K(() => {
			if (!i.value || s.value || typeof location > "u") return null;
			try {
				let e = new URL(location.href);
				return e.searchParams.delete(Rl), e.searchParams.delete(zl), e.searchParams.set(eb, hp(y())), e.toString();
			} catch {
				return null;
			}
		});
		function S(e) {
			return e instanceof Error ? e.message : String(e);
		}
		function C(e, t = "") {
			u.value = t + S(e), d.value = Au(e);
		}
		function w() {
			u.value = null, d.value = null;
		}
		function ee() {
			p.value = null, f.value = null;
		}
		function te() {
			let e = Error(c.value);
			return l.value ? ju(e, l.value.reason) : e;
		}
		function T() {
			_?.abort(), _ = null, g++, h.value = !1;
		}
		function ne() {
			a.value = JSON.stringify(y(), null, 2), o.value = !1;
		}
		function re(e) {
			T(), i.value = e, s.value = !1, c.value = null, l.value = null, w(), ee(), m.value = null, ne();
		}
		function ie(e) {
			T(), a.value = e.target.value, o.value = !0, s.value = !0, m.value = null, w();
		}
		function ae(e) {
			let t = up(e.features);
			dp(t, e), r.value = e, i.value = t, s.value = !1, c.value = null, l.value = null, w(), ee(), m.value = null, ne();
		}
		async function oe(e, t) {
			if (!n.adapter.getNestedDetailContext) throw ju(/* @__PURE__ */ Error("Nested detail is unavailable for this publication."), "nested-unavailable");
			let r = await n.adapter.getNestedDetailContext(e, { signal: t });
			if (r.features.domain.id !== e) throw ju(/* @__PURE__ */ Error("Nested discovery returned a different domain."), "nested-unavailable");
			return r;
		}
		async function se() {
			T();
			let e = g, t = new AbortController();
			_ = t;
			try {
				let r = await oe(n.domainId, t.signal);
				e === g && ae(r);
			} catch (t) {
				e === g && C(t);
			} finally {
				_ === t && (_ = null);
			}
		}
		async function E() {
			T(), s.value = !0, m.value = null, w();
			let e = g, t = new AbortController();
			_ = t;
			try {
				if (c.value) throw te();
				let n = gp(a.value);
				i.value = n.intent;
				let l = await oe(n.intent.binding.domain_id, t.signal);
				return e === g && (dp(n.intent, l, { origin: "state" }), r.value = l, s.value = !1, o.value = !1, a.value.trimStart().startsWith("{") || ne(), !0);
			} catch (t) {
				return e === g && C(t, "Unresolved saved state: "), !1;
			} finally {
				_ === t && (_ = null);
			}
		}
		async function D() {
			if (w(), ee(), (o.value || s.value) && !await E()) return;
			if (!i.value || s.value) {
				u.value = "Import a valid nested state or start a new nested query.";
				return;
			}
			_?.abort();
			let e = new AbortController();
			_ = e;
			let t = ++g;
			h.value = !0, m.value = null;
			let a = JSON.parse(JSON.stringify(i.value));
			try {
				let i = await oe(a.binding.domain_id, e.signal);
				if (t !== g) return;
				if (dp(a, i), !n.adapter.executeNestedDetailIntent) throw ju(/* @__PURE__ */ Error("Nested detail execution is unavailable."), "nested-unavailable");
				let o = await n.adapter.executeNestedDetailIntent(a, { signal: e.signal });
				if (t !== g) return;
				hx(o, a, i), r.value = i, m.value = o;
				try {
					O(!0);
				} catch (e) {
					p.value = `Query completed; state could not be saved: ${S(e)}`, f.value = Au(e);
				}
			} catch (e) {
				t === g && !(e instanceof Error && e.name === "AbortError") && C(e);
			} finally {
				t === g && (h.value = !1, _ === e && (_ = null));
			}
		}
		function O(e) {
			if (n.urlState === "disabled" || !i.value || typeof history > "u") return;
			let t = hp(y()), r = new URL(location.href);
			r.searchParams.delete(Rl), r.searchParams.delete(zl), r.searchParams.delete(eb), n.urlState === "shareable" && r.searchParams.set(eb, t);
			let a = {
				...history.state && typeof history.state == "object" ? history.state : {},
				selectoRoot: !1,
				selectoNested: !0,
				nestedStateRaw: JSON.stringify(y())
			};
			delete a.rootStateRaw, delete a.rootExecuted, e ? history.pushState(a, "", r) : history.replaceState(a, "", r);
		}
		async function k() {
			if (w(), !((o.value || s.value) && !await E())) {
				if (!i.value) {
					u.value = "No nested state to save.";
					return;
				}
				try {
					O(!1);
				} catch (e) {
					C(e);
				}
			}
		}
		async function ce() {
			i.value && (re({
				...i.value,
				offset: Math.max(0, i.value.offset - i.value.limit)
			}), await D());
		}
		async function le() {
			i.value && m.value?.metadata.canonical.hasMore && (re({
				...i.value,
				offset: i.value.offset + i.value.limit
			}), await D());
		}
		async function ue(e) {
			if (e.state?.selectoNested !== !0 || typeof e.state.nestedStateRaw != "string") return;
			let t = nb(e.state);
			T(), a.value = t.raw, o.value = !0, c.value = t.error, l.value = t.refusal ?? null, await E();
		}
		async function de(e, t = null, n = null) {
			return T(), a.value = e, o.value = !0, c.value = t, l.value = n, E();
		}
		t({ restoreState: de }), Hn(() => n.context, (e) => {
			if (!v) {
				if (r.value = e, o.value || c.value) v = !0, E();
				else if (e) {
					v = !0;
					try {
						ae(e);
					} catch (e) {
						s.value = !0, C(e);
					}
				}
			}
		}, { immediate: !0 });
		function fe() {
			n.urlState !== "disabled" && window.addEventListener("popstate", ue);
		}
		return Or(fe), yr(fe), br(() => {
			T(), window.removeEventListener("popstate", ue);
		}), jr(() => {
			T(), window.removeEventListener("popstate", ue);
		}), (t, n) => (z(), B("section", $x, [
			H("div", eS, [
				H("button", {
					type: "button",
					class: "selecto-button",
					onClick: se
				}, "New nested query"),
				e.urlState === "disabled" ? G("", !0) : (z(), B("button", {
					key: 0,
					type: "button",
					class: "selecto-button",
					onClick: k
				}, j(e.urlState === "private" ? "Save private state" : "Update permalink"), 1)),
				e.urlState === "shareable" && x.value ? (z(), B("a", {
					key: 1,
					class: "selecto-button",
					href: x.value
				}, "Permalink", 8, tS)) : G("", !0),
				e.urlState === "shareable" && b.value ? (z(), B("a", {
					key: 2,
					class: "selecto-button",
					href: b.value,
					target: "_blank",
					rel: "noopener",
					"data-selecto-api-console": ""
				}, "API", 8, nS)) : G("", !0)
			]),
			u.value ? (z(), B("div", {
				key: 0,
				role: "alert",
				class: "selecto-alert",
				"data-selecto-refusal-reason": d.value?.reason,
				"data-selecto-refusal-family": d.value?.family
			}, j(u.value), 9, rS)) : G("", !0),
			p.value ? (z(), B("p", {
				key: 1,
				role: "status",
				"data-selecto-refusal-reason": f.value?.reason,
				"data-selecto-refusal-family": f.value?.family
			}, j(p.value), 9, iS)) : G("", !0),
			r.value ? G("", !0) : (z(), B("p", aS, "Nested detail is unavailable for this publication.")),
			H("div", oS, [i.value && r.value ? (z(), V(Qx, {
				key: 0,
				"model-value": i.value,
				features: r.value.features,
				"onUpdate:modelValue": re
			}, null, 8, ["model-value", "features"])) : G("", !0), H("main", null, [
				H("div", sS, [
					H("button", {
						type: "button",
						class: "selecto-button selecto-button--primary",
						onClick: D
					}, "Run query"),
					h.value ? (z(), B("button", {
						key: 0,
						type: "button",
						class: "selecto-button",
						onClick: T
					}, "Cancel")) : G("", !0),
					H("span", cS, j(h.value ? "Running…" : ""), 1)
				]),
				U(gv, {
					response: m.value,
					"nested-detail-response": m.value,
					"active-view": "detail",
					"chart-type": "bar",
					loading: h.value
				}, null, 8, [
					"response",
					"nested-detail-response",
					"loading"
				]),
				m.value && i.value ? (z(), B("nav", lS, [
					H("button", {
						type: "button",
						class: "selecto-button",
						disabled: i.value.offset === 0 || h.value,
						onClick: ce
					}, "Previous", 8, uS),
					H("span", null, j(m.value.metadata.canonical.hasMore ? "More rows available" : "No more rows"), 1),
					H("button", {
						type: "button",
						class: "selecto-button",
						disabled: !m.value.metadata.canonical.hasMore || h.value || i.value.offset + i.value.limit > 1e5,
						onClick: le
					}, "Next", 8, dS)
				])) : G("", !0)
			])]),
			H("details", fS, [
				n[1] ||= H("summary", null, "Nested state", -1),
				H("label", pS, [n[0] ||= H("span", null, "Nested state JSON", -1), H("textarea", {
					value: a.value,
					"aria-label": "Nested state JSON",
					rows: "10",
					spellcheck: "false",
					onInput: ie
				}, null, 40, mS)]),
				H("button", {
					type: "button",
					class: "selecto-button",
					onClick: E
				}, "Import state")
			])
		]));
	}
});
//#endregion
//#region src/composables/useDragReorder.ts
function gS(e) {
	let t = /* @__PURE__ */ F(null);
	function n(e, n) {
		t.value = e, n.dataTransfer && (n.dataTransfer.effectAllowed = "move", n.dataTransfer.setData("text/plain", String(e)));
	}
	function r(e) {
		t.value !== null && (e.preventDefault(), e.dataTransfer && (e.dataTransfer.dropEffect = "move"));
	}
	function i(n, r) {
		let i = t.value;
		if (t.value = null, i === null) return;
		r.preventDefault();
		let a = (r.currentTarget instanceof HTMLElement ? r.currentTarget : null)?.getBoundingClientRect(), o = _S(i, n, a !== void 0 && a.height > 0 && r.clientY > a.top + a.height / 2);
		o !== i && e(i, o);
	}
	function a() {
		t.value = null;
	}
	return {
		draggingIndex: t,
		dragStart: n,
		dragOver: r,
		drop: i,
		dragEnd: a
	};
}
function _S(e, t, n) {
	let r = n ? t + 1 : t;
	return e < r && --r, r;
}
function vS(e, t, n) {
	let r = [...e], [i] = r.splice(t, 1);
	return i === void 0 || r.splice(Math.max(0, Math.min(n, r.length)), 0, i), r;
}
//#endregion
//#region src/components/PickerLayout.vue?vue&type=script&setup=true&lang.ts
var yS = [
	"role",
	"aria-modal",
	"aria-label"
], bS = { class: "selecto-picker-heading" }, xS = ["aria-label"], SS = ["aria-label", "placeholder"], CS = { class: "selecto-picker-list" }, wS = [
	"data-section",
	"open",
	"onToggle"
], TS = { class: "selecto-picker-group-items" }, ES = [
	"aria-label",
	"aria-disabled",
	"title",
	"onClick"
], DS = {
	key: 0,
	class: "selecto-picker-relationship"
}, OS = {
	key: 0,
	class: "selecto-picker-empty"
}, kS = ["aria-label"], AS = { class: "selecto-picker-heading" }, jS = ["aria-expanded", "aria-label"], MS = "(max-width: 620px)", NS = /* @__PURE__ */ cr({
	__name: "PickerLayout",
	props: {
		items: {},
		searchLabel: {},
		noun: { default: "fields" },
		setLabel: { default: void 0 },
		setCount: {},
		repeatable: {
			type: Boolean,
			default: !1
		},
		rootLabel: { default: "Main record" },
		noMatchLabel: { default: "No matching fields" },
		allSetLabel: { default: "Every available field is set" }
	},
	emits: ["choose"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = eg(), o = (e, t) => a.value(e, t), s = /* @__PURE__ */ F(null), c = /* @__PURE__ */ F(null), l = /* @__PURE__ */ F(null), u = /* @__PURE__ */ F(null), d = /* @__PURE__ */ F(""), f = /* @__PURE__ */ F(!1), p = /* @__PURE__ */ F(!1), m = K(() => f.value && p.value), h = /* @__PURE__ */ Rt({}), g = null, _ = K(() => d.value.trim().toLocaleLowerCase()), v = K(() => r.items.filter((e) => !e.field?.pickerHidden || e.picked)), y = K(() => hh(v.value, r.rootLabel)), b = K(() => {
			let e = _.value;
			return e ? y.value.flatMap((t) => {
				if (t.label.toLocaleLowerCase().includes(e)) return [t];
				let n = t.items.filter((t) => `${t.label} ${t.detail} ${t.id} ${t.searchText ?? ""}`.toLocaleLowerCase().includes(e));
				return n.length > 0 ? [{
					...t,
					items: n
				}] : [];
			}) : y.value;
		}), x = K(() => b.value.reduce((e, t) => e + t.items.length, 0));
		function S(e) {
			return h[e] ?? e === "";
		}
		function C(e, t) {
			h[e] = t.target.open;
		}
		Hn(_, (e, t) => {
			e && !t && (g = Object.fromEntries(y.value.map((e) => [e.key, S(e.key)]))), e ? b.value.forEach((e) => {
				h[e.key] = !0;
			}) : g &&= (Object.assign(h, g), null);
		});
		function w(e) {
			e.picked && !r.repeatable || i("choose", e.id);
		}
		async function ee() {
			f.value ? T(!1) : await te();
		}
		async function te() {
			f.value = !0, await Sn(), u.value?.focus();
		}
		function T(e) {
			if (!f.value) return;
			let t = c.value?.contains(document.activeElement) ?? !1;
			f.value = !1, (e || t) && l.value && getComputedStyle(l.value).display !== "none" && l.value.focus();
		}
		function ne(e) {
			f.value && (e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), T(!0)) : m.value && c.value && sc(c.value, e));
		}
		function re(e) {
			f.value && s.value && e.target instanceof Node && !s.value.contains(e.target) && T(!1);
		}
		let ie = null;
		function ae() {
			p.value = ie?.matches ?? !1, T(!1);
		}
		return Or(() => {
			ie = typeof globalThis.matchMedia == "function" ? globalThis.matchMedia(MS) : null, p.value = ie?.matches ?? !1, ie?.addEventListener?.("change", ae), document.addEventListener("click", re);
		}), jr(() => {
			ie?.removeEventListener?.("change", ae), document.removeEventListener("click", re);
		}), t({
			openAvailable: te,
			closeAvailable: T
		}), (t, n) => (z(), B("div", {
			ref_key: "root",
			ref: s,
			class: A(["selecto-list-picker", { "is-available-open": f.value }])
		}, [H("div", {
			ref_key: "sheet",
			ref: c,
			class: "selecto-picker-pane selecto-picker-available-pane",
			role: m.value ? "dialog" : void 0,
			"aria-modal": m.value ? "true" : void 0,
			"aria-label": m.value ? `Available ${e.noun}` : void 0,
			onKeydown: ne
		}, [
			H("div", bS, [
				H("span", null, j(o("picker.available")), 1),
				H("button", {
					class: "selecto-picker-available-close",
					type: "button",
					"aria-label": `Close available ${e.noun}`,
					onClick: n[0] ||= (e) => T(!0)
				}, j(o("picker.close")), 9, xS),
				H("span", null, j(x.value), 1)
			]),
			Fn(H("input", {
				ref_key: "searchInput",
				ref: u,
				"onUpdate:modelValue": n[1] ||= (e) => d.value = e,
				class: "selecto-picker-filter",
				type: "search",
				"aria-label": e.searchLabel,
				placeholder: e.searchLabel
			}, null, 8, SS), [[Go, d.value]]),
			H("div", CS, [(z(!0), B(R, null, L(b.value, (t) => (z(), B("details", {
				key: t.key,
				class: "selecto-picker-group",
				"data-section": t.key || "root",
				open: S(t.key),
				onToggle: (e) => C(t.key, e)
			}, [H("summary", null, [W(j(t.label), 1), H("small", null, j(t.items.length), 1)]), H("div", TS, [(z(!0), B(R, null, L(t.items, (n) => (z(), B("button", {
				key: n.id,
				class: A(["selecto-picker-choice", I(bh)(n.toneKey ?? n.sectionFieldId, n.picked === !0)]),
				type: "button",
				"aria-label": n.ariaLabel,
				"aria-disabled": n.picked && !e.repeatable ? "true" : void 0,
				title: typeof n.field?.metadata?.description == "string" ? n.field.metadata.description : n.picked && !e.repeatable ? I(em) : void 0,
				onClick: (e) => w(n)
			}, [H("span", null, [
				H("strong", null, j(t.key ? I(vh)(n.label, t.label) : n.label), 1),
				H("small", null, j(n.detail), 1),
				n.badge ? (z(), B("em", DS, j(n.badge), 1)) : G("", !0)
			]), n.picked && !e.repeatable ? (z(), V(I(Vm), {
				key: 0,
				"aria-hidden": "true"
			})) : (z(), V(I(Qm), {
				key: 1,
				"aria-hidden": "true"
			}))], 10, ES))), 128))])], 40, wS))), 128)), b.value.length === 0 ? (z(), B("div", OS, j(d.value.trim() ? e.noMatchLabel : e.allSetLabel), 1)) : G("", !0)])
		], 40, yS), H("div", {
			class: "selecto-picker-pane selecto-picker-set-pane",
			"aria-label": e.setLabel
		}, [H("div", AS, [
			H("span", null, j(o("picker.set")), 1),
			H("button", {
				ref_key: "toggle",
				ref: l,
				class: "selecto-picker-available-toggle",
				type: "button",
				"aria-expanded": f.value ? "true" : "false",
				"aria-label": `Show available ${e.noun}`,
				onClick: ee
			}, j(o("picker.available")), 9, jS),
			H("span", null, j(e.setCount), 1)
		]), Ur(t.$slots, "default")], 8, kS)], 2));
	}
}), PS = {
	class: "selecto-panel selecto-selection-picker selecto-aggregate-picker",
	"aria-label": "Aggregate picker"
}, FS = { class: "selecto-panel__header" }, IS = { class: "selecto-picker-list selecto-picker-set" }, LS = ["onDragstart", "onDrop"], RS = ["aria-label", "onKeydown"], zS = { class: "selecto-picker-set-label" }, BS = { class: "selecto-picker-controls" }, VS = [
	"disabled",
	"aria-label",
	"onClick"
], HS = [
	"disabled",
	"aria-label",
	"onClick"
], US = ["aria-label", "onClick"], WS = { class: "selecto-selection-config" }, GS = { class: "selecto-selection-config__grid" }, KS = [
	"value",
	"aria-label",
	"onChange"
], qS = ["value"], JS = [
	"value",
	"aria-label",
	"onInput"
], YS = { key: 0 }, XS = [
	"value",
	"aria-label",
	"onChange"
], ZS = ["value"], QS = { key: 1 }, $S = [
	"value",
	"aria-label",
	"onChange"
], eC = {
	key: 0,
	value: "zero"
}, tC = {
	key: 1,
	value: "auto"
}, nC = [
	"value",
	"aria-label",
	"onChange"
], rC = [
	"value",
	"aria-label",
	"onChange"
], iC = [
	"value",
	"aria-label",
	"onChange"
], aC = { class: "selecto-series-color" }, oC = [
	"value",
	"disabled",
	"aria-label",
	"onInput"
], sC = { class: "selecto-selection-config__checkbox" }, cC = ["checked", "onChange"], lC = [
	"value",
	"aria-label",
	"onChange"
], uC = ["value"], dC = { key: 0 }, fC = [
	"value",
	"aria-label",
	"onChange"
], pC = {
	key: 3,
	class: "selecto-selection-config__wide"
}, mC = [
	"value",
	"aria-label",
	"onInput"
], hC = {
	key: 0,
	class: "selecto-picker-empty"
}, gC = /* @__PURE__ */ cr({
	__name: "AggregatePicker",
	props: {
		fields: {},
		modelValue: {},
		title: {},
		features: {},
		allowNullZero: { type: Boolean },
		graphMeasures: {},
		transformCatalog: {}
	},
	emits: ["update:modelValue", "update:graphMeasures"],
	setup(e, { emit: t }) {
		let n = e, r = K(() => n.features?.includes("null_handling_auto") === !0), i = t, a = gS((e, t) => s(e, t)), o = () => n.modelValue.map((e, t) => t);
		function s(e, t) {
			let r = vS(o(), e, t);
			i("update:modelValue", r.map((e) => n.modelValue[e]), r);
		}
		let c = K(() => n.fields.map((e) => ({
			...e,
			preset: e.metadata?.aggregatePreset
		}))), l = K(() => c.value.map((e) => {
			let t = e.preset?.field ?? e.id, r = n.modelValue.some((t) => e.preset ? t.field === e.preset.field && t.function === e.preset.function : t.field === e.id);
			return {
				id: e.id,
				label: e.label,
				detail: e.preset ? `Curated · ${re(e.preset.function)}` : `${e.id} · ${e.type}`,
				ariaLabel: `Add ${e.label}`,
				sectionFieldId: t,
				toneKey: t,
				field: e,
				picked: r,
				searchText: e.type
			};
		}));
		function u(e) {
			let t = c.value.find((t) => t.id === e);
			t && h(t);
		}
		let d = K(() => n.fields.filter((e) => !e.metadata?.aggregatePreset)), f = (e) => d.value.find((t) => t.id === e) ?? c.value.find((t) => t.preset?.field === e), p = (e) => {
			let t = d.value.find((t) => t.id === e);
			return t ? t.label : n.fields.find((t) => t.metadata?.aggregatePreset && t.metadata.aggregatePreset.field === e)?.metadata?.sourceLabel ?? e;
		};
		function m(e, t = -1) {
			let r = e, i = 2;
			for (; n.modelValue.some((e, n) => n !== t && e.alias === r);) r = `${e}_${i++}`;
			return r;
		}
		function h(e) {
			if (e.preset) {
				i("update:modelValue", [...n.modelValue, {
					field: e.preset.field,
					function: e.preset.function,
					alias: m(e.preset.alias ?? e.preset.label),
					...e.preset.function === "sum" && r.value ? { ignoreNulls: "auto" } : {}
				}], [...o(), null]);
				return;
			}
			let t = e.aggregateFunctions?.[0] ?? "count", a = t === "sum" && r.value ? { ignoreNulls: "auto" } : {};
			i("update:modelValue", [...n.modelValue, {
				field: e.id,
				function: t,
				alias: m(ie(t, e.id)),
				...a
			}], [...o(), null]);
		}
		function g(e, t) {
			i("update:modelValue", n.modelValue.map((n, r) => r === e ? ee({
				...n,
				...t
			}) : n), o());
		}
		function _(e, t) {
			let i = t.target.value, a = n.modelValue[e].field;
			g(e, {
				function: i,
				alias: m(ie(i, a), e),
				format: void 0,
				ignoreNulls: i === "sum" && r.value ? "auto" : void 0,
				bucketRanges: void 0
			});
		}
		function v(e, t) {
			g(e, { alias: t.target.value.trim() || void 0 });
		}
		function y(e, t) {
			let n = t.target.value;
			g(e, { format: n || void 0 });
		}
		function b(e) {
			return e.ignoreNulls === "auto" ? "auto" : e.ignoreNulls ? "zero" : "sql";
		}
		function x(e, t) {
			let n = t.target.value;
			g(e, { ignoreNulls: n === "auto" ? "auto" : n === "zero" || void 0 });
		}
		function S(e, t) {
			let n = t.target.value;
			g(e, { bucketRanges: n || void 0 });
		}
		function C(e) {
			let t = o().filter((t) => t !== e);
			i("update:modelValue", t.map((e) => n.modelValue[e]), t);
		}
		function w(e, t) {
			let r = e + t;
			r < 0 || r >= n.modelValue.length || s(e, r);
		}
		function ee(e) {
			return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0 && e !== ""));
		}
		function te(e) {
			let t = f(e.field)?.aggregateFunctions ?? [];
			return [.../* @__PURE__ */ new Set([e.function, ...t.length > 0 ? t : ["count"]])];
		}
		function T(e) {
			let t = f(e.field);
			return t ? Ml(ne(e.function, t.type)) : [];
		}
		function ne(e, t) {
			return [
				"count",
				"count_distinct",
				"true_count",
				"false_count",
				"buckets",
				"age_buckets"
			].includes(e) ? "integer" : e === "avg" || e === "true_percentage" ? "decimal" : t;
		}
		function re(e) {
			return {
				count: "Count",
				count_distinct: "Count distinct",
				sum: "Sum",
				avg: "Average",
				min: "Minimum",
				max: "Maximum",
				true_count: "True count",
				false_count: "False count",
				true_percentage: "True percentage",
				buckets: "Buckets",
				age_buckets: "Age buckets"
			}[e];
		}
		function ie(e, t) {
			return `${e}_${t.split(".").at(-1) ?? t}`.replace(/[^A-Za-z0-9_]+/g, "_").toLowerCase();
		}
		function ae(e, t, n) {
			let r = e + t, i = n.currentTarget.closest(".selecto-picker-set");
			w(e, t), i && Sn(() => {
				let e = i.querySelectorAll(".selecto-picker-grip");
				e[Math.max(0, Math.min(r, e.length - 1))]?.focus();
			});
		}
		function oe(e) {
			return n.graphMeasures?.[e] ?? {};
		}
		function se(e) {
			return e.alias || p(e.field) || e.field;
		}
		function E(e) {
			return e.target.value;
		}
		function D(e) {
			let t = E(e).trim().toLowerCase();
			return /^[a-z][a-z0-9_]{0,31}$/u.test(t) ? t : void 0;
		}
		function O(e) {
			return sy(e, f(e.field), n.transformCatalog ?? []);
		}
		function k(e, t) {
			let r = ry(n.graphMeasures ?? [], n.modelValue.length);
			r[e] = {
				...r[e],
				...t
			}, i("update:graphMeasures", r);
		}
		function ce(e, t, n) {
			let r = O(t).find((e) => e.id === n);
			k(e, { transform: r ? cy(r) : void 0 });
		}
		return (t, n) => (z(), B("section", PS, [H("div", FS, [H("h2", null, j(e.title), 1), H("span", null, j(e.modelValue.length), 1)]), U(NS, {
			items: l.value,
			"search-label": "Filter available aggregate fields",
			noun: "measures",
			"set-label": "Set measures",
			"set-count": e.modelValue.length,
			repeatable: "",
			"no-match-label": "No matching measures",
			"all-set-label": "No measures are available",
			onChoose: u
		}, {
			default: Pn(() => [n[20] ||= H("p", { class: "selecto-picker-hint" }, "Choose domain columns or curated presets, then configure functions, labels, formats, and buckets. Drag or use arrows to reorder.", -1), H("div", IS, [(z(!0), B(R, null, L(e.modelValue, (t, i) => (z(), B("article", {
				key: `${t.field}:${i}`,
				class: A(["selecto-picker-set-item", [I(bh)(t.field, !0), { "is-dragging": I(a).draggingIndex.value === i }]]),
				draggable: "true",
				onDragstart: (e) => I(a).dragStart(i, e),
				onDragover: n[0] ||= (e) => I(a).dragOver(e),
				onDrop: (e) => I(a).drop(i, e),
				onDragend: n[1] ||= (e) => I(a).dragEnd()
			}, [
				H("button", {
					class: "selecto-picker-grip",
					type: "button",
					title: "Drag to reorder",
					"aria-label": `Drag ${t.alias || p(t.field)} to reorder`,
					onKeydown: [os(is((e) => ae(i, -1, e), ["prevent"]), ["up"]), os(is((e) => ae(i, 1, e), ["prevent"]), ["down"])]
				}, "⠿", 40, RS),
				H("span", zS, [H("strong", null, j(t.alias || p(t.field)), 1), H("small", null, j(re(t.function)) + " · " + j(p(t.field)), 1)]),
				H("span", BS, [
					H("button", {
						type: "button",
						disabled: i === 0,
						"aria-label": `Move ${p(t.field)} up`,
						onClick: (e) => w(i, -1)
					}, "↑", 8, VS),
					H("button", {
						type: "button",
						disabled: i === e.modelValue.length - 1,
						"aria-label": `Move ${p(t.field)} down`,
						onClick: (e) => w(i, 1)
					}, "↓", 8, HS),
					H("button", {
						type: "button",
						"aria-label": `Remove ${p(t.field)}`,
						onClick: (e) => C(i)
					}, "×", 8, US)
				]),
				H("details", WS, [n[19] ||= H("summary", null, "Configure", -1), H("div", GS, [
					H("label", null, [n[2] ||= H("span", null, "Function", -1), H("select", {
						value: t.function,
						"aria-label": `Aggregate function for ${p(t.field)}`,
						onChange: (e) => _(i, e)
					}, [(z(!0), B(R, null, L(te(t), (e) => (z(), B("option", {
						key: e,
						value: e
					}, j(re(e)), 9, qS))), 128))], 40, KS)]),
					H("label", null, [n[3] ||= H("span", null, "Measure label", -1), H("input", {
						value: t.alias ?? "",
						"aria-label": `Measure label for ${p(t.field)}`,
						maxlength: "80",
						placeholder: "Generated label",
						onInput: (e) => v(i, e)
					}, null, 40, JS)]),
					T(t).length > 0 ? (z(), B("label", YS, [n[5] ||= H("span", null, "Format", -1), H("select", {
						value: t.format ?? "",
						"aria-label": `Aggregate format for ${p(t.field)}`,
						onChange: (e) => y(i, e)
					}, [n[4] ||= H("option", { value: "" }, "Default", -1), (z(!0), B(R, null, L(T(t), (e) => (z(), B("option", {
						key: e.value,
						value: e.value
					}, j(e.label), 9, ZS))), 128))], 40, XS)])) : G("", !0),
					t.function === "sum" ? (z(), B("label", QS, [n[7] ||= H("span", null, "NULL handling", -1), H("select", {
						value: b(t),
						"aria-label": `NULL handling for ${p(t.field)}`,
						onChange: (e) => x(i, e)
					}, [
						n[6] ||= H("option", { value: "sql" }, "Keep SQL SUM behavior", -1),
						e.allowNullZero === !1 ? G("", !0) : (z(), B("option", eC, "Always treat NULL as 0")),
						r.value ? (z(), B("option", tC, "Automatic for view")) : G("", !0)
					], 40, $S)])) : G("", !0),
					e.graphMeasures ? (z(), B(R, { key: 2 }, [
						H("label", null, [n[9] ||= H("span", null, "Series style", -1), H("select", {
							value: oe(i).chartType ?? "auto",
							"aria-label": `Series style for ${se(t)}`,
							onChange: (e) => k(i, { chartType: E(e) })
						}, [...n[8] ||= [
							H("option", { value: "auto" }, "Use chart default", -1),
							H("option", { value: "bar" }, "Bar", -1),
							H("option", { value: "line" }, "Line", -1),
							H("option", { value: "area" }, "Area", -1)
						]], 40, nC)]),
						H("label", null, [n[11] ||= H("span", null, "Y axis", -1), H("select", {
							value: oe(i).axis ?? "auto",
							"aria-label": `Y axis for ${se(t)}`,
							onChange: (e) => k(i, { axis: E(e) })
						}, [...n[10] ||= [
							H("option", { value: "auto" }, "Automatic", -1),
							H("option", { value: "left" }, "Left", -1),
							H("option", { value: "right" }, "Right", -1)
						]], 40, rC)]),
						H("label", null, [n[12] ||= H("span", null, "Stack group", -1), H("input", {
							value: oe(i).stack ?? "",
							maxlength: "32",
							pattern: "[a-z][a-z0-9_]*",
							placeholder: "e.g. expenses",
							"aria-label": `Stack group for ${se(t)}`,
							onChange: (e) => k(i, { stack: D(e) })
						}, null, 40, iC)]),
						H("div", aC, [
							n[14] ||= H("span", null, "Series color", -1),
							H("input", {
								type: "color",
								value: oe(i).color ?? "#55d6be",
								disabled: !oe(i).color,
								"aria-label": `Color for ${se(t)}`,
								onInput: (e) => k(i, { color: E(e) })
							}, null, 40, oC),
							H("label", sC, [H("input", {
								type: "checkbox",
								checked: !oe(i).color,
								onChange: (e) => k(i, { color: e.target.checked ? void 0 : "#55d6be" })
							}, null, 40, cC), n[13] ||= H("span", null, "Automatic contrasting color", -1)])
						]),
						H("label", null, [n[16] ||= H("span", null, "Transform", -1), H("select", {
							value: oe(i).transform?.type ?? "",
							"aria-label": `Analytical transform for ${se(t)}`,
							onChange: (e) => ce(i, t, E(e))
						}, [n[15] ||= H("option", { value: "" }, "None", -1), (z(!0), B(R, null, L(O(t), (e) => (z(), B("option", {
							key: e.id,
							value: e.id
						}, j(e.label), 9, uC))), 128))], 40, lC)]),
						oe(i).transform?.type === "moving_average" ? (z(), B("label", dC, [n[17] ||= H("span", null, "Moving window", -1), H("input", {
							type: "number",
							min: "2",
							max: "365",
							value: oe(i).transform.window ?? 3,
							"aria-label": `Moving-average window for ${se(t)}`,
							onChange: (e) => k(i, { transform: {
								...oe(i).transform,
								window: Number(E(e))
							} })
						}, null, 40, fC)])) : G("", !0)
					], 64)) : G("", !0),
					["buckets", "age_buckets"].includes(t.function) ? (z(), B("label", pC, [n[18] ||= H("span", null, "Bucket ranges", -1), H("input", {
						value: t.bucketRanges ?? "",
						"aria-label": `Bucket ranges for ${p(t.field)}`,
						placeholder: "0-10, 11-25, 26+",
						onInput: (e) => S(i, e)
					}, null, 40, mC)])) : G("", !0)
				])])
			], 42, LS))), 128)), e.modelValue.length === 0 ? (z(), B("div", hC, "Choose aggregate fields or curated measures from Available.")) : G("", !0)])]),
			_: 1
		}, 8, ["items", "set-count"])]));
	}
}), _C = { class: "selecto-action-lookup" }, vC = [
	"id",
	"aria-expanded",
	"aria-activedescendant",
	"aria-required",
	"required",
	"disabled",
	"placeholder"
], yC = ["aria-label"], bC = [
	"id",
	"aria-selected",
	"onMousedown"
], xC = { key: 0 }, SC = {
	class: "selecto-action-lookup__hint",
	"aria-live": "polite"
}, CC = /* @__PURE__ */ cr({
	__name: "SelectoLookupInput",
	props: {
		id: {},
		input: {},
		adapter: {},
		domainId: {},
		actionId: {},
		selectedIds: {},
		modelValue: {},
		disabled: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = `${n.id}-results`, a = /* @__PURE__ */ F(n.modelValue === void 0 || n.modelValue === null ? "" : String(n.modelValue)), o = /* @__PURE__ */ F([]), s = /* @__PURE__ */ F(!1), c = /* @__PURE__ */ F(-1), l = /* @__PURE__ */ F("Search by name, key, ID, or location."), u = K(() => n.input.lookup?.minimumQueryLength ?? 2), d, f = null;
		function p() {
			n.input.lookup?.directEntry ? r("update:modelValue", h(a.value)) : r("update:modelValue", void 0), d && clearTimeout(d), d = setTimeout(m, 200);
		}
		async function m() {
			let e = a.value.trim();
			if (f?.abort(), e.length < u.value || !n.adapter.lookupActionInput) {
				o.value = [], s.value = !1, l.value = `Type at least ${u.value} characters.`;
				return;
			}
			let t = new AbortController();
			f = t, l.value = "Searching…";
			try {
				let r = await n.adapter.lookupActionInput({
					domainId: n.domainId,
					actionId: n.actionId,
					inputId: n.input.id,
					query: e,
					selectedIds: n.selectedIds
				}, { signal: t.signal });
				if (f !== t) return;
				o.value = r.results, c.value = r.results.length > 0 ? 0 : -1, s.value = r.results.length > 0, l.value = r.results.length === 0 ? "No matches." : `${r.results.length} matches.`;
			} catch (e) {
				f === t && !(e instanceof Error && e.name === "AbortError") && (o.value = [], s.value = !1, l.value = e instanceof Error ? e.message : String(e));
			}
		}
		function h(e) {
			return n.input.lookup?.valueType === "integer" && /^\d+$/u.test(e.trim()) ? Number(e.trim()) : e;
		}
		function g(e) {
			a.value = e.label, r("update:modelValue", h(e.value)), l.value = `Chose ${e.label}.`, y();
		}
		function _(e) {
			let t = o.value[c.value];
			!s.value || !t || (e.preventDefault(), g(t));
		}
		function v(e) {
			o.value.length !== 0 && (s.value = !0, c.value = (c.value + e + o.value.length) % o.value.length);
		}
		function y() {
			s.value = !1, c.value = -1;
		}
		function b() {
			setTimeout(y, 120);
		}
		return jr(() => {
			d && clearTimeout(d), f?.abort();
		}), (t, n) => (z(), B("div", _C, [
			Fn(H("input", {
				id: e.id,
				"onUpdate:modelValue": n[0] ||= (e) => a.value = e,
				type: "search",
				autocomplete: "off",
				spellcheck: "false",
				role: "combobox",
				"aria-autocomplete": "list",
				"aria-expanded": s.value ? "true" : "false",
				"aria-controls": i,
				"aria-activedescendant": c.value >= 0 ? `${i}-${c.value}` : void 0,
				"aria-required": e.input.required ? "true" : void 0,
				required: e.input.required,
				disabled: e.disabled,
				placeholder: e.input.lookup?.placeholder ?? `Search and choose ${e.input.label.toLowerCase()}`,
				onInput: p,
				onKeydown: [
					n[1] ||= os(is((e) => v(1), ["prevent"]), ["down"]),
					n[2] ||= os(is((e) => v(-1), ["prevent"]), ["up"]),
					os(_, ["enter"]),
					os(y, ["escape"])
				],
				onBlur: b
			}, null, 40, vC), [[Go, a.value]]),
			Fn(H("ul", {
				id: i,
				class: "selecto-action-lookup__results",
				role: "listbox",
				"aria-label": `${e.input.label} results`
			}, [(z(!0), B(R, null, L(o.value, (e, t) => (z(), B("li", {
				id: `${i}-${t}`,
				key: e.value,
				role: "option",
				"aria-selected": t === c.value ? "true" : "false",
				class: A({ "is-active": t === c.value }),
				onMousedown: is((t) => g(e), ["prevent"])
			}, [H("strong", null, j(e.label), 1), e.description ? (z(), B("small", xC, j(e.description), 1)) : G("", !0)], 42, bC))), 128))], 8, yC), [[ao, s.value]]),
			H("small", SC, j(l.value), 1)
		]));
	}
}), wC = ["aria-labelledby", "aria-describedby"], TC = ["id"], EC = ["id"], DC = { class: "selecto-action-dialog__body" }, OC = {
	key: 0,
	class: "selecto-alert",
	role: "alert"
}, kC = {
	class: "selecto-action-confirmation",
	"aria-labelledby": "selecto-action-selection-heading"
}, AC = {
	key: 0,
	class: "selecto-action-groups"
}, jC = {
	key: 0,
	class: "selecto-action-fields"
}, MC = {
	key: 1,
	class: "selecto-action-selected-rows"
}, NC = {
	key: 1,
	class: "selecto-action-fields",
	"aria-labelledby": "selecto-action-inputs-heading"
}, PC = {
	key: 2,
	class: "selecto-action-preview",
	role: "status",
	"aria-live": "polite"
}, FC = { key: 0 }, IC = {
	key: 3,
	class: "selecto-action-preview",
	role: "status",
	"aria-live": "polite"
}, LC = ["disabled"], RC = ["disabled"], zC = ["disabled"], BC = /* @__PURE__ */ cr({
	__name: "BulkActionDialog",
	props: {
		action: {},
		adapter: {},
		domainId: {},
		selectedIds: {},
		groups: {},
		selectedRows: {}
	},
	emits: ["close", "applied"],
	setup(e, { emit: t }) {
		let n = mc(), r = gs(), i = e, a = /* @__PURE__ */ F(null), o = t, s = `selecto-action-${i.action.id.replace(/[^a-z0-9_-]/giu, "-")}`, c = /* @__PURE__ */ Rt({}), l = /* @__PURE__ */ Rt(Object.fromEntries(i.groups.map((e) => [e.markerId, { ...e.inputs }]))), u = /* @__PURE__ */ F(null), d = /* @__PURE__ */ F(!1), f = null, p = /* @__PURE__ */ F(null), m = K(() => u.value?.inputs ?? i.action.inputs), h = /* @__PURE__ */ cr({
			name: "SelectoActionInput",
			props: {
				input: {
					type: Object,
					required: !0
				},
				modelValue: { required: !1 }
			},
			emits: ["update:modelValue"],
			setup(e, { emit: t }) {
				return () => {
					let n = e.input, r = `${s}-${n.id}`, a = {
						id: r,
						required: n.required,
						disabled: d.value,
						"aria-required": n.required ? "true" : void 0
					}, o;
					return o = n.type === "lookup" ? Ga(CC, {
						id: r,
						input: n,
						adapter: i.adapter,
						domainId: i.domainId,
						actionId: i.action.id,
						selectedIds: i.selectedIds,
						modelValue: e.modelValue,
						disabled: d.value,
						"onUpdate:modelValue": (e) => t("update:modelValue", e)
					}) : n.type === "select" ? Ga("select", {
						...a,
						value: e.modelValue == null ? "" : String(e.modelValue),
						onChange: (e) => {
							let r = e.target.value, i = n.choices.find((e) => String(e.value) === r);
							t("update:modelValue", r === "" ? void 0 : i?.value ?? r);
						}
					}, [Ga("option", { value: "" }, "Choose…"), ...n.choices.map((e) => Ga("option", { value: String(e.value) }, e.label))]) : n.type === "textarea" ? Ga("textarea", {
						...a,
						maxlength: n.maxLength,
						value: e.modelValue ?? "",
						onInput: (e) => t("update:modelValue", e.target.value)
					}) : n.type === "boolean" ? Ga("input", {
						...a,
						type: "checkbox",
						checked: e.modelValue === !0,
						onChange: (e) => t("update:modelValue", e.target.checked)
					}) : Ga("input", {
						...a,
						type: n.type === "datetime" ? "datetime-local" : n.type,
						value: e.modelValue ?? "",
						min: n.minimum,
						max: n.maximum,
						maxlength: n.maxLength,
						onInput: (e) => {
							let r = e.target.value;
							t("update:modelValue", n.type === "number" ? r === "" ? void 0 : Number(r) : r);
						}
					}), Ga("label", { class: "selecto-control selecto-action-field" }, [Ga("span", [n.label, n.required ? Ga("em", "Required") : null]), o]);
				};
			}
		});
		function g(e, t) {
			c[e] = t, u.value = null;
		}
		function _(e, t) {
			return l[e]?.[t];
		}
		function v(e, t, n) {
			(l[e] ??= {})[t] = n, u.value = null;
		}
		function y() {
			return i.groups.map((e) => ({
				markerId: e.markerId,
				selectedIds: e.selectedIds,
				inputs: { ...l[e.markerId] ?? {} }
			}));
		}
		async function b() {
			if (!i.adapter.previewAction) {
				p.value = "This host does not provide action previews.";
				return;
			}
			d.value = !0, p.value = null;
			try {
				u.value = null, f = null, u.value = await i.adapter.previewAction(i.action.id, {
					domainId: i.domainId,
					selectedIds: i.selectedIds,
					groups: y(),
					inputs: { ...c }
				});
			} catch (e) {
				u.value = null, p.value = ne(e);
			} finally {
				d.value = !1;
			}
		}
		async function x() {
			if (!(!i.adapter.applyAction || !u.value)) {
				d.value = !0, p.value = null;
				try {
					let e = await i.adapter.applyAction(i.action.id, {
						domainId: i.domainId,
						selectedIds: i.selectedIds,
						groups: y(),
						inputs: { ...c },
						previewToken: u.value.previewToken,
						idempotencyKey: f ??= T()
					});
					o("applied", e);
				} catch (e) {
					p.value = ne(e);
				} finally {
					d.value = !1;
				}
			}
		}
		function S(e) {
			return i.action.selection.palette.find((t) => t.id === e);
		}
		function C(e) {
			let t = S(e);
			return t ? {
				color: t.color,
				borderColor: t.color
			} : {};
		}
		function w(e, t) {
			return ee(i.selectedRows.find((t) => t.id === e)?.row[t]);
		}
		function ee(e) {
			return e == null || e === "" ? "—" : typeof e == "object" ? JSON.stringify(e) : String(e);
		}
		function te(e) {
			return `${typeof e}:${String(e)}`;
		}
		function T() {
			return typeof crypto?.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
		}
		function ne(e) {
			return e instanceof Error ? e.message : String(e);
		}
		return cc(a, { onEscape: () => {
			d.value || o("close");
		} }), Or(b), (t, i) => (z(), V(rr, { to: I(n) }, [H("div", Ca({ class: "selecto-modal-backdrop selecto-action-dialog-backdrop" }, I(r), { onClick: i[2] ||= is((e) => o("close"), ["self"]) }), [H("section", {
			ref_key: "dialog",
			ref: a,
			class: "selecto-action-dialog",
			tabindex: "-1",
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": `${s}-title`,
			"aria-describedby": `${s}-description`
		}, [
			H("header", null, [H("div", null, [
				i[3] ||= H("p", { class: "selecto-eyebrow" }, "Selected-row action", -1),
				H("h2", { id: `${s}-title` }, j(e.action.label), 9, TC),
				H("p", { id: `${s}-description` }, j(e.action.description || `${e.selectedIds.length} selected row${e.selectedIds.length === 1 ? "" : "s"}.`), 9, EC)
			]), H("button", {
				class: "selecto-modal-close",
				type: "button",
				"aria-label": "Close action dialog",
				onClick: i[0] ||= (e) => o("close")
			}, "×")]),
			H("div", DC, [
				p.value ? (z(), B("div", OC, j(p.value), 1)) : G("", !0),
				H("section", kC, [H("div", null, [i[4] ||= H("h3", { id: "selecto-action-selection-heading" }, "Selection", -1), H("span", null, j(e.selectedIds.length) + " rows", 1)]), e.groups.length > 0 ? (z(), B("div", AC, [(z(!0), B(R, null, L(e.groups, (t) => (z(), B("article", {
					key: t.markerId,
					class: "selecto-action-group-card"
				}, [
					H("header", { style: pe({ borderColor: S(t.markerId)?.color }) }, [
						H("span", {
							class: "selecto-action-marker selecto-action-marker--filled",
							style: pe(C(t.markerId)),
							"aria-hidden": "true"
						}, j(S(t.markerId)?.symbol), 5),
						H("strong", null, j(S(t.markerId)?.label), 1),
						H("small", null, j(t.selectedIds.length) + " rows", 1)
					], 4),
					H("ul", null, [(z(!0), B(R, null, L(t.selectedIds, (t) => (z(), B("li", { key: te(t) }, [H("strong", null, j(t), 1), (z(!0), B(R, null, L(e.action.selection.rowDetails, (e) => (z(), B("span", { key: e.id }, j(e.label) + ": " + j(w(t, e.field)), 1))), 128))]))), 128))]),
					e.action.selection.groupInputs.length > 0 ? (z(), B("div", jC, [(z(!0), B(R, null, L(e.action.selection.groupInputs, (e) => (z(), V(I(h), {
						key: e.id,
						input: e,
						"model-value": _(t.markerId, e.id),
						"onUpdate:modelValue": (n) => v(t.markerId, e.id, n)
					}, null, 8, [
						"input",
						"model-value",
						"onUpdate:modelValue"
					]))), 128))])) : G("", !0)
				]))), 128))])) : (z(), B("ul", MC, [(z(!0), B(R, null, L(e.selectedRows, (t) => (z(), B("li", { key: te(t.id) }, [H("strong", null, j(t.id), 1), (z(!0), B(R, null, L(e.action.selection.rowDetails, (e) => (z(), B("span", { key: e.id }, j(e.label) + ": " + j(ee(t.row[e.field])), 1))), 128))]))), 128))]))]),
				m.value.length > 0 ? (z(), B("section", NC, [i[5] ||= H("h3", { id: "selecto-action-inputs-heading" }, "Action details", -1), (z(!0), B(R, null, L(m.value, (e) => (z(), V(I(h), {
					key: e.id,
					input: e,
					"model-value": c[e.id],
					"onUpdate:modelValue": (t) => g(e.id, t)
				}, null, 8, [
					"input",
					"model-value",
					"onUpdate:modelValue"
				]))), 128))])) : G("", !0),
				u.value ? (z(), B("section", PC, [
					i[6] ||= H("strong", null, "Preview ready", -1),
					H("p", null, j(u.value.summary || `${u.value.selectedCount ?? e.selectedIds.length} rows are ready.`), 1),
					u.value.expiresAt ? (z(), B("small", FC, "Expires " + j(u.value.expiresAt), 1)) : G("", !0)
				])) : d.value ? (z(), B("section", IC, [...i[7] ||= [H("strong", null, "Preparing preview…", -1)]])) : G("", !0)
			]),
			H("footer", null, [
				H("button", {
					class: "selecto-button",
					type: "button",
					disabled: d.value,
					onClick: i[1] ||= (e) => o("close")
				}, "Cancel", 8, LC),
				H("button", {
					class: "selecto-button",
					type: "button",
					disabled: d.value,
					onClick: b
				}, j(d.value ? "Working…" : "Preview"), 9, RC),
				H("button", {
					class: A(["selecto-button selecto-button--primary", { "selecto-button--danger": e.action.destructive }]),
					type: "button",
					disabled: d.value || !u.value,
					onClick: x
				}, j(e.action.submitLabel), 11, zC)
			])
		], 8, wC)], 16)], 8, ["to"]));
	}
}), VC = ["aria-label"], HC = { class: "selecto-panel__header" }, UC = {
	key: 0,
	class: "selecto-picker-hint"
}, WC = { class: "selecto-picker-list selecto-picker-set" }, GC = ["onDragstart", "onDrop"], KC = ["aria-label", "onKeydown"], qC = { class: "selecto-picker-set-label" }, JC = {
	key: 0,
	class: "selecto-picker-relationship"
}, YC = { class: "selecto-picker-controls" }, XC = [
	"disabled",
	"aria-label",
	"onClick"
], ZC = [
	"disabled",
	"aria-label",
	"onClick"
], QC = ["aria-label", "onClick"], $C = {
	key: 0,
	class: "selecto-picker-empty"
}, ew = /* @__PURE__ */ cr({
	__name: "SelectionPicker",
	props: {
		fields: {},
		modelValue: {},
		title: {},
		ariaLabel: {},
		searchLabel: { default: "Filter available fields" },
		setLabel: { default: "Set fields" },
		hint: { default: "" },
		emptyLabel: { default: "Choose fields from Available." },
		pickerClass: { default: "" },
		noun: { default: "fields" },
		keepPicked: {
			type: Boolean,
			default: !1
		},
		repeatable: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = gS((e, t) => a(e, t));
		function a(e, t) {
			let i = vS(n.modelValue.map((e, t) => t), e, t);
			r("update:modelValue", i.map((e) => n.modelValue[e]), i);
		}
		let o = K(() => n.modelValue.map((e) => n.fields.find((t) => t.id === e) ?? {
			id: e,
			label: e,
			type: "unknown"
		})), s = K(() => {
			let e = new Set(n.modelValue);
			return n.fields.filter((t) => n.keepPicked || n.repeatable || !e.has(t.id)).map((t) => ({
				id: t.id,
				label: t.label,
				detail: `${t.id} · ${t.type}`,
				ariaLabel: e.has(t.id) && !n.repeatable ? `${t.label} is already set` : `Add ${t.label}`,
				sectionFieldId: t.id,
				field: t,
				picked: e.has(t.id),
				searchText: t.type,
				...t.relationship?.cardinality === "many" ? { badge: `Nested table · ${t.relationship.collectionLabel}` } : {}
			}));
		});
		function c(e) {
			!n.repeatable && n.modelValue.includes(e) || r("update:modelValue", [...n.modelValue, e], [...n.modelValue.map((e, t) => t), null]);
		}
		function l(e) {
			let t = n.modelValue.map((e, t) => t).filter((t) => t !== e);
			r("update:modelValue", t.map((e) => n.modelValue[e]), t);
		}
		function u(e, t) {
			let r = e + t;
			r < 0 || r >= n.modelValue.length || a(e, r);
		}
		function d(e, t, n) {
			let r = e + t, i = n.currentTarget.closest(".selecto-picker-set");
			u(e, t), i && Sn(() => {
				let e = i.querySelectorAll(".selecto-picker-grip");
				e[Math.max(0, Math.min(r, e.length - 1))]?.focus();
			});
		}
		return (t, n) => (z(), B("section", {
			class: A(["selecto-panel selecto-selection-picker", e.pickerClass]),
			"aria-label": e.ariaLabel ?? e.title
		}, [H("div", HC, [H("h2", null, j(e.title), 1), H("span", null, j(e.modelValue.length), 1)]), U(NS, {
			items: s.value,
			"search-label": e.searchLabel,
			noun: e.noun,
			"set-label": e.setLabel,
			"set-count": o.value.length,
			repeatable: e.repeatable,
			"no-match-label": "No matching fields",
			"all-set-label": "Every available field is set",
			onChoose: c
		}, {
			default: Pn(() => [e.hint ? (z(), B("p", UC, j(e.hint), 1)) : G("", !0), H("div", WC, [(z(!0), B(R, null, L(o.value, (r, a) => (z(), B("article", {
				key: e.repeatable ? `${r.id}:${a}` : r.id,
				class: A(["selecto-picker-set-item", [I(bh)(r.id, !0), { "is-dragging": I(i).draggingIndex.value === a }]]),
				draggable: "true",
				onDragstart: (e) => I(i).dragStart(a, e),
				onDragover: n[0] ||= (e) => I(i).dragOver(e),
				onDrop: (e) => I(i).drop(a, e),
				onDragend: n[1] ||= (e) => I(i).dragEnd()
			}, [
				H("button", {
					class: "selecto-picker-grip",
					type: "button",
					title: "Drag to reorder",
					"aria-label": `Drag ${r.label} to reorder`,
					onKeydown: [os(is((e) => d(a, -1, e), ["prevent"]), ["up"]), os(is((e) => d(a, 1, e), ["prevent"]), ["down"])]
				}, [U(I(qm), { "aria-hidden": "true" })], 40, KC),
				H("span", qC, [
					H("strong", null, j(r.label), 1),
					H("small", null, j(r.id) + " · " + j(r.type), 1),
					r.relationship?.cardinality === "many" ? (z(), B("em", JC, " Nested table · " + j(r.relationship.collectionLabel), 1)) : G("", !0)
				]),
				H("span", YC, [
					H("button", {
						type: "button",
						disabled: a === 0,
						"aria-label": `Move ${r.label} up`,
						onClick: (e) => u(a, -1)
					}, [U(I(zm), { "aria-hidden": "true" })], 8, XC),
					H("button", {
						type: "button",
						disabled: a === o.value.length - 1,
						"aria-label": `Move ${r.label} down`,
						onClick: (e) => u(a, 1)
					}, [U(I(Rm), { "aria-hidden": "true" })], 8, ZC),
					H("button", {
						type: "button",
						"aria-label": `Remove ${r.label}`,
						onClick: (e) => l(a)
					}, [U(I(nh), { "aria-hidden": "true" })], 8, QC)
				]),
				Ur(t.$slots, "config", {
					field: r,
					index: a
				})
			], 42, GC))), 128)), o.value.length === 0 ? (z(), B("div", $C, j(e.emptyLabel), 1)) : G("", !0)])]),
			_: 3
		}, 8, [
			"items",
			"search-label",
			"noun",
			"set-label",
			"set-count",
			"repeatable"
		])], 10, VC));
	}
}), tw = { class: "selecto-selection-config" }, nw = { class: "selecto-selection-config__grid" }, rw = [
	"value",
	"aria-label",
	"onInput"
], iw = { key: 0 }, aw = [
	"value",
	"aria-label",
	"onChange"
], ow = ["value"], sw = { key: 1 }, cw = [
	"value",
	"aria-label",
	"onChange"
], lw = ["value"], uw = {
	key: 2,
	class: "selecto-selection-config__wide"
}, dw = [
	"value",
	"aria-label",
	"placeholder",
	"onInput"
], fw = [
	"value",
	"aria-label",
	"onInput"
], pw = { class: "selecto-selection-config__checkbox" }, mw = ["checked", "onChange"], hw = /* @__PURE__ */ cr({
	__name: "FieldPicker",
	props: {
		fields: {},
		modelValue: {},
		configs: { default: () => ({}) },
		title: {},
		kind: { default: "field" },
		occurrences: { default: void 0 },
		repeatable: {
			type: Boolean,
			default: !1
		}
	},
	emits: [
		"update:modelValue",
		"update:configs",
		"update:occurrences"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = K(() => n.occurrences ? n.occurrences.map((e) => e.field) : n.modelValue);
		function a(e, t) {
			if (n.occurrences) {
				let e = n.occurrences[t];
				return e ? {
					...e.alias ? { alias: e.alias } : {},
					...e.format ? { format: e.format } : {}
				} : void 0;
			}
			return n.configs[e];
		}
		let o = K(() => n.kind === "group" ? "Groups are ordered. Configure the formats and buckets available for each field." : `${n.fields.some((e) => e.relationship?.cardinality === "many") ? "Related to-many fields share an inline nested table. Configure labels and display formats per field." : "Drag or use arrows to reorder columns. Configure labels and display formats per column."} ${n.repeatable ? Qp : $p}`);
		function s(e, t = e.map(() => null)) {
			if (n.occurrences) {
				let i = n.occurrences;
				r("update:occurrences", Yp(i, t, (t) => ({ field: e[t] })).map((t, n) => t.field === e[n] ? t : { field: e[n] }));
				return;
			}
			r("update:modelValue", e);
			let i = new Set(e);
			r("update:configs", Object.fromEntries(Object.entries(n.configs).filter(([e]) => i.has(e))));
		}
		function c(e, t, i) {
			if (n.occurrences) {
				r("update:occurrences", n.occurrences.map((e, n) => {
					if (n !== t) return e;
					let r = {
						...e,
						..."alias" in i ? { alias: i.alias } : {},
						..."format" in i ? { format: i.format } : {}
					};
					return Object.fromEntries(Object.entries(r).filter(([, e]) => e !== void 0 && e !== ""));
				}));
				return;
			}
			let a = {
				...n.configs[e] ?? {},
				...i
			}, o = Object.fromEntries(Object.entries(a).filter(([, e]) => e !== void 0 && e !== "")), s = { ...n.configs };
			Object.keys(o).length === 0 ? delete s[e] : s[e] = o, r("update:configs", s);
		}
		function l(e) {
			return e.target.value;
		}
		function u(e) {
			return e.target.checked;
		}
		function d(e) {
			return l(e) || void 0;
		}
		function f(e, t, n) {
			let r = l(n) || void 0;
			c(e, t, {
				groupFormat: r,
				bucketRanges: void 0,
				prefixLength: void 0,
				excludeArticles: r === "text_prefix" || void 0
			});
		}
		function p(e) {
			let t = Number(e);
			return e.trim() !== "" && Number.isInteger(t) && t >= 1 && t <= 10 ? t : void 0;
		}
		function m(e) {
			return [
				"buckets",
				"age_buckets",
				"custom_buckets",
				"year_buckets"
			].includes(e ?? "");
		}
		return (t, n) => (z(), V(ew, {
			"model-value": i.value,
			fields: e.fields,
			title: e.title,
			"aria-label": e.kind === "group" ? "Group picker" : "Field picker",
			"search-label": e.kind === "group" ? "Filter available group fields" : "Filter available fields",
			"set-label": e.kind === "group" ? "Set group columns" : "Selected field order",
			hint: o.value,
			"picker-class": e.kind === "group" ? "selecto-group-picker" : "selecto-field-picker",
			noun: e.kind === "group" ? "group fields" : "columns",
			"keep-picked": e.kind !== "group",
			repeatable: e.repeatable,
			"onUpdate:modelValue": s
		}, {
			config: Pn(({ field: t, index: r }) => [H("details", tw, [n[7] ||= H("summary", null, "Configure", -1), H("div", nw, [
				H("label", null, [H("span", null, j(e.kind === "group" ? "Group label" : "Column label"), 1), H("input", {
					value: a(t.id, r)?.alias ?? "",
					"aria-label": `${e.kind === "group" ? "Group" : "Column"} label for ${t.label}`,
					maxlength: "80",
					placeholder: "Use domain label",
					onInput: (e) => c(t.id, r, { alias: l(e) || void 0 })
				}, null, 40, rw)]),
				e.kind === "group" && !t.dimension && I(Pl)(t).length > 0 ? (z(), B("label", iw, [n[1] ||= H("span", null, "Group values", -1), H("select", {
					value: a(t.id, r)?.groupFormat ?? "",
					"aria-label": `Group values for ${t.label}`,
					onChange: (e) => f(t.id, r, e)
				}, [n[0] ||= H("option", { value: "" }, "Default", -1), (z(!0), B(R, null, L(I(Pl)(t), (e) => (z(), B("option", {
					key: e.value,
					value: e.value
				}, j(e.label), 9, ow))), 128))], 40, aw)])) : G("", !0),
				e.kind !== "group" && I(Ml)(t.type).length > 0 ? (z(), B("label", sw, [n[3] ||= H("span", null, "Format", -1), H("select", {
					value: a(t.id, r)?.format ?? "",
					"aria-label": `Format for ${t.label}`,
					onChange: (e) => c(t.id, r, { format: d(e) })
				}, [n[2] ||= H("option", { value: "" }, "Default", -1), (z(!0), B(R, null, L(I(Ml)(t.type), (e) => (z(), B("option", {
					key: e.value,
					value: e.value
				}, j(e.label), 9, lw))), 128))], 40, cw)])) : G("", !0),
				e.kind === "group" && m(a(t.id, r)?.groupFormat) ? (z(), B("label", uw, [n[4] ||= H("span", null, "Bucket ranges", -1), H("input", {
					value: a(t.id, r)?.bucketRanges ?? "",
					"aria-label": `Bucket ranges for ${t.label}`,
					placeholder: a(t.id, r)?.groupFormat === "custom_buckets" ? "today, yesterday, 2-7, 8+" : "0-10, 11-25, 26+ or */10",
					onInput: (e) => c(t.id, r, { bucketRanges: l(e) || void 0 })
				}, null, 40, dw)])) : G("", !0),
				e.kind === "group" && a(t.id, r)?.groupFormat === "text_prefix" ? (z(), B(R, { key: 3 }, [H("label", null, [n[5] ||= H("span", null, "Prefix length", -1), H("input", {
					type: "number",
					min: "1",
					max: "10",
					value: a(t.id, r)?.prefixLength ?? 2,
					"aria-label": `Prefix length for ${t.label}`,
					onInput: (e) => c(t.id, r, { prefixLength: p(l(e)) })
				}, null, 40, fw)]), H("label", pw, [H("input", {
					type: "checkbox",
					checked: a(t.id, r)?.excludeArticles !== !1,
					onChange: (e) => c(t.id, r, { excludeArticles: u(e) })
				}, null, 40, mw), n[6] ||= H("span", null, "Ignore leading A, An, and The", -1)])], 64)) : G("", !0)
			])])]),
			_: 1
		}, 8, [
			"model-value",
			"fields",
			"title",
			"aria-label",
			"search-label",
			"set-label",
			"hint",
			"picker-class",
			"noun",
			"keep-picked",
			"repeatable"
		]));
	}
}), gw = { class: "selecto-filter-group__header" }, _w = {
	key: 0,
	class: "selecto-filter-conjunction"
}, vw = ["value", "aria-label"], yw = ["disabled"], bw = {
	key: 1,
	class: "selecto-filter-group__title"
}, xw = { class: "selecto-panel__header-actions" }, Sw = {
	key: 0,
	class: "selecto-empty"
}, Cw = {
	key: 1,
	class: "selecto-filter-group__items"
}, ww = /* @__PURE__ */ cr({
	__name: "FilterGroupEditor",
	props: {
		fields: {},
		modelValue: {},
		depth: {},
		allowAddRule: {
			type: Boolean,
			default: !0
		},
		allowRecursive: {
			type: Boolean,
			default: !0
		}
	},
	emits: ["update:modelValue", "remove"],
	setup(e, { emit: t }) {
		let n = e, r = t;
		function i() {
			let e = n.fields[0];
			if (!e) return;
			let t = Il(e);
			l([...n.modelValue.items, {
				id: m(),
				field: e.id,
				operator: t,
				...d(t) ? {} : { value: u(e.type) }
			}]);
		}
		function a() {
			l([...n.modelValue.items, {
				conjunction: "and",
				items: []
			}]);
		}
		function o(e, t) {
			l(n.modelValue.items.map((n, r) => r === e ? t : n));
		}
		function s(e) {
			l(n.modelValue.items.filter((t, n) => n !== e));
		}
		function c(e) {
			r("update:modelValue", {
				...n.modelValue,
				conjunction: e.target.value
			});
		}
		function l(e) {
			r("update:modelValue", {
				...n.modelValue,
				items: e
			});
		}
		function u(e) {
			return e === "boolean" || "";
		}
		function d(e) {
			return e === "is_null" || e === "is_not_null";
		}
		function f(e) {
			return "conjunction" in e;
		}
		function p(e, t) {
			return f(e) ? `group-${n.depth}-${t}` : e.id;
		}
		function m() {
			return globalThis.crypto?.randomUUID?.() ?? `filter-${Date.now()}`;
		}
		return (t, n) => {
			let r = Rr("FilterGroupEditor", !0);
			return z(), B("div", { class: A(["selecto-filter-group", { "selecto-filter-group--nested": e.depth > 0 }]) }, [H("div", gw, [e.allowRecursive && e.modelValue.items.length > 1 ? (z(), B("div", _w, [H("label", null, [n[2] ||= H("span", null, "Combine filters", -1), H("select", {
				class: "selecto-compact-select",
				value: e.modelValue.conjunction,
				"aria-label": e.depth === 0 ? "Combine filters" : "Combine nested filters",
				onChange: c
			}, [n[1] ||= H("option", { value: "and" }, "All filters must match (AND)", -1), H("option", {
				value: "or",
				disabled: !e.allowRecursive
			}, "Any filter can match (OR)", 8, yw)], 40, vw)]), n[3] ||= H("small", null, "This controls how the filters in this group work together.", -1)])) : e.depth > 0 ? (z(), B("div", bw, [...n[4] ||= [H("strong", null, "Nested filter group", -1), H("small", null, "Add two or more filters to choose AND or OR.", -1)]])) : G("", !0), H("div", xw, [
				e.allowAddRule ? (z(), B("button", {
					key: 0,
					class: "selecto-button selecto-button--small",
					type: "button",
					"aria-label": "Add filter",
					onClick: i
				}, [U(I(Qm), { "aria-hidden": "true" }), n[5] ||= W(" Filter ", -1)])) : G("", !0),
				e.allowRecursive ? (z(), B("button", {
					key: 1,
					class: "selecto-button selecto-button--small",
					type: "button",
					onClick: a
				}, [U(I(Km), { "aria-hidden": "true" }), n[6] ||= W(" Nested Group ", -1)])) : G("", !0),
				e.depth > 0 ? (z(), B("button", {
					key: 2,
					class: "selecto-icon-button",
					type: "button",
					"aria-label": "Remove filter group",
					title: "Remove filter group",
					onClick: n[0] ||= (e) => t.$emit("remove")
				}, [U(I(th), { "aria-hidden": "true" })])) : G("", !0)
			])]), e.modelValue.items.length === 0 ? (z(), B("div", Sw, "No filters selected")) : (z(), B("div", Cw, [(z(!0), B(R, null, L(e.modelValue.items, (t, n) => (z(), B(R, { key: p(t, n) }, [f(t) ? (z(), V(r, {
				key: 0,
				"model-value": t,
				fields: e.fields,
				depth: e.depth + 1,
				"allow-recursive": e.allowRecursive,
				"onUpdate:modelValue": (e) => o(n, e),
				onRemove: (e) => s(n)
			}, null, 8, [
				"model-value",
				"fields",
				"depth",
				"allow-recursive",
				"onUpdate:modelValue",
				"onRemove"
			])) : (z(), V(Jh, {
				key: 1,
				"model-value": t,
				fields: e.fields,
				"allow-field-change": e.depth > 0,
				"show-promotion": e.depth === 0,
				"onUpdate:modelValue": (e) => o(n, e),
				onRemove: (e) => s(n)
			}, null, 8, [
				"model-value",
				"fields",
				"allow-field-change",
				"show-promotion",
				"onUpdate:modelValue",
				"onRemove"
			]))], 64))), 128))]))], 2);
		};
	}
}), Tw = {
	class: "selecto-panel selecto-filter-picker",
	"aria-label": "Filters"
}, Ew = { class: "selecto-panel__header" }, Dw = /* @__PURE__ */ cr({
	__name: "FilterBuilder",
	props: {
		fields: {},
		modelValue: {},
		allowRecursive: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = K(() => {
			let e = new Set(o(n.modelValue));
			return n.fields.map((t) => ({
				id: t.id,
				label: t.label,
				detail: `${t.id} · ${t.type}`,
				ariaLabel: `Add ${t.label} filter`,
				sectionFieldId: t.id,
				field: t,
				picked: e.has(t.id),
				searchText: t.type
			}));
		});
		function a(e) {
			let t = n.fields.find((t) => t.id === e);
			t && c(t);
		}
		function o(e) {
			return e.items.flatMap((e) => u(e) ? [e.field] : o(e));
		}
		let s = K(() => l(n.modelValue));
		function c(e) {
			let t = Il(e);
			r("update:modelValue", {
				...n.modelValue,
				items: [...n.modelValue.items, {
					id: p(),
					field: e.id,
					operator: t,
					...f(t) ? {} : { value: d(e.type) }
				}]
			});
		}
		function l(e) {
			return e.items.reduce((e, t) => e + (u(t) ? 1 : l(t)), 0);
		}
		function u(e) {
			return "field" in e;
		}
		function d(e) {
			return e === "boolean" || "";
		}
		function f(e) {
			return e === "is_null" || e === "is_not_null";
		}
		function p() {
			return globalThis.crypto?.randomUUID?.() ?? `filter-${Date.now()}`;
		}
		return (t, n) => (z(), B("section", Tw, [H("div", Ew, [n[1] ||= H("h2", null, "Filters", -1), H("span", null, j(s.value), 1)]), U(NS, {
			items: i.value,
			"search-label": "Filter available filters",
			noun: "filters",
			"set-count": s.value,
			repeatable: "",
			"no-match-label": "No matching filters",
			"all-set-label": "Every available filter is set",
			onChoose: a
		}, {
			default: Pn(() => [n[2] ||= H("p", { class: "selecto-picker-hint" }, "Filters are shared by Detail, Aggregate, and Graph views.", -1), U(ww, {
				"model-value": e.modelValue,
				fields: e.fields,
				depth: 0,
				"allow-add-rule": !1,
				"allow-recursive": e.allowRecursive,
				"onUpdate:modelValue": n[0] ||= (e) => t.$emit("update:modelValue", e)
			}, null, 8, [
				"model-value",
				"fields",
				"allow-recursive"
			])]),
			_: 1
		}, 8, ["items", "set-count"])]));
	}
}), Ow = {
	class: "selecto-panel",
	"aria-label": "Graph options"
}, kw = { class: "selecto-control selecto-control--wide selecto-graph-options" }, Aw = ["value"], jw = ["value"], Mw = { class: "selecto-control selecto-control--wide selecto-graph-options" }, Nw = ["value", "disabled"], Pw = ["value"], Fw = { key: 0 }, Iw = {
	key: 0,
	class: "selecto-control selecto-control--wide selecto-graph-options"
}, Lw = ["value"], Rw = ["value"], zw = { class: "selecto-control selecto-control--wide selecto-graph-options" }, Bw = ["value"], Vw = { class: "selecto-control selecto-control--wide selecto-graph-options" }, Hw = ["value"], Uw = { class: "selecto-rollup-control" }, Ww = ["checked"], Gw = { class: "selecto-rollup-control" }, Kw = ["checked"], qw = /* @__PURE__ */ cr({
	__name: "GraphOptions",
	props: {
		modelValue: {},
		groups: {},
		seriesGroup: {},
		showTable: { type: Boolean },
		valueScale: {},
		showValues: { type: Boolean },
		relativeMultiplier: {},
		palettes: {},
		palette: {}
	},
	emits: [
		"update:modelValue",
		"update:seriesGroup",
		"update:showTable",
		"update:valueScale",
		"update:showValues",
		"update:relativeMultiplier",
		"update:palette"
	],
	setup(e) {
		let t = e, n = K(() => Object.keys(t.palettes ?? {})), r = [
			{
				value: "bar",
				label: "Bar"
			},
			{
				value: "horizontal_bar",
				label: "Horizontal bar"
			},
			{
				value: "stacked_bar",
				label: "Stacked bar"
			},
			{
				value: "dumbbell",
				label: "Dumbbell (range)"
			},
			{
				value: "line",
				label: "Line"
			},
			{
				value: "area",
				label: "Area"
			},
			{
				value: "pie",
				label: "Pie"
			},
			{
				value: "doughnut",
				label: "Doughnut"
			},
			{
				value: "scatter",
				label: "Scatter"
			}
		];
		function i(e) {
			return e.target.value;
		}
		return (t, a) => (z(), B("section", Ow, [
			a[18] ||= H("div", { class: "selecto-panel__header" }, [H("h2", null, "Chart")], -1),
			H("label", kw, [a[7] ||= H("span", null, "Chart type", -1), H("select", {
				value: e.modelValue,
				"aria-label": "Chart type",
				onChange: a[0] ||= (e) => t.$emit("update:modelValue", i(e))
			}, [(z(), B(R, null, L(r, (e) => H("option", {
				key: e.value,
				value: e.value
			}, j(e.label), 9, jw)), 64))], 40, Aw)]),
			H("label", Mw, [
				a[9] ||= H("span", null, "Separate series by", -1),
				H("select", {
					value: e.seriesGroup ?? "",
					"aria-label": "Separate series by",
					disabled: e.groups.length < 1,
					onChange: a[1] ||= (e) => t.$emit("update:seriesGroup", i(e) || void 0)
				}, [a[8] ||= H("option", { value: "" }, "One series per measure", -1), (z(!0), B(R, null, L(e.groups, (e) => (z(), B("option", {
					key: e.id,
					value: e.id
				}, j(e.label), 9, Pw))), 128))], 40, Nw),
				e.groups.length < 1 ? (z(), B("small", Fw, "Add a group to draw one series per group value.")) : G("", !0)
			]),
			n.value.length > 0 ? (z(), B("label", Iw, [a[11] ||= H("span", null, "Color palette", -1), H("select", {
				value: e.palette ?? "",
				"aria-label": "Color palette",
				onChange: a[2] ||= (e) => t.$emit("update:palette", i(e) || void 0)
			}, [a[10] ||= H("option", { value: "" }, "Default palette", -1), (z(!0), B(R, null, L(n.value, (e) => (z(), B("option", {
				key: e,
				value: e
			}, j(e), 9, Rw))), 128))], 40, Lw)])) : G("", !0),
			H("label", zw, [a[13] ||= H("span", null, "Value scale", -1), H("select", {
				value: e.valueScale ?? "linear",
				"aria-label": "Value scale",
				onChange: a[3] ||= (e) => t.$emit("update:valueScale", i(e))
			}, [...a[12] ||= [H("option", { value: "linear" }, "Linear", -1), H("option", { value: "log" }, "Logarithmic", -1)]], 40, Bw)]),
			H("label", Vw, [a[15] ||= H("span", null, "Relative multiplier", -1), H("select", {
				value: e.relativeMultiplier ?? "",
				"aria-label": "Relative multiplier",
				onChange: a[4] ||= (e) => t.$emit("update:relativeMultiplier", i(e) || null)
			}, [...a[14] ||= [
				H("option", { value: "" }, "Off", -1),
				H("option", { value: "min" }, "× min (lower is better)", -1),
				H("option", { value: "max" }, "× max (higher is better)", -1)
			]], 40, Hw)]),
			H("label", Uw, [H("input", {
				type: "checkbox",
				checked: !!e.showValues,
				onChange: a[5] ||= (e) => t.$emit("update:showValues", e.target.checked)
			}, null, 40, Ww), a[16] ||= H("span", null, [H("strong", null, "Show value labels on bars"), H("small", null, "Annotates bar tips with exact values and optional relative multipliers.")], -1)]),
			H("label", Gw, [H("input", {
				type: "checkbox",
				checked: e.showTable,
				onChange: a[6] ||= (e) => t.$emit("update:showTable", e.target.checked)
			}, null, 40, Kw), a[17] ||= H("span", null, [H("strong", null, "Show aggregate data below the graph"), H("small", null, "A series group draws one line or bar set per value. The table shows the underlying aggregate rows.")], -1)])
		]));
	}
});
//#endregion
//#region src/lib/pagination.ts
function Jw(e, t, n) {
	if (n === void 0 || !Number.isFinite(n)) return [e];
	let r = Math.max(1, Math.ceil(n / Math.max(1, t)));
	return r <= 7 ? Array.from({ length: r }, (e, t) => t + 1) : [.../* @__PURE__ */ new Set([
		1,
		r,
		...Array.from({ length: 5 }, (t, n) => e + n - 2).filter((e) => e >= 1 && e <= r)
	])].sort((e, t) => e - t);
}
//#endregion
//#region src/components/PaginationControls.vue?vue&type=script&setup=true&lang.ts
var Yw = ["aria-label", "aria-busy"], Xw = { class: "selecto-pagination__summary" }, Zw = { key: 0 }, Qw = {
	key: 1,
	class: "selecto-pagination__counting"
}, $w = {
	class: "selecto-pagination__status",
	role: "status",
	"aria-live": "polite"
}, eT = { class: "selecto-pagination__buttons" }, tT = ["disabled", "aria-disabled"], nT = [
	"aria-label",
	"aria-current",
	"disabled",
	"aria-disabled",
	"onClick"
], rT = ["disabled", "aria-disabled"], iT = /* @__PURE__ */ cr({
	__name: "PaginationControls",
	props: {
		page: {},
		response: {},
		canPrevious: { type: Boolean },
		canNext: { type: Boolean },
		loading: { type: Boolean },
		position: {},
		pendingPage: {},
		pendingControl: {},
		locked: { type: Boolean }
	},
	emits: [
		"previous",
		"next",
		"page"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = eg(), a = (e, t) => i.value(e, t), o = K(() => n.pendingPage !== null && n.pendingPage !== void 0), s = K(() => o.value || n.locked === !0), c = K(() => Jw(n.page.number, n.page.size, n.response?.totalRows));
		function l(e, t) {
			s.value || n.loading || (e === "previous" ? r("previous") : e === "next" ? r("next") : t !== void 0 && r("page", t));
		}
		return (t, n) => (z(), B("nav", {
			class: A(["selecto-pagination", { "is-loading": o.value }]),
			"aria-label": "Results pagination, " + e.position,
			"aria-busy": o.value ? "true" : void 0
		}, [H("div", Xw, [
			H("strong", null, j(a("pagination.page", { number: e.page.number })), 1),
			e.response?.totalRows === void 0 ? e.response?.countDeferred ? (z(), B("span", Qw, "Counting…")) : G("", !0) : (z(), B("span", Zw, j(a("pagination.totalRows", { count: e.response.totalRows })), 1)),
			H("span", $w, j(o.value ? a("pagination.loadingPage", { number: e.pendingPage }) : ""), 1)
		]), H("div", eT, [
			H("button", {
				class: A(["selecto-button", { "is-loading": o.value && e.pendingControl === "previous" }]),
				type: "button",
				disabled: !s.value && (e.loading || !e.canPrevious),
				"aria-disabled": s.value ? "true" : void 0,
				onClick: n[0] ||= (e) => l("previous")
			}, [U(I(Hm), { "aria-hidden": "true" }), W(" " + j(a("pagination.previous")), 1)], 10, tT),
			(z(!0), B(R, null, L(c.value, (t) => (z(), B("button", {
				key: t,
				class: A(["selecto-button", { "is-loading": o.value && e.pendingControl === "page" && e.pendingPage === t }]),
				type: "button",
				"aria-label": "Page " + t,
				"aria-current": t === e.page.number ? "page" : void 0,
				disabled: !s.value && (e.loading || t === e.page.number),
				"aria-disabled": s.value ? "true" : void 0,
				onClick: (e) => l("page", t)
			}, j(t), 11, nT))), 128)),
			H("button", {
				class: A(["selecto-button", { "is-loading": o.value && e.pendingControl === "next" }]),
				type: "button",
				disabled: !s.value && (e.loading || !e.canNext),
				"aria-disabled": s.value ? "true" : void 0,
				onClick: n[1] ||= (e) => l("next")
			}, [W(j(a("pagination.next")) + " ", 1), U(I(Um), { "aria-hidden": "true" })], 10, rT)
		])], 10, Yw));
	}
}), aT = {
	class: "selecto-promoted-filters",
	"aria-label": "View Controller quick filters"
}, oT = { class: "selecto-promoted-filters__heading" }, sT = ["disabled"], cT = { class: "selecto-promoted-filters__grid" }, lT = /* @__PURE__ */ cr({
	__name: "PromotedFilters",
	props: {
		fields: {},
		rules: {},
		loading: { type: Boolean }
	},
	emits: ["update:rule", "run"],
	setup(e) {
		return (t, n) => (z(), B("section", aT, [H("div", oT, [n[1] ||= H("div", null, [H("small", null, "View Controller"), H("strong", null, "Quick filters")], -1), H("button", {
			class: "selecto-button selecto-button--primary",
			type: "button",
			disabled: e.loading,
			onClick: n[0] ||= (e) => t.$emit("run")
		}, [U(I(Zm), { "aria-hidden": "true" }), W(" " + j(e.loading ? "Running" : "Run query"), 1)], 8, sT)]), H("div", cT, [(z(!0), B(R, null, L(e.rules, (n) => (z(), V(Jh, {
			key: n.id,
			appearance: "promoted",
			fields: e.fields,
			"model-value": n,
			"show-promotion": !1,
			"show-remove": !1,
			"onUpdate:modelValue": (e) => t.$emit("update:rule", n.id, e)
		}, null, 8, [
			"fields",
			"model-value",
			"onUpdate:modelValue"
		]))), 128))])]));
	}
}), uT = ["aria-label"], dT = { class: "selecto-panel__header" }, fT = { class: "selecto-query-library" }, pT = { class: "selecto-control selecto-control--wide" }, mT = ["value"], hT = ["value"], gT = {
	key: 0,
	class: "selecto-help"
}, _T = {
	key: 1,
	class: "selecto-picker-hint"
}, vT = {
	key: 2,
	class: "selecto-query-library__segments"
}, yT = [
	"checked",
	"disabled",
	"onChange"
], bT = {
	key: 3,
	class: "selecto-query-library__parameters"
}, xT = [
	"value",
	"aria-label",
	"onChange"
], ST = [
	"type",
	"step",
	"value",
	"required",
	"aria-label",
	"onInput"
], CT = { key: 2 }, wT = /* @__PURE__ */ cr({
	__name: "QueryLibraryPanel",
	props: {
		library: {},
		modelValue: {},
		section: { default: "all" }
	},
	emits: ["update:modelValue", "apply-view"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = K(() => n.library.views.find((e) => e.id === n.modelValue.view)), a = K(() => new Set(i.value?.segments ?? [])), o = K(() => /* @__PURE__ */ new Set([...a.value, ...n.modelValue.segments])), s = K(() => n.library.segments.filter((e) => o.value.has(e.id)).flatMap((e) => e.parameters).filter((e, t, n) => n.findIndex((t) => t.id === e.id) === t));
		function c(e) {
			let t = h(e) || void 0, i = d({
				...n.modelValue,
				view: t
			});
			r("apply-view", i);
		}
		function l(e) {
			let t = n.modelValue.segments.includes(e) ? n.modelValue.segments.filter((t) => t !== e) : [...n.modelValue.segments, e];
			r("update:modelValue", d({
				...n.modelValue,
				segments: t
			}));
		}
		function u(e, t) {
			r("update:modelValue", d({
				...n.modelValue,
				parameters: {
					...n.modelValue.parameters,
					[e]: t
				}
			}));
		}
		function d(e) {
			let t = n.library.views.find((t) => t.id === e.view), r = /* @__PURE__ */ new Set([...t?.segments ?? [], ...e.segments]), i = new Set(n.library.segments.filter((e) => r.has(e.id)).flatMap((e) => e.parameters.map((e) => e.id))), a = Object.fromEntries(Object.entries(e.parameters).filter(([e]) => i.has(e)));
			return n.library.segments.filter((e) => r.has(e.id)).flatMap((e) => e.parameters).forEach((e) => {
				!(e.id in a) && e.default !== void 0 && (a[e.id] = e.default);
			}), {
				...e,
				segments: [...new Set(e.segments)],
				parameters: a
			};
		}
		function f(e) {
			return n.modelValue.parameters[e];
		}
		function p(e) {
			return e === "date" ? "date" : [
				"datetime",
				"naive_datetime",
				"utc_datetime"
			].includes(e) ? "datetime-local" : [
				"integer",
				"float",
				"decimal"
			].includes(e) ? "number" : "text";
		}
		function m(e) {
			if (e === "integer") return "1";
			if (["float", "decimal"].includes(e)) return "any";
		}
		function h(e) {
			return e.target.value;
		}
		return (t, n) => (z(), B("section", {
			class: "selecto-panel",
			"aria-label": e.section === "filters" ? "Governed filters" : "Query library"
		}, [H("div", dT, [H("h2", null, j(e.section === "filters" ? "Governed filters" : "Named views"), 1), H("span", null, j(e.section === "filters" ? o.value.size : +!!i.value), 1)]), H("div", fT, [
			e.section === "filters" ? G("", !0) : (z(), B(R, { key: 0 }, [
				n[2] ||= H("p", { class: "selecto-picker-hint" }, "Named views seed editable Detail columns and ordering once.", -1),
				H("label", pT, [n[1] ||= H("span", null, "Named view", -1), H("select", {
					value: e.modelValue.view ?? "",
					"aria-label": "Named query view",
					onChange: c
				}, [n[0] ||= H("option", { value: "" }, "Custom query", -1), (z(!0), B(R, null, L(e.library.views, (e) => (z(), B("option", {
					key: e.id,
					value: e.id
				}, j(e.label), 9, hT))), 128))], 40, mT)]),
				i.value?.description ? (z(), B("p", gT, j(i.value.description), 1)) : G("", !0)
			], 64)),
			e.section === "view" ? G("", !0) : (z(), B("p", _T, " Named segments add governed constraints alongside the visual filters. ")),
			e.section !== "view" && e.library.segments.length > 0 ? (z(), B("fieldset", vT, [n[3] ||= H("legend", null, "Segments", -1), (z(!0), B(R, null, L(e.library.segments, (e) => (z(), B("label", {
				key: e.id,
				class: "selecto-check-row"
			}, [H("input", {
				type: "checkbox",
				checked: o.value.has(e.id),
				disabled: a.value.has(e.id),
				onChange: (t) => l(e.id)
			}, null, 40, yT), H("span", null, [H("strong", null, j(e.label), 1), H("small", null, j(e.description ?? e.id), 1)])]))), 128))])) : G("", !0),
			e.section !== "view" && s.value.length > 0 ? (z(), B("div", bT, [(z(!0), B(R, null, L(s.value, (e) => (z(), B("label", {
				key: e.id,
				class: "selecto-control selecto-control--wide"
			}, [
				H("span", null, j(e.label) + j(e.required ? " *" : ""), 1),
				e.type === "boolean" ? (z(), B("select", {
					key: 0,
					value: String(f(e.id) ?? e.default ?? ""),
					"aria-label": e.label,
					onChange: (t) => u(e.id, h(t) === "true")
				}, [...n[4] ||= [
					H("option", { value: "" }, "Choose", -1),
					H("option", { value: "true" }, "True", -1),
					H("option", { value: "false" }, "False", -1)
				]], 40, xT)) : (z(), B("input", {
					key: 1,
					type: p(e.type),
					step: m(e.type),
					value: String(f(e.id) ?? e.default ?? ""),
					required: e.required,
					"aria-label": e.label,
					onInput: (t) => u(e.id, h(t))
				}, null, 40, ST)),
				e.description ? (z(), B("small", CT, j(e.description), 1)) : G("", !0)
			]))), 128))])) : G("", !0)
		])], 8, uT));
	}
}), TT = (e, t) => JSON.stringify([e, t]), ET = (e) => JSON.stringify([
	e.field,
	e.operator,
	e.value ?? null,
	e.groupConfig ?? null
]), DT = (e) => e == null ? "[NULL]" : String(e);
function OT(e, t = 1e4) {
	if (!Number.isInteger(t) || t < 100 || t > 1e5) throw Error("Invalid grid limit.");
	let n = e.columns.filter((e) => !e.hidden);
	if (n.length !== 3 || e.rows.length > t) throw Error("Grid requires two groups, one measure and a bounded result.");
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
	if (e.rows.forEach((t, o) => {
		let s = e.rowMeta?.[o]?.drilldowns?.find((e) => e.constraints.length === 2)?.constraints;
		if (!s || e.rowMeta?.[o]?.rollupKind === "subtotal" || e.rowMeta?.[o]?.rollupKind === "total") throw Error("Host did not provide governed grid drilldown constraints.");
		let [c, l] = s, u = ET(c), d = ET(l), f = TT(u, d);
		if (a.has(f)) throw Error("Grid contains duplicate governed cells.");
		r.set(u, {
			key: u,
			label: DT(t[n[0].id]),
			constraint: c
		}), i.set(d, {
			key: d,
			label: DT(t[n[1].id]),
			constraint: l
		}), a.set(f, t[n[2].id]);
	}), r.size * i.size > t) throw Error("Grid is too large. Add filters or lower-cardinality groups.");
	return {
		rows: [...r.values()],
		columns: [...i.values()],
		cells: a,
		rowLabel: n[0].label,
		columnLabel: n[1].label,
		measureLabel: n[2].label
	};
}
function kT(e, t, n = 50) {
	let r = JSON.stringify(t);
	if (e.some((e) => JSON.stringify(e) === r)) return e.filter((e) => JSON.stringify(e) !== r);
	if (e.length >= n) throw Error("Select at most " + n + " cells or axes.");
	return [...e, t];
}
function AT(e, t, n) {
	if (!t.length || t.length > 50) throw Error("Select between 1 and 50 cells or axes.");
	let r = new Map(e.rows.map((e) => [e.key, e])), i = new Map(e.columns.map((e) => [e.key, e]));
	return {
		conjunction: "and",
		items: [n, {
			conjunction: "or",
			items: t.map((e, t) => {
				let n = e.kind === "row" ? [r.get(e.row)] : e.kind === "column" ? [i.get(e.column)] : [r.get(e.row), i.get(e.column)];
				if (n.some((e) => !e)) throw Error("Selection does not belong to this result.");
				return {
					conjunction: "and",
					items: n.map((e, n) => ({
						...e.constraint,
						id: "grid-" + t + "-" + n
					}))
				};
			})
		}]
	};
}
function jT(e, t, n = "linear") {
	let r = typeof e == "number" ? e : typeof e == "string" && e.trim() !== "" ? Number(e) : NaN;
	if (!Number.isFinite(r) || r <= 0 || t == null || !(t > 0)) return null;
	let i = n === "log" ? Math.log(r + 1) / Math.log(t + 1) : r / t;
	return 10 + (Math.min(10, Math.max(1, Math.ceil(i * 10))) - 1) * 6;
}
function MT(e) {
	let t = null;
	return e.cells.forEach((e) => {
		let n = typeof e == "number" ? e : Number(e);
		Number.isFinite(n) && (t === null || n > t) && (t = n);
	}), t;
}
//#endregion
//#region src/components/AggregateGrid.vue?vue&type=script&setup=true&lang.ts
var NT = {
	key: 0,
	role: "alert"
}, PT = {
	key: 1,
	class: "selecto-results",
	"aria-label": "Aggregate grid"
}, FT = ["disabled"], IT = ["disabled"], LT = {
	key: 0,
	role: "alert"
}, RT = { class: "selecto-table-wrap" }, zT = { class: "selecto-table" }, BT = { scope: "col" }, VT = [
	"aria-label",
	"aria-pressed",
	"onClick"
], HT = { scope: "row" }, UT = [
	"aria-label",
	"aria-pressed",
	"onClick"
], WT = ["data-selecto-grid-heat"], GT = [
	"aria-label",
	"aria-pressed",
	"onClick"
], KT = /* @__PURE__ */ cr({
	__name: "AggregateGrid",
	props: {
		response: {},
		filters: {},
		colorize: { type: Boolean },
		colorScale: {}
	},
	emits: ["drilldown"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = K(() => {
			try {
				return {
					grid: OT(n.response),
					error: ""
				};
			} catch (e) {
				return {
					grid: null,
					error: String(e)
				};
			}
		}), a = /* @__PURE__ */ F([]), o = /* @__PURE__ */ F("");
		Hn(() => n.response, () => {
			a.value = [], o.value = "";
		});
		let s = (e) => a.value.some((t) => JSON.stringify(t) === JSON.stringify(e));
		function c(e) {
			try {
				a.value = kT(a.value, e), o.value = "";
			} catch (e) {
				o.value = String(e);
			}
		}
		function l(e, t) {
			let n = i.value.grid?.cells.get(TT(e, t));
			return n == null ? "—" : String(n);
		}
		let u = K(() => n.response.gridColor ? n.response.gridColor.maximum : i.value.grid ? MT(i.value.grid) : null);
		function d(e, t) {
			if (!n.colorize) return;
			let r = jT(i.value.grid?.cells.get(TT(e, t)), u.value, n.response.gridColor?.scale ?? n.colorScale ?? "linear");
			return r === null ? void 0 : { background: `color-mix(in srgb, var(--selecto-accent) ${r}%, var(--selecto-panel))` };
		}
		function f(e, t) {
			if (!n.colorize) return;
			let r = jT(i.value.grid?.cells.get(TT(e, t)), u.value, n.response.gridColor?.scale ?? n.colorScale ?? "linear");
			return r === null ? void 0 : String(r);
		}
		function p() {
			i.value.grid && r("drilldown", AT(i.value.grid, a.value, n.filters));
		}
		return (e, t) => i.value.grid ? (z(), B("section", PT, [
			t[1] ||= H("h2", null, "Aggregate grid", -1),
			t[2] ||= H("p", null, "Select cells or whole axes. Selections are combined as a union.", -1),
			H("button", {
				type: "button",
				disabled: !a.value.length,
				onClick: p
			}, "Drill down selected (" + j(a.value.length) + ")", 9, FT),
			H("button", {
				type: "button",
				disabled: !a.value.length,
				onClick: t[0] ||= (e) => a.value = []
			}, "Clear grid selection", 8, IT),
			o.value ? (z(), B("p", LT, j(o.value), 1)) : G("", !0),
			H("div", RT, [H("table", zT, [
				H("caption", null, j(i.value.grid.rowLabel) + " by " + j(i.value.grid.columnLabel) + ": " + j(i.value.grid.measureLabel), 1),
				H("thead", null, [H("tr", null, [H("th", BT, j(i.value.grid.rowLabel), 1), (z(!0), B(R, null, L(i.value.grid.columns, (e) => (z(), B("th", {
					key: e.key,
					scope: "col"
				}, [H("button", {
					type: "button",
					"aria-label": "Select column " + e.label,
					"aria-pressed": s({
						kind: "column",
						column: e.key
					}),
					onClick: (t) => c({
						kind: "column",
						column: e.key
					})
				}, j(e.label), 9, VT)]))), 128))])]),
				H("tbody", null, [(z(!0), B(R, null, L(i.value.grid.rows, (e) => (z(), B("tr", { key: e.key }, [H("th", HT, [H("button", {
					type: "button",
					"aria-label": "Select row " + e.label,
					"aria-pressed": s({
						kind: "row",
						row: e.key
					}),
					onClick: (t) => c({
						kind: "row",
						row: e.key
					})
				}, j(e.label), 9, UT)]), (z(!0), B(R, null, L(i.value.grid.columns, (t) => (z(), B("td", {
					key: t.key,
					style: pe(d(e.key, t.key)),
					"data-selecto-grid-heat": f(e.key, t.key)
				}, [H("button", {
					type: "button",
					"aria-label": "Select cell " + e.label + " / " + t.label,
					"aria-pressed": s({
						kind: "cell",
						row: e.key,
						column: t.key
					}),
					onClick: (n) => c({
						kind: "cell",
						row: e.key,
						column: t.key
					})
				}, j(l(e.key, t.key)), 9, GT)], 12, WT))), 128))]))), 128))])
			])])
		])) : (z(), B("p", NT, j(i.value.error), 1));
	}
}), qT = { class: "selecto-row-modal__header" }, JT = { key: 0 }, YT = {
	key: 0,
	class: "selecto-row-modal__navigation",
	"aria-label": "Result row navigation"
}, XT = ["disabled"], ZT = ["disabled"], QT = {
	key: 1,
	class: "selecto-row-modal__actions",
	"aria-label": "Actions for this row"
}, $T = ["onClick"], eE = { class: "selecto-row-modal__body" }, tE = { class: "selecto-iframe-toolbar" }, nE = ["href"], rE = [
	"src",
	"title",
	"sandbox",
	"referrerpolicy",
	"allow"
], iE = {
	key: 1,
	class: "selecto-empty selecto-empty--large",
	role: "alert"
}, aE = {
	key: 1,
	class: "selecto-row-detail-grid"
}, oE = {
	key: 0,
	class: "selecto-row-detail-nested"
}, sE = { class: "selecto-table-wrap" }, cE = ["aria-label"], lE = { key: 0 }, uE = ["colspan"], dE = {
	key: 1,
	class: "selecto-row-detail-field"
}, fE = { class: "selecto-row-modal__footer" }, pE = /* @__PURE__ */ cr({
	__name: "RowDetailModal",
	props: {
		response: {},
		rowIndex: {},
		action: {},
		columnConfigs: {},
		fields: {},
		rowActions: {}
	},
	emits: [
		"close",
		"navigate",
		"action"
	],
	setup(e, { emit: t }) {
		let n = mc(), r = gs(), i = e, a = t, o = K(() => (i.rowActions ?? []).filter((e) => {
			let t = l.value[e.selection.targetField], n = e.selection.eligibilityField;
			return (typeof t == "string" || typeof t == "number") && (!n || yg(l.value[n]));
		})), s = /* @__PURE__ */ F(null), c = `selecto-row-modal-title-${Math.random().toString(36).slice(2)}`, l = K(() => i.response.rows[i.rowIndex] ?? {}), u = K(() => i.response.columns.filter((e) => !e.hidden)), d = K(() => i.action?.payload.size ?? (i.action?.type === "iframe_modal" ? "xl" : "lg")), f = K(() => i.action?.payload.navigationEnabled !== !1), p = /* @__PURE__ */ new Set([
			"",
			"no-referrer",
			"no-referrer-when-downgrade",
			"origin",
			"origin-when-cross-origin",
			"same-origin",
			"strict-origin",
			"strict-origin-when-cross-origin",
			"unsafe-url"
		]), m = K(() => {
			let e = i.action?.payload.referrerPolicy;
			return e && p.has(e) ? e : "strict-origin-when-cross-origin";
		}), h = K(() => {
			let e = i.action?.payload.title;
			return e ? y(e, !1) : i.action?.name ?? "Record Details";
		}), g = K(() => {
			let e = i.action?.payload.subtitleField;
			if (!e) return "";
			let t = v()[e];
			return t == null ? "" : String(t);
		}), _ = K(() => {
			let e = i.action?.payload.urlTemplate;
			return e ? b(y(e, !0)) : null;
		});
		cc(s, { onEscape: () => a("close") }), Or(() => {
			document.body.classList.add("selecto-modal-open");
		}), jr(() => {
			document.body.classList.remove("selecto-modal-open");
		});
		function v() {
			return hg(l.value);
		}
		function y(e, t) {
			return gg(e, l.value, t);
		}
		function b(e) {
			return _g(e, window.location.href);
		}
		function x(e) {
			return i.columnConfigs?.[e.id]?.alias || e.label;
		}
		function S(e) {
			return i.columnConfigs?.[e.id]?.alias || e.label;
		}
		function C(e) {
			let t = l.value[e.id];
			return Array.isArray(t) ? t.filter((e) => typeof e == "object" && !!e) : [];
		}
		let w = K(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of i.fields ?? []) t.format && e.set(t.id, t.format);
			return e;
		});
		function ee(e, t, n) {
			return i.columnConfigs?.[e]?.format ?? t ?? w.value.get(n ?? e);
		}
		function te(e, t, n, r) {
			if (e == null) return "";
			if (r === "decimal-string") return String(e);
			let i = Tl(e, t, n);
			if (i !== void 0) return i;
			if (n === "yes_no" && typeof e == "boolean") return e ? "Yes" : "No";
			if (n === "plain" && typeof e != "object") return String(e);
			if (T(t) || n === "number" || n === "percent") {
				let r = typeof e == "number" ? e : Number(e);
				if (Number.isFinite(r)) {
					let e = n === "percent" || t === "decimal" || t === "float" ? 2 : 0;
					return new Intl.NumberFormat(void 0, {
						...n === "percent" ? { style: "percent" } : {},
						minimumFractionDigits: e,
						maximumFractionDigits: e
					}).format(r);
				}
			}
			return typeof e == "object" ? JSON.stringify(e) : String(e);
		}
		function T(e) {
			return e === "integer" || e === "decimal" || e === "float";
		}
		return (t, i) => (z(), V(rr, { to: I(n) }, [H("div", Ca({ class: "selecto-modal-backdrop" }, I(r), { onClick: i[4] ||= is((e) => a("close"), ["self"]) }), [H("section", {
			ref_key: "dialog",
			ref: s,
			class: A(["selecto-row-modal", `selecto-row-modal--${d.value}`]),
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": c,
			tabindex: "-1"
		}, [
			H("header", qT, [H("div", null, [
				H("span", null, j(e.action?.type === "iframe_modal" ? "External page" : "Detail row"), 1),
				H("h2", { id: c }, j(h.value), 1),
				g.value ? (z(), B("p", JT, j(g.value), 1)) : G("", !0)
			]), H("button", {
				class: "selecto-modal-close",
				type: "button",
				"aria-label": "Close row details",
				onClick: i[0] ||= (e) => a("close")
			}, [U(I(nh), { "aria-hidden": "true" })])]),
			f.value && e.response.rows.length > 1 ? (z(), B("nav", YT, [
				H("button", {
					type: "button",
					disabled: e.rowIndex === 0,
					onClick: i[1] ||= (t) => a("navigate", e.rowIndex - 1)
				}, [U(I(Hm), { "aria-hidden": "true" }), i[5] ||= W(" Previous ", -1)], 8, XT),
				H("span", null, "Record " + j(e.rowIndex + 1) + " of " + j(e.response.rows.length), 1),
				H("button", {
					type: "button",
					disabled: e.rowIndex >= e.response.rows.length - 1,
					onClick: i[2] ||= (t) => a("navigate", e.rowIndex + 1)
				}, [i[6] ||= W(" Next ", -1), U(I(Um), { "aria-hidden": "true" })], 8, ZT)
			])) : G("", !0),
			o.value.length > 0 ? (z(), B("section", QT, [(z(!0), B(R, null, L(o.value, (e) => (z(), B("button", {
				key: e.id,
				class: A(["selecto-button selecto-button--small", { "selecto-button--danger": e.destructive }]),
				type: "button",
				onClick: (t) => a("action", e, l.value[e.selection.targetField])
			}, j(e.label), 11, $T))), 128))])) : G("", !0),
			H("div", eE, [e.action?.type === "iframe_modal" ? (z(), B(R, { key: 0 }, [H("div", tE, [i[8] ||= H("p", null, "This page is supplied by the domain host.", -1), _.value ? (z(), B("a", {
				key: 0,
				href: _.value,
				target: "_blank",
				rel: "noopener noreferrer"
			}, [i[7] ||= W(" Open in new tab ", -1), U(I(Gm), { "aria-hidden": "true" })], 8, nE)) : G("", !0)]), _.value ? (z(), B("iframe", {
				key: 0,
				class: "selecto-row-modal__iframe",
				src: _.value,
				title: h.value,
				sandbox: e.action.payload.sandbox ?? "allow-scripts",
				referrerpolicy: m.value,
				allow: e.action.payload.allow,
				loading: "lazy"
			}, null, 8, rE)) : (z(), B("div", iE, " This row did not produce a safe external-page URL. "))], 64)) : (z(), B("div", aE, [(z(!0), B(R, null, L(u.value, (e) => (z(), B(R, { key: e.id }, [e.type === "nested" ? (z(), B("section", oE, [H("h3", null, j(x(e)), 1), H("div", sE, [H("table", {
				class: "selecto-nested-table",
				"aria-label": `${x(e)} row details`
			}, [H("thead", null, [H("tr", null, [(z(!0), B(R, null, L(e.nestedFields ?? [], (e) => (z(), B("th", {
				key: e.id,
				class: A({ "selecto-numeric": T(e.type) })
			}, j(S(e)), 3))), 128))])]), H("tbody", null, [(z(!0), B(R, null, L(C(e), (t, n) => (z(), B("tr", { key: n }, [(z(!0), B(R, null, L(e.nestedFields ?? [], (e) => (z(), B("td", {
				key: e.id,
				class: A({ "selecto-numeric": T(e.type) })
			}, j(te(t[e.key], e.type, ee(e.id, e.format), e.encoding)), 3))), 128))]))), 128)), C(e).length === 0 ? (z(), B("tr", lE, [H("td", {
				colspan: e.nestedFields?.length ?? 1,
				class: "selecto-nested-empty"
			}, "No data", 8, uE)])) : G("", !0)])], 8, cE)])])) : (z(), B("div", dE, [H("dt", null, j(x(e)), 1), H("dd", { class: A({ "selecto-numeric": T(e.type) }) }, j(te(l.value[e.id], e.type, ee(e.id, e.format, e.field), e.encoding) || "—"), 3)]))], 64))), 128))]))]),
			H("footer", fE, [H("button", {
				class: "selecto-button",
				type: "button",
				onClick: i[3] ||= (e) => a("close")
			}, "Close")])
		], 2)], 16)], 8, ["to"]));
	}
});
//#endregion
//#region src/lib/recordEditor.ts
function mE(e) {
	return !e.readonly && e.control !== "datetime-local" && e.type !== "datetime";
}
function hE(e) {
	if (!e.some((e) => (e.section ?? "") !== "")) return [{
		label: "",
		fields: e
	}];
	let t = [];
	return e.forEach((e) => {
		let n = e.section || "Other", r = t.at(-1);
		r && r.label === n ? r.fields.push(e) : t.push({
			label: n,
			fields: [e]
		});
	}), t;
}
function gE(e, t) {
	if (e == null) return "";
	let n = String(e);
	return t === "datetime-local" && (n = n.replace(" ", "T").replace(/(?:Z|[+-]\d\d:?\d\d)$/u, "")), n;
}
function _E(e) {
	return e == null || String(e) === "" ? "—" : String(e);
}
function vE(e) {
	let t = {};
	return e.editor.fields.forEach((n) => {
		if (!mE(n)) return;
		let r = e.values[n.field];
		t[n.field] = n.control === "checkbox" ? r === !0 || r === 1 || r === "1" || r === "true" : gE(r, n.control);
	}), t;
}
function yE(e) {
	return JSON.stringify(Object.keys(e).sort().map((t) => [t, e[t]]));
}
function bE(e, t) {
	let n = e.options ?? [], r = new Set(n.map((e) => String(e.value))), i = t !== "", a = [];
	return (e.nullable || !i) && a.push({
		value: "",
		label: e.nullable ? "— None —" : e.required ? "— Select —" : "— Blank —",
		...e.required ? { disabled: !0 } : {}
	}), i && !r.has(t) && a.push({
		value: t,
		label: `Current value — ${t} (not in current choices)`,
		legacy: !0
	}), n.forEach((e) => a.push({
		value: String(e.value),
		label: e.label
	})), a;
}
function xE(e, t, n) {
	let r = Object.fromEntries(e.editor.fields.filter(mE).map((e) => [e.field, n[e.field] ?? ""]));
	return {
		schema: "selecto.spa.record-save-request/v1",
		domainId: e.domainId,
		editorId: e.editorId,
		recordId: e.recordId,
		originalToken: t,
		values: r
	};
}
function SE(e) {
	let t = {};
	return (e ?? []).forEach((e) => {
		let n = /^values\.(.+)$/u.exec(e.path ?? "");
		n && !(n[1] in t) && (t[n[1]] = e.message);
	}), t;
}
//#endregion
//#region src/components/SelectoRecordEditor.vue?vue&type=script&setup=true&lang.ts
var CE = { class: "selecto-row-modal__header" }, wE = { key: 0 }, TE = {
	key: 0,
	class: "selecto-row-modal__navigation",
	"aria-label": "Result row navigation"
}, EE = ["disabled"], DE = ["disabled"], OE = { class: "selecto-row-modal__body" }, kE = {
	key: 0,
	class: "selecto-note",
	role: "status"
}, AE = {
	key: 1,
	class: "selecto-alert",
	role: "alert"
}, jE = { class: "selecto-record-editor__identity" }, ME = ["aria-label"], NE = { key: 0 }, PE = { class: "selecto-record-editor__fields" }, FE = ["data-field"], IE = ["for"], LE = {
	key: 0,
	"aria-hidden": "true"
}, RE = ["id"], zE = [
	"id",
	"onUpdate:modelValue",
	"rows",
	"required",
	"placeholder",
	"aria-invalid",
	"aria-describedby",
	"disabled"
], BE = [
	"id",
	"onUpdate:modelValue",
	"required",
	"aria-invalid",
	"aria-describedby",
	"disabled"
], VE = ["value", "disabled"], HE = [
	"id",
	"onUpdate:modelValue",
	"aria-describedby",
	"disabled"
], UE = [
	"id",
	"onUpdate:modelValue",
	"type",
	"step",
	"required",
	"placeholder",
	"aria-invalid",
	"aria-describedby",
	"disabled"
], WE = ["id"], GE = ["id"], KE = ["aria-label"], qE = { class: "selecto-table-wrap" }, JE = { class: "selecto-nested-table" }, YE = { key: 0 }, XE = ["colspan"], ZE = { class: "selecto-record-editor__footer" }, QE = ["disabled"], $E = {
	key: 3,
	class: "selecto-record-editor__actions",
	"aria-labelledby": "selecto-record-editor-actions"
}, eD = ["disabled", "onClick"], tD = "The record was reloaded with its newer values.", nD = /* @__PURE__ */ cr({
	__name: "SelectoRecordEditor",
	props: {
		adapter: {},
		domainId: {},
		editorId: {},
		recordId: {},
		title: { default: void 0 },
		size: { default: "lg" },
		navigation: { default: null },
		notice: { default: null }
	},
	emits: [
		"close",
		"saved",
		"action",
		"navigate"
	],
	setup(e, { expose: t, emit: n }) {
		let r = mc(), i = e, a = n, o = gs(), s = /* @__PURE__ */ F(null), c = `selecto-record-editor-${Math.random().toString(36).slice(2)}`, l = /* @__PURE__ */ F(null), u = /* @__PURE__ */ F(""), d = /* @__PURE__ */ Rt({}), f = /* @__PURE__ */ F({}), p = /* @__PURE__ */ F(!1), m = /* @__PURE__ */ F(!1), h = /* @__PURE__ */ F(null), g = /* @__PURE__ */ F(null), _ = /* @__PURE__ */ F("success"), v = /* @__PURE__ */ F(!1), y = /* @__PURE__ */ F({}), b = 0, x = K(() => i.title ?? l.value?.editor.title ?? "Edit record"), S = K(() => hE(l.value?.editor.fields ?? [])), C = K(() => yE({ ...d }) !== yE(f.value));
		cc(s, { onEscape: T });
		async function w(e = null) {
			if (!i.adapter.loadRecordEditor) {
				h.value = "This host does not provide the record editor.";
				return;
			}
			let t = ++b;
			p.value = !0, h.value = null;
			try {
				let n = await i.adapter.loadRecordEditor({
					domainId: i.domainId,
					editorId: i.editorId,
					recordId: i.recordId
				});
				if (t !== b) return;
				ee(n), v.value = !1, y.value = {}, g.value = e, _.value = "success";
			} catch (e) {
				t === b && (h.value = e instanceof Error ? e.message : String(e));
			} finally {
				t === b && (p.value = !1);
			}
		}
		function ee(e) {
			l.value = e, u.value = e.originalToken;
			let t = vE(e);
			Object.keys(d).forEach((e) => {
				delete d[e];
			}), Object.assign(d, t), f.value = { ...t };
		}
		async function te() {
			let e = l.value;
			if (!(!e || !i.adapter.saveRecord || !C.value)) {
				m.value = !0, g.value = null, v.value = !1, y.value = {};
				try {
					let t = await i.adapter.saveRecord(xE(e, u.value, { ...d }));
					t.authorized && t.values && t.originalToken ? ee({
						...e,
						values: t.values,
						collections: t.collections ?? e.collections,
						originalToken: t.originalToken
					}) : f.value = { ...d }, g.value = t.message, _.value = "success", a("saved", t);
				} catch (e) {
					let t = e;
					y.value = SE(t.issues), v.value = t.code === "record_changed" || t.code === "invalid_record_token", g.value = t.message ?? "The record could not be saved.", _.value = "error";
				} finally {
					m.value = !1;
				}
			}
		}
		function T() {
			C.value && !m.value && !globalThis.confirm?.("Discard the unsaved changes to this record?") || a("close");
		}
		function ne(e) {
			C.value && !globalThis.confirm?.("Discard the unsaved changes to this record?") || a("navigate", e);
		}
		function re(e) {
			return `${c}-${e.replace(/[^A-Za-z0-9_-]/gu, "-")}`;
		}
		function ie(e) {
			let t = [e.help ? `${re(e.field)}-help` : "", y.value[e.field] ? `${re(e.field)}-error` : ""].filter(Boolean);
			return t.length > 0 ? t.join(" ") : void 0;
		}
		return Hn(() => [i.recordId, i.editorId], () => {
			w(i.notice);
		}), Or(() => {
			w(i.notice);
		}), t({ reload: w }), (t, n) => (z(), V(rr, { to: I(r) }, [H("div", Ca({ class: "selecto-modal-backdrop" }, I(o), { onClick: is(T, ["self"]) }), [H("section", {
			ref_key: "dialog",
			ref: s,
			class: A(["selecto-row-modal selecto-record-editor", `selecto-row-modal--${e.size}`]),
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": c,
			tabindex: "-1"
		}, [
			H("header", CE, [H("div", null, [
				n[4] ||= H("span", null, "Record editor", -1),
				H("h2", { id: c }, j(x.value), 1),
				l.value?.editor.description ? (z(), B("p", wE, j(l.value.editor.description), 1)) : G("", !0)
			]), H("button", {
				class: "selecto-modal-close",
				type: "button",
				"aria-label": "Close record editor",
				onClick: T
			}, [U(I(nh), { "aria-hidden": "true" })])]),
			e.navigation && e.navigation.total > 1 ? (z(), B("nav", TE, [
				H("button", {
					type: "button",
					disabled: e.navigation.index === 0,
					onClick: n[0] ||= (e) => ne(-1)
				}, [U(I(Hm), { "aria-hidden": "true" }), n[5] ||= W(" Previous ", -1)], 8, EE),
				H("span", null, "Record " + j(e.navigation.index + 1) + " of " + j(e.navigation.total), 1),
				H("button", {
					type: "button",
					disabled: e.navigation.index >= e.navigation.total - 1,
					onClick: n[1] ||= (e) => ne(1)
				}, [n[6] ||= W(" Next ", -1), U(I(Um), { "aria-hidden": "true" })], 8, DE)
			])) : G("", !0),
			H("div", OE, [p.value ? (z(), B("p", kE, "Loading record…")) : h.value ? (z(), B("div", AE, [W(j(h.value) + " ", 1), H("button", {
				class: "selecto-button selecto-button--small",
				type: "button",
				onClick: n[2] ||= (e) => w()
			}, "Try again")])) : l.value ? (z(), B("form", {
				key: 2,
				class: "selecto-record-editor__form",
				novalidate: "",
				onSubmit: is(te, ["prevent"])
			}, [
				H("p", jE, [n[7] ||= H("strong", null, "Record:", -1), W(" " + j(l.value.recordId), 1)]),
				(z(!0), B(R, null, L(S.value, (e) => (z(), B("section", {
					key: e.label || "fields",
					class: "selecto-record-editor__section",
					"aria-label": e.label || void 0
				}, [e.label ? (z(), B("h3", NE, j(e.label), 1)) : G("", !0), H("div", PE, [(z(!0), B(R, null, L(e.fields, (e) => (z(), B("div", {
					key: e.field,
					class: A(["selecto-record-editor__field", { "is-readonly": !I(mE)(e) }]),
					"data-field": e.field
				}, [
					H("label", { for: re(e.field) }, [W(j(e.label), 1), e.required && I(mE)(e) ? (z(), B("span", LE, " *")) : G("", !0)], 8, IE),
					I(mE)(e) ? e.control === "textarea" ? Fn((z(), B("textarea", {
						key: 1,
						id: re(e.field),
						"onUpdate:modelValue": (t) => d[e.field] = t,
						rows: e.rows ?? 4,
						required: e.required,
						placeholder: e.placeholder,
						"aria-invalid": y.value[e.field] ? "true" : void 0,
						"aria-describedby": ie(e),
						disabled: m.value
					}, null, 8, zE)), [[Go, d[e.field]]]) : e.control === "select" ? Fn((z(), B("select", {
						key: 2,
						id: re(e.field),
						"onUpdate:modelValue": (t) => d[e.field] = t,
						required: e.required,
						"aria-invalid": y.value[e.field] ? "true" : void 0,
						"aria-describedby": ie(e),
						disabled: m.value
					}, [(z(!0), B(R, null, L(I(bE)(e, f.value[e.field] ?? ""), (e) => (z(), B("option", {
						key: `${e.legacy ? "legacy:" : ""}${e.value}`,
						value: e.value,
						disabled: e.disabled
					}, j(e.label), 9, VE))), 128))], 8, BE)), [[Yo, d[e.field]]]) : e.control === "checkbox" ? Fn((z(), B("input", {
						key: 3,
						id: re(e.field),
						"onUpdate:modelValue": (t) => d[e.field] = t,
						type: "checkbox",
						"aria-describedby": ie(e),
						disabled: m.value
					}, null, 8, HE)), [[Ko, d[e.field]]]) : Fn((z(), B("input", {
						key: 4,
						id: re(e.field),
						"onUpdate:modelValue": (t) => d[e.field] = t,
						type: e.control,
						step: e.control === "number" ? "any" : void 0,
						required: e.required,
						placeholder: e.placeholder,
						"aria-invalid": y.value[e.field] ? "true" : void 0,
						"aria-describedby": ie(e),
						disabled: m.value
					}, null, 8, UE)), [[$o, d[e.field]]]) : (z(), B("output", {
						key: 0,
						id: re(e.field),
						class: "selecto-record-editor__readonly"
					}, j(I(_E)(l.value.values[e.field])), 9, RE)),
					e.help ? (z(), B("small", {
						key: 5,
						id: `${re(e.field)}-help`,
						class: "selecto-record-editor__help"
					}, j(e.help), 9, WE)) : G("", !0),
					y.value[e.field] ? (z(), B("small", {
						key: 6,
						id: `${re(e.field)}-error`,
						class: "selecto-record-editor__error"
					}, j(y.value[e.field]), 9, GE)) : G("", !0)
				], 10, FE))), 128))])], 8, ME))), 128)),
				(z(!0), B(R, null, L(l.value.editor.collections, (e) => (z(), B("section", {
					key: e.id,
					class: "selecto-record-editor__collection",
					"aria-label": e.label
				}, [H("h3", null, j(e.label), 1), H("div", qE, [H("table", JE, [H("thead", null, [H("tr", null, [(z(!0), B(R, null, L(e.fields, (e) => (z(), B("th", {
					key: e.field,
					scope: "col"
				}, j(e.label), 1))), 128))])]), H("tbody", null, [(z(!0), B(R, null, L(l.value.collections[e.id] ?? [], (t, n) => (z(), B("tr", { key: n }, [(z(!0), B(R, null, L(e.fields, (e) => (z(), B("td", { key: e.field }, j(I(_E)(t[e.field])), 1))), 128))]))), 128)), (l.value.collections[e.id] ?? []).length === 0 ? (z(), B("tr", YE, [H("td", {
					colspan: e.fields.length,
					class: "selecto-nested-empty"
				}, j(e.emptyLabel ?? "No records."), 9, XE)])) : G("", !0)])])])], 8, KE))), 128)),
				g.value ? (z(), B("div", {
					key: 0,
					class: A(["selecto-record-editor__result", `is-${_.value}`]),
					role: "status"
				}, [W(j(g.value) + " ", 1), v.value ? (z(), B("button", {
					key: 0,
					class: "selecto-button selecto-button--small",
					type: "button",
					onClick: n[3] ||= (e) => w(tD)
				}, " Reload the record ")) : G("", !0)], 2)) : G("", !0),
				H("footer", ZE, [H("button", {
					class: "selecto-button",
					type: "button",
					onClick: T
				}, "Cancel"), H("button", {
					class: "selecto-button selecto-button--primary",
					type: "submit",
					disabled: m.value || !C.value
				}, j(m.value ? "Saving…" : l.value.editor.submitLabel ?? "Save changes"), 9, QE)])
			], 32)) : G("", !0), l.value && l.value.actions.length > 0 ? (z(), B("section", $E, [
				n[8] ||= H("h3", { id: "selecto-record-editor-actions" }, "Operational actions", -1),
				n[9] ||= H("p", null, "Choose an action to open its form. Actions run separately from profile Save.", -1),
				H("div", null, [(z(!0), B(R, null, L(l.value.actions, (e) => (z(), B("button", {
					key: e.id,
					class: "selecto-button",
					type: "button",
					disabled: m.value,
					onClick: (t) => a("action", e, l.value.recordId)
				}, j(e.label), 9, eD))), 128))])
			])) : G("", !0)])
		], 2)], 16)], 8, ["to"]));
	}
}), rD = { class: "selecto-row-modal__header" }, iD = { class: "selecto-row-modal__body" }, aD = { class: "selecto-iframe-toolbar" }, oD = ["href"], sD = ["src", "title"], cD = /* @__PURE__ */ cr({
	__name: "SelectoLinkModal",
	props: {
		href: {},
		title: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = mc(), r = t, i = gs(), a = /* @__PURE__ */ F(null), o = `selecto-link-modal-${Math.random().toString(36).slice(2)}`;
		return cc(a, { onEscape: () => r("close") }), (t, s) => (z(), V(rr, { to: I(n) }, [H("div", Ca({ class: "selecto-modal-backdrop" }, I(i), { onClick: s[1] ||= is((e) => r("close"), ["self"]) }), [H("section", {
			ref_key: "dialog",
			ref: a,
			class: "selecto-row-modal selecto-row-modal--xl",
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": o,
			tabindex: "-1"
		}, [H("header", rD, [H("div", null, [s[2] ||= H("span", null, "Linked page", -1), H("h2", { id: o }, j(e.title), 1)]), H("button", {
			class: "selecto-modal-close",
			type: "button",
			"aria-label": "Close linked page",
			onClick: s[0] ||= (e) => r("close")
		}, [U(I(nh), { "aria-hidden": "true" })])]), H("div", iD, [H("div", aD, [s[4] ||= H("p", null, "This page is supplied by the domain host.", -1), H("a", {
			href: e.href,
			target: "_blank",
			rel: "noopener noreferrer"
		}, [s[3] ||= W("Open in new tab ", -1), U(I(Gm), { "aria-hidden": "true" })], 8, oD)]), H("iframe", {
			class: "selecto-row-modal__iframe",
			src: e.href,
			title: e.title,
			sandbox: "allow-scripts",
			referrerpolicy: "strict-origin-when-cross-origin",
			loading: "lazy"
		}, null, 8, sD)])], 512)], 16)], 8, ["to"]));
	}
}), lD = {
	class: "selecto-panel selecto-rows-control",
	"aria-label": "Rows"
}, uD = ["value", "disabled"], dD = ["value"], fD = /* @__PURE__ */ cr({
	__name: "RowsControl",
	props: {
		modelValue: {},
		loading: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = K(() => [.../* @__PURE__ */ new Set([
			n.modelValue,
			10,
			30,
			50,
			100
		])].sort((e, t) => e - t));
		function a(e) {
			r("update:modelValue", Number(e.target.value));
		}
		return (t, n) => (z(), B("section", lD, [
			n[1] ||= H("div", { class: "selecto-panel__header" }, [H("h2", null, "Rows")], -1),
			H("label", null, [n[0] ||= H("span", null, "Rows per page", -1), H("select", {
				value: e.modelValue,
				disabled: e.loading,
				"aria-label": "Rows per page",
				onChange: a
			}, [(z(!0), B(R, null, L(i.value, (e) => (z(), B("option", {
				key: e,
				value: e
			}, j(e), 9, dD))), 128))], 40, uD)]),
			n[2] ||= H("p", null, "Changes apply when you run the query.", -1)
		]));
	}
}), pD = {
	class: "selecto-saved-queries",
	"aria-labelledby": "selecto-saved-queries-heading"
}, mD = { class: "selecto-saved-query-heading" }, hD = { id: "selecto-saved-queries-heading" }, gD = ["disabled"], _D = {
	key: 0,
	class: "selecto-note"
}, vD = {
	key: 1,
	class: "selecto-alert",
	role: "alert"
}, yD = {
	key: 2,
	class: "selecto-note",
	role: "status"
}, bD = {
	key: 3,
	class: "selecto-note"
}, xD = {
	key: 4,
	class: "selecto-saved-query-list"
}, SD = [
	"title",
	"disabled",
	"onClick"
], CD = {
	key: 0,
	class: "selecto-saved-query-scope"
}, wD = {
	key: 1,
	class: "selecto-saved-query-folder"
}, TD = { key: 2 }, ED = ["disabled", "onClick"], DD = [
	"disabled",
	"aria-label",
	"onClick"
], OD = {
	key: 0,
	class: "selecto-control"
}, kD = ["disabled"], AD = ["value"], jD = { class: "selecto-control" }, MD = ["disabled"], ND = ["disabled"], PD = { key: 1 }, FD = { role: "status" }, ID = { class: "selecto-saved-query-confirm" }, LD = ["disabled"], RD = ["disabled"], zD = /* @__PURE__ */ cr({
	__name: "SavedQueryPanel",
	props: {
		savedViews: {},
		loading: { type: Boolean },
		busy: { type: Boolean },
		error: { default: null },
		v2: {
			type: Boolean,
			default: !1
		},
		targets: { default: () => [] },
		loaded: { default: null },
		dirty: {
			type: Boolean,
			default: !1
		}
	},
	emits: [
		"save",
		"apply",
		"delete",
		"refresh"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = eg(), a = (e, t) => i.value(e, t), o = /* @__PURE__ */ F(""), s = /* @__PURE__ */ F(""), c = /* @__PURE__ */ F(!1);
		Hn(() => n.targets, (e) => {
			e.some((e) => e.id === s.value) || (s.value = e.find((e) => e.default)?.id ?? e[0]?.id ?? "");
		}, { immediate: !0 }), Hn(() => [n.loaded?.id, n.loaded?.revision], () => {
			c.value = !1;
		});
		function l() {
			let e = o.value.trim();
			e !== "" && r("save", n.v2 ? {
				name: e,
				operation: "new",
				...s.value ? { target: s.value } : {}
			} : { name: e });
		}
		function u() {
			!n.loaded || !c.value || r("save", {
				name: n.loaded.name,
				operation: "update",
				view: n.loaded
			});
		}
		function d(e) {
			let t = e.scope ?? (e.readonly ? "client" : "user");
			return t === "priv" ? "Privilege" : t === "client" ? "Client" : "Personal";
		}
		function f(e) {
			return `${e.charAt(0).toUpperCase()}${e.slice(1)} view`;
		}
		return (t, n) => (z(), B("section", pD, [
			H("header", mD, [H("h2", hD, j(a("saved.title")), 1), H("button", {
				class: "selecto-saved-query-refresh",
				type: "button",
				disabled: e.busy,
				onClick: n[0] ||= (e) => t.$emit("refresh")
			}, " Refresh ", 8, gD)]),
			e.v2 && e.loaded?.readonly ? (z(), B("p", _D, j(a("saved.readOnly")), 1)) : G("", !0),
			e.error ? (z(), B("p", vD, j(e.error), 1)) : G("", !0),
			e.loading ? (z(), B("p", yD, "Loading saved queries…")) : e.savedViews.length === 0 ? (z(), B("p", bD, j(a("saved.none")), 1)) : (z(), B("ul", xD, [(z(!0), B(R, null, L(e.savedViews, (n) => (z(), B("li", {
				key: n.id,
				class: A({ "is-loaded": e.loaded?.id === n.id })
			}, [
				H("button", {
					class: "selecto-saved-query-open",
					type: "button",
					title: f(n.view),
					disabled: e.busy,
					onClick: (e) => t.$emit("apply", n)
				}, j(n.name), 9, SD),
				e.v2 ? (z(), B("span", CD, j(d(n)), 1)) : G("", !0),
				e.v2 && n.folder ? (z(), B("small", wD, j(n.folder), 1)) : G("", !0),
				n.readonly ? G("", !0) : (z(), B("div", TD, [e.v2 ? G("", !0) : (z(), B("button", {
					key: 0,
					class: "selecto-button selecto-button--small",
					type: "button",
					disabled: e.busy,
					onClick: (e) => t.$emit("save", { name: n.name })
				}, " Update ", 8, ED)), H("button", {
					class: "selecto-saved-query-delete",
					type: "button",
					disabled: e.busy,
					"aria-label": `Delete saved query ${n.name}`,
					onClick: (e) => t.$emit("delete", n)
				}, " Delete ", 8, DD)]))
			], 2))), 128))])),
			H("form", {
				class: "selecto-saved-query-form",
				onSubmit: is(l, ["prevent"])
			}, [
				e.v2 && e.targets.length > 0 ? (z(), B("label", OD, [n[4] ||= H("span", null, "Save for", -1), Fn(H("select", {
					"onUpdate:modelValue": n[1] ||= (e) => s.value = e,
					required: "",
					disabled: e.busy
				}, [(z(!0), B(R, null, L(e.targets, (e) => (z(), B("option", {
					key: e.id,
					value: e.id
				}, j(e.label), 9, AD))), 128))], 8, kD), [[Yo, s.value]])])) : G("", !0),
				H("label", jD, [n[5] ||= H("span", null, "Name", -1), Fn(H("input", {
					"onUpdate:modelValue": n[2] ||= (e) => o.value = e,
					maxlength: "30",
					autocomplete: "off",
					placeholder: "e.g. Active catalog",
					required: "",
					disabled: e.busy
				}, null, 8, MD), [[Go, o.value]])]),
				H("button", {
					class: "selecto-button selecto-button--primary",
					type: "submit",
					disabled: e.busy || o.value.trim() === ""
				}, j(e.busy ? "Saving…" : e.v2 ? a("saved.saveNew") : a("saved.saveCurrent")), 9, ND),
				e.v2 ? G("", !0) : (z(), B("p", PD, "Saving an existing name updates it after the host validates the complete query again."))
			], 32),
			e.v2 && e.loaded && !e.loaded.readonly && e.loaded.revision ? (z(), B("form", {
				key: 5,
				class: "selecto-saved-query-form selecto-saved-query-update",
				onSubmit: is(u, ["prevent"])
			}, [
				H("p", FD, "Editing " + j(e.loaded.name) + " — " + j(e.dirty ? "unsaved changes" : "unchanged"), 1),
				H("label", ID, [Fn(H("input", {
					"onUpdate:modelValue": n[3] ||= (e) => c.value = e,
					type: "checkbox",
					required: "",
					disabled: e.busy
				}, null, 8, LD), [[Ko, c.value]]), n[6] ||= H("span", null, "Replace this saved view with the current query", -1)]),
				H("button", {
					class: "selecto-button",
					type: "submit",
					disabled: e.busy || !c.value
				}, j(a("saved.update")), 9, RD)
			], 32)) : G("", !0)
		]));
	}
}), BD = { class: "selecto-selection-config selecto-order-direction" }, VD = [
	"value",
	"aria-label",
	"onChange"
], HD = /* @__PURE__ */ cr({
	__name: "SortBuilder",
	props: {
		fields: {},
		modelValue: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = K(() => n.modelValue.map((e) => e.field));
		function a(e) {
			r("update:modelValue", e.map((e) => s(e) ?? {
				field: e,
				direction: "asc"
			}));
		}
		function o(e, t) {
			let i = t.target.value;
			r("update:modelValue", n.modelValue.map((t) => t.field === e ? {
				...t,
				direction: i
			} : t));
		}
		function s(e) {
			return n.modelValue.find((t) => t.field === e);
		}
		return (t, n) => (z(), V(ew, {
			"model-value": i.value,
			fields: e.fields,
			title: "Order by",
			"aria-label": "Order picker",
			"search-label": "Filter available sort fields",
			"set-label": "Set sort fields",
			hint: "Earlier fields have higher sort priority.",
			"empty-label": "Database default order",
			"picker-class": "selecto-sort-picker",
			noun: "sort fields",
			"onUpdate:modelValue": a
		}, {
			config: Pn(({ field: e }) => [H("label", BD, [n[1] ||= H("span", null, "Direction", -1), H("select", {
				value: s(e.id)?.direction ?? "asc",
				"aria-label": `Direction for ${e.label}`,
				onChange: (t) => o(e.id, t)
			}, [...n[0] ||= [H("option", { value: "asc" }, "Ascending", -1), H("option", { value: "desc" }, "Descending", -1)]], 40, VD)])]),
			_: 1
		}, 8, ["model-value", "fields"]));
	}
}), UD = ["data-selecto-color-scheme"], WD = { class: "selecto-masthead" }, GD = { class: "selecto-brand" }, KD = { class: "selecto-product" }, qD = { class: "selecto-explorer__topbar" }, JD = { class: "selecto-explorer__identity" }, YD = { class: "selecto-eyebrow" }, XD = {
	key: 0,
	class: "selecto-contract-line"
}, ZD = { class: "selecto-contract-badge" }, QD = ["title"], $D = { class: "selecto-explorer__actions" }, eO = {
	key: 0,
	class: "selecto-private-mode"
}, tO = ["href"], nO = {
	key: 2,
	class: "selecto-export-options",
	role: "group",
	"aria-label": "Export all matched rows"
}, rO = [
	"aria-label",
	"disabled",
	"onClick"
], iO = ["href"], aO = ["href"], oO = { class: "selecto-control" }, sO = ["value", "disabled"], cO = ["value"], lO = {
	key: 0,
	class: "selecto-alert",
	role: "alert"
}, uO = {
	key: 1,
	class: "selecto-alert",
	role: "alert"
}, dO = {
	key: 2,
	class: "selecto-canonical-notice",
	"data-selecto-canonical-unsupported": ""
}, fO = ["data-selecto-unsupported-feature"], pO = {
	key: 3,
	class: "selecto-action-notice",
	role: "status"
}, mO = {
	key: 4,
	class: "selecto-root-mode",
	role: "group",
	"aria-label": "Query mode"
}, hO = ["name", "checked"], gO = { key: 0 }, _O = [
	"name",
	"checked",
	"disabled"
], vO = { key: 1 }, yO = [
	"name",
	"checked",
	"disabled"
], bO = {
	key: 2,
	role: "status"
}, xO = {
	key: 3,
	role: "status"
}, SO = { key: 7 }, CO = ["data-selecto-refusal-reason", "data-selecto-refusal-family"], wO = { class: "selecto-builder-tray-header" }, TO = ["aria-label", "title"], EO = { key: 0 }, DO = {
	class: "selecto-builder-tabs",
	role: "tablist",
	"aria-label": "Explorer sections"
}, OO = ["aria-selected"], kO = ["aria-selected"], AO = ["aria-selected"], jO = {
	id: "selecto-builder-view-panel",
	class: "selecto-builder-panel",
	role: "tabpanel",
	"aria-labelledby": "selecto-builder-view-tab"
}, MO = {
	class: "selecto-tabs",
	"aria-label": "View mode"
}, NO = ["onClick"], PO = {
	key: 0,
	class: "selecto-rollup-control selecto-denormalization-control"
}, FO = {
	class: "selecto-row-click-control",
	"aria-labelledby": "selecto-row-click-heading"
}, IO = { class: "selecto-control" }, LO = ["value"], RO = {
	key: 0,
	class: "selecto-row-click-control__description"
}, zO = {
	key: 0,
	class: "selecto-grid-options"
}, BO = ["disabled"], VO = ["checked", "disabled"], HO = { class: "selecto-control" }, UO = ["value", "disabled"], WO = {
	key: 1,
	class: "selecto-rollup-control"
}, GO = {
	key: 0,
	id: "selecto-builder-saved-panel",
	class: "selecto-builder-panel",
	role: "tabpanel",
	"aria-labelledby": "selecto-builder-saved-tab"
}, KO = {
	id: "selecto-builder-filters-panel",
	class: "selecto-builder-panel",
	role: "tabpanel",
	"aria-labelledby": "selecto-builder-filters-tab"
}, qO = {
	key: 1,
	class: "selecto-artifact-links",
	"aria-label": "Published domain artifacts"
}, JO = ["href"], YO = {
	key: 2,
	role: "status"
}, XO = {
	key: 3,
	class: "selecto-query-options",
	"data-selecto-query-options": ""
}, ZO = {
	key: 0,
	class: "selecto-rollup-control"
}, QO = ["checked", "onChange"], $O = {
	key: 1,
	class: "selecto-control"
}, ek = ["value", "onChange"], tk = ["value"], nk = ["href"], rk = {
	key: 4,
	class: "selecto-as-of-controls",
	"data-selecto-as-of": ""
}, ik = { class: "selecto-control" }, ak = ["value"], ok = { class: "selecto-control" }, sk = ["value"], ck = {
	key: 5,
	class: "selecto-control"
}, lk = ["value", "disabled"], uk = {
	class: "selecto-builder-run",
	"aria-label": "Run query controls"
}, dk = ["disabled"], fk = ["aria-busy"], pk = ["aria-label"], mk = {
	key: 0,
	class: "selecto-note selecto-results-note",
	role: "status",
	"data-selecto-results-note": ""
}, hk = {
	key: 2,
	class: "selecto-bulk-action-bar",
	"aria-label": "Actions for selected rows"
}, gk = [
	"disabled",
	"title",
	"onClick"
], _k = /* @__PURE__ */ cr({
	__name: "SelectoExplorer",
	props: {
		adapter: {},
		domainId: {},
		pageSize: {},
		title: { default: "Selecto Explorer" },
		urlState: { default: "shareable" },
		theme: {},
		messages: {},
		initialState: {},
		headerLinks: {},
		apiConsoleUrl: {}
	},
	emits: ["titlechange"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = $h(() => n.messages), a = (e, t) => i.value(e, t), o = K(() => (bs(n.theme), ys(n.theme)));
		hs(o);
		let s = /* @__PURE__ */ F(null), c = lr(), l = rb(n.urlState), u = /* @__PURE__ */ F(l.raw), d = /* @__PURE__ */ F(l.error), f = /* @__PURE__ */ F(l.refusal ?? null), p = /* @__PURE__ */ F(Qy(n.urlState)), m = /* @__PURE__ */ F(l.raw === null ? p.value === null ? "basic" : "root" : "nested"), h = K({
			get: () => m.value === "root",
			set: (e) => {
				m.value = e ? "root" : "basic";
			}
		}), g = /* @__PURE__ */ F(null), _ = /* @__PURE__ */ F(null), v = /* @__PURE__ */ F(!1), y = /* @__PURE__ */ F(null), b = /* @__PURE__ */ F(null), x = 0, S = /* @__PURE__ */ F(!1), C = /* @__PURE__ */ F(null), w = /* @__PURE__ */ F(!1), ee = /* @__PURE__ */ F(null), te = 0, T = /* @__PURE__ */ F(!1), ne = /* @__PURE__ */ F(!1), re = K(() => p.value !== null || T.value), ie = K(() => u.value !== null || ne.value), ae = K(() => !!M.value && !w.value && !v.value && (!!C.value || !!_.value || re.value || ie.value)), oe = mr(), se = gr(), E = /* @__PURE__ */ F(null), D = /* @__PURE__ */ F(null), O = /* @__PURE__ */ F(null), k = /* @__PURE__ */ F(null), ce = /* @__PURE__ */ F(null), le = new $v(), ue = null, de = !1, fe = !1, me = /* @__PURE__ */ F("view"), he = /* @__PURE__ */ F(!1), ge = /* @__PURE__ */ F(null), _e = /* @__PURE__ */ F(null), ve = /* @__PURE__ */ F(null), ye = /* @__PURE__ */ F(!1), be = /* @__PURE__ */ F(null), xe = /* @__PURE__ */ F({}), Se = /* @__PURE__ */ F({}), Ce = /* @__PURE__ */ F(null), we = /* @__PURE__ */ F(null), Te = [
			{
				format: "xlsx",
				label: "Excel"
			},
			{
				format: "csv",
				label: "CSV"
			},
			{
				format: "tsv",
				label: "TSV"
			},
			{
				format: "json",
				label: "JSON"
			}
		], { domains: Ee, domain: M, activeView: De, state: N, fields: Oe, filters: ke, page: Ae, canPreviousPage: je, canNextPage: Me, result: P, loading: Ne, error: Pe, savedViews: Fe, savedViewError: Ie, savedViewTargets: Le, loadingSavedViews: Re, load: ze, selectDomain: Be, setView: Ve, setColumns: He, setPreventDenormalization: Ue, setRowClickAction: We, setGroupBy: Ge, setGroupConfigs: Ke, setRollup: qe, setAggregateGrid: Je, setGridColorize: Ye, setGridColorScale: Xe, setAggregates: Ze, setFilters: Qe, setOrderBy: $e, setQueryOption: et, setQueryLibrary: tt, setChartType: nt, setGraphSeries: rt, setGraphShowTable: it, setGraphOption: at, setGraphMeasures: ot, setPage: st, setPageSize: ct, refreshSavedViews: lt, saveCurrentView: ut, deleteSavedView: dt, applySavedView: ft, presentation: pt, setTimezone: mt, setAsOf: ht, currentRequest: gt, currentSnapshot: _t, restoreSnapshot: vt, showResult: yt, cancel: bt, execute: xt } = ly({
			adapter: n.adapter,
			domainId: n.domainId,
			pageSize: n.pageSize,
			initialSnapshot: oe
		}), St = /* @__PURE__ */ F(!1), Ct = K({
			get: () => Tt.value.has("graph_series") ? N.value.graph?.showTable === !0 : St.value,
			set: (e) => {
				Tt.value.has("graph_series") ? it(e) : St.value = e;
			}
		}), wt = K(() => N.value.groupBy.map((e) => ({
			id: e,
			label: N.value.groupConfigs?.[e]?.alias || Oe.value.find((t) => t.id === e)?.label || e
		}))), Tt = K(() => new Set(M.value?.protocolFeatures ?? [])), Et = K(() => gf(M.value)), Dt = K(() => M.value?.metadata?.canonical?.supports), Ot = K(() => Te.filter((e) => !Dt.value?.export || Dt.value.export.includes(e.format))), kt = K(() => !!(se && !oe && M.value && !_f(M.value, "service.saved_views"))), At = K(() => Dt.value?.aggregates === !1), jt = K(() => {
			let e = M.value?.metadata?.canonical, t = P.value?.metadata?.canonical, n = M.value?.release;
			return De.value === "detail" && (e?.profile === "remote_query.v1" || e?.profile === "remote_query.explorer.v1") && !!(n?.fingerprint && n?.id) && e.fingerprint === n?.fingerprint && e.publication === n?.id && t?.fingerprint === e.fingerprint && t?.publication === e.publication;
		}), Mt = K(() => Gp(N.value, Tt.value.has("column_occurrences"))), Nt = K(() => {
			let e = n.headerLinks ?? [], t = Array.isArray(M.value?.metadata?.headerLinks) ? M.value?.metadata?.headerLinks : [];
			return (e.length > 0 ? e : t).filter((e) => e && typeof e.label == "string" && e.label.length > 0 && typeof e.href == "string" && /^\/(?![/\\])[^\s"'<>\\]*$/.test(e.href));
		});
		async function Pt(e, t) {
			await et(e, t), await Ln();
		}
		let Ft = K(() => {
			let e = n.apiConsoleUrl ?? M.value?.artifacts?.apiConsole;
			if (m.value !== "basic" || !e || n.urlState !== "shareable" || !n.apiConsoleUrl && !Tt.value.has("api_console")) return null;
			let t = gt(), r = M.value?.views.find((e) => e.kind === "detail");
			return !t || !r ? null : dy(e, {
				...t,
				view: r.id
			});
		}), It = K(() => P.value?.page ? {
			number: P.value.page.number,
			size: P.value.page.size
		} : Ae.value), Lt = K(() => Fe.value.find((e) => e.id === ce.value?.id) ?? null), Rt = /* @__PURE__ */ F(null), zt = K(() => {
			let e = _t(), t = Lt.value;
			return !!(t && e && !Qv(Eu(t), Eu(e)));
		}), Bt = K(() => {
			let e = ce.value;
			if (!e) return n.title;
			let t = Lt.value, r = Rt.value;
			return t && r && !Qv(Eu(t), Eu(r)) ? `${t?.name ?? e.name} (modified)` : t?.name ?? e.name;
		}), Vt = K(() => M.value?.capabilities.includes("saved_views") === !0 && n.adapter.listSavedViews !== void 0 && n.adapter.saveView !== void 0 && n.adapter.deleteSavedView !== void 0), Ht = K(() => {
			let e = M.value;
			return e ? (Tt.value.has("action_presentation") && e.actions ? e.actions : e.bulkActions ?? []).filter((e) => !e.inputs.some((e) => e.type === "lookup") || Tt.value.has("action_lookups") && n.adapter.lookupActionInput !== void 0) : [];
		}), Ut = K(() => M.value?.capabilities.includes("bulk_actions") === !0 && n.adapter.previewAction !== void 0 && n.adapter.applyAction !== void 0), Wt = (e) => e.selection.presentation ?? "toolbar", Gt = K(() => Ut.value ? Ht.value.filter((e) => Wt(e) === "toolbar") : []), Kt = K(() => Ut.value ? Ht.value.filter((e) => Wt(e) === "row_inline") : []), qt = K(() => Ut.value ? Ht.value.filter((e) => Wt(e) === "row_dialog") : []), Jt = K(() => Gt.value.length > 0), Yt = /* @__PURE__ */ F(null), Xt = K({
			get: () => N.value.preventDenormalization !== !1,
			set: (e) => Ue(e)
		}), Zt = {
			id: "__default_modal__",
			name: "Built-in detail modal",
			description: "Open the clicked result in the standard row-detail modal.",
			type: "modal",
			requiredFields: [],
			payload: {
				size: "lg",
				navigationEnabled: !0
			}
		}, Qt = K(() => [Zt, ...Tt.value.has("row_actions") && M.value?.rowActions ? M.value.rowActions.filter((e) => e.type !== "record_editor" || Tt.value.has("record_editor") && n.adapter.loadRecordEditor !== void 0 && n.adapter.saveRecord !== void 0) : M.value?.detailActions ?? []]), $t = K({
			get: () => N.value.rowClickAction ?? "__default_modal__",
			set: (e) => {
				ve.value = null, We(e);
			}
		}), en = K(() => Qt.value.find((e) => e.id === $t.value)), tn = K(() => {
			let e = en.value;
			if (!($t.value === "__default_modal__" || !e)) return e.type === "modal" || e.type === "iframe_modal" ? e : void 0;
		}), nn = K(() => en.value?.type === "record_editor" ? en.value : null), rn = K(() => {
			let e = nn.value?.payload.targetField, t = e && ve.value !== null ? P.value?.rows[ve.value]?.[e] : void 0;
			return typeof t == "string" || typeof t == "number" ? t : null;
		}), an = K(() => {
			let e = nn.value?.payload.title, t = ve.value === null ? void 0 : P.value?.rows[ve.value];
			return e && t ? gg(e, t, !1) : void 0;
		}), on = /* @__PURE__ */ F(null), sn = /* @__PURE__ */ F(null), cn = /* @__PURE__ */ F(/* @__PURE__ */ new Map()), ln = K(() => {
			let e = M.value?.primaryKey;
			if (e) return e.includes(".") ? e : `source.${e}`;
		}), un = K({
			get: () => N.value.groupBy,
			set: (e) => Ge(e)
		}), dn = K(() => N.value.groupConfigs ?? {}), fn = K({
			get: () => N.value.aggregateGrid === !0,
			set: (e) => Je(e)
		}), pn = K({
			get: () => N.value.rollup !== !1,
			set: (e) => qe(e)
		}), mn = K({
			get: () => N.value.orderBy,
			set: (e) => $e(e)
		}), hn = K({
			get: () => ke.value,
			set: (e) => Qe(e)
		}), gn = K(() => Oe.value.filter((e) => (e.filterOperators?.length ?? 0) > 0)), _n = K(() => bn(Oe.value)), vn = K(() => [...Oe.value.filter((e) => e.aggregatable), ...(M.value?.aggregatePresets ?? []).flatMap((e) => {
			let t = Oe.value.find((t) => t.id === e.field);
			return t ? [{
				...t,
				id: `__preset__:${e.id}`,
				label: e.label,
				metadata: {
					...t.metadata,
					aggregatePreset: e,
					sourceLabel: t.label
				}
			}] : [];
		})]), yn = K(() => Oe.value.filter((e) => e.sortable));
		function bn(e) {
			let t = new Set(e.map((e) => e.id)), n = /* @__PURE__ */ new Set();
			return e.filter((e) => {
				if (!e.groupable) return !1;
				if (!e.dimension) return !0;
				let r = `${e.dimension.keyField}\u0000${e.dimension.displayField}`;
				return n.has(r) || t.has(e.dimension.displayField) && e.id !== e.dimension.displayField ? !1 : (n.add(r), !0);
			});
		}
		let xn = K(() => Oe.value.some((e) => e.relationship?.cardinality === "many")), Cn = K(() => !!(M.value?.capabilities.includes("export") && n.adapter.export)), wn = K(() => {
			let e = M.value?.queryLibrary, t = N.value.queryLibrary;
			if (!e || !t) return /* @__PURE__ */ new Set();
			let n = e.views.find((e) => e.id === t.view)?.segments ?? [];
			return /* @__PURE__ */ new Set([...n, ...t.segments]);
		}), Tn = K(() => cr(ke.value) + wn.value.size), En = K(() => dr(ke.value)), Dn = K(() => {
			if (De.value === "detail") return {
				...N.value.fieldConfigs ?? {},
				...Jp(Mt.value)
			};
			let e = { ...N.value.groupConfigs ?? {} };
			return N.value.aggregates.forEach((t) => {
				let n = t.alias || `${t.function}:${t.field}`;
				e[n] = {
					...t.alias ? { alias: t.alias } : {},
					...t.format ? { format: t.format } : {}
				};
			}), e;
		}), On = {
			queryContract: "Query contract",
			writeContract: "Write contract",
			operationsManifest: "Operations manifest",
			subscriptionCollection: "Domain subscriptions",
			domain: "Published domain"
		}, kn = K(() => Object.entries(M.value?.artifacts ?? {}).filter((e) => e[0] !== "apiConsole" && e[0] !== "websocket" && typeof e[1] == "string" && e[1].length > 0).map(([e, t]) => ({
			name: e,
			href: t,
			label: On[e] ?? sr(e)
		})));
		function An(e) {
			let t = e.target.value;
			m.value = "basic", p.value = null, u.value = null, d.value = null, T.value = !1, ne.value = !1, S.value = !1, me.value = "view", ce.value = null, ce.value = null, fe = !0, Be(t);
		}
		function jn(e) {
			return e === "aggregate" ? Jm : e === "graph" ? Bm : e === "map" ? Xm : $m;
		}
		async function Mn(e, t) {
			await In(e, "page", t);
		}
		async function Nn(e) {
			await In(It.value.number - 1, "previous", e);
		}
		async function Pn(e) {
			await In(It.value.number + 1, "next", e);
		}
		async function In(e, t, n) {
			st(e), D.value = Ae.value.number, O.value = t, k.value = n;
			try {
				await Ln({ collapseBuilder: !1 });
			} finally {
				D.value = null, O.value = null, k.value = null;
			}
		}
		async function Ln(e = {}) {
			if (s.value || kt.value) return;
			ve.value = null, cn.value = /* @__PURE__ */ new Map(), e.collapseBuilder !== !1 && (he.value = !0);
			let t = br(e.history !== "replace", !0), n = await xt();
			n && t && ue === t.selectoKey && le.set(t.selectoKey, n);
		}
		function Rn(e, t, n) {
			let r = xe.value[e] ?? [], i = Zn(t), a = r.filter((e) => Zn(e) !== i);
			n && a.push(t), xe.value = {
				...xe.value,
				[e]: a
			};
		}
		function zn(e, t, n) {
			let r = Zn(t), i = { ...Se.value[e] ?? {} };
			n === null ? delete i[r] : i[r] = n, Se.value = {
				...Se.value,
				[e]: i
			};
		}
		function Bn(e) {
			if (e.selection.mode === "multiple") return xe.value[e.id] ?? [];
			if (!P.value) return [];
			let t = Se.value[e.id] ?? {};
			return P.value.rows.flatMap((n) => {
				let r = n[e.selection.targetField];
				return (typeof r == "string" || typeof r == "number") && t[Zn(r)] ? [r] : [];
			});
		}
		function Vn(e) {
			if (e.selection.mode !== "groups") return [];
			let t = Se.value[e.id] ?? {};
			return e.selection.palette.slice(0, e.selection.maxGroups).flatMap((n) => {
				let r = Bn(e).filter((e) => t[Zn(e)] === n.id);
				return r.length > 0 ? [{
					markerId: n.id,
					selectedIds: r,
					inputs: {}
				}] : [];
			});
		}
		function Un(e) {
			if (!P.value) return [];
			let t = new Set(Bn(e).map(Zn));
			return P.value.rows.flatMap((n) => {
				let r = n[e.selection.targetField];
				return (typeof r == "string" || typeof r == "number") && t.has(Zn(r)) ? [{
					id: r,
					row: n
				}] : [];
			});
		}
		async function Wn(e) {
			let t = Ce.value;
			if (!t) return;
			let n = Yt.value;
			if (we.value = e.message || `${t.label} applied to ${e.appliedCount ?? (n ? 1 : Bn(t).length)} rows.`, Ce.value = null, Yt.value = null, n) {
				!await Yn([n.id]) && nn.value ? ve.value = null : on.value?.reload("The action was completed.");
				return;
			}
			xe.value = {
				...xe.value,
				[t.id]: []
			}, Se.value = {
				...Se.value,
				[t.id]: {}
			}, await Ln({ history: "replace" });
		}
		function Gn(e) {
			Yt.value = null, Ce.value = e;
		}
		function Kn(e, t, n) {
			let r = P.value?.rows[n] ?? {};
			Yt.value = {
				id: t,
				row: r
			}, Ce.value = e;
		}
		function qn() {
			Ce.value = null, Yt.value = null;
		}
		function Jn(e, t, n) {
			let r = Ht.value.find((t) => t.id === e);
			if (!r) return;
			let i = new Set(t.map(Zn)), a = xe.value[e] ?? [];
			if (!n) {
				xe.value = {
					...xe.value,
					[e]: a.filter((e) => !i.has(Zn(e)))
				};
				return;
			}
			let o = [...a], s = new Set(a.map(Zn));
			for (let e of t) {
				if (o.length >= r.selection.maxSelected) break;
				s.has(Zn(e)) || o.push(e);
			}
			xe.value = {
				...xe.value,
				[e]: o
			};
		}
		async function Yn(e, t = []) {
			let r = gt();
			if (!r || !P.value) return !1;
			if (!Tt.value.has("row_refresh") || !n.adapter.refreshRows || Sg(r, t) || r.view !== "detail") return await Ln({
				history: "replace",
				collapseBuilder: !1
			}), !0;
			try {
				let t = await n.adapter.refreshRows(xg(r, e)), i = Cg(P.value, t, cn.value);
				return yt(i.response), cn.value = i.tombstones, t.tombstones.length === 0;
			} catch {
				return await Ln({
					history: "replace",
					collapseBuilder: !1
				}), !0;
			}
		}
		async function Xn(e) {
			let t = ve.value, n = rn.value;
			if (t !== null && n !== null) {
				if (!e.authorized) {
					cn.value = new Map(cn.value).set(t, "unavailable"), P.value?.page?.totalRows !== void 0 && yt({
						...P.value,
						page: {
							...P.value.page,
							totalRows: Math.max(0, P.value.page.totalRows - 1)
						}
					}), ve.value = null;
					return;
				}
				e.changedFields.length !== 0 && (!await Yn([n], e.changedFields) || e.closeDialog) && (ve.value = null);
			}
		}
		function Zn(e) {
			return `${typeof e}:${String(e)}`;
		}
		function Qn(e) {
			if (De.value !== "detail" || $t.value === "") return;
			let t = en.value;
			if (t?.type === "external_link") {
				let n = P.value?.rows[e], r = n && t.payload.urlTemplate ? _g(gg(t.payload.urlTemplate, n, !0)) : null;
				r && vg(r, t.payload.target ?? "_self");
				return;
			}
			ve.value = e;
		}
		async function $n(e) {
			ye.value = !0, be.value = null;
			try {
				let t = e.operation === "update" && e.view ? await ut(e.name, {
					operation: "update",
					id: e.view.id,
					revision: e.view.revision
				}) : await ut(e.name, e.operation ? {
					operation: e.operation,
					target: e.target
				} : {});
				ce.value = {
					id: t.id,
					name: t.name
				}, br(!1, Xv(globalThis.history?.state)?.executed ?? !1);
			} catch (e) {
				be.value = er(e);
			} finally {
				ye.value = !1;
			}
		}
		function er(e) {
			let t = e instanceof Error ? e.message : String(e);
			return e?.code === "stale_saved_view" ? (lt(), `${t} Saved queries were reloaded; review the newer version before updating.`) : t;
		}
		async function tr(e) {
			ye.value = !0, be.value = null;
			try {
				await dt(e.id, e.revision), ce.value?.id === e.id && (ce.value = null);
			} catch (e) {
				be.value = er(e);
			} finally {
				ye.value = !1;
			}
		}
		async function nr(e) {
			be.value = null;
			try {
				ft(e), ce.value = {
					id: e.id,
					name: e.name
				}, me.value = "view", await Ln();
			} catch (e) {
				be.value = e instanceof Error ? e.message : String(e);
			}
		}
		async function rr(e) {
			let t = gt(), r = t && t.state.aggregateGrid && t.view === "aggregate" && Tt.value.has("grid_export") ? {
				...t,
				exportShape: "grid"
			} : t;
			if (!(!r || !n.adapter.export || kt.value)) {
				ge.value = e, _e.value = null;
				try {
					let t = await n.adapter.export(r, e), i = URL.createObjectURL(t.data), a = document.createElement("a");
					a.href = i, a.download = t.filename, a.hidden = !0, document.body.appendChild(a), a.click(), a.remove(), globalThis.setTimeout(() => URL.revokeObjectURL(i), 0);
				} catch (e) {
					_e.value = e instanceof Error ? e.message : String(e);
				} finally {
					ge.value = null;
				}
			}
		}
		async function ir(e) {
			Qe(e), Ve("detail"), await Ln();
		}
		async function ar(e) {
			let t = ke.value, n = e.constraints.map((e, t) => ({
				id: `drilldown-${Date.now()}-${t}`,
				promoted: !0,
				field: e.field,
				operator: e.operator,
				...e.value === void 0 ? {} : { value: e.value },
				...e.groupConfig === void 0 ? {} : { groupConfig: e.groupConfig }
			})), r = t.items.length === 0 ? n : t.conjunction === "and" ? [...t.items, ...n] : [t, ...n];
			Qe({
				conjunction: "and",
				items: r
			}), Ve("detail"), await Ln();
		}
		function or(e) {
			return `${e.slice(0, 14)}…${e.slice(-8)}`;
		}
		function sr(e) {
			return e.replace(/([a-z])([A-Z])/gu, "$1 $2").replaceAll("_", " ").toLowerCase();
		}
		function cr(e) {
			return e.items.reduce((e, t) => e + (ur(t) ? 1 : cr(t)), 0);
		}
		function ur(e) {
			return "field" in e;
		}
		function dr(e) {
			return e.items.flatMap((e) => ur(e) ? e.promoted ? [e] : [] : dr(e));
		}
		function fr(e, t) {
			Qe(pr(ke.value, e, t));
		}
		function pr(e, t, n) {
			return {
				...e,
				items: e.items.map((e) => ur(e) ? e.id === t ? n : e : pr(e, t, n))
			};
		}
		function mr() {
			if (p.value !== null || u.value !== null) return null;
			if (n.initialState) try {
				return Eu(n.initialState);
			} catch (e) {
				return s.value = `Unresolved saved state: ${e instanceof Error ? e.message : String(e)}`, null;
			}
			if (globalThis.location === void 0) return null;
			if (n.urlState === "private") return Xv(globalThis.history?.state)?.snapshot ?? null;
			if (n.urlState !== "shareable") return null;
			try {
				return Gl(new URLSearchParams(globalThis.location.search));
			} catch (e) {
				return s.value = `Unresolved saved state: ${e instanceof Error ? e.message : String(e)}`, null;
			}
		}
		async function hr() {
			M.value && (s.value = null, await Be(M.value.id));
		}
		function gr() {
			if (globalThis.location === void 0 || n.urlState === "disabled") return null;
			let e = Xv(globalThis.history?.state);
			return e?.savedView ? e.savedView.id : n.urlState === "shareable" ? new URLSearchParams(globalThis.location.search).get(zl) : null;
		}
		function vr() {
			return n.urlState !== "disabled" && globalThis.location !== void 0 && globalThis.history !== void 0;
		}
		function yr(e) {
			let t = new URL(globalThis.location.href);
			return t.searchParams.delete(Rl), t.searchParams.delete(eb), t.searchParams.delete(zl), n.urlState === "shareable" && (Wl(e.snapshot, t.searchParams), e.savedView && t.searchParams.set(zl, e.savedView.id)), t;
		}
		function br(e, t) {
			if (m.value !== "basic") return null;
			let r = _t();
			if (!r) return null;
			Rt.value = r;
			let i = e || !vr() ? null : Xv(globalThis.history.state), a = i && Qv(i.snapshot, r) ? {
				...i,
				snapshot: r,
				executed: t || i.executed,
				savedView: ce.value ?? i.savedView
			} : Yv(r, t, ce.value);
			if (a.savedView || delete a.savedView, !vr()) return ue = a.selectoKey, a;
			let o = yr(a), s = Zv(globalThis.history.state, a);
			try {
				e ? globalThis.history.pushState(s, "", o) : globalThis.history.replaceState(s, "", o);
			} catch {}
			return ue = a.selectoKey, E.value = n.urlState === "shareable" ? o.toString() : null, a;
		}
		async function xr(e) {
			if (e.state?.selectoNested === !0) {
				bt(), m.value = "nested";
				let t = nb(e.state);
				u.value = t.raw, d.value = t.error, f.value = t.refusal ?? null, await Sn(), await g.value?.restoreState(t.raw, t.error, t.refusal ?? null);
				return;
			}
			if (e.state?.selectoRoot === !0 && typeof e.state.rootStateRaw == "string") {
				h.value ||= (bt(), p.value = e.state.rootStateRaw, S.value = e.state.rootExecuted === !0, !0);
				return;
			}
			m.value !== "basic" && (m.value = "basic", p.value = null, u.value = null, S.value = !1);
			let t = Xv(e.state) ?? Cr();
			if (t) {
				de = !0;
				try {
					await Sr(t);
				} finally {
					de = !1;
				}
			}
		}
		async function Sr(e) {
			if (ue = e.selectoKey, ve.value = null, Ce.value = null, D.value = null, O.value = null, !await vt(e.snapshot)) return;
			ce.value = e.savedView ?? null, Rt.value = e.snapshot, E.value = n.urlState === "shareable" ? globalThis.location.href : null;
			let t = le.get(e.selectoKey);
			if (t) yt(t);
			else if (e.executed) {
				let t = await xt();
				t && ue === e.selectoKey && le.set(e.selectoKey, t);
			}
		}
		function Cr() {
			if (n.urlState !== "shareable") return null;
			try {
				let e = Gl(new URLSearchParams(globalThis.location.search));
				return e ? Yv(e, !1) : null;
			} catch {
				return null;
			}
		}
		Hn(() => M.value?.id, (e) => {
			!e || de || Pe.value || s.value || kt.value || (br(fe, !1), fe = !1);
		}, { flush: "post" }), Hn(() => M.value?.id, async (e) => {
			let t = ++te;
			if (C.value = null, ee.value = null, !e || !n.adapter.getRootPredicateContext) {
				w.value = !1;
				return;
			}
			w.value = !0;
			try {
				let r = await n.adapter.getRootPredicateContext(e);
				t === te && (C.value = r);
			} catch (e) {
				t === te && (ee.value = e instanceof Error ? e.message : String(e));
			} finally {
				t === te && (w.value = !1);
			}
		}), Hn(() => M.value?.id, async (e) => {
			let t = ++x;
			if (_.value = null, y.value = null, b.value = null, !e || !n.adapter.getNestedDetailContext) {
				v.value = !1;
				return;
			}
			v.value = !0;
			try {
				let r = await n.adapter.getNestedDetailContext(e);
				try {
					Dd(r.features, r);
				} catch (e) {
					throw e instanceof q ? ju(e, "nested-unavailable") : e;
				}
				if (r.features.domain.id !== e) throw ju(/* @__PURE__ */ Error("Nested discovery returned a different domain."), "nested-unavailable");
				t === x && (_.value = r);
			} catch (e) {
				t === x && (y.value = e instanceof Error ? e.message : String(e), b.value = Au(e));
			} finally {
				t === x && (v.value = !1);
			}
		});
		function wr(e) {
			if (h.value && (T.value = !0), m.value === "nested" && (ne.value = !0), bt(), m.value = e, S.value = !1, e === "basic") {
				if (vr()) {
					let e = {
						...globalThis.history.state,
						selectoRoot: !1,
						selectoNested: !1
					};
					delete e.rootStateRaw, delete e.rootExecuted, delete e.nestedStateRaw, globalThis.history.replaceState(e, "");
				}
				br(!1, !1);
			}
		}
		return Hn(Fe, (e) => {
			if (!se || ce.value) return;
			let t = e.find((e) => e.id === se);
			t && (ce.value = {
				id: t.id,
				name: t.name
			}, br(!1, Xv(globalThis.history?.state)?.executed ?? !1));
		}), Hn(Bt, (e) => r("titlechange", e), { immediate: !0 }), Hn(P, () => {
			xe.value = {}, Se.value = {}, Ce.value = null;
		}), Or(() => {
			let e = n.urlState !== "disabled" && vr() ? Xv(globalThis.history.state) : null;
			if (vr() && globalThis.addEventListener("popstate", xr), n.urlState === "private" && globalThis.location !== void 0) {
				let e = new URL(globalThis.location.href);
				(e.searchParams.has("selecto_state") || e.searchParams.has("selecto_saved_view") || e.searchParams.has("nested_state")) && (e.searchParams.delete(Rl), e.searchParams.delete(eb), e.searchParams.delete(zl), globalThis.history.replaceState(globalThis.history.state, "", e));
			}
			ze().then(async () => {
				if (!(m.value !== "basic" || !e?.executed || !oe || Pe.value || s.value || !Qv(e.snapshot, oe) || e.snapshot.page?.number !== oe.page?.number || e.snapshot.page?.size !== oe.page?.size)) {
					de = !0;
					try {
						await Sr(e);
					} finally {
						de = !1;
					}
				}
			});
		}), jr(() => {
			globalThis.removeEventListener?.("popstate", xr);
		}), (t, n) => (z(), B("section", {
			class: "selecto-explorer selecto-theme-scope",
			"aria-label": "Selecto explorer",
			style: pe(o.value.style),
			"data-selecto-color-scheme": o.value.scheme
		}, [
			H("div", WD, [H("div", null, [H("span", GD, j(a("explorer.brand")), 1), H("span", KD, j(a("explorer.product")), 1)]), H("span", { class: A(["selecto-connection", { "selecto-connection--live": I(M) }]) }, j(I(M) ? a("explorer.connected") : a("explorer.connecting")), 3)]),
			H("header", qD, [H("div", JD, [H("div", null, [
				H("p", YD, j(I(M)?.name ?? a("explorer.loadingDomains")), 1),
				H("h1", null, j(Bt.value), 1),
				H("p", null, j(I(M)?.description ?? a("explorer.defaultDescription")), 1),
				I(M) ? (z(), B("div", XD, [H("span", ZD, [U(I(eh), { "aria-hidden": "true" }), W(" " + j(I(M).release ? `${I(M).release.id} v${I(M).release.version}` : "Unreleased descriptor"), 1)]), I(M).release ? (z(), B("code", {
					key: 0,
					title: I(M).release.fingerprint
				}, j(or(I(M).release.fingerprint)), 9, QD)) : G("", !0)])) : G("", !0)
			])]), H("div", $D, [
				e.urlState === "private" ? (z(), B("span", eO, [U(I(eh), { "aria-hidden": "true" }), W(" " + j(a("explorer.privateUrl")), 1)])) : m.value === "basic" && e.urlState === "shareable" && E.value ? (z(), B("a", {
					key: 1,
					class: "selecto-button",
					href: E.value
				}, j(a("explorer.permalink")), 9, tO)) : G("", !0),
				Cn.value ? (z(), B("div", nO, [H("span", null, [U(I(Wm), { "aria-hidden": "true" }), W(" " + j(a("explorer.exportAll")), 1)]), (z(!0), B(R, null, L(Ot.value, (e) => (z(), B("button", {
					key: e.format,
					class: "selecto-button selecto-button--small",
					type: "button",
					"aria-label": `Export all matched rows as ${e.label}`,
					disabled: I(Ne) || ge.value !== null || kt.value,
					onClick: (t) => rr(e.format)
				}, j(ge.value === e.format ? a("explorer.preparing") : e.label), 9, rO))), 128))])) : G("", !0),
				(z(!0), B(R, null, L(Nt.value, (e) => (z(), B("a", {
					key: `${e.href}:${e.label}`,
					class: "selecto-button",
					href: e.href,
					"data-selecto-header-link": ""
				}, j(e.label), 9, iO))), 128)),
				Ft.value ? (z(), B("a", {
					key: 3,
					class: "selecto-button",
					href: Ft.value,
					target: "_blank",
					rel: "noopener",
					"data-selecto-api-console": "",
					title: "Open the current Detail query in the API Console"
				}, "API", 8, aO)) : G("", !0),
				H("label", oO, [H("span", null, j(a("explorer.domain")), 1), H("select", {
					value: I(M)?.id,
					disabled: I(Ne),
					onChange: An
				}, [(z(!0), B(R, null, L(I(Ee), (e) => (z(), B("option", {
					key: e.id,
					value: e.id
				}, j(e.name), 9, cO))), 128))], 40, sO)])
			])]),
			kt.value ? (z(), B("div", lO, "Saved views are unavailable for this canonical publication. Open a full shared query state instead.")) : G("", !0),
			_e.value || I(Pe) || s.value ? (z(), B("div", uO, [W(j(s.value ?? _e.value ?? I(Pe)) + " ", 1), I(M) && (s.value || I(Pe)?.includes("Unresolved saved state") || I(Pe)?.includes("Unknown selected field")) ? (z(), B("button", {
				key: 0,
				class: "selecto-button",
				type: "button",
				onClick: hr
			}, "Reset query")) : G("", !0)])) : G("", !0),
			Et.value.length > 0 ? (z(), B("details", dO, [H("summary", null, "Canonical API: " + j(Et.value.length) + " explorer features are unavailable for this publication", 1), H("ul", null, [(z(!0), B(R, null, L(Et.value, (e) => (z(), B("li", {
				key: e.id,
				"data-selecto-unsupported-feature": e.id
			}, [H("strong", null, j(e.label), 1), W(": " + j(e.reason), 1)], 8, fO))), 128))])])) : G("", !0),
			we.value ? (z(), B("div", pO, j(we.value), 1)) : G("", !0),
			ae.value ? (z(), B("div", mO, [
				H("label", null, [H("input", {
					type: "radio",
					name: I(c),
					checked: m.value === "basic",
					"aria-label": "Basic query",
					onChange: n[0] ||= (e) => wr("basic")
				}, null, 40, hO), n[49] ||= W(" Basic ", -1)]),
				e.adapter.getRootPredicateContext || re.value ? (z(), B("label", gO, [H("input", {
					type: "radio",
					name: I(c),
					checked: h.value,
					disabled: !C.value,
					"aria-label": "Recursive predicates",
					onChange: n[1] ||= (e) => wr("root")
				}, null, 40, _O), n[50] ||= W(" Root predicates ", -1)])) : G("", !0),
				e.adapter.getNestedDetailContext || ie.value ? (z(), B("label", vO, [H("input", {
					type: "radio",
					name: I(c),
					checked: m.value === "nested",
					disabled: !_.value,
					"aria-label": "Nested detail",
					onChange: n[2] ||= (e) => wr("nested")
				}, null, 40, yO), n[51] ||= W(" Nested detail ", -1)])) : G("", !0),
				e.adapter.getRootPredicateContext ? (z(), B("span", bO, j(w.value ? "Checking recursive support…" : C.value ? "Recursive predicates available" : "Recursive predicates unavailable"), 1)) : G("", !0),
				e.adapter.getNestedDetailContext ? (z(), B("span", xO, j(v.value ? "Checking nested support…" : _.value ? "Nested detail available" : "Nested detail unavailable"), 1)) : G("", !0),
				re.value && !h.value ? (z(), B("button", {
					key: 4,
					type: "button",
					class: "selecto-button",
					onClick: n[3] ||= (e) => wr("root")
				}, "Restore recursive state")) : G("", !0),
				ie.value && m.value !== "nested" ? (z(), B("button", {
					key: 5,
					type: "button",
					class: "selecto-button",
					onClick: n[4] ||= (e) => wr("nested")
				}, "Restore nested state")) : G("", !0),
				m.value !== "basic" && !(h.value ? C.value : _.value) ? (z(), B("button", {
					key: 6,
					type: "button",
					class: "selecto-button",
					onClick: n[5] ||= (e) => wr("basic")
				}, "Back to flat query")) : G("", !0),
				ee.value ? (z(), B("p", SO, j(ee.value), 1)) : G("", !0),
				y.value ? (z(), B("p", {
					key: 8,
					"data-selecto-refusal-reason": b.value?.reason,
					"data-selecto-refusal-family": b.value?.family
				}, j(y.value), 9, CO)) : G("", !0)
			])) : G("", !0),
			(z(), V(_r, null, [I(M) && h.value && !w.value ? (z(), V(dx, {
				key: `root:${I(M).id}`,
				adapter: e.adapter,
				"domain-id": I(M).id,
				context: C.value,
				"initial-state-raw": p.value,
				"initial-executed": S.value,
				"console-path": I(M).artifacts?.apiConsole,
				"url-state": e.urlState
			}, null, 8, [
				"adapter",
				"domain-id",
				"context",
				"initial-state-raw",
				"initial-executed",
				"console-path",
				"url-state"
			])) : I(M) && m.value === "nested" && !v.value ? (z(), V(hS, {
				key: `nested:${I(M).id}`,
				ref_key: "nestedWorkspace",
				ref: g,
				adapter: e.adapter,
				"domain-id": I(M).id,
				context: _.value,
				"initial-state-raw": u.value,
				"initial-state-error": d.value,
				"initial-state-refusal": f.value,
				"console-path": I(M).artifacts?.apiConsole,
				"url-state": e.urlState
			}, null, 8, [
				"adapter",
				"domain-id",
				"context",
				"initial-state-raw",
				"initial-state-error",
				"initial-state-refusal",
				"console-path",
				"url-state"
			])) : G("", !0)], 1024)),
			I(M) && m.value === "basic" ? (z(), B("div", {
				key: 5,
				class: A(["selecto-explorer__workspace", { "is-builder-collapsed": he.value }])
			}, [H("aside", {
				class: A(["selecto-explorer__sidebar", { "is-builder-collapsed": he.value }]),
				"aria-label": "Query controls"
			}, [
				H("div", wO, [H("button", {
					class: "selecto-builder-toggle",
					type: "button",
					"aria-label": he.value ? a("explorer.expandBuilder") : a("explorer.collapseBuilder"),
					title: he.value ? a("explorer.expandBuilder") : a("explorer.collapseBuilder"),
					onClick: n[6] ||= (e) => he.value = !he.value
				}, [he.value ? (z(), V(I(Um), {
					key: 0,
					"aria-hidden": "true"
				})) : (z(), V(I(Hm), {
					key: 1,
					"aria-hidden": "true"
				}))], 8, TO), he.value ? G("", !0) : (z(), B("span", EO, j(a("explorer.queryBuilder")), 1))]),
				Fn(H("nav", DO, [
					H("button", {
						id: "selecto-builder-view-tab",
						class: A(["selecto-builder-tab", { "selecto-builder-tab--active": me.value === "view" }]),
						type: "button",
						role: "tab",
						"aria-controls": "selecto-builder-view-panel",
						"aria-selected": me.value === "view",
						onClick: n[7] ||= (e) => me.value = "view"
					}, j(a("explorer.tabView")), 11, OO),
					H("button", {
						id: "selecto-builder-filters-tab",
						class: A(["selecto-builder-tab", { "selecto-builder-tab--active": me.value === "filters" }]),
						type: "button",
						role: "tab",
						"aria-controls": "selecto-builder-filters-panel",
						"aria-selected": me.value === "filters",
						onClick: n[8] ||= (e) => me.value = "filters"
					}, [W(j(a("explorer.tabFilters")) + " ", 1), H("span", null, j(Tn.value), 1)], 10, kO),
					Vt.value ? (z(), B("button", {
						key: 0,
						id: "selecto-builder-saved-tab",
						class: A(["selecto-builder-tab", { "selecto-builder-tab--active": me.value === "saved" }]),
						type: "button",
						role: "tab",
						"aria-controls": "selecto-builder-saved-panel",
						"aria-selected": me.value === "saved",
						onClick: n[9] ||= (e) => me.value = "saved"
					}, j(a("explorer.tabSaved")), 11, AO)) : G("", !0)
				], 512), [[ao, !he.value]]),
				Fn(H("section", jO, [
					I(M).queryLibrary && I(N).queryLibrary ? (z(), V(wT, {
						key: 0,
						section: "view",
						library: I(M).queryLibrary,
						"model-value": I(N).queryLibrary,
						"onUpdate:modelValue": n[10] ||= (e) => I(tt)(e),
						onApplyView: n[11] ||= (e) => I(tt)(e, !0)
					}, null, 8, ["library", "model-value"])) : G("", !0),
					H("nav", MO, [(z(!0), B(R, null, L(I(M).views, (e) => (z(), B("button", {
						key: e.id,
						class: A(["selecto-tab", { "selecto-tab--active": I(De) === e.id }]),
						type: "button",
						onClick: (t) => I(Ve)(e.id)
					}, [(z(), V(Br(jn(e.kind)), { "aria-hidden": "true" })), H("span", null, j(e.label), 1)], 10, NO))), 128))]),
					I(De) === "detail" ? (z(), B(R, { key: 1 }, [
						U(hw, {
							"model-value": I(N).selected,
							occurrences: Mt.value,
							repeatable: Tt.value.has("column_occurrences"),
							fields: I(Oe),
							title: "Columns",
							"onUpdate:occurrences": I(He)
						}, null, 8, [
							"model-value",
							"occurrences",
							"repeatable",
							"fields",
							"onUpdate:occurrences"
						]),
						xn.value && I(_f)(I(M), "detail.denormalization") ? (z(), B("label", PO, [Fn(H("input", {
							"onUpdate:modelValue": n[12] ||= (e) => Xt.value = e,
							type: "checkbox"
						}, null, 512), [[Ko, Xt.value]]), n[52] ||= H("span", null, [H("strong", null, "Prevent Denormalization"), H("small", null, "Show related to-many data in nested tables so each source record stays on one row.")], -1)])) : G("", !0),
						H("section", FO, [
							n[55] ||= H("div", null, [H("h2", { id: "selecto-row-click-heading" }, "Row click"), H("p", null, "Open one result by itself or show a domain-configured page in a modal.")], -1),
							H("label", IO, [n[54] ||= H("span", null, "Action", -1), Fn(H("select", { "onUpdate:modelValue": n[13] ||= (e) => $t.value = e }, [n[53] ||= H("option", { value: "" }, "None", -1), (z(!0), B(R, null, L(Qt.value, (e) => (z(), B("option", {
								key: e.id,
								value: e.id
							}, j(e.name), 9, LO))), 128))], 512), [[Yo, $t.value]])]),
							en.value?.description ? (z(), B("p", RO, j(en.value.description), 1)) : G("", !0)
						]),
						U(HD, {
							modelValue: mn.value,
							"onUpdate:modelValue": n[14] ||= (e) => mn.value = e,
							fields: yn.value
						}, null, 8, ["modelValue", "fields"]),
						U(fD, {
							"model-value": I(Ae).size,
							loading: I(Ne),
							"onUpdate:modelValue": I(ct)
						}, null, 8, [
							"model-value",
							"loading",
							"onUpdate:modelValue"
						])
					], 64)) : (z(), B(R, { key: 2 }, [
						U(hw, {
							modelValue: un.value,
							"onUpdate:modelValue": n[15] ||= (e) => un.value = e,
							kind: "group",
							configs: dn.value,
							fields: _n.value,
							title: "Group by",
							"onUpdate:configs": I(Ke)
						}, null, 8, [
							"modelValue",
							"configs",
							"fields",
							"onUpdate:configs"
						]),
						U(gC, {
							"model-value": I(N).aggregates,
							fields: vn.value,
							"allow-null-zero": I(_f)(I(M), "aggregate.nulls_zero"),
							features: I(M).protocolFeatures ?? [],
							"graph-measures": I(De) === "graph" && Tt.value.has("graph_series") ? I(N).graph?.measures ?? [] : void 0,
							"transform-catalog": I(M).graphTransformCatalog ?? [],
							title: "Measures",
							"onUpdate:modelValue": n[16] ||= (e, t) => I(Ze)(e, t),
							"onUpdate:graphMeasures": I(ot)
						}, null, 8, [
							"model-value",
							"fields",
							"allow-null-zero",
							"features",
							"graph-measures",
							"transform-catalog",
							"onUpdate:graphMeasures"
						]),
						I(De) === "aggregate" && I(M).capabilities.includes("aggregate_grid") ? (z(), B("fieldset", zO, [
							n[60] ||= H("legend", null, "Grid display", -1),
							H("label", null, [Fn(H("input", {
								"onUpdate:modelValue": n[17] ||= (e) => fn.value = e,
								type: "checkbox",
								disabled: I(N).groupBy.length !== 2 || I(N).aggregates.length !== 1
							}, null, 8, BO), [[Ko, fn.value]]), n[56] ||= W("Aggregate grid (two groups, one measure)", -1)]),
							Tt.value.has("grid_colorize") ? (z(), B(R, { key: 0 }, [H("label", null, [H("input", {
								checked: I(N).aggregateGridColorize === !0,
								type: "checkbox",
								disabled: !I(N).aggregateGrid,
								onChange: n[18] ||= (e) => I(Ye)(e.target.checked)
							}, null, 40, VO), n[57] ||= W("Heat map colors", -1)]), H("label", HO, [n[59] ||= H("span", null, "Color scale", -1), H("select", {
								value: I(N).aggregateGridColorScale ?? "linear",
								disabled: !I(N).aggregateGrid,
								"aria-label": "Color scale",
								onChange: n[19] ||= (e) => I(Xe)(e.target.value)
							}, [...n[58] ||= [H("option", { value: "linear" }, "Linear", -1), H("option", { value: "log" }, "Log", -1)]], 40, UO)])], 64)) : G("", !0)
						])) : G("", !0),
						I(De) === "aggregate" && I(_f)(I(M), "aggregate.rollup") ? (z(), B("label", WO, [Fn(H("input", {
							"onUpdate:modelValue": n[20] ||= (e) => pn.value = e,
							type: "checkbox"
						}, null, 512), [[Ko, pn.value]]), n[61] ||= H("span", null, [H("strong", null, "Rollup"), H("small", null, "Include subtotals and a grand total. Group values open the matching Detail rows.")], -1)])) : G("", !0),
						I(De) === "graph" ? (z(), V(qw, {
							key: 2,
							"show-table": Ct.value,
							"onUpdate:showTable": n[21] ||= (e) => Ct.value = e,
							"model-value": I(N).graph?.chartType ?? "bar",
							groups: wt.value,
							"series-group": I(N).graph?.seriesGroup,
							"value-scale": I(N).graph?.valueScale,
							"show-values": I(N).graph?.showValues,
							"relative-multiplier": I(N).graph?.relativeMultiplier ?? null,
							palettes: I(M).graphPalettes,
							palette: I(N).graph?.palette,
							"onUpdate:modelValue": I(nt),
							"onUpdate:seriesGroup": I(rt),
							"onUpdate:valueScale": n[22] ||= (e) => I(at)("valueScale", e),
							"onUpdate:showValues": n[23] ||= (e) => I(at)("showValues", e),
							"onUpdate:relativeMultiplier": n[24] ||= (e) => I(at)("relativeMultiplier", e),
							"onUpdate:palette": n[25] ||= (e) => I(at)("palette", e)
						}, null, 8, [
							"show-table",
							"model-value",
							"groups",
							"series-group",
							"value-scale",
							"show-values",
							"relative-multiplier",
							"palettes",
							"palette",
							"onUpdate:modelValue",
							"onUpdate:seriesGroup"
						])) : G("", !0)
					], 64))
				], 512), [[ao, !he.value && me.value === "view"]]),
				Vt.value ? Fn((z(), B("section", GO, [U(zD, {
					"saved-views": I(Fe),
					loading: I(Re),
					busy: ye.value,
					error: be.value ?? I(Ie),
					v2: Tt.value.has("saved_views_v2"),
					targets: I(Le),
					loaded: Lt.value,
					dirty: zt.value,
					onSave: $n,
					onApply: nr,
					onDelete: tr,
					onRefresh: I(lt)
				}, null, 8, [
					"saved-views",
					"loading",
					"busy",
					"error",
					"v2",
					"targets",
					"loaded",
					"dirty",
					"onRefresh"
				])], 512)), [[ao, !he.value && me.value === "saved"]]) : G("", !0),
				Fn(H("section", KO, [I(M).queryLibrary && I(N).queryLibrary ? (z(), V(wT, {
					key: 0,
					section: "filters",
					library: I(M).queryLibrary,
					"model-value": I(N).queryLibrary,
					"onUpdate:modelValue": n[26] ||= (e) => I(tt)(e),
					onApplyView: n[27] ||= (e) => I(tt)(e, !0)
				}, null, 8, ["library", "model-value"])) : G("", !0), U(Dw, {
					modelValue: hn.value,
					"onUpdate:modelValue": n[28] ||= (e) => hn.value = e,
					fields: gn.value,
					"allow-recursive": I(_f)(I(M), "filters.groups")
				}, null, 8, [
					"modelValue",
					"fields",
					"allow-recursive"
				])], 512), [[ao, !he.value && me.value === "filters"]]),
				kn.value.length > 0 && !he.value ? (z(), B("nav", qO, [n[62] ||= H("h2", null, "Published artifacts", -1), (z(!0), B(R, null, L(kn.value, (e) => (z(), B("a", {
					key: e.name,
					href: e.href
				}, [H("span", null, j(e.label), 1), U(I(Gm), { "aria-hidden": "true" })], 8, JO))), 128))])) : G("", !0),
				At.value && !he.value ? (z(), B("p", YO, "This host supports Detail queries. Aggregate, Graph and optional workflows are unavailable.")) : G("", !0),
				I(M).queryOptions?.length && !he.value ? (z(), B("fieldset", XO, [n[63] ||= H("legend", null, "Query options", -1), (z(!0), B(R, null, L(I(M).queryOptions, (e) => (z(), B("div", {
					key: e.name,
					class: "selecto-query-option"
				}, [e.control === "checkbox" && e.choices.length === 2 ? (z(), B("label", ZO, [H("input", {
					type: "checkbox",
					checked: (I(N).queryOptions?.[e.name] ?? e.default) === e.choices[1].value,
					onChange: (t) => Pt(e.name, t.target.checked ? e.choices[1].value : e.choices[0].value)
				}, null, 40, QO), H("span", null, [H("strong", null, j(e.checkboxLabel || e.label), 1)])])) : (z(), B("label", $O, [H("span", null, j(e.label), 1), H("select", {
					value: I(N).queryOptions?.[e.name] ?? e.default,
					onChange: (t) => Pt(e.name, t.target.value)
				}, [(z(!0), B(R, null, L(e.choices, (e) => (z(), B("option", {
					key: e.value,
					value: e.value
				}, j(e.label), 9, tk))), 128))], 40, ek)])), e.helpLink ? (z(), B("a", {
					key: 2,
					class: "selecto-link",
					href: e.helpLink.href
				}, j(e.helpLink.label), 9, nk)) : G("", !0)]))), 128))])) : G("", !0),
				I(M).asOf?.enabled && !he.value ? (z(), B("fieldset", rk, [
					n[66] ||= H("legend", null, "As of", -1),
					H("label", ik, [n[64] ||= H("span", null, "As of", -1), H("input", {
						"aria-label": "As of",
						type: "text",
						placeholder: "YYYY-MM-DD or ISO-8601",
						value: I(pt).asOf ?? "",
						onChange: n[29] ||= (e) => I(ht)(e.target.value)
					}, null, 40, ak)]),
					H("label", ok, [n[65] ||= H("span", null, "Query timezone", -1), H("input", {
						"aria-label": "Query timezone",
						value: I(pt).timezone ?? "UTC",
						onChange: n[30] ||= (e) => I(mt)(e.target.value)
					}, null, 40, sk)])
				])) : I(M).metadata?.canonical && !he.value ? (z(), B("label", ck, [n[67] ||= H("span", null, "Query timezone", -1), H("input", {
					"aria-label": "Query timezone",
					value: I(pt).timezone ?? "UTC",
					disabled: Dt.value?.timezones === "utc",
					onChange: n[31] ||= (e) => I(mt)(e.target.value)
				}, null, 40, lk)])) : G("", !0),
				Fn(H("footer", uk, [H("span", null, [H("strong", null, j(a("explorer.readyToQuery")), 1), H("small", null, j(a("explorer.applyTogether")), 1)]), H("button", {
					id: "selecto-builder-run-button",
					class: "selecto-button selecto-button--primary",
					type: "button",
					disabled: I(Ne) || !I(M) || s.value !== null || kt.value,
					onClick: n[32] ||= (e) => Ln()
				}, [U(I(Zm), { "aria-hidden": "true" }), H("span", null, j(I(Ne) ? a("explorer.running") : a("explorer.runQuery")), 1)], 8, dk)], 512), [[ao, !he.value]])
			], 2), H("main", {
				class: "selecto-explorer__main",
				"aria-label": "Results",
				"aria-busy": I(Ne)
			}, [I(Ne) && D.value === null ? (z(), B("section", {
				key: 0,
				class: "selecto-results selecto-query-loading",
				role: "status",
				"aria-label": a("explorer.runningQuery"),
				"aria-live": "polite"
			}, [H("div", null, [
				U(I(Ym), {
					class: "selecto-query-loading__spinner",
					"aria-hidden": "true"
				}),
				H("strong", null, j(a("explorer.runningQuery")), 1),
				H("span", null, j(a("explorer.preparingResults")), 1)
			])], 8, pk)) : (z(), B(R, { key: 1 }, [
				I(P)?.resultsNote ? (z(), B("div", mk, j(I(P).resultsNote), 1)) : G("", !0),
				En.value.length > 0 ? (z(), V(lT, {
					key: 1,
					fields: gn.value,
					rules: En.value,
					loading: I(Ne),
					"onUpdate:rule": fr,
					onRun: n[33] ||= (e) => Ln()
				}, null, 8, [
					"fields",
					"rules",
					"loading"
				])) : G("", !0),
				Jt.value && I(P) && I(De) === "detail" ? (z(), B("section", hk, [n[68] ||= H("div", null, [H("strong", null, "Selected-row actions"), H("span", null, "Each action keeps its own selection.")], -1), (z(!0), B(R, null, L(Gt.value, (e) => (z(), B("button", {
					key: e.id,
					class: A(["selecto-button", { "selecto-button--danger": e.destructive }]),
					type: "button",
					disabled: Bn(e).length < (e.selection.minSelected ?? 1),
					title: (e.selection.minSelected ?? 1) > 1 ? `Select at least ${e.selection.minSelected} rows` : void 0,
					onClick: (t) => Gn(e)
				}, [W(j(e.label) + " ", 1), H("span", null, j(Bn(e).length), 1)], 10, gk))), 128))])) : G("", !0),
				I(P)?.page && !I(N).aggregateGrid ? (z(), V(iT, {
					key: 3,
					position: "top",
					page: It.value,
					response: I(P).page,
					"can-previous": I(je),
					"can-next": I(Me),
					loading: I(Ne),
					"pending-page": k.value === "top" ? D.value : null,
					"pending-control": O.value,
					locked: D.value !== null,
					onPrevious: n[34] ||= (e) => Nn("top"),
					onNext: n[35] ||= (e) => Pn("top"),
					onPage: n[36] ||= (e) => Mn(e, "top")
				}, null, 8, [
					"page",
					"response",
					"can-previous",
					"can-next",
					"loading",
					"pending-page",
					"pending-control",
					"locked"
				])) : G("", !0),
				I(N).aggregateGrid && I(De) === "aggregate" && I(P) ? (z(), V(KT, {
					key: 4,
					response: I(P),
					filters: I(ke),
					colorize: I(N).aggregateGridColorize === !0,
					"color-scale": I(N).aggregateGridColorScale ?? "linear",
					onDrilldown: ir
				}, null, 8, [
					"response",
					"filters",
					"colorize",
					"color-scale"
				])) : (z(), V(gv, {
					key: 5,
					response: I(P),
					"active-view": I(De),
					"chart-type": I(N).graph?.chartType ?? "bar",
					"column-configs": Dn.value,
					fields: I(Oe),
					loading: I(Ne) && D.value === null,
					"exact-scalars": jt.value,
					"row-click-enabled": I(De) === "detail" && $t.value !== "",
					"bulk-actions": Jt.value ? Gt.value : [],
					"action-selections": xe.value,
					"action-group-assignments": Se.value,
					"inline-actions": Kt.value,
					tombstones: cn.value,
					"record-id-field": ln.value,
					"group-by": I(N).groupBy,
					"series-group": I(N).graph?.seriesGroup,
					"show-graph-table": Ct.value,
					onDrilldown: ar,
					onRowclick: Qn,
					onToggleaction: Rn,
					onAssignaction: zn,
					onSelectpage: Jn,
					onRowaction: Kn,
					onOpenlink: n[37] ||= (e) => sn.value = e,
					onRefreshresults: n[38] ||= (e) => Ln({
						history: "replace",
						collapseBuilder: !1
					})
				}, null, 8, [
					"response",
					"active-view",
					"chart-type",
					"column-configs",
					"fields",
					"loading",
					"exact-scalars",
					"row-click-enabled",
					"bulk-actions",
					"action-selections",
					"action-group-assignments",
					"inline-actions",
					"tombstones",
					"record-id-field",
					"group-by",
					"series-group",
					"show-graph-table"
				])),
				I(P)?.page && !I(N).aggregateGrid ? (z(), V(iT, {
					key: 6,
					position: "bottom",
					page: It.value,
					response: I(P).page,
					"can-previous": I(je),
					"can-next": I(Me),
					loading: I(Ne),
					"pending-page": k.value === "bottom" ? D.value : null,
					"pending-control": O.value,
					locked: D.value !== null,
					onPrevious: n[39] ||= (e) => Nn("bottom"),
					onNext: n[40] ||= (e) => Pn("bottom"),
					onPage: n[41] ||= (e) => Mn(e, "bottom")
				}, null, 8, [
					"page",
					"response",
					"can-previous",
					"can-next",
					"loading",
					"pending-page",
					"pending-control",
					"locked"
				])) : G("", !0)
			], 64))], 8, fk)], 2)) : G("", !0),
			ve.value !== null && I(P) && I(De) === "detail" && $t.value !== "" && !nn.value ? (z(), V(pE, {
				key: 6,
				response: I(P),
				"row-index": ve.value,
				action: tn.value,
				"column-configs": Dn.value,
				fields: I(Oe),
				"row-actions": qt.value,
				onClose: n[42] ||= (e) => ve.value = null,
				onNavigate: n[43] ||= (e) => ve.value = e,
				onAction: n[44] ||= (e, t) => Kn(e, t, ve.value)
			}, null, 8, [
				"response",
				"row-index",
				"action",
				"column-configs",
				"fields",
				"row-actions"
			])) : G("", !0),
			ve.value !== null && I(P) && nn.value && I(M) && rn.value !== null ? (z(), V(nD, {
				key: 7,
				ref_key: "recordEditor",
				ref: on,
				adapter: e.adapter,
				"domain-id": I(M).id,
				"editor-id": nn.value.payload.editor,
				"record-id": rn.value,
				title: an.value,
				size: nn.value.payload.size ?? "lg",
				navigation: nn.value.payload.navigationEnabled === !1 ? null : {
					index: ve.value,
					total: I(P).rows.length
				},
				onClose: n[45] ||= (e) => ve.value = null,
				onNavigate: n[46] ||= (e) => ve.value = Math.max(0, Math.min(I(P).rows.length - 1, ve.value + e)),
				onSaved: Xn,
				onAction: n[47] ||= (e, t) => Kn(e, t, ve.value)
			}, null, 8, [
				"adapter",
				"domain-id",
				"editor-id",
				"record-id",
				"title",
				"size",
				"navigation"
			])) : G("", !0),
			sn.value ? (z(), V(cD, {
				key: 8,
				href: sn.value.href,
				title: sn.value.title,
				onClose: n[48] ||= (e) => sn.value = null
			}, null, 8, ["href", "title"])) : G("", !0),
			Ce.value && I(M) ? (z(), V(BC, {
				key: 9,
				action: Ce.value,
				adapter: e.adapter,
				"domain-id": I(M).id,
				"selected-ids": Yt.value ? [Yt.value.id] : Bn(Ce.value),
				groups: Yt.value ? [] : Vn(Ce.value),
				"selected-rows": Yt.value ? [Yt.value] : Un(Ce.value),
				onClose: qn,
				onApplied: Wn
			}, null, 8, [
				"action",
				"adapter",
				"domain-id",
				"selected-ids",
				"groups",
				"selected-rows"
			])) : G("", !0)
		], 12, UD));
	}
});
//#endregion
//#region src/runtimeConfig.ts
function vk(e) {
	return {
		baseUrl: e.VITE_SELECTO_API_BASE_URL || void 0,
		mode: e.VITE_SELECTO_API_MODE || "auto",
		canonicalBaseUrl: e.VITE_SELECTO_CANONICAL_BASE_URL || void 0,
		catalogPath: e.VITE_SELECTO_CATALOG_PATH || void 0,
		credentials: e.VITE_SELECTO_CREDENTIALS || "same-origin",
		bearerToken: e.VITE_SELECTO_BEARER_TOKEN || void 0
	};
}
function yk(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Selecto config must be an object");
	let n = e, r = [
		"baseUrl",
		"canonicalBaseUrl",
		"catalogPath",
		"mode",
		"credentials",
		"bearerToken"
	];
	for (let [e, i] of Object.entries(n)) {
		if (!r.includes(e)) throw Error(`Unknown Selecto config option: ${e}`);
		if (i !== void 0 && typeof i != "string" && !(e === "bearerToken" && t && typeof i == "function")) throw Error(`Invalid Selecto config option: ${e}`);
	}
	if (n.mode !== void 0 && ![
		"spa",
		"canonical",
		"auto"
	].includes(String(n.mode))) throw Error("Invalid Selecto transport mode");
	if (n.credentials !== void 0 && ![
		"same-origin",
		"include",
		"omit"
	].includes(String(n.credentials))) throw Error("Invalid Selecto credentials mode");
	for (let e of [
		"baseUrl",
		"canonicalBaseUrl",
		"catalogPath"
	]) {
		let t = n[e];
		if (t === void 0) continue;
		if (typeof t != "string" || !t || t.startsWith("//") || /[\\\s]/u.test(t)) throw Error(`Invalid Selecto ${e}`);
		let r = new URL(t, "https://selecto.invalid");
		if (!["http:", "https:"].includes(r.protocol) || r.username || r.password || r.hash || r.search) throw Error(`Invalid Selecto ${e}`);
	}
	return n;
}
async function bk(e = {}) {
	let t = await (e.fetch ?? globalThis.fetch)(new URL("config.json", e.pageUrl ?? document.baseURI), {
		cache: "no-store",
		credentials: "same-origin",
		redirect: "error"
	});
	if (!t.ok && t.status !== 404) throw Error(`Selecto config load failed: HTTP ${t.status}`);
	let n = t.status === 404 ? {} : yk(await t.json(), !1), r = yk(e.injected ?? {}, !0);
	return yk({
		...vk(e.env ?? {}),
		...n,
		...r
	}, !0);
}
//#endregion
//#region src/elements.ts
var xk = ["\n:host {\n  display: block;\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-synthesis: none;\n  text-rendering: optimizeLegibility;\n}\n:host([hidden]) {\n  display: none;\n}\n.selecto-wc-root {\n  display: block;\n  min-width: 0;\n}\n", "[aria-label=Aggregate\\ grid] button[aria-pressed]{border:1px solid var(--selecto-line,#cbd5d8);min-width:2.5rem;min-height:2rem;color:inherit;cursor:pointer;background:0 0;border-radius:.35rem;padding:.35rem .6rem}[aria-label=Aggregate\\ grid] button[aria-pressed=true]{outline-offset:-2px;color:#174a2c;background:#eaf7ef;outline:2px solid #176b55;font-weight:700}[aria-label=Aggregate\\ grid] button:focus-visible{outline-offset:2px;outline:3px solid #2856a6}:root{color:#1f2937;font-synthesis:none;text-rendering:optimizelegibility;background:#f6f7f9;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif}.selecto-action-notice{color:#174a2c;background:#eaf7ef;border:1px solid #8bc7a2;border-radius:8px;margin:0 24px 16px;padding:12px 16px;font-weight:700}.selecto-bulk-action-bar{border:1px solid var(--selecto-line,#cbd5d8);background:var(--selecto-panel-2,#f7faf9);border-radius:10px;align-items:center;gap:10px;margin-bottom:12px;padding:12px 14px;display:flex}.selecto-bulk-action-bar>div{gap:2px;margin-right:auto;display:grid}.selecto-bulk-action-bar>div span{color:var(--selecto-muted,#5c6b6e);font-size:.78rem}.selecto-bulk-action-bar .selecto-button>span{font-variant-numeric:tabular-nums;background:#1420231a;border-radius:999px;place-items:center;min-width:1.5rem;min-height:1.5rem;display:inline-grid}.selecto-button--danger{color:#8f2222!important;background:#fff4f4!important;border-color:#b53d3d!important}.selecto-button--danger.selecto-button--primary{color:#fff!important;background:#a92f2f!important}.selecto-table th.selecto-action-column,.selecto-table td.selecto-action-column{text-align:center;white-space:nowrap;width:1%;min-width:94px}.selecto-action-marker-choices{align-items:center;gap:5px;display:inline-flex}.selecto-action-marker{border:2px solid var(--selecto-marker-color,currentColor);width:28px;height:28px;color:var(--selecto-marker-color,inherit);cursor:pointer;background:0 0;border-radius:999px;place-items:center;padding:0;font-size:.95rem;line-height:1;display:inline-grid}.selecto-action-marker--filled{background:var(--selecto-marker-color,currentColor);color:#07100b;box-shadow:inset 0 0 0 3px #fff}.selecto-action-grouped-row{animation:.18s ease-out selecto-action-row-settle}.selecto-action-target-missing{color:#8a9698}.selecto-action-dialog-backdrop{z-index:1300}.selecto-action-dialog{background:#fff;border:1px solid #aebabc;border-radius:14px;grid-template-rows:auto minmax(0,1fr) auto;width:min(780px,100vw - 36px);max-height:min(860px,100vh - 36px);display:grid;overflow:hidden;box-shadow:0 24px 70px #14202347}.selecto-action-dialog>header,.selecto-action-dialog>footer{border-bottom:1px solid #d9e0e1;align-items:center;gap:12px;padding:18px 20px;display:flex}.selecto-action-dialog>header>div{gap:4px;margin-right:auto;display:grid}.selecto-action-dialog>header h2,.selecto-action-dialog>header p{margin:0}.selecto-action-dialog>footer{background:#f5f8f7;border-top:1px solid #d9e0e1;border-bottom:0;justify-content:flex-end}.selecto-action-dialog__body{overscroll-behavior:contain;gap:16px;padding:20px;display:grid;overflow:auto}.selecto-action-confirmation,.selecto-action-fields,.selecto-action-preview{background:#fbfcfc;border:1px solid #d5ddde;border-radius:10px;gap:12px;padding:14px;display:grid}.selecto-action-confirmation>div:first-child,.selecto-action-group-card>header{align-items:center;gap:10px;display:flex}.selecto-action-confirmation h3,.selecto-action-fields h3,.selecto-action-preview p{margin:0}.selecto-action-confirmation>div:first-child>span,.selecto-action-group-card>header small{color:#5d6b6e;font-variant-numeric:tabular-nums;margin-left:auto}.selecto-action-groups{gap:12px;display:grid}.selecto-action-group-card{background:var(--selecto-panel);border:1px solid #d8dfe0;border-radius:8px;gap:12px;padding:12px;display:grid}.selecto-action-group-card>header{border-bottom:3px solid;padding-bottom:8px}.selecto-action-group-card ul,.selecto-action-selected-rows{gap:6px;margin:0;padding:0;list-style:none;display:grid}.selecto-action-group-card li,.selecto-action-selected-rows li{background:#f3f6f5;border-radius:6px;flex-wrap:wrap;gap:6px 12px;padding:8px 10px;display:flex}.selecto-action-group-card li span,.selecto-action-selected-rows li span{color:#526164}.selecto-action-fields{grid-template-columns:repeat(auto-fit,minmax(210px,1fr))}.selecto-action-fields h3{grid-column:1/-1}.selecto-action-field span{justify-content:space-between;gap:12px;display:flex}.selecto-action-field em{color:#8b3d24;text-transform:uppercase;font-size:.7rem;font-style:normal}.selecto-action-field textarea{resize:vertical;min-height:84px}@media (width<=700px){.selecto-bulk-action-bar{flex-direction:column;align-items:stretch}.selecto-action-dialog>footer{flex-direction:column-reverse;align-items:stretch}}body{min-width:320px;margin:0}button,input,select{font:inherit}.selecto-explorer{color:#1f2937;background:#f6f7f9;min-height:100vh}.selecto-explorer__topbar{background:var(--selecto-panel);border-bottom:1px solid #d7dce3;justify-content:space-between;align-items:center;gap:20px;padding:18px 22px;display:flex}.selecto-explorer__identity{align-items:center;gap:12px;min-width:0;display:flex}.selecto-explorer__identity h1,.selecto-results h2,.selecto-panel h2{letter-spacing:0;margin:0;line-height:1.2}.selecto-explorer__identity h1{font-size:1.15rem}.selecto-explorer__identity p,.selecto-results p{color:#64748b;margin:3px 0 0;font-size:.9rem}.selecto-contract-line{flex-wrap:wrap;align-items:center;gap:7px;margin-top:7px;display:flex}.selecto-contract-badge{color:#0f766e;background:#eef7f4;border:1px solid #b7ded5;border-radius:999px;align-items:center;gap:5px;padding:3px 8px;font-size:.72rem;font-weight:700;display:inline-flex}.selecto-contract-badge svg{width:13px;height:13px}.selecto-contract-line code{color:#64748b;font-size:.7rem}.selecto-explorer__icon{color:#0f766e;background:#eef7f4;border:1px solid #d7dce3;border-radius:8px;width:34px;height:34px;padding:7px}.selecto-explorer__actions{align-items:end;gap:12px;display:flex}.selecto-export-options{flex-wrap:wrap;align-self:end;align-items:center;gap:6px;display:flex}.selecto-export-options>span{color:#64748b;text-transform:uppercase;align-items:center;gap:5px;font-size:.72rem;font-weight:800;display:inline-flex}.selecto-export-options>span svg{width:14px;height:14px}.selecto-control{color:#475569;gap:5px;min-width:210px;font-size:.78rem;font-weight:700;display:grid}.selecto-control select,.selecto-control input,.selecto-filter-row select,.selecto-filter-row input,.selecto-compact-select{color:#1f2937;background:var(--selecto-panel);border:1px solid #cbd5e1;border-radius:6px;min-height:36px;padding:0 10px}.selecto-control--wide{min-width:0}.selecto-control small,.selecto-help{color:#64748b;margin:0;font-size:.75rem;font-weight:400}.selecto-private-mode{color:#7c2d12;align-items:center;gap:6px;font-size:.78rem;font-weight:700;display:inline-flex}.selecto-private-mode svg{width:15px;height:15px}.selecto-button,.selecto-icon-button,.selecto-tab{color:#334155;cursor:pointer;background:#fff;border:1px solid #cbd5e1;border-radius:6px;justify-content:center;align-items:center;gap:8px;min-height:36px;display:inline-flex}.selecto-button{padding:0 14px;font-weight:700}a.selecto-button{text-decoration:none}.selecto-button--small{min-height:32px;padding:0 9px;font-size:.75rem}.selecto-button svg,.selecto-icon-button svg,.selecto-tab svg{width:16px;height:16px}.selecto-button--primary{color:#fff;background:#0f766e;border-color:#0f766e}.selecto-button:disabled{cursor:not-allowed;opacity:.6}.selecto-icon-button{width:34px;padding:0}.selecto-canonical-notice{border:1px solid var(--selecto-border,#d8dee8);border-radius:6px;margin:12px 22px 0;padding:8px 12px;font-size:.875rem}.selecto-canonical-notice summary{cursor:pointer}.selecto-canonical-notice ul{margin:8px 0 0;padding-left:20px}.selecto-alert{color:#8a1f1f;background:#fff3f3;border:1px solid #f1b6b6;border-radius:6px;margin:16px 22px 0;padding:10px 12px}.selecto-explorer__workspace{grid-template-columns:minmax(280px,360px) minmax(0,1fr);min-height:calc(100vh - 72px);display:grid}.selecto-explorer__workspace.is-builder-collapsed{grid-template-columns:58px minmax(0,1fr)}.selecto-explorer__sidebar{background:#fbfcfd;border-right:1px solid #d7dce3;align-content:start;gap:14px;padding:16px;display:grid}.selecto-explorer__sidebar.is-builder-collapsed{width:58px;min-height:54px;box-shadow:none;padding:8px;overflow:hidden}.selecto-builder-tray-header{align-items:center;min-height:36px;display:flex}.selecto-builder-tray-header>span{color:var(--selecto-muted);letter-spacing:.08em;text-transform:uppercase;font-size:.72rem;font-weight:900}.selecto-builder-toggle{border:1px solid var(--selecto-border);width:36px;height:36px;color:var(--selecto-ink);background:var(--selecto-control-bg);cursor:pointer;border-radius:9px;flex:0 0 36px;place-items:center;margin-right:10px;display:grid}.selecto-builder-toggle:hover,.selecto-builder-toggle:focus-visible{border-color:var(--selecto-accent);color:var(--selecto-accent)}.selecto-builder-toggle svg{width:18px}.selecto-explorer__sidebar.is-builder-collapsed .selecto-builder-toggle{margin-right:0}.selecto-builder-run{background:var(--selecto-panel);border:1px solid #d7dce3;border-radius:10px;justify-content:space-between;align-items:center;gap:14px;padding:12px;display:flex}.selecto-builder-run>span{gap:2px;display:grid}.selecto-builder-run strong{font-size:.82rem}.selecto-builder-run small{color:#64748b;font-size:.7rem}.selecto-explorer__main{min-width:0;padding:16px}.selecto-tabs{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;display:grid}.selecto-tab{white-space:nowrap;padding:0 10px}.selecto-tab--active{color:#0f766e;background:#eef7f4;border-color:#0f766e}.selecto-panel,.selecto-results{background:var(--selecto-panel);border:1px solid #d7dce3;border-radius:8px}.selecto-panel__header,.selecto-results__header{border-bottom:1px solid #e2e8f0;justify-content:space-between;align-items:center;gap:12px;padding:12px;display:flex}.selecto-panel h2,.selecto-results h2{font-size:.95rem}.selecto-panel__header span,.selecto-results__header span{color:#64748b;font-size:.8rem}.selecto-panel__header-actions{align-items:center;gap:8px;display:inline-flex}.selecto-field-list,.selecto-filter-list,.selecto-aggregate-list,.selecto-sort-list{gap:4px;max-height:320px;padding:8px;display:grid;overflow:auto}.selecto-field-picker__search{padding:8px 8px 0}.selecto-field-picker__search input{box-sizing:border-box;border:1px solid #cbd5e1;border-radius:6px;width:100%;min-height:36px;padding:0 10px}.selecto-selected-fields{border-bottom:1px solid #e2e8f0;gap:4px;margin:8px;padding-bottom:8px;display:grid}.selecto-selected-field{grid-template-columns:minmax(0,1fr) 34px 34px;align-items:center;gap:5px;display:grid}.selecto-selected-field>span{min-width:0;padding:4px 6px;display:grid}.selecto-selected-field strong,.selecto-selected-field small{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.selecto-selected-field strong{font-size:.82rem}.selecto-selected-field small{color:#64748b;font-size:.7rem}.selecto-check-row{border-radius:6px;grid-template-columns:18px minmax(0,1fr);align-items:start;gap:8px;padding:8px;display:grid}.selecto-check-row span{gap:2px;min-width:0;display:grid}.selecto-check-row strong{text-overflow:ellipsis;white-space:nowrap;font-size:.88rem;font-weight:700;overflow:hidden}.selecto-check-row small{color:#64748b;text-overflow:ellipsis;white-space:nowrap;font-size:.75rem;overflow:hidden}.selecto-filter-row{grid-template-columns:repeat(2,minmax(0,1fr)) 34px;gap:6px;display:grid}.selecto-filter-group{gap:7px;padding:8px;display:grid}.selecto-filter-group--nested{background:#f8fbfa;border:1px solid #b7ded5;border-left:4px solid #0f766e;border-radius:6px;margin:0 4px}.selecto-filter-group__header{justify-content:space-between;align-items:center;gap:8px;display:flex}.selecto-query-library{gap:10px;padding:10px;display:grid}.selecto-query-library__segments{border:1px solid #e2e8f0;border-radius:6px;margin:0;padding:6px}.selecto-query-library__segments legend{color:#475569;padding:0 5px;font-size:.75rem;font-weight:700}.selecto-query-library__parameters{gap:8px;display:grid}.sr-only{clip:rect(0, 0, 0, 0);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.selecto-filter-row__field{grid-column:1}.selecto-filter-row__operator{grid-column:2}.selecto-filter-row__value,.selecto-filter-row__range,.selecto-filter-row__no-value{grid-column:1/3;min-width:0}.selecto-filter-row>.selecto-icon-button{grid-area:1/3/3}.selecto-filter-row__range{grid-template-columns:1fr 1fr;gap:4px;display:grid}.selecto-filter-row__no-value{color:#64748b;border:1px dashed #cbd5e1;border-radius:6px;place-items:center;min-height:36px;font-size:.78rem;display:grid}.selecto-inline-warning{color:#7c4a03;background:#fff8e7;border:1px solid #f0cf8e;border-radius:6px;padding:8px;font-size:.78rem}.selecto-aggregate-row{grid-template-columns:minmax(120px,1.2fr) 92px minmax(90px,.8fr) 34px;gap:6px;display:grid}.selecto-sort-row{grid-template-columns:minmax(0,1fr) 132px auto;gap:6px;display:grid}.selecto-sort-row__controls{gap:4px;display:flex}.selecto-aggregate-row select,.selecto-aggregate-row input,.selecto-sort-row select{color:#1f2937;background:var(--selecto-panel);border:1px solid #cbd5e1;border-radius:6px;min-width:0;min-height:36px;padding:0 10px}.selecto-artifact-links{background:var(--selecto-panel);border:1px solid #d7dce3;border-radius:8px;gap:6px;padding:12px;display:grid}.selecto-saved-queries{gap:.75rem;padding-top:4px;display:grid}.selecto-saved-query-heading{justify-content:space-between;align-items:baseline;gap:1rem;display:flex}.selecto-saved-queries h2{margin:0;font-size:.9rem}.selecto-saved-query-refresh,.selecto-saved-query-delete{color:var(--selecto-muted,#5b6472);cursor:pointer;font:inherit;background:0 0;border:0;padding:2px;text-decoration:underline}.selecto-saved-query-form{gap:8px;display:grid}.selecto-saved-query-form>p,.selecto-note{color:var(--selecto-muted,#5b6472);margin:0;font-size:.82rem}.selecto-saved-query-list{gap:6px;margin:0;padding:0;list-style:none;display:grid}.selecto-saved-query-list li{justify-content:space-between;align-items:center;gap:8px;display:flex}.selecto-saved-query-list li>div{gap:.35rem;display:flex}.selecto-saved-query-open{color:inherit;cursor:pointer;font:inherit;overflow-wrap:anywhere;text-align:left;background:0 0;border:0;flex:auto;min-width:0;padding:2px 0;text-decoration:underline}.selecto-button--danger{color:#a1261d}.selecto-artifact-links h2{margin:0 0 4px;font-size:.95rem}.selecto-artifact-links a{color:#0f766e;border-radius:5px;justify-content:space-between;align-items:center;gap:8px;padding:7px 8px;text-decoration:none;display:flex}.selecto-artifact-links a:hover{background:#eef7f4}.selecto-artifact-links svg{width:14px;height:14px}.selecto-empty{color:#64748b;text-align:center;padding:12px}.selecto-empty--large{place-items:center;min-height:280px;display:grid}.selecto-table-wrap{overflow:auto}.selecto-table{border-collapse:collapse;width:100%;font-size:.9rem}.selecto-table th,.selecto-table td{text-align:left;vertical-align:top;border-bottom:1px solid #e2e8f0;padding:10px 12px}.selecto-table th{color:#475569;text-transform:uppercase;background:#f8fafc;font-size:.78rem;position:sticky;top:0}.selecto-graph-options{padding:0}.selecto-debug{border-top:1px solid #e2e8f0;padding:10px 12px}.selecto-debug pre{color:#dbeafe;tab-size:2;white-space:pre;background:#111827;border-radius:6px;margin:8px 0 0;padding:10px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:.78rem;line-height:1.55;overflow:auto}.selecto-sql-keyword{color:#8bd5ff;font-weight:750}.selecto-sql-identifier{color:#d7b8ff}.selecto-sql-string{color:#b9e4a7}.selecto-sql-number{color:#ffd28a}.selecto-sql-parameter{color:#ffadad;font-weight:700}.selecto-sql-comment{color:#72878b;font-style:italic}.selecto-pagination{background:var(--selecto-panel);border:1px solid #d7dce3;border-radius:8px;justify-content:space-between;align-items:center;gap:14px;margin-top:12px;padding:10px 12px;display:flex}.selecto-pagination__summary{gap:2px;font-size:.82rem;display:grid}.selecto-pagination__summary span{color:#64748b}.selecto-pagination__buttons{gap:7px;display:flex}@media (width<=840px){.selecto-explorer__topbar,.selecto-explorer__actions{flex-direction:column;align-items:stretch}.selecto-control{min-width:0}.selecto-export-options{align-self:stretch}.selecto-explorer__workspace{grid-template-columns:1fr}.selecto-explorer__workspace.is-builder-collapsed{grid-template-columns:58px minmax(0,1fr)}.selecto-explorer__sidebar{border-bottom:1px solid #d7dce3;border-right:0}.selecto-filter-row,.selecto-aggregate-row,.selecto-sort-row{grid-template-columns:1fr}.selecto-filter-group__header{flex-direction:column;align-items:stretch}.selecto-filter-row__range{grid-template-columns:1fr}.selecto-filter-row__field,.selecto-filter-row__operator,.selecto-filter-row__value,.selecto-filter-row__range,.selecto-filter-row__no-value,.selecto-filter-row>.selecto-icon-button{grid-area:auto}.selecto-pagination{flex-direction:column;align-items:stretch}.selecto-icon-button{width:100%}}:root,:host,.selecto-theme-scope{--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;--selecto-ink:#f4f1e8;--selecto-muted:#9da7aa;--selecto-canvas:#101516;--selecto-panel:#172023;--selecto-panel-2:#1c282b;--selecto-border:#314044;--selecto-brand:#f2b84b;--selecto-on-brand:#1a1509;--selecto-accent-2:#55d6be;--selecto-danger:#ff8f7b;--selecto-control-bg:#0e1517;--selecto-subpanel:#101719;--selecto-chip-bg:#172124;--selecto-badge-bg:#263438;--selecto-item-bg:#142023;--selecto-control-button-bg:#223034;--selecto-control-hover-bg:#213034;--selecto-hint:#7f8c8f;--selecto-hover-border:#65777a;--selecto-table-line:#29363a;--selecto-table-fixed-bg:#11191b;--selecto-table-hover-bg:#1b272a;--selecto-nested-border:#344348;--selecto-success-border:#286c61;--selecto-danger-bg:#351d1b;--selecto-danger-border:#70443d;--selecto-debug-start:#10191b;--selecto-debug-end:#0c1214}:root{color:var(--selecto-ink);background:var(--selecto-canvas)}:root,.selecto-explorer,.selecto-theme-scope{--selecto-accent:var(--selecto-brand)}:root[data-selecto-color-scheme=light],.selecto-explorer[data-selecto-color-scheme=light],.selecto-theme-scope[data-selecto-color-scheme=light]{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light;--selecto-ink:#1f2933;--selecto-muted:#5f6b73;--selecto-canvas:#f4f6f8;--selecto-panel:#fff;--selecto-panel-2:#f6f8f9;--selecto-border:#d5dce0;--selecto-accent-2:#0f766e;--selecto-danger:#b42318;--selecto-control-bg:#fff;--selecto-subpanel:#f8fafb;--selecto-chip-bg:#f0f3f5;--selecto-badge-bg:#e3e8eb;--selecto-item-bg:#fff;--selecto-control-button-bg:#edf1f3;--selecto-control-hover-bg:color-mix(in srgb, var(--selecto-brand) 7%, #fff);--selecto-hint:#66737b;--selecto-hover-border:#82919a;--selecto-table-line:#e0e5e8;--selecto-table-fixed-bg:#f1f4f6;--selecto-table-hover-bg:color-mix(in srgb, var(--selecto-brand) 6%, #fff);--selecto-nested-border:#d2d9dd;--selecto-success-border:#84c6a5;--selecto-danger-bg:#fdecec;--selecto-danger-border:#dca3a3;--selecto-debug-start:#fff;--selecto-debug-end:#f4f6f8}.selecto-explorer[data-selecto-color-scheme=light]{color:var(--selecto-ink)}body:has(.selecto-explorer[data-selecto-color-scheme=light]){--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light;background:#f4f6f8}body{background:var(--selecto-canvas)}.selecto-explorer{width:min(1500px,100% - 32px);color:var(--selecto-ink);background:radial-gradient(circle at 85% 0%, color-mix(in srgb, var(--selecto-brand) 20%, var(--selecto-canvas)) 0, transparent 34rem);margin:0 auto}.selecto-masthead{border-bottom:1px solid var(--selecto-border);justify-content:space-between;align-items:center;min-height:72px;display:flex}.selecto-brand{color:var(--selecto-accent);letter-spacing:.14em;font-weight:900}.selecto-product{color:var(--selecto-muted);margin-left:12px}.selecto-connection{border:1px solid var(--selecto-border);color:var(--selecto-muted);border-radius:999px;padding:6px 10px;font-size:.8rem}.selecto-connection--live{border-color:var(--selecto-success-border);color:var(--selecto-accent-2)}.selecto-explorer__topbar{background:0 0;border:0;align-items:end;padding:34px 0 26px}.selecto-explorer__identity h1{color:var(--selecto-ink);letter-spacing:-.055em;margin:4px 0 12px;font-size:clamp(2rem,4vw,4.2rem);line-height:.95}.selecto-explorer__identity p{max-width:720px;color:var(--selecto-muted)}.selecto-explorer__identity .selecto-eyebrow{color:var(--selecto-accent);letter-spacing:.14em;text-transform:uppercase;font-size:.72rem;font-weight:800}.selecto-contract-badge{border-color:var(--selecto-success-border);color:var(--selecto-accent-2);background:0 0}.selecto-contract-line code{color:var(--selecto-muted)}.selecto-explorer__workspace{--selecto-tray-bleed:max(16px, calc(50vw - 750px));--selecto-tray-width:clamp(540px, calc((min(100vw, 1532px) - 32px) * .46), 720px);grid-template-columns:calc(var(--selecto-tray-bleed) + var(--selecto-tray-width)) minmax(0, 1fr);gap:18px;width:100vw;min-height:540px;margin-left:calc(50% - 50vw);position:relative}.selecto-explorer__sidebar,.selecto-results,.selecto-pagination{border-color:var(--selecto-border);color:var(--selecto-ink);background:color-mix(in srgb, var(--selecto-panel) 94%, transparent)}.selecto-explorer__sidebar{padding:16px 16px 20px var(--selecto-tray-bleed,16px);border:1px solid var(--selecto-border);box-sizing:border-box;z-index:3;background:var(--selecto-panel);border-left:0;border-radius:0 14px 14px 0;gap:18px;width:100%;min-width:0;position:relative;overflow-x:clip;box-shadow:18px 0 36px #00000052}.selecto-explorer__main{z-index:1;padding:0 16px 48px 0;position:relative}.selecto-tabs{border:1px solid var(--selecto-border);background:var(--selecto-control-bg);border-radius:10px;padding:3px}.selecto-builder-tabs{border:1px solid var(--selecto-border);background:var(--selecto-control-bg);border-radius:10px;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column;padding:3px;display:grid}.selecto-builder-tab{min-height:40px;color:var(--selecto-muted);cursor:pointer;background:0 0;border:0;border-radius:7px;justify-content:center;align-items:center;gap:7px;font-weight:800;display:flex}.selecto-builder-tab>span{min-width:22px;color:var(--selecto-ink);background:var(--selecto-badge-bg);text-align:center;border-radius:999px;padding:2px 6px;font-size:.68rem}.selecto-builder-tab--active{color:var(--selecto-on-brand);background:var(--selecto-brand)}.selecto-builder-tab--active>span{color:var(--selecto-brand);background:var(--selecto-on-brand)}.selecto-builder-panel{gap:18px;min-width:0;display:grid}.selecto-builder-panel[style*=\"display: none\"]{display:none!important}.selecto-builder-run{z-index:4;border-color:var(--selecto-border);background:color-mix(in srgb, var(--selecto-panel) 96%, transparent);position:sticky;bottom:0;box-shadow:0 -10px 24px #0a0f1080}.selecto-builder-run strong{color:var(--selecto-ink)}.selecto-builder-run small{color:var(--selecto-muted)}.selecto-builder-run .selecto-button{justify-content:center;min-width:132px}.selecto-tab,.selecto-button,.selecto-icon-button{border-color:var(--selecto-border);color:var(--selecto-ink);background:var(--selecto-panel-2)}.selecto-tab{background:0 0;border-color:#0000}.selecto-tab--active,.selecto-button--primary{border-color:var(--selecto-brand);color:var(--selecto-on-brand);background:var(--selecto-brand)}.selecto-icon-button:hover:not(:disabled),.selecto-button:not(.selecto-button--primary):hover{border-color:var(--selecto-accent);color:var(--selecto-accent)}.selecto-panel{color:var(--selecto-ink);background:0 0;border:0}.selecto-panel__header{border:0;padding:0 0 9px}.selecto-panel__header h2{color:var(--selecto-muted);letter-spacing:.08em;text-transform:uppercase;font-size:.8rem}.selecto-panel__header>span,.selecto-picker-heading span:last-child{min-width:22px;color:var(--selecto-ink);background:var(--selecto-badge-bg);text-align:center;border-radius:999px;padding:2px 6px}.selecto-rows-control>label{border:1px solid var(--selecto-border);color:var(--selecto-ink);background:var(--selecto-panel-2);border-radius:10px;grid-template-columns:minmax(0,1fr) 8rem;align-items:center;gap:12px;padding:12px;font-size:.8rem;font-weight:700;display:grid}.selecto-rows-control select{border:1px solid var(--selecto-border);min-height:36px;color:var(--selecto-ink);background:var(--selecto-control-bg);border-radius:8px;padding:0 9px}.selecto-rows-control p{color:var(--selecto-muted);margin-top:7px;font-size:.72rem}.selecto-list-picker{grid-template-columns:minmax(10rem,13rem) minmax(0,1fr);gap:9px;min-width:0;max-width:100%;display:grid}.selecto-picker-pane,.selecto-query-library,.selecto-filter-group--nested{border:1px solid var(--selecto-border);color:var(--selecto-ink);background:var(--selecto-subpanel)}.selecto-picker-pane{border-radius:10px;min-width:0;padding:8px}.selecto-picker-set-pane{background:var(--selecto-panel-2)}.selecto-picker-heading{color:var(--selecto-muted);letter-spacing:.11em;text-transform:uppercase;justify-content:space-between;align-items:center;margin-bottom:7px;font-size:.68rem;font-weight:800;display:flex}.selecto-picker-filter,.selecto-control select,.selecto-control input,.selecto-filter-row select,.selecto-filter-row input,.selecto-aggregate-row select,.selecto-aggregate-row input,.selecto-sort-row select,.selecto-compact-select{border-color:var(--selecto-border);color:var(--selecto-ink);background:var(--selecto-control-bg)}.selecto-picker-filter{border:1px solid var(--selecto-border);border-radius:8px;width:100%;min-height:34px;margin-bottom:7px;padding:7px 9px}.selecto-picker-list{gap:5px;min-height:180px;max-height:265px;display:grid;overflow-y:auto}.selecto-picker-choice,.selecto-picker-set-item{border:1px solid var(--selecto-border);min-width:0;color:var(--selecto-ink);background:var(--selecto-panel);border-radius:8px}.selecto-picker-choice{cursor:pointer;text-align:left;justify-content:space-between;align-items:center;gap:8px;padding:7px 8px;display:flex}.selecto-picker-choice>span{min-width:0;display:grid}.selecto-picker-choice:hover{border-color:var(--selecto-hover-border);background:var(--selecto-control-hover-bg)}.selecto-picker-choice svg{width:15px}.selecto-picker-set-item{background:var(--selecto-item-bg);flex-wrap:wrap;align-items:center;gap:7px;padding:7px;display:flex}.selecto-picker-grip{width:16px;color:var(--selecto-muted);flex:0 0 16px}.selecto-picker-set-label{flex:1;min-width:0;display:grid}.selecto-picker-choice strong,.selecto-picker-set-label strong{text-overflow:ellipsis;white-space:nowrap;font-size:.76rem;overflow:hidden}.selecto-picker-choice small,.selecto-picker-set-label small,.selecto-picker-empty,.selecto-help{color:var(--selecto-hint);font-size:.67rem}.selecto-picker-relationship{border:1px solid color-mix(in srgb, var(--selecto-accent-2) 45%, transparent);width:fit-content;color:var(--selecto-accent-2);letter-spacing:.025em;border-radius:999px;margin-top:4px;padding:2px 6px;font-size:.61rem;font-style:normal;font-weight:750}.selecto-picker-controls{gap:3px;display:flex}.selecto-picker-controls button{border:1px solid var(--selecto-border);width:26px;height:26px;color:var(--selecto-ink);background:var(--selecto-control-button-bg);cursor:pointer;border-radius:6px;place-items:center;display:grid}.selecto-picker-controls button:disabled{opacity:.25}.selecto-picker-controls svg{width:13px}.selecto-picker-hint{color:var(--selecto-hint);margin:-1px 0 7px;font-size:.67rem}.selecto-rollup-control{border:1px solid var(--selecto-border);color:var(--selecto-ink);background:var(--selecto-item-bg);cursor:pointer;border-radius:10px;align-items:flex-start;gap:10px;padding:10px 12px;display:flex}.selecto-rollup-control input{width:16px;height:16px;accent-color:var(--selecto-accent);margin-top:2px}.selecto-rollup-control span{gap:2px;display:grid}.selecto-rollup-control strong{font-size:.78rem}.selecto-row-click-control{border:1px solid var(--selecto-border,var(--selecto-nested-border));color:var(--selecto-ink,#eef6f7);background:var(--selecto-item-bg);border-radius:10px;grid-template-columns:minmax(0,1fr) minmax(220px,300px);align-items:end;gap:10px 16px;padding:12px;display:grid}.selecto-row-click-control h2,.selecto-row-detail-nested h3{margin:0;font-size:.82rem}.selecto-row-click-control p{color:var(--selecto-muted,var(--selecto-hint));margin:3px 0 0;font-size:.7rem}.selecto-row-click-control .selecto-control{min-width:0}.selecto-row-click-control__description{grid-column:1/-1}.selecto-table>tbody>tr.selecto-row-clickable{cursor:pointer}.selecto-table>tbody>tr.selecto-row-clickable:hover>td{background:var(--selecto-table-hover-bg)}.selecto-table>tbody>tr.selecto-row-clickable:focus{outline:none}.selecto-table>tbody>tr.selecto-row-clickable:focus>td{box-shadow:inset 0 2px 0 var(--selecto-accent-2,#55d6be), inset 0 -2px 0 var(--selecto-accent-2,#55d6be)}body.selecto-modal-open{overflow:hidden}.selecto-modal-backdrop{z-index:10000;-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);background:#03080ac2;place-items:center;padding:24px;display:grid;position:fixed;inset:0}.selecto-row-modal{border:1px solid var(--selecto-border);width:min(920px,100vw - 48px);max-height:calc(100vh - 48px);color:var(--selecto-ink,#eef6f7);background:linear-gradient(150deg, var(--selecto-panel-2), var(--selecto-subpanel));border-radius:16px;grid-template-rows:auto auto minmax(0,1fr) auto;display:grid;overflow:hidden;box-shadow:0 28px 80px #00000085}.selecto-row-modal--sm{width:min(480px,100vw - 48px)}.selecto-row-modal--md{width:min(680px,100vw - 48px)}.selecto-row-modal--lg{width:min(920px,100vw - 48px)}.selecto-row-modal--xl{width:min(1180px,100vw - 48px)}.selecto-row-modal--third{width:min(33vw,100vw - 48px)}.selecto-row-modal--full{width:calc(100vw - 48px)}.selecto-row-modal--fullscreen{width:calc(100vw - 24px);max-height:calc(100vh - 24px)}.selecto-row-modal__header,.selecto-row-modal__navigation,.selecto-row-modal__footer,.selecto-iframe-toolbar{justify-content:space-between;align-items:center;gap:16px;display:flex}.selecto-row-modal__header{border-bottom:1px solid var(--selecto-nested-border);padding:18px 20px}.selecto-row-modal__header>div{min-width:0}.selecto-row-modal__header span{color:var(--selecto-accent,#f2b84b);letter-spacing:.1em;text-transform:uppercase;font-size:.67rem;font-weight:850}.selecto-row-modal__header h2{margin:4px 0 0;font-size:1.25rem}.selecto-row-modal__header p,.selecto-iframe-toolbar p{color:var(--selecto-muted,var(--selecto-hint));margin:4px 0 0;font-size:.76rem}.selecto-modal-close,.selecto-row-modal__navigation button{border:1px solid var(--selecto-border);color:var(--selecto-ink,#eef6f7);background:var(--selecto-panel-2);cursor:pointer;border-radius:8px;justify-content:center;align-items:center;gap:5px;display:inline-flex}.selecto-modal-close{flex:0 0 36px;width:36px;height:36px}.selecto-modal-close svg,.selecto-row-modal__navigation svg,.selecto-iframe-toolbar svg{width:15px;height:15px}.selecto-row-modal__navigation{border-bottom:1px solid var(--selecto-border);color:var(--selecto-muted,var(--selecto-hint));padding:10px 20px;font-size:.74rem}.selecto-row-modal__navigation button{min-height:32px;padding:0 10px}.selecto-row-modal__navigation button:disabled{opacity:.3;cursor:not-allowed}.selecto-row-modal__body{min-height:0;padding:18px 20px;overflow:auto}.selecto-row-detail-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;display:grid}.selecto-row-detail-field{border:1px solid var(--selecto-border);background:var(--selecto-subpanel);border-radius:10px;min-width:0;padding:11px 12px}.selecto-row-detail-field dt{color:var(--selecto-muted,var(--selecto-hint));letter-spacing:.05em;text-transform:uppercase;font-size:.65rem;font-weight:800}.selecto-row-detail-field dd{overflow-wrap:anywhere;margin:5px 0 0;font-size:.86rem}.selecto-row-detail-nested{grid-column:1/-1;min-width:0;padding-top:8px}.selecto-row-detail-nested h3{color:var(--selecto-accent-2,#55d6be);margin-bottom:7px}.selecto-iframe-toolbar{margin-bottom:10px}.selecto-iframe-toolbar a{color:var(--selecto-accent-2,#55d6be);align-items:center;gap:5px;font-size:.76rem;font-weight:750;display:inline-flex}.selecto-row-modal__iframe{border:1px solid var(--selecto-nested-border);background:var(--selecto-panel);border-radius:10px;width:100%;height:min(70vh,760px)}.selecto-row-modal__footer{border-top:1px solid var(--selecto-nested-border);justify-content:flex-end;padding:12px 20px}.selecto-rollup-control small{color:var(--selecto-muted);font-size:.68rem}.selecto-selection-config{color:var(--selecto-muted);flex-basis:100%;margin-left:23px;font-size:.7rem}details.selecto-selection-config>summary{color:var(--selecto-accent-2);cursor:pointer;font-weight:700}.selecto-selection-config__grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;padding-top:7px;display:grid}.selecto-selection-config label,label.selecto-selection-config{gap:4px;min-width:0;display:grid}.selecto-selection-config input,.selecto-selection-config select{box-sizing:border-box;border:1px solid var(--selecto-border);width:100%;min-width:0;max-width:100%;min-height:34px;color:var(--selecto-ink);background:var(--selecto-control-bg);border-radius:8px;padding:7px 9px}.selecto-selection-config__wide{grid-column:1/-1}.selecto-selection-config label.selecto-selection-config__checkbox{align-items:center;display:flex}.selecto-selection-config input[type=checkbox]{flex:0 0 16px;width:16px;min-height:16px;padding:0}.selecto-order-direction{grid-template-columns:1fr}.selecto-filter-picker .selecto-picker-list{max-height:360px}.selecto-filter-picker .selecto-picker-set-pane{align-content:start}.selecto-filter-picker .selecto-filter-group{min-height:180px}.selecto-filter-group__header{align-items:start}.selecto-filter-group__header .selecto-panel__header-actions{margin-left:auto}.selecto-filter-conjunction,.selecto-filter-group__title{gap:4px;min-width:min(100%,320px);display:grid}.selecto-filter-conjunction label{color:var(--selecto-muted);gap:5px;font-size:.72rem;font-weight:800;display:grid}.selecto-filter-conjunction small,.selecto-filter-group__title small{color:var(--selecto-muted);font-size:.68rem}.selecto-filter-group__title strong{font-size:.78rem}.selecto-filter-group__items{gap:12px;display:grid}.selecto-filter-card{border:1px solid var(--selecto-border);border-left:4px solid var(--selecto-accent-2);background:var(--selecto-subpanel);border-radius:10px;gap:11px;min-width:0;padding:11px;display:grid;box-shadow:0 5px 14px #0000002e}.selecto-filter-card__header{border-bottom:1px solid var(--selecto-border);justify-content:space-between;align-items:start;gap:10px;padding-bottom:8px;display:flex}.selecto-filter-card__header>span{min-width:0;display:grid}.selecto-filter-card__header strong{text-overflow:ellipsis;white-space:nowrap;font-size:.8rem;overflow:hidden}.selecto-filter-card__header small{color:var(--selecto-muted);text-overflow:ellipsis;white-space:nowrap;font-size:.66rem;overflow:hidden}.selecto-filter-card__controls{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;display:grid}.selecto-filter-card__controls>label,.selecto-filter-card__range label{min-width:0;color:var(--selecto-muted);gap:4px;font-size:.7rem;font-weight:700;display:grid}.selecto-filter-card__controls input:not([type=checkbox]),.selecto-filter-card__controls select{box-sizing:border-box;border:1px solid var(--selecto-border);width:100%;min-width:0;min-height:36px;color:var(--selecto-ink);background:var(--selecto-control-bg);border-radius:8px;padding:7px 9px}.selecto-filter-card__range{grid-column:1/-1;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;display:grid}.selecto-filter-card__no-value{border:1px dashed var(--selecto-border);min-height:36px;color:var(--selecto-muted);border-radius:8px;place-items:center;font-size:.72rem;display:grid}.selecto-filter-card__promotion{cursor:pointer;grid-column:1/-1;grid-template-columns:18px minmax(0,1fr);align-items:start;padding-top:2px;color:var(--selecto-accent-2)!important;gap:8px!important;display:grid!important}.selecto-filter-card__promotion input{width:15px;height:15px;accent-color:var(--selecto-accent-2);margin:2px 0 0}.selecto-filter-card__promotion>span{gap:2px;display:grid}.selecto-filter-card__promotion strong{font-size:.72rem}.selecto-filter-card__promotion small{color:var(--selecto-muted);font-size:.66rem;font-weight:500}.selecto-promoted-filters{border:1px solid var(--selecto-border);color:var(--selecto-ink);background:var(--selecto-panel);border-radius:14px;gap:12px;margin-bottom:12px;padding:15px 18px;display:grid}.selecto-promoted-filters__heading{justify-content:space-between;align-items:center;gap:12px;display:flex}.selecto-promoted-filters__heading>div{gap:2px;display:grid}.selecto-promoted-filters__heading small{color:var(--selecto-muted);letter-spacing:.12em;text-transform:uppercase;font-size:.65rem;font-weight:800}.selecto-promoted-filters__heading strong{font-size:.9rem}.selecto-promoted-filters__grid{grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),280px));gap:10px;display:grid}.selecto-filter-card--promoted{box-shadow:none;border-left-width:1px;padding:10px}.selecto-filter-card--promoted .selecto-filter-card__controls,.selecto-filter-card--promoted .selecto-filter-card__range{grid-template-columns:1fr}.selecto-query-library{border-radius:10px}.selecto-query-library__segments,.selecto-filter-group--nested{border-color:var(--selecto-border)}.selecto-check-row:hover{background:var(--selecto-panel-2)}.selecto-results{border-radius:14px;min-height:540px}.selecto-query-loading{place-items:center;display:grid}.selecto-query-loading>div{color:var(--selecto-ink);text-align:center;justify-items:center;gap:10px;display:grid}.selecto-query-loading span{color:var(--selecto-muted);font-size:.82rem}.selecto-query-loading__spinner{width:38px;height:38px;color:var(--selecto-accent);animation:.8s linear infinite selecto-query-spin}@keyframes selecto-query-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.selecto-query-loading__spinner{animation-duration:1.8s}.selecto-action-grouped-row{animation:none}}@keyframes selecto-action-row-settle{0%{opacity:.58;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}.selecto-results__header,.selecto-pagination{border-color:var(--selecto-border)}.selecto-results__header{padding:18px 20px}.selecto-results h2{color:var(--selecto-ink)}.selecto-results p,.selecto-results__header span,.selecto-empty,.selecto-pagination__summary span{color:var(--selecto-muted)}.selecto-table th,.selecto-table td{border-color:var(--selecto-table-line)}.selecto-table th{color:var(--selecto-muted);background:var(--selecto-table-fixed-bg)}.selecto-nested-result{border:1px solid var(--selecto-nested-border);background:var(--selecto-subpanel);border-radius:8px;min-width:300px;max-width:720px;overflow:auto}.selecto-nested-table{border-collapse:collapse;table-layout:fixed;width:100%;font-size:.78rem}.selecto-nested-table th,.selecto-nested-table td{border-right:1px solid var(--selecto-table-line);border-bottom:1px solid var(--selecto-table-line);white-space:nowrap;background:0 0;padding:6px 8px;position:static}.selecto-nested-table th{color:var(--selecto-muted);background:var(--selecto-chip-bg);font-size:.67rem}.selecto-table th.selecto-numeric,.selecto-table td.selecto-numeric,.selecto-nested-table th.selecto-numeric,.selecto-nested-table td.selecto-numeric{text-align:right;font-variant-numeric:lining-nums tabular-nums}.selecto-table td.selecto-numeric .selecto-drilldown-link{text-align:right;width:100%}.selecto-nested-table tr:last-child td{border-bottom:0}.selecto-nested-empty{color:var(--selecto-muted);padding:10px;font-size:.76rem;font-style:italic}.selecto-nested-result>.selecto-nested-empty{display:block}.selecto-table tbody tr:hover td{background:var(--selecto-table-hover-bg)}.selecto-table .selecto-rollup-row--subtotal td{border-top:1px solid var(--selecto-border);background:var(--selecto-panel-2);font-weight:650}.selecto-table .selecto-rollup-row--total td{border-top:2px solid var(--selecto-accent);background:color-mix(in srgb, var(--selecto-accent) 12%, var(--selecto-table-fixed-bg));font-weight:800}.selecto-drilldown-link{color:var(--selecto-accent-2);font:inherit;font-weight:inherit;cursor:pointer;text-align:left;background:0 0;border:0;padding:0}.selecto-drilldown-link:hover,.selecto-drilldown-link:focus-visible{text-decoration:underline}.selecto-table th:first-child,.selecto-table td:first-child{background:var(--selecto-table-fixed-bg);position:sticky;left:0}.selecto-nested-result .selecto-nested-table th:first-child,.selecto-nested-result .selecto-nested-table td:first-child{background:inherit;position:static}.selecto-nested-result{border-color:var(--selecto-nested-border);background:var(--selecto-subpanel)}.selecto-nested-table th,.selecto-nested-table td{border-color:var(--selecto-table-line)}.selecto-nested-table th{color:var(--selecto-muted);background:var(--selecto-chip-bg)}.selecto-nested-table tbody tr:hover td{background:var(--selecto-table-hover-bg)}.selecto-nested-empty{color:var(--selecto-muted)}.selecto-debug{border:1px solid var(--selecto-nested-border);background:linear-gradient(145deg, var(--selecto-debug-start), var(--selecto-debug-end));border-radius:12px;margin:6px 18px 18px;padding:0;overflow:hidden}.selecto-debug summary{color:var(--selecto-accent);letter-spacing:.08em;text-transform:uppercase;cursor:pointer;padding:13px 16px;font-size:.78rem;font-weight:800}.selecto-debug pre{max-width:100%;max-height:360px;color:var(--selecto-ink);background:var(--selecto-control-bg);border-radius:0;margin:0;padding:14px}.selecto-pagination{border-radius:14px;margin-top:12px}.selecto-alert{border-color:var(--selecto-danger-border);color:var(--selecto-danger);background:var(--selecto-danger-bg)}.selecto-private-mode{border:1px solid var(--selecto-success-border);color:var(--selecto-accent-2);border-radius:999px;padding:8px 12px}@media (width<=880px){.selecto-explorer__topbar{align-items:start}.selecto-explorer__workspace{grid-template-columns:1fr;width:100%;margin-left:0}.selecto-explorer__sidebar{border-left:1px solid var(--selecto-border);width:100%;box-shadow:none;border-radius:14px;padding-left:16px}.selecto-explorer__main{padding-right:0}}.selecto-object-link{color:var(--selecto-accent);text-underline-offset:.18em;text-decoration-thickness:1px}.selecto-vin-suffix{font-variant-numeric:tabular-nums;margin-left:.08em}@media (width<=620px){.selecto-row-click-control,.selecto-row-detail-grid{grid-template-columns:1fr}.selecto-modal-backdrop{padding:8px}.selecto-row-modal,.selecto-row-modal--third,.selecto-row-modal--full,.selecto-row-modal--fullscreen{width:calc(100vw - 16px);max-height:calc(100vh - 16px)}.selecto-row-modal__navigation{flex-wrap:wrap}.selecto-list-picker,.selecto-selection-config__grid{grid-template-columns:1fr}}.selecto-pagination.is-loading{background:color-mix(in srgb, var(--selecto-accent) 6%, var(--selecto-panel))}.selecto-pagination__summary .selecto-pagination__status{color:var(--selecto-accent);white-space:nowrap;font-size:.75rem;font-weight:800}.selecto-pagination__status:empty{display:none}.selecto-pagination button[aria-disabled=true]{cursor:progress}.selecto-pagination button.is-loading{border-color:var(--selecto-accent)}.selecto-pagination button.is-loading:before{border:2px solid color-mix(in srgb, var(--selecto-accent) 25%, var(--selecto-border));border-top-color:var(--selecto-accent);content:\"\";vertical-align:-1px;border-radius:50%;width:10px;height:10px;margin-right:6px;animation:.7s linear infinite selecto-page-spin;display:inline-block}@keyframes selecto-page-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.selecto-pagination button.is-loading:before{animation:none}}.selecto-picker-list{grid-auto-rows:max-content;align-content:start}.selecto-picker-group{border:1px solid var(--selecto-border);border-radius:8px;min-width:0;overflow:hidden}.selecto-picker-group>summary{color:var(--selecto-ink);background:color-mix(in srgb, var(--selecto-panel-2) 80%, var(--selecto-border));cursor:pointer;align-items:center;gap:6px;padding:7px 8px;font-size:.74rem;font-weight:700;list-style:none;display:flex}.selecto-picker-group>summary::-webkit-details-marker{display:none}.selecto-picker-group>summary:before{content:\"▸\";transition:transform .12s;display:inline-block}.selecto-picker-group[open]>summary:before{transform:rotate(90deg)}.selecto-picker-group>summary small{color:var(--selecto-muted);margin-left:auto;font-size:.65rem}.selecto-picker-group>summary:focus-visible{outline:2px solid var(--selecto-accent-2);outline-offset:-2px}.selecto-picker-group-items{gap:5px;padding:5px;display:grid}.selecto-pick-tone-0{--selecto-pick-accent:#4c9acc}.selecto-pick-tone-1{--selecto-pick-accent:#d89149}.selecto-pick-tone-2{--selecto-pick-accent:#809c46}.selecto-pick-tone-3{--selecto-pick-accent:#a980c5}.selecto-pick-tone-4{--selecto-pick-accent:#d36d86}.selecto-pick-tone-5{--selecto-pick-accent:#47a99f}.selecto-pick-tone-6{--selecto-pick-accent:#c29042}.selecto-pick-tone-7{--selecto-pick-accent:#6990cb}.selecto-picker-choice.selecto-is-picked,.selecto-picker-set-item.selecto-is-picked,.selecto-filter-card.selecto-is-picked{background:color-mix(in srgb, var(--selecto-panel) 82%, var(--selecto-pick-accent));box-shadow:inset 3px 0 var(--selecto-pick-accent)}.selecto-picker-choice.selecto-is-picked:hover{background:color-mix(in srgb, var(--selecto-panel) 72%, var(--selecto-pick-accent))}.selecto-picker-set-item[draggable=true] .selecto-picker-grip{cursor:grab}.selecto-picker-set-item.is-dragging{border-color:var(--selecto-accent);opacity:.55}.selecto-picker-available-toggle,.selecto-picker-available-close{border:1px solid var(--selecto-border);color:var(--selecto-ink);background:var(--selecto-panel);cursor:pointer;letter-spacing:0;text-transform:none;border-radius:6px;padding:5px 8px;font-size:.68rem;font-weight:800;display:none}.selecto-picker-available-toggle:hover,.selecto-picker-available-close:hover{border-color:var(--selecto-accent)}.selecto-picker-available-toggle:focus-visible,.selecto-picker-available-close:focus-visible{outline:2px solid var(--selecto-accent-2);outline-offset:2px}@media (width<=620px){.selecto-list-picker{display:block}.selecto-list-picker>.selecto-picker-available-pane{display:none}.selecto-list-picker>.selecto-picker-set-pane .selecto-picker-set{min-height:0;max-height:none;overflow:visible}.selecto-picker-available-toggle,.selecto-picker-available-close{display:inline-flex}.selecto-list-picker.is-available-open>.selecto-picker-available-pane{z-index:60;box-sizing:border-box;height:100dvh;padding:max(12px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));background:var(--selecto-panel);border:0;border-radius:0;flex-direction:column;margin:0;display:flex;position:fixed;inset:0;overflow:hidden}.selecto-list-picker.is-available-open>.selecto-picker-available-pane .selecto-picker-list{overscroll-behavior:contain;flex:1;min-height:0;max-height:none;overflow-y:auto}body:has(.selecto-picker-available-pane[role=dialog]){overflow:hidden}}.selecto-chart{gap:10px;padding:18px;display:grid;position:relative}.selecto-chart__canvas{position:relative}.selecto-chart__svg{width:100%;height:auto;display:block;overflow:visible}.selecto-chart-legend{color:var(--selecto-ink);flex-wrap:wrap;gap:6px 16px;margin:0;padding:0;font-size:.78rem;list-style:none;display:flex}.selecto-chart-legend li{align-items:center;gap:6px;display:inline-flex}.selecto-chart-legend__swatch{border-radius:3px;width:12px;height:12px}.selecto-chart-legend__swatch--dot{border-radius:999px;width:10px;height:10px}.selecto-chart-legend__swatch--ring{box-sizing:border-box;background:0 0;border:2.2px solid;border-radius:999px;width:11px;height:11px}.selecto-chart-axis text{fill:var(--selecto-muted);font-size:11px}.selecto-chart-axis--category text.is-drillable{cursor:pointer;-webkit-text-decoration:underline #0000;text-decoration:underline #0000}.selecto-chart-axis--category text.is-drillable:hover,.selecto-chart-axis--category text.is-drillable:focus-visible{fill:var(--selecto-accent);outline:none;text-decoration-color:currentColor}.selecto-chart-grid{stroke:var(--selecto-table-line);stroke-width:1px}.selecto-chart-baseline{stroke:var(--selecto-hover-border);stroke-width:1px}.selecto-chart-line{fill:none;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round}.selecto-chart-area{opacity:.12}.selecto-chart-mark{stroke:var(--selecto-panel);stroke-width:2px;paint-order:stroke}.selecto-chart--bar .selecto-chart-mark,.selecto-chart--horizontal_bar .selecto-chart-mark,.selecto-chart--stacked_bar .selecto-chart-mark,.selecto-chart--dumbbell .selecto-chart-mark--start{stroke-width:0}.selecto-chart--dumbbell .selecto-chart-mark--end{fill:var(--selecto-panel);stroke-width:2.2px;paint-order:fill}.selecto-chart-mark.is-drillable{cursor:pointer}.selecto-chart-mark:hover,.selecto-chart-mark:focus-visible{filter:brightness(1.15);stroke:var(--selecto-ink);stroke-width:2px;outline:none}.selecto-chart-tooltip{z-index:3;border:1px solid var(--selecto-border);min-width:120px;max-width:260px;color:var(--selecto-ink);background:var(--selecto-panel-2);pointer-events:none;border-radius:8px;gap:2px;padding:7px 9px;font-size:.75rem;display:grid;position:absolute;transform:translate(-50%,calc(-100% - 10px));box-shadow:0 8px 20px #00000040}.selecto-chart-tooltip span{align-items:center;gap:6px;display:inline-flex}.selecto-chart-tooltip i{border-radius:2px;width:10px;height:10px}.selecto-chart-hint{color:var(--selecto-muted);margin:0;font-size:.72rem}.selecto-graph-table{margin:0 18px 18px}.selecto-picker-grip{cursor:grab;background:0 0;border:0;border-radius:4px;place-items:center;padding:2px;display:inline-grid}.selecto-picker-grip:focus-visible{outline:2px solid var(--selecto-accent-2);outline-offset:1px}.selecto-picker-grip svg{width:14px;height:14px}.selecto-selection-picker,.selecto-filter-picker{container-type:inline-size}@media (width>=621px){@container (width<=500px){.selecto-list-picker{min-height:350px;display:block;position:relative}.selecto-list-picker>.selecto-picker-set-pane{min-height:350px}.selecto-list-picker>.selecto-picker-available-pane{display:none}.selecto-list-picker.is-available-open>.selecto-picker-available-pane{z-index:2;flex-direction:column;display:flex;position:absolute;inset:0}.selecto-list-picker.is-available-open>.selecto-picker-available-pane .selecto-picker-list{flex:1;min-height:0;max-height:none}.selecto-picker-available-toggle,.selecto-picker-available-close{display:inline-flex}}}.selecto-chart-legend__item{color:inherit;cursor:pointer;font:inherit;background:0 0;border:0;border-radius:6px;align-items:center;gap:6px;padding:2px 6px;display:inline-flex}.selecto-chart-legend__item:hover{background:var(--selecto-control-hover-bg)}.selecto-chart-legend__item:focus-visible{outline:2px solid var(--selecto-accent-2);outline-offset:1px}.selecto-chart-legend__item.is-hidden{color:var(--selecto-muted);text-decoration:line-through}.selecto-chart-legend__item.is-hidden .selecto-chart-legend__swatch{opacity:.3}.selecto-chart-axis__title{font-weight:700}.selecto-series-color{gap:4px;font-size:.72rem;display:grid}.selecto-series-color input[type=color]{border:1px solid var(--selecto-border);background:0 0;width:44px;height:28px;padding:0}.selecto-grid-options{border:1px solid var(--selecto-border);border-radius:10px;gap:8px;margin:0;padding:10px 12px;display:grid}.selecto-grid-options legend{color:var(--selecto-muted);letter-spacing:.08em;text-transform:uppercase;padding:0 4px;font-size:.72rem;font-weight:800}.selecto-saved-query-folder{color:var(--selecto-muted);align-self:center;font-size:.7rem}.selecto-saved-query-scope{align-self:center;font-size:.82rem}.selecto-saved-query-list li.is-loaded{box-shadow:inset 3px 0 var(--selecto-accent)}.selecto-saved-query-confirm{align-items:center;gap:8px;font-size:.78rem;display:flex}.selecto-record-editor__form{gap:14px;display:grid}.selecto-record-editor__section h3,.selecto-record-editor__collection h3,.selecto-record-editor__actions h3{color:var(--selecto-muted);letter-spacing:.08em;text-transform:uppercase;margin:0 0 8px;font-size:.74rem;font-weight:800}.selecto-record-editor__fields{grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;display:grid}.selecto-record-editor__field{gap:4px;font-size:.8rem;display:grid}.selecto-record-editor__field input:not([type=checkbox]),.selecto-record-editor__field select,.selecto-record-editor__field textarea{border:1px solid var(--selecto-border);min-height:34px;color:var(--selecto-ink);background:var(--selecto-control-bg);font:inherit;border-radius:8px;padding:6px 9px}.selecto-record-editor__field.is-readonly output{color:var(--selecto-muted)}.selecto-record-editor__help{color:var(--selecto-hint)}.selecto-record-editor__error{color:var(--selecto-danger);font-weight:700}.selecto-record-editor__result{border-radius:8px;flex-wrap:wrap;align-items:center;gap:10px;padding:8px 12px;display:flex}.selecto-record-editor__result.is-success{border:1px solid var(--selecto-success-border)}.selecto-record-editor__result.is-error{border:1px solid var(--selecto-danger-border);background:var(--selecto-danger-bg)}.selecto-record-editor__footer,.selecto-record-editor__actions>div,.selecto-row-modal__actions{flex-wrap:wrap;gap:8px;display:flex}.selecto-record-editor__footer{justify-content:flex-end}.selecto-row-modal__actions{padding:0 20px 10px}.selecto-record-editor__actions{border-top:1px solid var(--selecto-border);margin-top:16px;padding-top:12px}.selecto-row-retired td{opacity:.55}.selecto-row-retired-notice td,.selecto-row-retired td[colspan]{opacity:1}.selecto-row-retired-badge{border:1px solid var(--selecto-accent);color:var(--selecto-accent);border-radius:999px;margin-right:10px;padding:2px 8px;font-size:.72rem;font-weight:800;display:inline-block}.selecto-row-retired-identity{margin-right:10px;font-weight:700}.selecto-action-select-all{align-items:center;gap:6px;display:inline-flex}.selecto-action-lookup{gap:4px;display:grid;position:relative}.selecto-action-lookup__results{z-index:5;border:1px solid var(--selecto-border);background:var(--selecto-panel);border-radius:8px;max-height:220px;margin:0;padding:4px;list-style:none;position:absolute;top:38px;left:0;right:0;overflow-y:auto}.selecto-action-lookup__results li{cursor:pointer;border-radius:6px;padding:6px 8px;display:grid}.selecto-action-lookup__results li.is-active,.selecto-action-lookup__results li:hover{background:var(--selecto-control-hover-bg)}.selecto-action-lookup__results small,.selecto-action-lookup__hint{color:var(--selecto-hint);font-size:.7rem}.selecto-debug-stats{grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;margin:10px 0;display:grid}.selecto-debug-stat{border:1px solid var(--selecto-border);border-radius:8px;gap:2px;padding:8px;font-size:.72rem;display:grid}.selecto-debug-stat span{color:var(--selecto-muted)}.selecto-debug-params{gap:4px;margin:0;padding-left:0;font-size:.75rem;list-style:none;display:grid}.selecto-debug-params li{gap:8px;display:flex}.selecto-debug-params span,.selecto-debug-no-params{color:var(--selecto-muted)}.selecto-canned-page{width:min(1500px,100% - 32px);color:var(--selecto-ink);background:var(--selecto-canvas);margin:0 auto;padding-bottom:32px}.selecto-canned-header{border-bottom:1px solid var(--selecto-border);padding:28px 0 20px}.selecto-canned-header h1{margin:0;font-size:1.8rem}.selecto-canned-description{color:var(--selecto-muted);margin:6px 0 0}.selecto-canned-workspace{grid-template-columns:clamp(260px,29vw,360px) minmax(0,1fr);align-items:start;gap:20px;margin-top:20px;display:grid}.selecto-canned-controls{border:1px solid var(--selecto-border);background:var(--selecto-panel);border-radius:12px;padding:18px}.selecto-canned-form{gap:16px;display:grid}.selecto-canned-eyebrow{color:var(--selecto-accent);letter-spacing:.1em;text-transform:uppercase;margin:0;font-size:.7rem;font-weight:850}.selecto-canned-field{gap:6px;display:grid}.selecto-canned-field label,.selecto-canned-controls legend{color:var(--selecto-ink);font-size:.85rem;font-weight:700}.selecto-canned-controls fieldset{border:0;border-top:1px solid var(--selecto-border);margin:0;padding:14px 0 0}.selecto-canned-controls input[type=search],.selecto-canned-controls input[type=text],.selecto-canned-controls input[type=number],.selecto-canned-controls input[type=date],.selecto-canned-controls input[type=datetime-local],.selecto-canned-controls select{border:1px solid var(--selecto-border);width:100%;min-height:34px;color:var(--selecto-ink);background:var(--selecto-control-bg);font:inherit;box-sizing:border-box;border-radius:7px;padding:6px 9px}.selecto-canned-facet-search,.selecto-canned-range label{color:var(--selecto-muted);gap:4px;margin:8px 0;font-size:.8rem;display:grid}.selecto-canned-range{grid-template-columns:1fr 1fr;column-gap:10px;display:grid}.selecto-canned-range legend{grid-column:1/-1}.selecto-canned-option{color:var(--selecto-ink);cursor:pointer;align-items:center;gap:8px;margin:8px 0;font-size:.88rem;font-weight:500;display:flex}.selecto-canned-option input[type=checkbox]{width:16px;height:16px;accent-color:var(--selecto-accent)}.selecto-canned-option__count{color:var(--selecto-muted);font-variant-numeric:tabular-nums;margin-left:auto}.selecto-canned-option.is-empty .selecto-canned-option__label{color:var(--selecto-muted)}.selecto-canned-note{color:var(--selecto-hint);margin:6px 0 0;font-size:.8rem}.selecto-canned-note--error{color:var(--selecto-danger)}.selecto-canned-actions{flex-wrap:wrap;gap:8px;display:flex}.selecto-canned-results{border:1px solid var(--selecto-border);background:var(--selecto-panel);border-radius:12px;min-width:0;padding:18px}.selecto-canned-results__meta{flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px 16px;display:flex}.selecto-canned-results__meta h2{margin:0;font-size:1.1rem}.selecto-canned-status{color:var(--selecto-muted);margin:0}.selecto-canned-status strong{color:var(--selecto-ink)}.selecto-canned-chip{border:1px solid var(--selecto-accent);background:var(--selecto-chip-bg);border-radius:999px;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 12px;margin-top:12px;padding:8px 12px;display:flex}.selecto-canned-chip__detail{color:var(--selecto-muted)}.selecto-canned-alert{border-color:var(--selecto-danger-border);color:var(--selecto-danger);background:var(--selecto-danger-bg);margin:12px 0 0}.selecto-canned-alert p,.selecto-canned-alert ul{margin:0}.selecto-canned-pagination{color:var(--selecto-muted);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin:12px 0;display:flex}.selecto-canned-pagination__buttons{flex-wrap:wrap;gap:6px;display:flex}.selecto-canned-pagination button[aria-current=page]{border-color:var(--selecto-brand);color:var(--selecto-on-brand);background:var(--selecto-brand)}.selecto-canned-table-wrap{transition:opacity .12s;overflow-x:auto}.selecto-canned-table-wrap.is-loading{opacity:.6}.selecto-canned-empty{color:var(--selecto-muted);margin:16px 0}.selecto-canned-nested{min-width:240px}.selecto-canned-drilldown{text-align:left}.selecto-canned-record-dialog{border:1px solid var(--selecto-border);width:min(660px,100vw - 24px);height:min(540px,100dvh - 24px);color:var(--selecto-ink);background:var(--selecto-panel);border-radius:14px;flex-direction:column;display:flex;overflow:hidden;box-shadow:0 24px 64px #0006}.selecto-canned-record-dialog__header{border-bottom:1px solid var(--selecto-border);justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;display:flex}.selecto-canned-record-dialog__header h2{margin:0;font-size:1.15rem}.selecto-canned-record-dialog__toolbar{padding:6px 16px;font-size:.82rem}.selecto-canned-record-dialog__toolbar a{color:var(--selecto-accent)}.selecto-canned-record-dialog__frame{background:var(--selecto-panel);border:0;flex:1;width:100%}@media (width<=850px){.selecto-canned-workspace{grid-template-columns:1fr}}.selecto-canned-focus-sentinel{clip:rect(0, 0, 0, 0);width:1px;height:1px;position:absolute;overflow:hidden}.selecto-dashboard{width:min(1500px,100% - 32px);color:var(--selecto-ink);background:var(--selecto-canvas);gap:16px;margin:0 auto;padding:20px 0 32px;display:grid}.selecto-dashboard-header h1{margin:2px 0 0;font-size:1.5rem}.selecto-dashboard-filters{border:1px solid var(--selecto-border);background:var(--selecto-panel);border-radius:14px;gap:12px;padding:15px 18px;display:grid}.selecto-dashboard-filters__heading{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;display:flex}.selecto-dashboard-filters__heading small{color:var(--selecto-muted);letter-spacing:.12em;text-transform:uppercase;font-size:.65rem;font-weight:800}.selecto-dashboard-filters__heading h2{margin:0;font-size:.95rem}.selecto-dashboard-filters__actions{gap:8px;display:flex}.selecto-dashboard-filters__grid{grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),280px));gap:10px;display:grid}.selecto-dashboard-filter{align-content:start;gap:6px;display:grid}.selecto-dashboard-filter__summary{flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:6px;margin:0;font-size:.8rem;display:flex}.selecto-dashboard-filter__value{color:var(--selecto-ink);background:var(--selecto-chip-bg);border-radius:999px;padding:2px 8px;font-weight:700}.selecto-dashboard-filter__summary small{color:var(--selecto-muted)}.selecto-dashboard-tiles{grid-template-columns:repeat(auto-fill, minmax(min(100%, var(--selecto-dashboard-tile-min,420px)), 1fr));gap:14px;display:grid}.selecto-dashboard-tile{border:1px solid var(--selecto-border);background:var(--selecto-panel);border-radius:14px;grid-template-rows:auto 1fr auto;gap:10px;min-width:0;padding:14px 16px;display:grid}.selecto-dashboard-tile__header h2{margin:0;font-size:1rem}.selecto-dashboard-tile__meta{color:var(--selecto-muted);flex-wrap:wrap;align-items:center;gap:6px;margin-top:4px;font-size:.75rem;display:flex}.selecto-dashboard-badge{border:1px solid var(--selecto-accent);color:var(--selecto-accent);background:var(--selecto-badge-bg);border-radius:999px;padding:1px 8px;font-weight:700}.selecto-dashboard-badge__scope{font-weight:500}.selecto-dashboard-tile__body{align-content:start;gap:8px;min-width:0;display:grid}.selecto-dashboard-tile__status{color:var(--selecto-muted);font-variant-numeric:tabular-nums;margin:0;font-size:.8rem}.selecto-dashboard-tile__status:empty{display:none}.selecto-dashboard-tile__error ul{margin:0;padding-left:1.1rem}.selecto-dashboard-tile .selecto-results__header,.selecto-dashboard-tile .selecto-debug{display:none}.selecto-dashboard-tile .selecto-results{box-shadow:none;background:0 0;border:0;margin:0;padding:0}.selecto-dashboard-tile__footer{justify-content:flex-end;display:flex}.selecto-dashboard-tile__link{color:var(--selecto-accent);font-weight:700}.selecto-dashboard-tile__link:focus-visible{outline:2px solid var(--selecto-accent-2);outline-offset:2px}.selecto-explorer__sidebar,.selecto-builder-panel,.selecto-explorer__sidebar .selecto-panel,.selecto-explorer__sidebar .selecto-control{grid-template-columns:minmax(0,1fr)}.selecto-builder-panel>*,.selecto-explorer__sidebar .selecto-control{min-width:0}.selecto-explorer__sidebar :where(input,select,textarea){box-sizing:border-box;max-width:100%}.selecto-picker-choice small,.selecto-picker-set-label small{text-overflow:ellipsis;white-space:nowrap;display:block;overflow:hidden}.selecto-picker-choice>:first-child{flex:auto;min-width:0}.selecto-picker-choice>:not(:first-child),.selecto-picker-set-item>.selecto-picker-controls{flex:none}.selecto-filter-group,.selecto-filter-group__items{grid-template-columns:minmax(0,1fr);min-width:0}.selecto-filter-group__header{flex-wrap:wrap;min-width:0}.selecto-filter-conjunction,.selecto-filter-group__title{flex:14rem;min-width:0}.selecto-filter-conjunction .selecto-compact-select{width:100%;min-width:0}.selecto-grid-options{background:var(--selecto-subpanel)}.selecto-grid-options>label:not(.selecto-control){color:var(--selecto-ink);cursor:pointer;align-items:center;gap:8px;font-size:.78rem;font-weight:700;display:flex}.selecto-grid-options>label:not(.selecto-control) input{width:16px;height:16px;accent-color:var(--selecto-accent);margin:0}.selecto-picker-choice[aria-disabled=true]{cursor:not-allowed}.selecto-builder-content{display:contents}.selecto-builder-content[hidden],.selecto-builder-panel[hidden]{display:none!important}.selecto-root-mode,.selecto-root-workspace__actions,.selecto-root-run,.selecto-root-pagination,.selecto-root-node__actions{flex-wrap:wrap;align-items:center;gap:.65rem;margin-block:.8rem;display:flex}.selecto-root-workspace__body{grid-template-columns:minmax(19rem,30rem) minmax(0,1fr);gap:1.25rem;display:grid}.selecto-root-workspace fieldset{border:1px solid var(--selecto-border);border-radius:.6rem;margin-block:.8rem;padding:.75rem}.selecto-root-workspace__body main{min-width:0}.selecto-root-node .selecto-root-node{margin-inline-start:.75rem}.selecto-root-selection>label{margin-block:.3rem;display:block}.selecto-root-state textarea{resize:vertical;width:100%;min-height:12rem;color:var(--selecto-ink);background:var(--selecto-control-bg);border:1px solid var(--selecto-border);border-radius:.5rem;padding:.75rem;font-family:ui-monospace,monospace}@media (width<=900px){.selecto-root-workspace__body{grid-template-columns:minmax(0,1fr)}}"];
function Sk() {
	if (typeof document > "u") return {};
	let e = document.querySelector("meta[name=\"csrf-token\"]")?.content;
	return e ? { "X-CSRF-Token": e } : {};
}
function Ck(e) {
	if (e == null || e === "") return;
	let t = typeof e == "number" ? e : Number(e);
	return Number.isInteger(t) && t > 0 ? t : void 0;
}
function wk(e) {
	if (e == null || e === "") return;
	if (Array.isArray(e)) return e.filter((e) => typeof e == "string" && e.length > 0);
	let t = e.split(",").map((e) => e.trim()).filter(Boolean);
	return t.length > 0 ? t : void 0;
}
function Tk(e, t, n, r) {
	let i;
	if (typeof e == "string") {
		let t = e.trim();
		if (t === "dark" || t === "light") i = { scheme: t };
		else if (t.startsWith("{")) try {
			i = JSON.parse(t);
		} catch {
			throw TypeError(`Invalid Selecto theme JSON: '${t}'.`);
		}
	} else e && typeof e == "object" && (i = { ...e });
	return (t || n || r) && (i = {
		...i ?? {},
		...t ? { primary: t } : {},
		...n ? { secondary: n } : {},
		...r ? { onPrimary: r } : {}
	}), i;
}
function Ek(e, t, n) {
	e && e.dispatchEvent(new CustomEvent(t, {
		detail: n,
		bubbles: !0,
		composed: !0
	}));
}
function Dk(e, t) {
	let n = zo(), r = /* @__PURE__ */ F(e.adapter ?? null), i = /* @__PURE__ */ F(null), a = /* @__PURE__ */ F(!e.adapter), o = 0;
	async function s() {
		let s = ++o;
		if (e.adapter) {
			r.value = e.adapter, i.value = null, a.value = !1, Ek(n, "selecto-ready", { mode: "adapter" });
			return;
		}
		a.value = !0, i.value = null;
		try {
			let i = {
				...typeof window < "u" ? window.SELECTO_SPA_CONFIG : void 0,
				...e.baseUrl ? { baseUrl: e.baseUrl } : {},
				...e.mode ? { mode: e.mode } : {},
				...e.canonicalBaseUrl ? { canonicalBaseUrl: e.canonicalBaseUrl } : {},
				...e.catalogPath ? { catalogPath: e.catalogPath } : {},
				...e.credentials ? { credentials: e.credentials } : {}
			}, c = i.baseUrl || i.canonicalBaseUrl ? {
				mode: "spa",
				...i
			} : await bk({ injected: i });
			if (s !== o) return;
			if (!c.baseUrl && !c.canonicalBaseUrl) throw Error("Missing 'base-url' attribute or SELECTO_SPA_CONFIG.");
			let l = () => typeof e.headers == "function" ? e.headers() : e.headers && typeof e.headers == "object" ? e.headers : Sk(), u = await Xy({
				...c,
				baseUrl: c.baseUrl ?? c.canonicalBaseUrl,
				headers: l,
				supersede: t.supersede,
				locale: e.locale || void 0,
				...e.wsUrl ? { wsUrl: e.wsUrl } : {}
			});
			if (s !== o) return;
			r.value = u, a.value = !1, Ek(n, "selecto-ready", { baseUrl: c.baseUrl ?? c.canonicalBaseUrl });
		} catch (e) {
			if (s !== o) return;
			let t = e instanceof Error ? e.message : String(e);
			i.value = t, r.value = null, a.value = !1, Ek(n, "selecto-error", {
				message: t,
				error: e
			});
		}
	}
	return Hn(() => [
		e.adapter,
		e.baseUrl,
		e.mode,
		e.canonicalBaseUrl,
		e.catalogPath,
		e.credentials,
		e.locale,
		e.headers,
		e.wsUrl
	], () => {
		s();
	}, { immediate: !0 }), {
		host: n,
		resolvedAdapter: r,
		connectionError: i,
		connecting: a
	};
}
var Ok = {
	adapter: {
		type: Object,
		default: void 0
	},
	baseUrl: {
		type: String,
		default: void 0
	},
	mode: {
		type: String,
		default: "spa"
	},
	canonicalBaseUrl: {
		type: String,
		default: void 0
	},
	catalogPath: {
		type: String,
		default: void 0
	},
	credentials: {
		type: String,
		default: void 0
	},
	theme: {
		type: [String, Object],
		default: void 0
	},
	primary: {
		type: String,
		default: void 0
	},
	secondary: {
		type: String,
		default: void 0
	},
	onPrimary: {
		type: String,
		default: void 0
	},
	heading: {
		type: String,
		default: void 0
	},
	locale: {
		type: String,
		default: void 0
	},
	headers: {
		type: [Object, Function],
		default: void 0
	},
	wsUrl: {
		type: String,
		default: void 0
	}
};
function kk(e, t) {
	if (e != null && e !== "") {
		if (typeof e == "string") try {
			return JSON.parse(e);
		} catch {
			throw TypeError(`Invalid Selecto ${t} JSON.`);
		}
		return e;
	}
}
var Ak = /* @__PURE__ */ Io({
	styles: xk,
	props: {
		...Ok,
		domain: {
			type: String,
			default: void 0
		},
		pageSize: {
			type: [Number, String],
			default: void 0
		},
		urlState: {
			type: String,
			default: "shareable"
		},
		messages: {
			type: Object,
			default: void 0
		},
		initialState: {
			type: [String, Object],
			default: void 0
		},
		headerLinks: {
			type: [String, Array],
			default: void 0
		},
		apiConsoleUrl: {
			type: String,
			default: void 0
		}
	},
	setup(e) {
		let t = /* @__PURE__ */ F(null);
		pc(K(() => t.value ?? "body"));
		let { host: n, resolvedAdapter: r, connectionError: i, connecting: a } = Dk(e, { supersede: "domain" }), o = K(() => Tk(e.theme, e.primary, e.secondary, e.onPrimary)), s = K(() => Ck(e.pageSize)), c = K(() => kk(e.initialState, "initial-state")), l = K(() => kk(e.headerLinks, "header-links"));
		return () => Ga("div", {
			class: "selecto-wc-root",
			part: "root"
		}, [
			Ga("slot", { name: "header" }),
			i.value ? Ga("div", {
				class: "selecto-alert",
				role: "alert"
			}, `Selecto host unavailable: ${i.value}`) : a.value || !r.value ? Ga("p", {
				class: "selecto-note",
				role: "status"
			}, "Connecting to Selecto…") : Ga(_k, {
				adapter: r.value,
				domainId: e.domain,
				pageSize: s.value,
				title: e.heading || "Selecto Explorer",
				urlState: e.urlState || "shareable",
				theme: o.value,
				messages: e.messages,
				initialState: c.value,
				headerLinks: l.value,
				apiConsoleUrl: e.apiConsoleUrl,
				onTitlechange: (e) => Ek(n, "selecto-title-change", { title: e })
			}),
			Ga("slot"),
			Ga("div", {
				ref: t,
				class: "selecto-modal-host"
			})
		]);
	}
}), jk = /* @__PURE__ */ Io({
	styles: xk,
	props: {
		...Ok,
		domain: {
			type: String,
			default: ""
		},
		savedViewIds: {
			type: [String, Array],
			default: void 0
		},
		rowLimit: {
			type: [Number, String],
			default: void 0
		},
		graphLimit: {
			type: [Number, String],
			default: void 0
		},
		explorerHref: {
			type: Function,
			default: void 0
		}
	},
	setup(e) {
		let t = /* @__PURE__ */ F(null);
		pc(K(() => t.value ?? "body"));
		let { resolvedAdapter: n, connectionError: r, connecting: i } = Dk(e, { supersede: !1 }), a = K(() => Tk(e.theme, e.primary, e.secondary, e.onPrimary)), o = K(() => Ck(e.rowLimit)), s = K(() => Ck(e.graphLimit)), c = K(() => wk(e.savedViewIds));
		return () => Ga("div", {
			class: "selecto-wc-root",
			part: "root"
		}, [
			Ga("slot", { name: "header" }),
			r.value ? Ga("div", {
				class: "selecto-alert",
				role: "alert"
			}, `Selecto host unavailable: ${r.value}`) : e.domain ? i.value || !n.value ? Ga("p", {
				class: "selecto-note",
				role: "status"
			}, "Connecting to Selecto…") : Ga(qv, {
				adapter: n.value,
				domainId: e.domain,
				savedViewIds: c.value,
				explorerHref: e.explorerHref,
				theme: a.value,
				title: e.heading || "Dashboard",
				rowLimit: o.value,
				graphLimit: s.value
			}) : Ga("div", {
				class: "selecto-alert",
				role: "alert"
			}, "Missing 'domain' attribute on <selecto-dashboard>."),
			Ga("slot"),
			Ga("div", {
				ref: t,
				class: "selecto-modal-host"
			})
		]);
	}
}), Mk = /* @__PURE__ */ Io({
	styles: xk,
	props: {
		...Ok,
		pageId: {
			type: String,
			default: ""
		}
	},
	setup(e) {
		let t = /* @__PURE__ */ F(null);
		pc(K(() => t.value ?? "body"));
		let { resolvedAdapter: n, connectionError: r, connecting: i } = Dk(e, { supersede: "domain" }), a = K(() => Tk(e.theme, e.primary, e.secondary, e.onPrimary));
		return () => Ga("div", {
			class: "selecto-wc-root",
			part: "root"
		}, [
			Ga("slot", { name: "header" }),
			r.value ? Ga("div", {
				class: "selecto-alert",
				role: "alert"
			}, `Selecto host unavailable: ${r.value}`) : e.pageId ? i.value || !n.value ? Ga("p", {
				class: "selecto-note",
				role: "status"
			}, "Connecting to Selecto…") : Ga(xl, {
				adapter: n.value,
				pageId: e.pageId,
				theme: a.value,
				title: e.heading
			}) : Ga("div", {
				class: "selecto-alert",
				role: "alert"
			}, "Missing 'page-id' attribute on <selecto-canned-page>."),
			Ga("slot"),
			Ga("div", {
				ref: t,
				class: "selecto-modal-host"
			})
		]);
	}
});
function Nk(e = {}) {
	if (typeof customElements > "u") return;
	let t = e.prefix ?? "selecto", n = [
		[`${t}-explorer`, Ak],
		[`${t}-dashboard`, jk],
		[`${t}-canned-page`, Mk]
	];
	for (let [e, t] of n) customElements.get(e) || customElements.define(e, t);
}
//#endregion
//#region src/elements-standalone.ts
Nk();
var Pk = {
	registerElements: Nk,
	registerCell: sh,
	unregisterCell: ch,
	registerFilter: lh,
	unregisterFilter: uh,
	clearRenderers: ph,
	SelectoExplorerElement: Ak,
	SelectoDashboardElement: jk,
	SelectoCannedPageElement: Mk
};
typeof window < "u" && (window.SelectoElements = Pk);
//#endregion
export { Mk as SelectoCannedPageElement, jk as SelectoDashboardElement, Ak as SelectoExplorerElement, my as assertSelectoDomainDescriptor, hy as assertSelectoQueryResponse, ph as clearSelectoCustomRenderers, Pk as default, sh as registerSelectoCellRenderer, Nk as registerSelectoElements, lh as registerSelectoFilterRenderer, ch as unregisterSelectoCellRenderer, uh as unregisterSelectoFilterRenderer };
