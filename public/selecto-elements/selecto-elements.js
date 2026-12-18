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
}, ie = /-\w/g, ae = re((e) => e.replace(ie, (e) => e.slice(1).toUpperCase())), oe = /\B([A-Z])/g, se = re((e) => e.replace(oe, "-$1").toLowerCase()), E = re((e) => e.charAt(0).toUpperCase() + e.slice(1)), D = re((e) => e ? `on${E(e)}` : ""), ce = (e, t) => !Object.is(e, t), le = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ue = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, de = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, fe = (e) => {
	let t = y(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, pe, me = () => pe ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function he(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = y(r) ? ve(r) : he(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (y(e) || x(e)) return e;
}
var ge = /;(?![^(]*\))/g, O = /:([^]+)/, _e = /\/\*[^]*?\*\//g;
function ve(e) {
	let t = {};
	return e.replace(_e, "").split(ge).forEach((e) => {
		if (e) {
			let n = e.split(O);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function k(e) {
	let t = "";
	if (y(e)) t = e;
	else if (p(e)) for (let n = 0; n < e.length; n++) {
		let r = k(e[n]);
		r && (t += r + " ");
	}
	else if (x(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var ye = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", be = /* @__PURE__ */ n(ye);
ye + "";
function xe(e) {
	return !!e || e === "";
}
function Se(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = Ce(e[r], t[r]);
	return n;
}
function Ce(e, t) {
	if (e === t) return !0;
	let n = g(e), r = g(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = b(e), r = b(t), n || r) return e === t;
	if (n = p(e), r = p(t), n || r) return n && r ? Se(e, t) : !1;
	if (n = x(e), r = x(t), n || r) {
		if (!n || !r || Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !Ce(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
function we(e, t) {
	return e.findIndex((e) => Ce(e, t));
}
var Te = (e) => !!(e && e.__v_isRef === !0), A = (e) => y(e) ? e : e == null ? "" : p(e) || x(e) && (e.toString === C || !v(e.toString)) ? Te(e) ? A(e.value) : JSON.stringify(e, Ee, 2) : String(e), Ee = (e, t) => Te(t) ? Ee(e, t.value) : m(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[De(t, r) + " =>"] = n, e), {}) } : h(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => De(e)) } : b(t) ? De(t) : x(t) && !p(t) && !te(t) ? String(t) : t, De = (e, t = "") => b(e) ? `Symbol(${e.description ?? t})` : e, Oe, ke = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.__v_skip = !0, this.parent = Oe, !e && Oe && (this.index = (Oe.scopes || (Oe.scopes = [])).push(this) - 1);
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
			let t = Oe;
			try {
				return Oe = this, e();
			} finally {
				Oe = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = Oe, Oe = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (Oe === this) Oe = this.prevScope;
			else {
				let e = Oe;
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
function Ae() {
	return Oe;
}
function je(e, t = !1) {
	Oe && Oe.cleanups.push(e);
}
var j, Me = /* @__PURE__ */ new WeakSet(), Ne = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Oe && Oe.active && Oe.effects.push(this);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Me.has(this) && (Me.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || N(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, qe(this), Re(this);
		let e = j, t = Ue;
		j = this, Ue = !0;
		try {
			return this.fn();
		} finally {
			ze(this), j = e, Ue = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ve(e);
			this.deps = this.depsTail = void 0, qe(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Me.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Be(this) && this.run();
	}
	get dirty() {
		return Be(this);
	}
}, Pe = 0, M, Fe;
function N(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = Fe, Fe = e;
		return;
	}
	e.next = M, M = e;
}
function Ie() {
	Pe++;
}
function Le() {
	if (--Pe > 0) return;
	if (Fe) {
		let e = Fe;
		for (Fe = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; M;) {
		let t = M;
		for (M = void 0; t;) {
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
function Re(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ze(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ve(r), He(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Be(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (P(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function P(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Je) || (e.globalVersion = Je, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Be(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = j, r = Ue;
	j = e, Ue = !0;
	try {
		Re(e);
		let n = e.fn(e._value);
		(t.version === 0 || ce(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		j = n, Ue = r, ze(e), e.flags &= -3;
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
		let e = j;
		j = void 0;
		try {
			t();
		} finally {
			j = e;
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
		if (!j || !Ue || j === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== j) t = this.activeLink = new Ye(j, this), j.deps ? (t.prevDep = j.depsTail, j.depsTail.nextDep = t, j.depsTail = t) : j.deps = j.depsTail = t, Ze(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = j.depsTail, t.nextDep = void 0, j.depsTail.nextDep = t, j.depsTail = t, j.deps === t && (j.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Je++, this.notify(e);
	}
	notify(e) {
		Ie();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Le();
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
	if (Ue && j) {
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
	if (Ie(), t === "clear") o.forEach(s);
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
	Le();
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
	Ge(), Ie();
	let r = (/* @__PURE__ */ Kt(e))[t].apply(e, n);
	return Le(), Ke(), r;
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
		return e === /* @__PURE__ */ Kt(r) && (o ? ce(n, i) && rt(e, "set", t, n, i) : rt(e, "add", t, n)), s;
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
			e || (ce(n, a) && nt(i, "get", n), nt(i, "get", a));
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
			return e || (ce(t, i) && nt(r, "has", t), nt(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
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
			return r.has.call(n, a) || ce(e, a) && r.has.call(n, e) || ce(i, a) && r.has.call(n, i) || (n.add(a), rt(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ Wt(n) && !/* @__PURE__ */ Ut(n) && (n = /* @__PURE__ */ Kt(n));
			let r = /* @__PURE__ */ Kt(this), { has: i, get: a } = wt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ Kt(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? ce(n, s) && rt(r, "set", e, n, s) : rt(r, "add", e, n), this;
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
	return !f(e, "__v_skip") && Object.isExtensible(e) && ue(e, "__v_skip", !0), e;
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
		e = n ? e : /* @__PURE__ */ Kt(e), ce(e, t) && (this._rawValue = e, this._value = n ? e : Jt(e), this.dep.trigger());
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
		if (this.flags |= 16, !(this.flags & 8) && j !== this) return N(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return P(this), e && (e.version = this.dep.version), this._value;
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
	let x = Ae(), S = () => {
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
				if (o || y || (b ? e.some((e, t) => ce(e, C[t])) : ce(e, C))) {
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
	return l && l(w), m = new Ne(h), m.scheduler = c ? () => c(w, !1) : w, _ = (e) => cn(e, !1, m), g = m.onStop = () => {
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
		r._d && fa(-1);
		let i = Nn(t), a;
		try {
			a = e(...n);
		} finally {
			Nn(i), r._d && fa(1);
		}
		return a;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Fn(e, t) {
	if (jn === null) return e;
	let n = Ua(jn), i = e.dirs ||= [];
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
	if (ka) {
		let n = ka.provides, r = ka.parent && ka.parent.provides;
		r === n && (n = ka.provides = Object.create(r)), n[e] = t;
	}
}
function Rn(e, t, n = !1) {
	let r = Aa();
	if (r || hi) {
		let i = hi ? hi._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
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
	if (Ia) {
		if (s === "sync") {
			let e = Bn();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = a, e.resume = a, e.pause = a, e;
		}
	}
	let p = ka;
	u.call = (e, t, n) => fn(e, p, t, n);
	let m = !1;
	s === "post" ? u.scheduler = (e) => {
		Ki(e, p && p.suspense);
	} : s !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : wn(e);
	}), u.augmentJob = (e) => {
		t && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = ln(e, t, u);
	return Ia && (f ? f.push(h) : d && h()), h;
}
function Wn(e, t, n) {
	let r = this.proxy, i = y(e) ? e.includes(".") ? Gn(r, e) : () => r[e] : e.bind(r, r), a;
	v(t) ? a = t : (a = t.handler, n = t);
	let o = Na(this), s = Un(i, a.bind(r), n);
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
			Kn.set(e, t), Ki(t, a);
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
			if (o === "svg" || Zn(p) ? o = "svg" : (o === "mathml" || Qn(p)) && (o = "mathml"), y ? (f(e.dynamicChildren, y, _, i, a, o, s), Qi(e, t, !0)) : c || d(e, t, _, b, i, a, o, s, !1), v) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : tr(t, n, r, l, 1);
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
	let e = Aa();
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
	let s = i.shapeFlag & 4 ? Ua(i.component) : i.el, c = a ? null : s, { i: l, r: d } = e, m = t && t.r, h = l.refs === r ? l.refs = {} : l.refs, g = l.setupState, _ = /* @__PURE__ */ Kt(g), b = g === r ? o : (e) => !dr(h, e) && f(_, e), x = (e, t) => !(t && dr(h, t));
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
				t.id = -1, fr.set(e, t), Ki(t, n);
			} else mr(e), i();
		}
	}
}
function mr(e) {
	let t = fr.get(e);
	t && (t.flags |= 8, fr.delete(e));
}
me().requestIdleCallback, me().cancelIdleCallback;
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
		let n = Aa(), r = n.ctx;
		if (!r.renderer) return () => {
			let e = t.default && t.default();
			return e && e.length === 1 ? e[0] : e;
		};
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = null, s = n.suspense, { renderer: { p: c, m: l, um: u, o: { createElement: d } } } = r, f = d("div");
		r.activate = (e, t, n, r, i) => {
			let a = e.component;
			l(e, t, n, 0, s), c(a.vnode, e, t, n, a, s, r, e.slotScopeIds, i), Ki(() => {
				a.isDeactivated = !1, a.a && le(a.a);
				let t = e.props && e.props.onVnodeMounted;
				t && Ta(t, a.parent, e);
			}, s);
		}, r.deactivate = (e) => {
			let t = e.component;
			ta(t.m), ta(t.a), l(e, f, null, 1, s), Ki(() => {
				t.da && le(t.da);
				let n = e.props && e.props.onVnodeUnmounted;
				n && Ta(n, t.parent, e), t.isDeactivated = !0;
			}, s);
		};
		function p(e) {
			Cr(e), u(e, n, s, !0);
		}
		function m(e) {
			i.forEach((t, n) => {
				let r = Wa(hr(t) ? t.type.__asyncResolved || {} : t.type);
				r && !e(r) && h(n);
			});
		}
		function h(e) {
			let t = i.get(e);
			t && (!o || !ha(t, o)) ? p(t) : o && Cr(o), i.delete(e), a.delete(e);
		}
		Hn(() => [e.include, e.exclude], ([e, t]) => {
			e && m((t) => vr(e, t)), t && m((e) => !vr(t, e));
		}, {
			flush: "post",
			deep: !0
		});
		let g = null, _ = () => {
			g != null && (ra(n.subTree.type) ? Ki(() => {
				i.set(g, wr(n.subTree));
			}, n.subTree.suspense) : i.set(g, wr(n.subTree)));
		};
		return Or(_), Ar(_), jr(() => {
			i.forEach((e) => {
				let { subTree: t, suspense: r } = n, i = wr(t);
				if (e.type === i.type && e.key === i.key) {
					Cr(i);
					let e = i.component.da;
					e && Ki(e, r);
					return;
				}
				p(e);
			});
		}), () => {
			if (g = null, !t.default) return o = null;
			let n = t.default(), r = n[0];
			if (n.length > 1) return o = null, n;
			if (!ma(r) || !(r.shapeFlag & 4) && !(r.shapeFlag & 128)) return o = null, r;
			let s = wr(r);
			if (s.type === oa) return o = null, s;
			let c = s.type, l = Wa(hr(s) ? s.type.__asyncResolved || {} : c), { include: u, exclude: d, max: f } = e;
			if (u && (!l || !vr(u, l)) || d && l && vr(d, l)) return s.shapeFlag &= -257, o = s, r;
			let p = s.key == null ? c : s.key, m = i.get(p);
			return s.el && (s = ba(s), r.shapeFlag & 128 && (r.ssContent = s)), g = p, m ? (s.el = m.el, s.component = m.component, s.transition && sr(s, s.transition), s.shapeFlag |= 512, a.delete(p), a.add(p)) : (a.add(p), f && a.size > parseInt(f, 10) && h(a.values().next().value)), s.shapeFlag |= 256, o = s, ra(r.type) ? r : s;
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
function xr(e, t, n = ka) {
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
function Tr(e, t, n = ka, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ge();
			let i = Na(n), a = fn(t, n, e, r);
			return i(), Ke(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Er = (e) => (t, n = ka) => {
	(!Ia || e === "sp") && Tr(e, (...e) => t(...e), n);
}, Dr = Er("bm"), Or = Er("m"), kr = Er("bu"), Ar = Er("u"), jr = Er("bum"), Mr = Er("um"), Nr = Er("sp"), Pr = Er("rtg"), Fr = Er("rtc");
function Ir(e, t = ka) {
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
	let i = jn || ka;
	if (i) {
		let n = i.type;
		if (e === Lr) {
			let e = Wa(n, !1);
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
function Ur(e, t) {
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (p(r)) for (let t = 0; t < r.length; t++) e[r[t].name] = r[t].fn;
		else r && (e[r.name] = r.key ? (...e) => {
			let t = r.fn(...e);
			return t && (t.key = r.key), t;
		} : r.fn);
	}
	return e;
}
function Wr(e, t, n = {}, r, i) {
	if (jn.ce || jn.parent && hr(jn.parent) && jn.parent.ce) {
		let e = Object.keys(n).length > 0;
		return t !== "default" && (n.name = t), z(), V(R, null, [U("slot", n, r && r())], e ? -2 : 64);
	}
	let a = e[t];
	a && a._c && (a._d = !1), z();
	let o = a && Gr(a(n)), s = n.key || o && o.key, c = V(R, { key: (s && !b(s) ? s : `_${t}`) + (!o && r ? "_fb" : "") }, o || (r ? r() : []), o && e._ === 1 ? 64 : -2);
	return !i && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), a && a._c && (a._d = !0), c;
}
function Gr(e) {
	return e.some((e) => !ma(e) || !(e.type === oa || e.type === R && !Gr(e.children))) ? e : null;
}
var Kr = (e) => e ? Fa(e) ? Ua(e) : Kr(e.parent) : null, qr = /* @__PURE__ */ l(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Kr(e.parent),
	$root: (e) => Kr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => ni(e),
	$forceUpdate: (e) => e.f ||= () => {
		wn(e.update);
	},
	$nextTick: (e) => e.n ||= Sn.bind(e.proxy),
	$watch: (e) => Wn.bind(e)
}), Jr = (e, t) => e !== r && !e.__isScriptSetup && f(e, t), Yr = {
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
			else if (Jr(i, t)) return s[t] = 1, i[t];
			else if (a !== r && f(a, t)) return s[t] = 2, a[t];
			else if (f(o, t)) return s[t] = 3, o[t];
			else if (n !== r && f(n, t)) return s[t] = 4, n[t];
			else Zr && (s[t] = 0);
		}
		let u = qr[t], d, p;
		if (u) return t === "$attrs" && nt(e.attrs, "get", ""), u(e);
		if ((d = c.__cssModules) && (d = d[t])) return d;
		if (n !== r && f(n, t)) return s[t] = 4, n[t];
		if (p = l.config.globalProperties, f(p, t)) return p[t];
	},
	set({ _: e }, t, n) {
		let { data: i, setupState: a, ctx: o } = e;
		return Jr(a, t) ? (a[t] = n, !0) : i !== r && f(i, t) ? (i[t] = n, !0) : f(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(n[c] || e !== r && c[0] !== "$" && f(e, c) || Jr(t, c) || f(o, c) || f(i, c) || f(qr, c) || f(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? f(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Xr(e) {
	return p(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Zr = !0;
function Qr(e) {
	let t = ni(e), n = e.proxy, r = e.ctx;
	Zr = !1, t.beforeCreate && ei(t.beforeCreate, e, "bc");
	let { data: i, computed: o, methods: s, watch: c, provide: l, inject: u, created: d, beforeMount: f, mounted: m, beforeUpdate: h, updated: g, activated: _, deactivated: y, beforeDestroy: b, beforeUnmount: S, destroyed: C, unmounted: w, render: ee, renderTracked: te, renderTriggered: T, errorCaptured: ne, serverPrefetch: re, expose: ie, inheritAttrs: ae, components: oe, directives: se, filters: E } = t;
	if (u && $r(u, r, null), s) for (let e in s) {
		let t = s[e];
		v(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		x(t) && (e.data = /* @__PURE__ */ Rt(t));
	}
	if (Zr = !0, o) for (let e in o) {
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
	if (c) for (let e in c) ti(c[e], r, n, e);
	if (l) {
		let e = v(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			Ln(t, e[t]);
		});
	}
	d && ei(d, e, "c");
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
function $r(e, t, n = a) {
	p(e) && (e = si(e));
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
function ei(e, t, n) {
	fn(p(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function ti(e, t, n, r) {
	let i = r.includes(".") ? Gn(n, r) : () => n[r];
	if (y(e)) {
		let n = t[e];
		v(n) && Hn(i, n);
	} else if (v(e)) Hn(i, e.bind(n));
	else if (x(e)) {
		if (p(e)) e.forEach((e) => ti(e, t, n, r));
		else {
			let r = v(e.handler) ? e.handler.bind(n) : t[e.handler];
			v(r) && Hn(i, r, e);
		}
	}
}
function ni(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => ri(c, e, o, !0)), ri(c, t, o)), x(t) && a.set(t, c), c;
}
function ri(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && ri(e, a, n, !0), i && i.forEach((t) => ri(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = ii[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var ii = {
	data: ai,
	props: ui,
	emits: ui,
	methods: li,
	computed: li,
	beforeCreate: ci,
	created: ci,
	beforeMount: ci,
	mounted: ci,
	beforeUpdate: ci,
	updated: ci,
	beforeDestroy: ci,
	beforeUnmount: ci,
	destroyed: ci,
	unmounted: ci,
	activated: ci,
	deactivated: ci,
	errorCaptured: ci,
	serverPrefetch: ci,
	components: li,
	directives: li,
	watch: di,
	provide: ai,
	inject: oi
};
function ai(e, t) {
	return t ? e ? function() {
		return l(v(e) ? e.call(this, this) : e, v(t) ? t.call(this, this) : t);
	} : t : e;
}
function oi(e, t) {
	return li(si(e), si(t));
}
function si(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function ci(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function li(e, t) {
	return e ? l(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ui(e, t) {
	return e ? p(e) && p(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : l(/* @__PURE__ */ Object.create(null), Xr(e), Xr(t ?? {})) : t;
}
function di(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = l(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = ci(e[r], t[r]);
	return n;
}
function fi() {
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
var pi = 0;
function mi(e, t) {
	return function(n, r = null) {
		v(n) || (n = l({}, n)), r != null && !x(r) && (r = null);
		let i = fi(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: pi++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: qa,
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
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Ua(u.component);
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
				let t = hi;
				hi = c;
				try {
					return e();
				} finally {
					hi = t;
				}
			}
		};
		return c;
	};
}
var hi = null, gi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ae(t)}Modifiers`] || e[`${se(t)}Modifiers`];
function _i(e, t, ...n) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || r, a = n, o = t.startsWith("update:"), s = o && gi(i, t.slice(7));
	s && (s.trim && (a = n.map((e) => y(e) ? e.trim() : e)), s.number && (a = n.map(de)));
	let c, l = i[c = D(t)] || i[c = D(ae(t))];
	!l && o && (l = i[c = D(se(t))]), l && fn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, fn(u, e, 6, a);
	}
}
var vi = /* @__PURE__ */ new WeakMap();
function yi(e, t, n = !1) {
	let r = n ? vi : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!v(e)) {
		let r = (e) => {
			let n = yi(e, t, !0);
			n && (s = !0, l(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (x(e) && r.set(e, null), null) : (p(a) ? a.forEach((e) => o[e] = null) : l(o, a), x(e) && r.set(e, o), o);
}
function bi(e, t) {
	return !e || !s(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), f(e, t[0].toLowerCase() + t.slice(1)) || f(e, se(t)) || f(e, t));
}
function xi(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = Nn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = xa(u.call(t, e, d, f, m, p, h)), y = s;
		} else {
			let e = t;
			v = xa(e.length > 1 ? e(f, {
				attrs: s,
				slots: o,
				emit: l
			}) : e(f, null)), y = t.props ? s : Si(s);
		}
	} catch (t) {
		ca.length = 0, pn(t, e, 1), v = U(oa);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(c) && (y = Ci(y, a)), b = ba(b, y, !1, !0));
	}
	return n.dirs && (b = ba(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && sr(b, n.transition), v = b, Nn(_), v;
}
var Si = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || s(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Ci = (e, t) => {
	let n = {};
	for (let r in e) (!c(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function wi(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Ti(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Ei(o, r, n) && !bi(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Ti(r, o, l) : !!o;
	return !1;
}
function Ti(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (Ei(t, e, a) && !bi(n, a)) return !0;
	}
	return !1;
}
function Ei(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && x(r) && x(i) ? !Ce(r, i) : r !== i;
}
function Di({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Oi = {}, ki = () => Object.create(Oi), Ai = (e) => Object.getPrototypeOf(e) === Oi;
function ji(e, t, n, r = !1) {
	let i = {}, a = ki();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Ni(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ zt(i) : e.type.props ? i : a, e.attrs = a;
}
function Mi(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ Kt(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (bi(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (f(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = ae(o);
						i[t] = Pi(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		Ni(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !f(t, a) && ((r = se(a)) === a || !f(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Pi(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !f(t, e)) && (delete a[e], l = !0);
	}
	l && rt(e.attrs, "set", "");
}
function Ni(e, t, n, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (t) for (let r in t) {
		if (ne(r)) continue;
		let l = t[r], u;
		a && f(a, u = ae(r)) ? !o || !o.includes(u) ? n[u] = l : (c ||= {})[u] = l : bi(e.emitsOptions, r) || (!(r in i) || l !== i[r]) && (i[r] = l, s = !0);
	}
	if (o) {
		let t = /* @__PURE__ */ Kt(n), i = c || r;
		for (let r = 0; r < o.length; r++) {
			let s = o[r];
			n[s] = Pi(a, t, s, i[s], e, !f(i, s));
		}
	}
	return s;
}
function Pi(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = f(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && v(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Na(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === se(n)) && (r = !0));
	}
	return r;
}
var Fi = /* @__PURE__ */ new WeakMap();
function Ii(e, t, n = !1) {
	let a = n ? Fi : t.propsCache, o = a.get(e);
	if (o) return o;
	let s = e.props, c = {}, u = [], d = !1;
	if (!v(e)) {
		let r = (e) => {
			d = !0;
			let [n, r] = Ii(e, t, !0);
			l(c, n), r && u.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!s && !d) return x(e) && a.set(e, i), i;
	if (p(s)) for (let e = 0; e < s.length; e++) {
		let t = ae(s[e]);
		Li(t) && (c[t] = r);
	}
	else if (s) for (let e in s) {
		let t = ae(e);
		if (Li(t)) {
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
function Li(e) {
	return e[0] !== "$" && !ne(e);
}
var Ri = (e) => e === "_" || e === "_ctx" || e === "$stable", zi = (e) => p(e) ? e.map(xa) : [xa(e)], Bi = (e, t, n) => {
	if (t._n) return t;
	let r = Pn((...e) => zi(t(...e)), n);
	return r._c = !1, r;
}, Vi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Ri(n)) continue;
		let i = e[n];
		if (v(i)) t[n] = Bi(n, i, r);
		else if (i != null) {
			let e = zi(i);
			t[n] = () => e;
		}
	}
}, Hi = (e, t) => {
	let n = zi(t);
	e.slots.default = () => n;
}, Ui = (e, t, n) => {
	for (let r in t) (n || !Ri(r)) && (e[r] = t[r]);
}, Wi = (e, t, n) => {
	let r = e.slots = ki();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Ui(r, t, n), n && ue(r, "_", e, !0)) : Vi(t, r);
	} else t && Hi(e, t);
}, Gi = (e, t, n) => {
	let { vnode: i, slots: a } = e, o = !0, s = r;
	if (i.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? o = !1 : Ui(a, t, n) : (o = !t.$stable, Vi(t, a)), s = t;
	} else t && (Hi(e, t), s = { default: 1 });
	if (o) for (let e in a) !Ri(e) && s[e] == null && delete a[e];
}, Ki = ia;
function qi(e) {
	return Ji(e);
}
function Ji(e, t) {
	let n = me();
	n.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = a, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !ha(e, t) && (r = ye(e), ge(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case aa:
				y(e, t, n, r);
				break;
			case oa:
				b(e, t, n, r);
				break;
			case sa:
				e ?? x(t, n, r, o);
				break;
			case R:
				oe(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? se(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, Se);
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
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && T(e.children, d, null, r, i, Yi(e, a), s, u), _ && In(e, null, r, "created"), te(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !ne(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Ta(f, r, e);
		}
		_ && In(e, null, r, "beforeMount");
		let v = Zi(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && Ki(() => {
			try {
				f && Ta(f, r, e), v && g.enter(d), _ && In(e, null, r, "mounted");
			} finally {}
		}, i);
	}, te = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || ra(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				te(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, T = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Sa(e[l]) : xa(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, re = (e, t, n, i, a, o, s) => {
		let l = t.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = t;
		u |= e.patchFlag & 16;
		let m = e.props || r, h = t.props || r, g;
		if (n && Xi(n, !1), (g = h.onVnodeBeforeUpdate) && Ta(g, n, t, e), f && In(t, e, n, "beforeUpdate"), n && Xi(n, !0), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? ie(e.dynamicChildren, d, l, n, i, Yi(t, a), o) : s || de(e, t, l, null, n, i, Yi(t, a), o, !1), u > 0) {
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
		((g = h.onVnodeUpdated) || f) && Ki(() => {
			g && Ta(g, n, t, e), f && In(t, e, n, "updated");
		}, i);
	}, ie = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el && (c.type === R || !ha(c, l) || c.shapeFlag & 198) ? m(c.el) : n;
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
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), T(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (ie(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Qi(e, t, !0)) : de(e, t, n, f, i, a, s, c, l);
	}, se = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : E(t, n, r, i, a, o, c) : D(e, t, c);
	}, E = (e, t, n, r, i, a, o) => {
		let s = e.component = Oa(e, r, i);
		if (gr(e) && (s.ctx.renderer = Se), La(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ce, o), !e.el) {
				let r = s.subTree = U(oa);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else ce(s, e, t, n, i, a, o);
	}, D = (e, t, n) => {
		let r = t.component = e.component;
		if (wi(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				ue(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, r.vnode = t;
	}, ce = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = ea(e);
					if (n) {
						t && (t.el = c.el, ue(e, t, o)), n.asyncDep.then(() => {
							Ki(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				Xi(e, !1), t ? (t.el = c.el, ue(e, t, o)) : t = c, n && le(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Ta(d, s, t, c), Xi(e, !0);
				let f = xi(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), ye(p), e, i, a), t.el = f.el, u === null && Di(e, f.el), r && Ki(r, i), (d = t.props && t.props.onVnodeUpdated) && Ki(() => Ta(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = hr(t);
				if (Xi(e, !1), l && le(l), !m && (o = c && c.onVnodeBeforeMount) && Ta(o, d, t), Xi(e, !0), s && we) {
					let t = () => {
						e.subTree = xi(e), we(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = xi(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && Ki(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					Ki(() => Ta(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && hr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && Ki(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Ne(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => wn(u), Xi(e, !0), l();
	}, ue = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Mi(e, t.props, r, n), Gi(e, t.children, n), Ge(), Dn(e), Ke();
	}, de = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				pe(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				fe(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && k(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? pe(l, d, n, r, i, a, o, s, c) : k(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && T(d, n, r, i, a, o, s, c));
	}, fe = (e, t, n, r, a, o, s, c, l) => {
		e ||= i, t ||= i;
		let u = e.length, d = t.length, f = Math.min(u, d), p;
		for (p = 0; p < f; p++) {
			let r = t[p] = l ? Sa(t[p]) : xa(t[p]);
			v(e[p], r, n, null, a, o, s, c, l);
		}
		u > d ? k(e, a, o, !0, !1, f) : T(t, n, r, a, o, s, c, l, f);
	}, pe = (e, t, n, r, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let r = e[u], i = t[u] = l ? Sa(t[u]) : xa(t[u]);
			if (ha(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let r = e[f], i = t[p] = l ? Sa(t[p]) : xa(t[p]);
			if (ha(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, i = e < d ? t[e].el : r;
				for (; u <= p;) v(null, t[u] = l ? Sa(t[u]) : xa(t[u]), n, i, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) ge(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? Sa(t[u]) : xa(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let r = e[u];
				if (y >= b) {
					ge(r, a, o, !0);
					continue;
				}
				let i;
				if (r.key != null) i = g.get(r.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && ha(r, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? ge(r, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(r, t[i], n, null, a, o, s, c, l), y++);
			}
			let w = x ? $i(C) : i;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, i = t[e], f = t[e + 1], p = e + 1 < d ? f.el || na(f) : r;
				C[u] === 0 ? v(null, i, n, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? he(i, n, p, 2) : _--);
			}
		}
	}, he = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			he(e.component.subTree, t, n, r);
			return;
		}
		if (d & 128) {
			e.suspense.move(t, n, r);
			return;
		}
		if (d & 64) {
			c.move(e, t, n, Se);
			return;
		}
		if (c === R) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) he(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === sa) {
			S(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) {
			if (r === 0) l.beforeEnter(a), o(a, t, n), Ki(() => l.enter(a), i);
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
	}, ge = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (Ge(), pr(s, null, n, e, !0), Ke()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !hr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Ta(_, t, e), u & 6) ve(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && In(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, Se, r) : l && !l.hasOnce && (a !== R || d > 0 && d & 64) ? k(l, t, n, !1, !0) : (a === R && d & 384 || !i && u & 16) && k(c, t, n), r && O(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && Ki(() => {
			_ && Ta(_, t, e), h && In(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, O = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === R) {
			_e(n, r);
			return;
		}
		if (t === sa) {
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
	}, _e = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ve = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		ta(c), ta(l), r && le(r), i.stop(), a && (a.flags |= 8, ge(o, e, t, n)), s && Ki(s, t), Ki(() => {
			e.isUnmounted = !0;
		}, t);
	}, k = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) ge(e[o], t, n, r, i);
	}, ye = (e) => {
		if (e.shapeFlag & 6) return ye(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[qn];
		return n ? h(n) : t;
	}, be = !1, xe = (e, t, n) => {
		let r;
		e == null ? t._vnode && (ge(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, be ||= (be = !0, Dn(r), On(), !1);
	}, Se = {
		p: v,
		um: ge,
		m: he,
		r: O,
		mt: E,
		mc: T,
		pc: de,
		pbc: ie,
		n: ye,
		o: e
	}, Ce, we;
	return t && ([Ce, we] = t(Se)), {
		render: xe,
		hydrate: Ce,
		createApp: mi(xe, Ce)
	};
}
function Yi({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Xi({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Zi(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Qi(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (p(r) && p(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Sa(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Qi(t, a)), a.type === aa && (a.patchFlag === -1 && (a = i[e] = Sa(a)), a.el = t.el), a.type === oa && !a.el && (a.el = t.el);
	}
}
function $i(e) {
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
function ea(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : ea(t);
}
function ta(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function na(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? na(t.subTree) : null;
}
var ra = (e) => e.__isSuspense;
function ia(e, t) {
	t && t.pendingBranch ? p(e) ? t.effects.push(...e) : t.effects.push(e) : En(e);
}
var R = /* @__PURE__ */ Symbol.for("v-fgt"), aa = /* @__PURE__ */ Symbol.for("v-txt"), oa = /* @__PURE__ */ Symbol.for("v-cmt"), sa = /* @__PURE__ */ Symbol.for("v-stc"), ca = [], la = null;
function z(e = !1) {
	ca.push(la = e ? null : []);
}
function ua() {
	ca.pop(), la = ca[ca.length - 1] || null;
}
var da = 1;
function fa(e, t = !1) {
	da += e, e < 0 && la && t && (la.hasOnce = !0);
}
function pa(e) {
	return e.dynamicChildren = da > 0 ? la || i : null, ua(), da > 0 && la && la.push(e), e;
}
function B(e, t, n, r, i, a) {
	return pa(H(e, t, n, r, i, a, !0));
}
function V(e, t, n, r, i) {
	return pa(U(e, t, n, r, i, !0));
}
function ma(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function ha(e, t) {
	return e.type === t.type && e.key === t.key;
}
var ga = ({ key: e }) => e ?? null, _a = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : y(e) || /* @__PURE__ */ Xt(e) || v(e) ? {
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
		key: t && ga(t),
		ref: t && _a(t),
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
	return s ? (Ca(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= y(n) ? 8 : 16), da > 0 && !o && la && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && la.push(c), c;
}
var U = va;
function va(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === zr) && (e = oa), ma(e)) {
		let r = ba(e, t, !0);
		return n && Ca(r, n), da > 0 && !a && la && (r.shapeFlag & 6 ? la[la.indexOf(e)] = r : la.push(r)), r.patchFlag = -2, r;
	}
	if (Ga(e) && (e = e.__vccOpts), t) {
		t = ya(t);
		let { class: e, style: n } = t;
		e && !y(e) && (t.class = k(e)), x(n) && (/* @__PURE__ */ Gt(n) && !p(n) && (n = l({}, n)), t.style = he(n));
	}
	let o = y(e) ? 1 : ra(e) ? 128 : Jn(e) ? 64 : x(e) ? 4 : v(e) ? 2 : 0;
	return H(e, t, n, r, i, o, a, !0);
}
function ya(e) {
	return e ? /* @__PURE__ */ Gt(e) || Ai(e) ? l({}, e) : e : null;
}
function ba(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? wa(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && ga(l),
		ref: t && t.ref ? n && a ? p(a) ? a.concat(_a(t)) : [a, _a(t)] : _a(t) : a,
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
		ssContent: e.ssContent && ba(e.ssContent),
		ssFallback: e.ssFallback && ba(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && sr(u, c.clone(u)), u;
}
function W(e = " ", t = 0) {
	return U(aa, null, e, t);
}
function G(e = "", t = !1) {
	return t ? (z(), V(oa, null, e)) : U(oa, null, e);
}
function xa(e) {
	return e == null || typeof e == "boolean" ? U(oa) : p(e) ? U(R, null, e.slice()) : ma(e) ? Sa(e) : U(aa, null, String(e));
}
function Sa(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : ba(e);
}
function Ca(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (p(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Ca(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Ai(t) ? t._ctx = jn : r === 3 && jn && (jn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else v(t) ? (t = {
		default: t,
		_ctx: jn
	}, n = 32) : (t = String(t), r & 64 ? (n = 16, t = [W(t)]) : n = 8);
	e.children = t, e.shapeFlag |= n;
}
function wa(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = k([t.class, r.class]));
		else if (e === "style") t.style = he([t.style, r.style]);
		else if (s(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(p(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !c(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Ta(e, t, n, r = null) {
	fn(e, t, 7, [n, r]);
}
var Ea = fi(), Da = 0;
function Oa(e, t, n) {
	let i = e.type, a = (t ? t.appContext : e.appContext) || Ea, o = {
		uid: Da++,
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
		scope: new ke(!0),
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
		propsOptions: Ii(i, a),
		emitsOptions: yi(i, a),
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
	return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = _i.bind(null, o), e.ce && e.ce(o), o;
}
var ka = null, Aa = () => ka || jn, ja, Ma;
{
	let e = me(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	ja = t("__VUE_INSTANCE_SETTERS__", (e) => ka = e), Ma = t("__VUE_SSR_SETTERS__", (e) => Ia = e);
}
var Na = (e) => {
	let t = ka;
	return ja(e), e.scope.on(), () => {
		e.scope.off(), ja(t);
	};
}, Pa = () => {
	ka && ka.scope.off(), ja(null);
};
function Fa(e) {
	return e.vnode.shapeFlag & 4;
}
var Ia = !1;
function La(e, t = !1, n = !1) {
	t && Ma(t);
	let { props: r, children: i } = e.vnode, a = Fa(e);
	ji(e, r, a, t), Wi(e, i, n || t);
	let o = a ? Ra(e, t) : void 0;
	return t && Ma(!1), o;
}
function Ra(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Yr);
	let { setup: r } = n;
	if (r) {
		Ge();
		let n = e.setupContext = r.length > 1 ? Ha(e) : null, i = Na(e), a = dn(r, e, 0, [e.props, n]), o = S(a);
		if (Ke(), i(), (o || e.sp) && !hr(e) && ur(e), o) {
			if (a.then(Pa, Pa), t) return a.then((n) => {
				za(e, n, t);
			}).catch((t) => {
				pn(t, e, 0);
			});
			e.asyncDep = a;
		} else za(e, a, t);
	} else Ba(e, t);
}
function za(e, t, n) {
	v(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : x(t) && (e.setupState = tn(t)), Ba(e, n);
}
function Ba(e, t, n) {
	let r = e.type;
	e.render ||= r.render || a;
	{
		let t = Na(e);
		Ge();
		try {
			Qr(e);
		} finally {
			Ke(), t();
		}
	}
}
var Va = { get(e, t) {
	return nt(e, "get", ""), e[t];
} };
function Ha(e) {
	return {
		attrs: new Proxy(e.attrs, Va),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Ua(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(tn(qt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in qr) return qr[n](e);
		},
		has(e, t) {
			return t in e || t in qr;
		}
	}) : e.proxy;
}
function Wa(e, t = !0) {
	return v(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Ga(e) {
	return v(e) && "__vccOpts" in e;
}
var K = (e, t) => /* @__PURE__ */ rn(e, t, Ia);
function Ka(e, t, n) {
	try {
		fa(-1);
		let r = arguments.length;
		return r === 2 ? x(t) && !p(t) ? ma(t) ? U(e, null, [t]) : U(e, t) : U(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && ma(n) && (n = [n]), U(e, t, n));
	} finally {
		fa(1);
	}
}
var qa = "3.5.33", Ja = void 0, Ya = typeof window < "u" && window.trustedTypes;
if (Ya) try {
	Ja = /* @__PURE__ */ Ya.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Xa = Ja ? (e) => Ja.createHTML(e) : (e) => e, Za = "http://www.w3.org/2000/svg", Qa = "http://www.w3.org/1998/Math/MathML", $a = typeof document < "u" ? document : null, eo = $a && /* @__PURE__ */ $a.createElement("template"), to = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? $a.createElementNS(Za, e) : t === "mathml" ? $a.createElementNS(Qa, e) : n ? $a.createElement(e, { is: n }) : $a.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => $a.createTextNode(e),
	createComment: (e) => $a.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => $a.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), !(i === a || !(i = i.nextSibling)););
		else {
			eo.innerHTML = Xa(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = eo.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, no = /* @__PURE__ */ Symbol("_vtc");
function ro(e, t, n) {
	let r = e[no];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var io = /* @__PURE__ */ Symbol("_vod"), ao = /* @__PURE__ */ Symbol("_vsh"), oo = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[io] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : so(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), so(e, !0), r.enter(e)) : r.leave(e, () => {
			so(e, !1);
		}) : so(e, t));
	},
	beforeUnmount(e, { value: t }) {
		so(e, t);
	}
};
function so(e, t) {
	e.style.display = t ? e[io] : "none", e[ao] = !t;
}
var co = /* @__PURE__ */ Symbol(""), lo = /(?:^|;)\s*display\s*:/;
function uo(e, t, n) {
	let r = e.style, i = y(n), a = !1;
	if (n && !i) {
		if (t) {
			if (y(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? po(r, t, "");
			}
			else for (let e in t) n[e] ?? po(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? po(r, i, "") : _o(e, i, !y(t) && t ? t[i] : void 0, o) || po(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[co];
			e && (n += ";" + e), r.cssText = n, a = lo.test(n);
		}
	} else t && e.removeAttribute("style");
	io in e && (e[io] = a ? r.display : "", e[ao] && (r.display = "none"));
}
var fo = /\s*!important$/;
function po(e, t, n) {
	if (p(n)) n.forEach((n) => po(e, t, n));
	else if (n ??= "", t.startsWith("--")) e.setProperty(t, n);
	else {
		let r = go(e, t);
		fo.test(n) ? e.setProperty(se(r), n.replace(fo, ""), "important") : e[r] = n;
	}
}
var mo = [
	"Webkit",
	"Moz",
	"ms"
], ho = {};
function go(e, t) {
	let n = ho[t];
	if (n) return n;
	let r = ae(t);
	if (r !== "filter" && r in e) return ho[t] = r;
	r = E(r);
	for (let n = 0; n < mo.length; n++) {
		let i = mo[n] + r;
		if (i in e) return ho[t] = i;
	}
	return t;
}
function _o(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && y(r) && n === r;
}
var vo = "http://www.w3.org/1999/xlink";
function yo(e, t, n, r, i, a = be(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(vo, t.slice(6, t.length)) : e.setAttributeNS(vo, t, n) : n == null || a && !xe(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : b(n) ? String(n) : n);
}
function bo(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Xa(n) : n);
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
		r === "boolean" ? n = xe(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function xo(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function So(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Co = /* @__PURE__ */ Symbol("_vei");
function wo(e, t, n, r, i = null) {
	let a = e[Co] || (e[Co] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Eo(t);
		r ? xo(e, n, a[t] = Ao(r, i), s) : o && (So(e, n, o, s), a[t] = void 0);
	}
}
var To = /(?:Once|Passive|Capture)$/;
function Eo(e) {
	let t;
	if (To.test(e)) {
		t = {};
		let n;
		for (; n = e.match(To);) e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
	}
	return [e[2] === ":" ? e.slice(3) : se(e.slice(2)), t];
}
var Do = 0, Oo = /* @__PURE__ */ Promise.resolve(), ko = () => Do ||= (Oo.then(() => Do = 0), Date.now());
function Ao(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		fn(jo(e, n.value), t, 5, [e]);
	};
	return n.value = e, n.attached = ko(), n;
}
function jo(e, t) {
	if (p(t)) {
		let n = e.stopImmediatePropagation;
		return e.stopImmediatePropagation = () => {
			n.call(e), e._stopped = !0;
		}, t.map((e) => (t) => !t._stopped && e && e(t));
	}
	return t;
}
var Mo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, No = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? ro(e, r, o) : t === "style" ? uo(e, n, r) : s(t) ? c(t) || wo(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Po(e, t, r, o)) ? (bo(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && yo(e, t, r, o, a, t !== "value")) : e._isVueCE && (Fo(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !y(r))) ? bo(e, ae(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), yo(e, t, r, o));
};
function Po(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Mo(t) && v(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Mo(t) && y(n) ? !1 : t in e;
}
function Fo(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = ae(t);
	return Array.isArray(n) ? n.some((e) => ae(e) === r) : Object.keys(n).some((e) => ae(e) === r);
}
var Io = {};
// @__NO_SIDE_EFFECTS__
function Lo(e, t, n) {
	let r = /* @__PURE__ */ cr(e, t);
	te(r) && (r = l({}, r, t));
	class i extends zo {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var Ro = typeof HTMLElement < "u" ? HTMLElement : class {}, zo = class e extends Ro {
	constructor(e, t = {}, n = fs) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== fs ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(l({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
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
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = fe(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[ae(e)] = !0);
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
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : Io, r = ae(e);
		t && this._numberProps && this._numberProps[r] && (n = fe(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === Io ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(se(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(se(e), t + "") : t || this.removeAttribute(se(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), ds(e, this._root);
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
function Bo(e) {
	let t = Aa();
	return t && t.ce || null;
}
var Vo = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return p(t) ? (e) => le(t, e) : t;
};
function Ho(e) {
	e.target.composing = !0;
}
function Uo(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Wo = /* @__PURE__ */ Symbol("_assign");
function Go(e, t, n) {
	return t && (e = e.trim()), n && (e = de(e)), e;
}
var Ko = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e[Wo] = Vo(i);
		let a = r || i.props && i.props.type === "number";
		xo(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Wo](Go(e.value, n, a));
		}), (n || a) && xo(e, "change", () => {
			e.value = Go(e.value, n, a);
		}), t || (xo(e, "compositionstart", Ho), xo(e, "compositionend", Uo), xo(e, "change", Uo));
	},
	mounted(e, { value: t }) {
		e.value = t ?? "";
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Wo] = Vo(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? de(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, qo = {
	deep: !0,
	created(e, t, n) {
		e[Wo] = Vo(n), xo(e, "change", () => {
			let t = e._modelValue, n = Qo(e), r = e.checked, i = e[Wo];
			if (p(t)) {
				let e = we(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (h(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i($o(e, r));
		});
	},
	mounted: Jo,
	beforeUpdate(e, t, n) {
		e[Wo] = Vo(n), Jo(e, t, n);
	}
};
function Jo(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (p(t)) i = we(t, r.props.value) > -1;
	else if (h(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Ce(t, $o(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var Yo = {
	created(e, { value: t }, n) {
		e.checked = Ce(t, n.props.value), e[Wo] = Vo(n), xo(e, "change", () => {
			e[Wo](Qo(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[Wo] = Vo(r), t !== n && (e.checked = Ce(t, r.props.value));
	}
}, Xo = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		let i = h(t);
		xo(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? de(Qo(e)) : Qo(e));
			e[Wo](e.multiple ? i ? new Set(t) : t : t[0]), e._assigning = !0, Sn(() => {
				e._assigning = !1;
			});
		}), e[Wo] = Vo(r);
	},
	mounted(e, { value: t }) {
		Zo(e, t);
	},
	beforeUpdate(e, t, n) {
		e[Wo] = Vo(n);
	},
	updated(e, { value: t }) {
		e._assigning || Zo(e, t);
	}
};
function Zo(e, t) {
	let n = e.multiple, r = p(t);
	if (!(n && !r && !h(t))) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = Qo(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : we(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (Ce(Qo(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Qo(e) {
	return "_value" in e ? e._value : e.value;
}
function $o(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var es = {
	created(e, t, n) {
		ns(e, t, n, null, "created");
	},
	mounted(e, t, n) {
		ns(e, t, n, null, "mounted");
	},
	beforeUpdate(e, t, n, r) {
		ns(e, t, n, r, "beforeUpdate");
	},
	updated(e, t, n, r) {
		ns(e, t, n, r, "updated");
	}
};
function ts(e, t) {
	switch (e) {
		case "SELECT": return Xo;
		case "TEXTAREA": return Ko;
		default: switch (t) {
			case "checkbox": return qo;
			case "radio": return Yo;
			default: return Ko;
		}
	}
}
function ns(e, t, n, r, i) {
	let a = ts(e.tagName, n.props && n.props.type)[i];
	a && a(e, t, n, r);
}
var rs = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], is = {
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
	exact: (e, t) => rs.some((n) => e[`${n}Key`] && !t.includes(n))
}, as = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = is[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, os = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, ss = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = se(n.key);
		if (t.some((e) => e === r || os[e] === r)) return e(n);
	}));
}, cs = /* @__PURE__ */ l({ patchProp: No }, to), ls;
function us() {
	return ls ||= qi(cs);
}
var ds = ((...e) => {
	us().render(...e);
}), fs = ((...e) => {
	let t = us().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = ms(e);
		if (!r) return;
		let i = t._component;
		!v(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, ps(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function ps(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function ms(e) {
	return y(e) ? document.querySelector(e) : e;
}
//#endregion
//#region src/composables/useThemeScope.ts
var hs = Symbol("selecto-theme-scope");
function gs(e) {
	Ln(hs, e);
}
function _s() {
	let e = Rn(hs, null);
	return K(() => ({
		class: "selecto-theme-scope",
		style: e?.value.style ?? {},
		"data-selecto-color-scheme": e?.value.scheme
	}));
}
//#endregion
//#region src/lib/theme.ts
var vs = /^#[0-9A-Fa-f]{6}$/u, ys = [
	["primary", "--selecto-brand"],
	["secondary", "--selecto-accent"],
	["onPrimary", "--selecto-on-brand"]
];
function bs(e) {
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
	return ys.forEach(([e, n]) => {
		let r = i[e];
		r !== void 0 && (typeof r == "string" && vs.test(r) ? t.style[n] = r.toUpperCase() : t.issues.push(`theme ${e === "onPrimary" ? "on_primary" : e} must be a hexadecimal color`));
	}), t;
}
function xs(e) {
	let { issues: t } = bs(e);
	if (t.length > 0) throw TypeError(t[0]);
}
//#endregion
//#region src/lib/cannedPage.ts
var Ss = "selecto.spa.page-query-request/v1", Cs = 1e5;
function ws(e) {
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
function Ts(e, t) {
	return {
		view: t.state.view,
		page: { ...t.state.page },
		controls: Ds(e, t.state.controls),
		drilldown: t.state.drilldown ? {
			view: t.state.drilldown.view,
			constraints: t.state.drilldown.constraints.map((e) => ({ ...e }))
		} : null
	};
}
function Es(e, t) {
	let n = {
		schema: Ss,
		pageId: e.id,
		view: t.view,
		page: {
			number: rc(t.page.number, 1, Cs),
			size: rc(t.page.size, 1, Math.max(1, e.maxPageSize || t.page.size))
		},
		controls: Ds(e, t.controls)
	};
	return t.drilldown && (n.drilldown = {
		view: t.drilldown.view,
		constraints: t.drilldown.constraints.map((e) => ({ ...e }))
	}), n;
}
function Ds(e, t) {
	let n = {};
	return e.controls.forEach((e) => {
		let r = Os(e, t[e.id]);
		r && (n[e.id] = r);
	}), n;
}
function Os(e, t) {
	if (!(!t || typeof t != "object")) {
		if (e.kind === "facet") {
			let e = ks(t.values), n = typeof t.search == "string" ? t.search.trim().slice(0, 100) : "";
			if (e.length === 0 && !n) return;
			let r = { values: e };
			return n && (r.search = n), r;
		}
		if (e.kind === "range") {
			let n = js(e, t.min), r = js(e, t.max);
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
function ks(e) {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		if (!nc(r) || typeof r == "string" && r === "") continue;
		let e = Gs(r);
		if (!t.has(e) && (t.add(e), n.push(r), n.length >= 200)) break;
	}
	return n;
}
var As = /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2})?)?$/u;
function js(e, t) {
	if (t == null) return;
	let n = typeof t == "number" ? String(t) : typeof t == "string" ? t.trim() : "";
	if (n) {
		if (e.inputType === "number") {
			let e = Number(n);
			return Number.isFinite(e) ? e : void 0;
		}
		return e.inputType === "date" || e.inputType === "datetime-local" ? As.test(n) ? n : void 0 : n;
	}
}
function Ms(e, t, n, r) {
	let i = e.controls[t] ?? {}, a = i.values ?? [], o = Gs(n), s = a.some((e) => Gs(e) === o), c = r ?? !s ? s ? a : [...a, n] : a.filter((e) => Gs(e) !== o);
	return Ps(e, t, {
		...i,
		values: c
	});
}
function Ns(e) {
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
function Ps(e, t, n) {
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
function Fs(e, t, n) {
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
function Is(e) {
	return e === "aggregate" || e === "graph";
}
function Ls(e, t) {
	let n = e.rowMeta?.[t]?.drilldowns?.[0];
	return n && Array.isArray(n.constraints) && n.constraints.length > 0 ? n : void 0;
}
function Rs(e, t, n, r) {
	return {
		...e,
		view: t.detailView,
		page: {
			...e.page,
			number: 1
		},
		drilldown: {
			view: n,
			constraints: r.constraints.map((e) => ac(e))
		}
	};
}
function zs(e) {
	return {
		...e,
		page: {
			...e.page,
			number: 1
		},
		drilldown: null
	};
}
function Bs(e) {
	return e.constraints.map((e) => e.operator === "is_null" ? `${e.field} is empty` : `${e.field} = ${ic(e.value)}`).join(", ");
}
function Vs(e, t) {
	return e === void 0 || !Number.isFinite(e) || e <= 0 ? 1 : Math.max(1, Math.ceil(e / Math.max(1, t)));
}
function Hs(e, t, n) {
	let r = Math.min(Cs, n ?? 1e5);
	return {
		...e,
		page: {
			...e.page,
			number: rc(t, 1, r)
		}
	};
}
function Us(e, t) {
	if (t <= 7) return Array.from({ length: t }, (e, t) => t + 1);
	let n = /* @__PURE__ */ new Set([1, t]);
	for (let r = e - 2; r <= e + 2; r += 1) r >= 1 && r <= t && n.add(r);
	return [...n].sort((e, t) => e - t);
}
function Ws(e, t, n = []) {
	let r = (t?.options ?? []).map((e) => ({
		...e,
		selected: n.some((t) => Gs(t) === Gs(e.value))
	})), i = new Set(r.map((e) => Gs(e.value)));
	return n.forEach((t) => {
		if (i.has(Gs(t))) return;
		i.add(Gs(t));
		let n = e.choices?.find((e) => Gs(e.value) === Gs(t));
		r.push({
			value: t,
			label: n?.label ?? String(t),
			count: 0,
			selected: !0
		});
	}), r;
}
function Gs(e) {
	return `${typeof e}:${String(e)}`;
}
function Ks(e, t) {
	let n = {}, r = e.columns.filter((e) => !e.hidden);
	if (!Is(t)) return r.forEach((e) => {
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
function qs(e, t, n) {
	return e == null ? n === "group" ? "[NULL]" : n === "measure" ? "—" : "" : e === "" && n === "group" ? "[NULL]" : Js(e, t.type, n === "measure" ? void 0 : t.format);
}
function Js(e, t, n) {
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
function Ys(e) {
	return typeof e == "object" && !!e && !Array.isArray(e) && typeof e.text == "string" && typeof e.href == "string";
}
function Xs(e) {
	if (typeof e != "string") return;
	let t = e.trim();
	if (!(!t || /[\u0000-\u001f]/u.test(t))) return t.startsWith("/") ? t.startsWith("//") || t.startsWith("/\\") ? void 0 : t : /^https?:\/\//iu.test(t) ? t : void 0;
}
function Zs(e) {
	return e ? e === "_blank" ? {
		target: e,
		rel: "noopener noreferrer"
	} : { target: e } : {};
}
function Qs(e, t) {
	let n = t?.[e.idField];
	if (!(!nc(n) || String(n).length === 0) && !(!e.urlTemplate.startsWith("/") || e.urlTemplate.startsWith("//") || !e.urlTemplate.includes("{{id}}"))) return e.urlTemplate.replaceAll("{{id}}", encodeURIComponent(String(n)));
}
function $s(e, t, n = {}) {
	switch (e.kind) {
		case "link":
		case "collection_link": {
			let n = Ys(t) ? Xs(t.href) : void 0;
			return !n || !Ys(t) ? {
				kind: "text",
				text: ""
			} : {
				kind: "link",
				text: t.text,
				href: n,
				...Zs(e.target)
			};
		}
		case "nested": return {
			kind: "nested",
			fields: ec(e, t),
			rows: tc(t)
		};
		case "field": {
			let r = n.resultColumns?.find((t) => t.id === e.field), i = qs(t, {
				type: r?.type ?? "text",
				format: r?.format
			}, "detail"), a = n.recordLink;
			if (a && e.field === a.field && i !== "") {
				let e = Qs(a, n.resultRow);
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
			text: t == null ? "" : Js(t)
		};
	}
}
function ec(e, t) {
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
function tc(e) {
	return Array.isArray(e) ? e.filter((e) => typeof e == "object" && !!e && !Array.isArray(e)).map((e) => {
		let t = {};
		return Object.entries(e).forEach(([e, n]) => {
			if (Ys(n)) {
				let r = Xs(n.href);
				t[e] = r ? {
					text: n.text,
					href: r
				} : { text: n.text };
			} else t[e] = { text: n == null ? "" : Js(n) };
		}), t;
	}) : [];
}
function nc(e) {
	return typeof e == "string" || typeof e == "boolean" || typeof e == "number" && Number.isFinite(e);
}
function rc(e, t, n) {
	return Math.min(Math.max(Number.isFinite(e) ? Math.trunc(e) : t, t), n);
}
function ic(e) {
	return e == null ? "[NULL]" : typeof e == "object" ? JSON.stringify(e) : String(e);
}
function ac(e) {
	return JSON.parse(JSON.stringify(e));
}
//#endregion
//#region src/composables/useDialogFocus.ts
var oc = [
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
function sc(e) {
	return Array.from(e.querySelectorAll(oc)).filter((e) => e.closest("[inert]") || e.getAttribute("aria-hidden") === "true" || e.tagName === "SUMMARY" && e.parentElement?.tagName !== "DETAILS" ? !1 : !e.hidden && e.closest("[hidden]") === null && (typeof e.getClientRects != "function" || e.getClientRects().length > 0 || uc()));
}
function cc(e, t) {
	if (t.key !== "Tab") return;
	let n = sc(e);
	if (n.length === 0) {
		t.preventDefault(), e.focus();
		return;
	}
	let r = n[0], i = n[n.length - 1], a = dc(e), o = a instanceof Node && e.contains(a);
	t.shiftKey && (!o || a === r || a === e) ? (t.preventDefault(), i.focus()) : !t.shiftKey && (!o || a === i) && (t.preventDefault(), r.focus());
}
function lc(e, t = {}) {
	let n = null;
	function r(n) {
		let r = e.value;
		if (!(!r || !fc(r))) {
			if (n.key === "Escape" && t.onEscape) {
				n.preventDefault(), n.stopPropagation(), t.onEscape();
				return;
			}
			cc(r, n);
		}
	}
	function i(t) {
		let n = e.value, r = t.target;
		!n || !(r instanceof Node) || n.contains(r) || fc(n) && (sc(n)[0] ?? n).focus();
	}
	Or(async () => {
		let a = dc(e.value ?? document.body);
		n = a instanceof HTMLElement ? a : null, document.addEventListener("keydown", r, !0), document.addEventListener("focusin", i), await Sn();
		let o = e.value;
		o && (t.initialFocus === "first" ? sc(o)[0] ?? o : o).focus();
	}), jr(() => {
		document.removeEventListener("keydown", r, !0), document.removeEventListener("focusin", i), a();
	});
	function a() {
		let e = n;
		n = null, e && e.isConnected && e.focus();
	}
	return { restoreFocus: a };
}
function uc() {
	return typeof navigator < "u" && /jsdom/iu.test(navigator.userAgent);
}
function dc(e) {
	let t = e.getRootNode();
	return typeof ShadowRoot < "u" && t instanceof ShadowRoot ? t.activeElement ?? document.activeElement : document.activeElement;
}
function fc(e) {
	let t = e.getRootNode(), n = t instanceof Document || typeof ShadowRoot < "u" && t instanceof ShadowRoot ? t : document;
	return Array.from(n.querySelectorAll("[role=\"dialog\"][aria-modal=\"true\"]")).at(-1) === e;
}
//#endregion
//#region src/composables/useTeleportTarget.ts
var pc = Symbol("selecto-teleport-target");
function mc(e) {
	Ln(pc, e);
}
function hc() {
	return Rn(pc, /* @__PURE__ */ F("body"));
}
//#endregion
//#region src/components/SelectoCannedRecordModal.vue?vue&type=script&setup=true&lang.ts
var gc = { class: "selecto-canned-record-dialog__header" }, _c = { class: "selecto-canned-record-dialog__toolbar" }, vc = ["href"], yc = ["src", "title"], bc = /* @__PURE__ */ cr({
	__name: "SelectoCannedRecordModal",
	props: {
		title: {},
		href: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = hc(), r = t, i = _s(), a = /* @__PURE__ */ F(null), o = `selecto-canned-record-title-${Math.random().toString(36).slice(2)}`;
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
		}), lc(a, {
			onEscape: () => r("close"),
			initialFocus: "first"
		}), (t, s) => (z(), V(rr, { to: I(n) }, [H("div", wa({ class: "selecto-modal-backdrop selecto-canned-modal-backdrop" }, I(i), { onClick: s[1] ||= as((e) => r("close"), ["self"]) }), [H("section", {
			ref_key: "dialog",
			ref: a,
			class: "selecto-canned-record-dialog",
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": o,
			tabindex: "-1"
		}, [
			H("header", gc, [H("h2", { id: o }, A(e.title), 1), H("button", {
				class: "selecto-button",
				type: "button",
				onClick: s[0] ||= (e) => r("close")
			}, "Close")]),
			H("div", _c, [H("a", {
				href: e.href,
				target: "_blank",
				rel: "noopener noreferrer"
			}, "Open in new tab", 8, vc)]),
			H("iframe", {
				class: "selecto-canned-record-dialog__frame",
				src: e.href,
				title: e.title,
				sandbox: "allow-scripts allow-forms allow-popups",
				referrerpolicy: "same-origin"
			}, null, 8, yc),
			H("span", {
				class: "selecto-canned-focus-sentinel",
				tabindex: "0",
				"aria-hidden": "true",
				onFocus: c
			}, null, 32)
		], 512)], 16)], 8, ["to"]));
	}
}), xc = ["aria-busy", "data-selecto-color-scheme"], Sc = { class: "selecto-canned-header" }, Cc = {
	key: 0,
	class: "selecto-canned-description"
}, wc = {
	key: 0,
	role: "status"
}, Tc = {
	key: 1,
	class: "selecto-alert selecto-canned-alert",
	role: "alert"
}, Ec = {
	key: 2,
	class: "selecto-canned-status",
	role: "status",
	"aria-live": "polite"
}, Dc = {
	key: 3,
	class: "selecto-canned-workspace"
}, Oc = {
	class: "selecto-canned-controls",
	"aria-label": "Search controls"
}, kc = {
	key: 0,
	class: "selecto-canned-field"
}, Ac = ["for"], jc = ["id", "value"], Mc = ["value"], Nc = ["data-selecto-control"], Pc = {
	key: 0,
	class: "selecto-canned-facet-search"
}, Fc = ["value", "onInput"], Ic = [
	"value",
	"checked",
	"onChange"
], Lc = { class: "selecto-canned-option__label" }, Rc = { class: "selecto-canned-option__count" }, zc = {
	key: 1,
	class: "selecto-canned-note"
}, Bc = {
	key: 2,
	class: "selecto-canned-note"
}, Vc = {
	key: 3,
	class: "selecto-canned-note selecto-canned-note--error"
}, Hc = ["data-selecto-control"], Uc = [
	"type",
	"step",
	"value",
	"aria-label",
	"onInput"
], Wc = ["data-selecto-control"], Gc = ["for"], Kc = [
	"id",
	"value",
	"onInput"
], qc = ["aria-busy"], Jc = { class: "selecto-canned-results__meta" }, Yc = {
	class: "selecto-canned-status",
	role: "status",
	"aria-live": "polite"
}, Xc = {
	key: 0,
	class: "selecto-canned-chip",
	role: "group",
	"aria-label": "Drilldown active"
}, Zc = { class: "selecto-canned-chip__detail" }, Qc = {
	key: 1,
	class: "selecto-alert selecto-canned-alert",
	role: "alert"
}, $c = { key: 0 }, el = {
	key: 2,
	class: "selecto-canned-pagination",
	"aria-label": "Results pages, top"
}, tl = {
	key: 0,
	class: "selecto-canned-pagination__buttons"
}, nl = ["disabled"], rl = [
	"aria-label",
	"aria-current",
	"onClick"
], il = ["disabled"], al = {
	key: 0,
	class: "selecto-canned-empty"
}, ol = ["aria-label"], sl = ["data-selecto-layout-kind"], cl = ["href", "onClick"], ll = [
	"href",
	"target",
	"rel"
], ul = ["aria-label"], dl = { key: 0 }, fl = ["href"], pl = { key: 0 }, ml = ["colspan"], hl = ["aria-label"], gl = ["aria-label", "onClick"], _l = ["href", "onClick"], vl = {
	key: 4,
	class: "selecto-canned-pagination",
	"aria-label": "Results pages, bottom"
}, yl = { class: "selecto-canned-pagination__buttons" }, bl = ["disabled"], xl = ["disabled"], Sl = /* @__PURE__ */ cr({
	__name: "SelectoCannedPage",
	props: {
		adapter: {},
		pageId: {},
		theme: {},
		title: {}
	},
	setup(e) {
		let t = e, n = K(() => (xs(t.theme), bs(t.theme)));
		gs(n);
		let r = `selecto-canned-${Math.random().toString(36).slice(2)}`, i = `${r}-title`, a = ["min", "max"], o = /* @__PURE__ */ F(null), s = /* @__PURE__ */ F(null), c = /* @__PURE__ */ F({
			view: "",
			page: {
				number: 1,
				size: 25
			},
			controls: {},
			drilldown: null
		}), l = /* @__PURE__ */ F({}), u = /* @__PURE__ */ F(!1), d = /* @__PURE__ */ F(""), f = /* @__PURE__ */ F(null), p = /* @__PURE__ */ F(null), m = null, h = 0, g = K(() => t.title || o.value?.title || t.pageId), _ = K(() => s.value?.layout ?? null), v = K(() => s.value?.result.columns.filter((e) => !e.hidden) ?? []), y = K(() => s.value?.result.page?.totalRows ?? s.value?.result.rows.length ?? 0), b = K(() => Vs(y.value, c.value.page.size)), x = K(() => Us(c.value.page.number, b.value)), S = K(() => s.value ? Ks(s.value.result, s.value.view.kind) : {}), C = K(() => {
			let e = s.value?.view.kind;
			return e === "aggregate" ? "Aggregate Results" : e === "graph" ? "Graph Results" : "Detail Results";
		}), w = K(() => o.value?.recordLink), ee = K(() => w.value?.modalTitle ? {} : Zs(w.value?.target));
		Hn(() => [t.adapter, t.pageId], () => {
			te();
		}, { immediate: !0 }), jr(() => m?.abort());
		async function te() {
			m?.abort(), h += 1;
			let e = h;
			if (o.value = null, s.value = null, d.value = "", f.value = null, !(!t.adapter.getPage || !t.adapter.queryPage)) try {
				let n = await t.adapter.getPage(t.pageId);
				if (e !== h) return;
				o.value = n, c.value = ws(n), l.value = {}, await T(c.value);
			} catch (t) {
				if (e !== h) return;
				d.value = Se(t).message;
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
				let a = await t.adapter.queryPage(Es(n, e), { signal: r.signal });
				if (i !== h || r.signal.aborted) return;
				s.value = a, c.value = Ts(n, a);
			} catch (e) {
				if (i !== h || r.signal.aborted) return;
				f.value = Se(e);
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
			l.value = {}, T(Ns(c.value));
		}
		function ae(e) {
			let t = o.value;
			t && T(Fs(c.value, t, e.target.value));
		}
		function oe(e, t, n) {
			let r = n.target.checked, i = Ms(ne(c.value), e, t, r);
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
		function ce(e, t) {
			let n = (l.value[e] ?? c.value.controls[e])?.[t];
			return n == null ? "" : String(n);
		}
		function le(e) {
			return [
				"number",
				"date",
				"datetime-local"
			].includes(e.inputType) ? e.inputType : "text";
		}
		function ue(e) {
			let t = c.value.controls[e.id]?.values ?? [];
			return Ws(e, s.value?.facets[e.id], t);
		}
		function de(e) {
			T(Hs(c.value, e, b.value));
		}
		function fe(e) {
			return o.value?.views.find((t) => t.id === e)?.label ?? e;
		}
		function pe() {
			T(zs(c.value));
		}
		function me(e) {
			let t = s.value;
			if (!t || !Is(t.view.kind)) return;
			let n = Ls(t.result, e);
			if (n) return v.value.some((e) => e.id === n.columnId) ? n.columnId : v.value.find((e) => S.value[e.id] === "group")?.id;
		}
		function ge(e) {
			let t = o.value, n = s.value;
			if (!t || !n) return;
			let r = Ls(n.result, e);
			r && T(Rs(c.value, t, n.view.id, r));
		}
		function O(e) {
			let t = s.value?.result.rowMeta?.[e]?.rollupKind;
			return t ? `selecto-rollup-row selecto-rollup-row--${t}` : void 0;
		}
		function _e(e, t) {
			return qs(e[t.id], t, S.value[t.id] ?? "detail");
		}
		function ve(e, t) {
			if (s.value?.view.kind !== "detail" || e[t.id] === null || e[t.id] === void 0 || e[t.id] === "") return;
			let n = w.value;
			if (n && t.id === n.field) return Qs(n, e);
			if (t.link) return Qs({
				urlTemplate: t.link.urlTemplate,
				idField: t.link.targetField
			}, e);
		}
		function ye(e, t, n) {
			return $s(e, t[e.id], {
				resultRow: s.value?.result.rows[n],
				resultColumns: s.value?.result.columns,
				recordLink: w.value
			});
		}
		function be(e, t) {
			let n = w.value?.modalTitle;
			!n || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || (e.preventDefault(), p.value = {
				title: n,
				href: t
			});
		}
		function xe(e) {
			return e === "integer" || e === "decimal" || e === "float";
		}
		function Se(e) {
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
			style: he(n.value.style),
			"data-selecto-color-scheme": n.value.scheme
		}, [
			H("header", Sc, [H("div", null, [H("h1", { id: i }, A(g.value), 1), o.value?.description ? (z(), B("p", Cc, A(o.value.description), 1)) : G("", !0)])]),
			!e.adapter.getPage || !e.adapter.queryPage ? (z(), B("p", wc, "Canned pages are unavailable for this host.")) : d.value && !o.value ? (z(), B("div", Tc, A(d.value), 1)) : o.value ? G("", !0) : (z(), B("p", Ec, "Loading page…")),
			o.value ? (z(), B("div", Dc, [H("aside", Oc, [H("form", {
				class: "selecto-canned-form",
				onSubmit: as(re, ["prevent"])
			}, [
				m[6] ||= H("p", { class: "selecto-canned-eyebrow" }, "Views and filters", -1),
				o.value.views.length > 1 ? (z(), B("div", kc, [H("label", { for: `${r}-view` }, "View", 8, Ac), H("select", {
					id: `${r}-view`,
					value: c.value.view,
					onChange: ae
				}, [(z(!0), B(R, null, L(o.value.views, (e) => (z(), B("option", {
					key: e.id,
					value: e.id
				}, A(e.label), 9, Mc))), 128))], 40, jc)])) : G("", !0),
				(z(!0), B(R, null, L(o.value.controls, (e) => (z(), B(R, { key: e.id }, [e.kind === "facet" ? (z(), B("fieldset", {
					key: 0,
					class: "selecto-canned-facet",
					"data-selecto-control": e.id
				}, [
					H("legend", null, A(e.label), 1),
					e.searchable ? (z(), B("label", Pc, [W(" Find " + A(e.label) + " options ", 1), H("input", {
						type: "search",
						value: l.value[e.id]?.search ?? "",
						maxlength: "100",
						onInput: (t) => se(e.id, t)
					}, null, 40, Fc)])) : G("", !0),
					(z(!0), B(R, null, L(ue(e), (t) => (z(), B("label", {
						key: I(Gs)(t.value),
						class: k(["selecto-canned-option", { "is-empty": t.count === 0 }])
					}, [
						H("input", {
							type: "checkbox",
							value: String(t.value),
							checked: t.selected,
							onChange: (n) => oe(e.id, t.value, n)
						}, null, 40, Ic),
						H("span", Lc, A(t.label ?? "(missing)"), 1),
						H("span", Rc, "(" + A(t.count) + ")", 1)
					], 2))), 128)),
					ue(e).length === 0 && !s.value?.facets[e.id]?.error ? (z(), B("p", zc, " No values. ")) : G("", !0),
					s.value?.facets[e.id]?.truncated ? (z(), B("p", Bc, "More values are available.")) : G("", !0),
					s.value?.facets[e.id]?.error ? (z(), B("p", Vc, " Counts for " + A(e.label) + " could not be loaded. ", 1)) : G("", !0)
				], 8, Nc)) : e.kind === "range" ? (z(), B("fieldset", {
					key: 1,
					class: "selecto-canned-range",
					"data-selecto-control": e.id
				}, [H("legend", null, A(e.label), 1), (z(), B(R, null, L(a, (t) => H("label", { key: t }, [W(A(t === "min" ? "Min" : "Max") + " ", 1), H("input", {
					type: le(e),
					step: le(e) === "number" ? "any" : void 0,
					value: ce(e.id, t),
					"aria-label": `${t === "min" ? "Minimum" : "Maximum"} ${e.label}`,
					onInput: (n) => E(e.id, t, n)
				}, null, 40, Uc)])), 64))], 8, Hc)) : e.kind === "search" ? (z(), B("div", {
					key: 2,
					class: "selecto-canned-field",
					"data-selecto-control": e.id
				}, [H("label", { for: `${r}-search-${e.id}` }, A(e.label), 9, Gc), H("input", {
					id: `${r}-search-${e.id}`,
					type: "search",
					value: l.value[e.id]?.value ?? "",
					onInput: (t) => D(e.id, t)
				}, null, 40, Kc)], 8, Wc)) : G("", !0)], 64))), 128)),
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
				H("div", Jc, [H("h2", null, A(C.value), 1), H("p", Yc, [u.value ? (z(), B(R, { key: 0 }, [W("Loading results…")], 64)) : s.value ? (z(), B(R, { key: 1 }, [
					H("strong", null, A(y.value), 1),
					W(" " + A(y.value === 1 ? "row" : "rows") + " matched · ", 1),
					H("strong", null, A(b.value), 1),
					W(" " + A(b.value === 1 ? "page" : "pages"), 1)
				], 64)) : G("", !0)])]),
				c.value.drilldown ? (z(), B("div", Xc, [H("span", null, [
					m[7] ||= H("strong", null, "Drilldown active:", -1),
					W(" showing matching detail rows from " + A(fe(c.value.drilldown.view)) + " ", 1),
					H("span", Zc, "(" + A(I(Bs)(c.value.drilldown)) + ")", 1)
				]), H("button", {
					class: "selecto-button selecto-button--small",
					type: "button",
					onClick: pe
				}, "Clear drilldown")])) : G("", !0),
				f.value ? (z(), B("div", Qc, [H("p", null, A(f.value.message), 1), f.value.issues.length > 0 ? (z(), B("ul", $c, [(z(!0), B(R, null, L(f.value.issues, (e, t) => (z(), B("li", { key: t }, A(e), 1))), 128))])) : G("", !0)])) : G("", !0),
				s.value ? (z(), B("nav", el, [H("span", null, "Page " + A(c.value.page.number) + " of " + A(b.value), 1), b.value > 1 ? (z(), B("div", tl, [
					H("button", {
						class: "selecto-button",
						type: "button",
						disabled: c.value.page.number <= 1,
						onClick: m[0] ||= (e) => de(c.value.page.number - 1)
					}, "Previous", 8, nl),
					(z(!0), B(R, null, L(x.value, (e) => (z(), B("button", {
						key: e,
						class: "selecto-button",
						type: "button",
						"aria-label": e === c.value.page.number ? `Page ${e}, current page` : `Page ${e}`,
						"aria-current": e === c.value.page.number ? "page" : void 0,
						onClick: (t) => de(e)
					}, A(e), 9, rl))), 128)),
					H("button", {
						class: "selecto-button",
						type: "button",
						disabled: c.value.page.number >= b.value,
						onClick: m[1] ||= (e) => de(c.value.page.number + 1)
					}, "Next", 8, il)
				])) : G("", !0)])) : G("", !0),
				s.value ? (z(), B("div", {
					key: 3,
					class: k(["selecto-canned-table-wrap", { "is-loading": u.value }])
				}, [s.value.result.rows.length === 0 ? (z(), B("p", al, "No rows match these filters.")) : G("", !0), _.value ? (z(), B("table", {
					key: 1,
					class: "selecto-table selecto-canned-table",
					"aria-label": `${s.value.view.label} results`
				}, [H("thead", null, [H("tr", null, [(z(!0), B(R, null, L(_.value.columns, (e) => (z(), B("th", {
					key: e.id,
					scope: "col"
				}, A(e.label), 1))), 128))])]), H("tbody", null, [(z(!0), B(R, null, L(_.value.rows, (e, t) => (z(), B("tr", { key: t }, [(z(!0), B(R, null, L(_.value.columns, (n) => (z(), B("td", {
					key: n.id,
					"data-selecto-layout-kind": n.kind
				}, [(z(!0), B(R, null, L([ye(n, e, t)], (e) => (z(), B(R, { key: n.id }, [e.kind === "record" ? (z(), B("a", wa({
					key: 0,
					class: "selecto-object-link",
					href: e.href
				}, { ref_for: !0 }, ee.value, { onClick: (t) => be(t, e.href) }), A(e.text), 17, cl)) : e.kind === "link" ? (z(), B("a", {
					key: 1,
					class: "selecto-object-link",
					href: e.href,
					target: e.target,
					rel: e.rel
				}, A(e.text), 9, ll)) : e.kind === "nested" ? (z(), B("table", {
					key: 2,
					class: "selecto-nested-table selecto-canned-nested",
					"aria-label": `${n.label} related rows`
				}, [e.fields.length > 0 ? (z(), B("thead", dl, [H("tr", null, [(z(!0), B(R, null, L(e.fields, (e) => (z(), B("th", {
					key: e.id,
					scope: "col"
				}, A(e.label), 1))), 128))])])) : G("", !0), H("tbody", null, [(z(!0), B(R, null, L(e.rows, (t, n) => (z(), B("tr", { key: n }, [(z(!0), B(R, null, L(e.fields, (e) => (z(), B("td", { key: e.id }, [t[e.id]?.href ? (z(), B("a", {
					key: 0,
					class: "selecto-object-link",
					href: t[e.id].href
				}, A(t[e.id].text), 9, fl)) : (z(), B(R, { key: 1 }, [W(A(t[e.id]?.text ?? ""), 1)], 64))]))), 128))]))), 128)), e.rows.length === 0 ? (z(), B("tr", pl, [H("td", {
					class: "selecto-nested-empty",
					colspan: Math.max(e.fields.length, 1)
				}, "No data", 8, ml)])) : G("", !0)])], 8, ul)) : (z(), B(R, { key: 3 }, [W(A(e.text), 1)], 64))], 64))), 128))], 8, sl))), 128))]))), 128))])], 8, ol)) : s.value.result.rows.length > 0 ? (z(), B("table", {
					key: 2,
					class: "selecto-table selecto-canned-table",
					"aria-label": `${s.value.view.label} results`
				}, [H("thead", null, [H("tr", null, [(z(!0), B(R, null, L(v.value, (e) => (z(), B("th", {
					key: e.id,
					scope: "col",
					class: k({ "selecto-numeric": xe(e.type) })
				}, A(e.label), 3))), 128))])]), H("tbody", null, [(z(!0), B(R, null, L(s.value.result.rows, (e, t) => (z(), B("tr", {
					key: t,
					class: k(O(t))
				}, [(z(!0), B(R, null, L(v.value, (n) => (z(), B("td", {
					key: n.id,
					class: k({ "selecto-numeric": xe(n.type) })
				}, [me(t) === n.id ? (z(), B("button", {
					key: 0,
					class: "selecto-drilldown-link selecto-canned-drilldown",
					type: "button",
					"aria-label": `Show matching items for ${_e(e, n)}`,
					onClick: (e) => ge(t)
				}, A(_e(e, n)), 9, gl)) : ve(e, n) ? (z(), B("a", wa({
					key: 1,
					class: "selecto-object-link",
					href: ve(e, n)
				}, { ref_for: !0 }, ee.value, { onClick: (t) => be(t, ve(e, n)) }), A(_e(e, n)), 17, _l)) : (z(), B(R, { key: 2 }, [W(A(_e(e, n)), 1)], 64))], 2))), 128))], 2))), 128))])], 8, hl)) : G("", !0)], 2)) : G("", !0),
				s.value && b.value > 1 ? (z(), B("nav", vl, [H("span", null, "Page " + A(c.value.page.number) + " of " + A(b.value), 1), H("div", yl, [H("button", {
					class: "selecto-button",
					type: "button",
					disabled: c.value.page.number <= 1,
					onClick: m[2] ||= (e) => de(c.value.page.number - 1)
				}, "Previous", 8, bl), H("button", {
					class: "selecto-button",
					type: "button",
					disabled: c.value.page.number >= b.value,
					onClick: m[3] ||= (e) => de(c.value.page.number + 1)
				}, "Next", 8, xl)])])) : G("", !0)
			], 8, qc)])) : G("", !0),
			p.value ? (z(), V(bc, {
				key: 4,
				title: p.value.title,
				href: p.value.href,
				onClose: m[4] ||= (e) => p.value = null
			}, null, 8, ["title", "href"])) : G("", !0)
		], 12, xc));
	}
}), Cl = [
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
], wl = new Set(Cl.map((e) => e.value)), Tl = (e, t = 2) => String(e).padStart(t, "0");
function El(e, t, n) {
	if (!n || !wl.has(n)) return;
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
	let s = o.getUTCFullYear(), c = o.getUTCMonth() + 1, l = o.getUTCDate(), u = `${Tl(s, 4)}-${Tl(c)}-${Tl(l)}`, d = o.getUTCDay() || 7, f = new Date(Date.UTC(s, c - 1, l + 4 - d)), p = f.getUTCFullYear(), m = Math.ceil(((f.getTime() - Date.UTC(p, 0, 1)) / 864e5 + 1) / 7), h = `${Tl(p, 4)}-W${Tl(m)}`, g = o.toISOString();
	switch (n) {
		case "iso8601": return i ? u : g.replace(/\.\d{3}Z$/, "Z");
		case "rfc3339_millis": return g;
		case "epoch_seconds": return String(Math.floor(o.getTime() / 1e3));
		case "epoch_milliseconds": return String(o.getTime());
		case "day": return u;
		case "time": return `${Tl(o.getUTCHours())}:${Tl(o.getUTCMinutes())}:${Tl(o.getUTCSeconds())}`;
		case "day_hour": return `${u} ${Tl(o.getUTCHours())}`;
		case "week":
		case "iso_week": return h;
		case "iso_week_date": return `${h}-${d}`;
		case "month": return `${Tl(s, 4)}-${Tl(c)}`;
		case "quarter": return `${Tl(s, 4)}-Q${Math.ceil(c / 3)}`;
		case "year": return Tl(s, 4);
		case "month_of_year": return Tl(c);
		case "day_of_month": return Tl(l);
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
		case "day_of_year": return Tl(Math.floor((Date.UTC(s, c - 1, l) - Date.UTC(s, 0, 1)) / 864e5) + 1, 3);
		case "hour": return Tl(o.getUTCHours());
		case "timezone_offset": return "+00:00";
	}
	return String(e);
}
//#endregion
//#region src/api/protocol.ts
var Dl = {
	domainDescriptor: "selecto.spa.domain-descriptor/v1",
	queryRequest: "selecto.spa.query-request/v1",
	queryResponse: "selecto.spa.query-response/v1",
	actionPreview: "selecto.spa.action-preview/v1",
	actionResult: "selecto.spa.action-result/v1",
	error: "selecto.spa.error/v1"
}, Ol = [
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
new Set(Ol.flatMap((e) => e.choices.map((e) => e.value)));
var kl = /* @__PURE__ */ new Set([
	"last_14_days",
	"last_3_months",
	"this_and_last_month",
	"this_and_last_year"
]);
function Al(e) {
	let t = e?.metadata?.canonical?.dateShortcuts;
	return Ol.map((e) => ({
		...e,
		choices: e.choices.filter((e) => t ? t.includes(e.value) : !kl.has(e.value))
	})).filter((e) => e.choices.length);
}
function jl() {
	return {
		conjunction: "and",
		items: []
	};
}
function Ml(e) {
	return {
		selected: e.defaults?.selected ?? Il(e).slice(0, 5).map((e) => e.id),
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
function Nl(e) {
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
		...Cl,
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
		...Cl,
		{
			value: "datetime_short",
			label: "Short date and time"
		},
		{
			value: "datetime_medium",
			label: "Medium date and time"
		}
	] : e === "time" ? [
		...Cl,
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
function Pl(e) {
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
function Fl(e) {
	let t = Pl(e.type), n = e.metadata?.canonical;
	if (!n) return t;
	let r = {
		buckets: "numeric",
		year_buckets: "year",
		age_buckets: "elapsed_days",
		custom_buckets: "relative_days"
	};
	return t.filter(({ value: e }) => n.groupFormats?.includes(e) || n.buckets?.includes(r[e] ?? ""));
}
function Il(e) {
	return e.fields.filter((e) => e.selectable !== !1);
}
function Ll(e) {
	return e.filterOperators?.[0] ?? "equals";
}
//#endregion
//#region src/api/stateCodec.ts
var Rl = 65536, zl = "selecto_state", Bl = "selecto_saved_view";
function Vl(e) {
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
function Hl(e) {
	return {
		schema: Dl.queryRequest,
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
function Ul(e) {
	return encodeURIComponent(JSON.stringify(e));
}
function Wl(e) {
	if (new TextEncoder().encode(e).byteLength > Rl) throw Error("Selecto explorer snapshot exceeds the 64 KiB limit.");
	return ql(JSON.parse(decodeURIComponent(e)));
}
function Gl(e, t = new URLSearchParams()) {
	return t.set(zl, Ul(e)), t;
}
function Kl(e) {
	let t = e.get(zl);
	return t ? Wl(t) : null;
}
function ql(e) {
	let t = du(e, "snapshot");
	if (t.version !== void 0 && t.version !== 2) throw _u("snapshot.version", "unsupported state version");
	let n = du(t.state, "snapshot.state");
	t.version === 2 && (Jl(t, [
		"version",
		"domainId",
		"view",
		"state",
		"filters",
		"page",
		"publication",
		"presentation"
	], "snapshot"), Jl(n, [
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
	], "snapshot.state"), Yl(t, n));
	let r = eu(n.fieldConfigs, "snapshot.state.fieldConfigs"), i = eu(n.groupConfigs, "snapshot.state.groupConfigs"), a = lu(n.graph, "snapshot.state.graph"), o = $l(n.queryLibrary, "snapshot.state.queryLibrary"), s = Ql(n.queryOptions, "snapshot.state.queryOptions");
	return {
		...t.version === 2 ? { version: 2 } : {},
		...t.publication === void 0 ? {} : { publication: Xl(t.publication) },
		...t.presentation === void 0 ? {} : { presentation: Zl(t.presentation) },
		domainId: pu(t.domainId, "snapshot.domainId"),
		view: pu(t.view, "snapshot.view"),
		state: {
			selected: mu(n.selected ?? [], "snapshot.state.selected"),
			preventDenormalization: n.preventDenormalization === void 0 || gu(n.preventDenormalization, "snapshot.state.preventDenormalization"),
			...n.rowClickAction === void 0 ? {} : { rowClickAction: pu(n.rowClickAction, "snapshot.state.rowClickAction") },
			...r === void 0 ? {} : { fieldConfigs: r },
			orderBy: nu(n.orderBy ?? [], "snapshot.state.orderBy"),
			groupBy: mu(n.groupBy ?? [], "snapshot.state.groupBy"),
			...i === void 0 ? {} : { groupConfigs: i },
			rollup: n.rollup === void 0 || gu(n.rollup, "snapshot.state.rollup"),
			...n.aggregateGrid === void 0 ? {} : { aggregateGrid: gu(n.aggregateGrid, "snapshot.state.aggregateGrid") },
			...n.aggregateGridColorize === void 0 ? {} : { aggregateGridColorize: gu(n.aggregateGridColorize, "snapshot.state.aggregateGridColorize") },
			...n.aggregateGridColorScale === void 0 ? {} : { aggregateGridColorScale: Cu(n.aggregateGridColorScale, "snapshot.state.aggregateGridColorScale") },
			...n.columns === void 0 ? {} : { columns: wu(n.columns, "snapshot.state.columns") },
			aggregates: ru(n.aggregates ?? [], "snapshot.state.aggregates"),
			...a === void 0 ? {} : { graph: a },
			...o === void 0 ? {} : { queryLibrary: o },
			...s === void 0 ? {} : { queryOptions: s }
		},
		filters: su(t.filters ?? jl(), "snapshot.filters"),
		page: uu(t.page, "snapshot.page")
	};
}
function Jl(e, t, n) {
	for (let r of Object.keys(e)) if (!t.includes(r)) throw _u(`${n}.${r}`, "unsupported state member");
}
function Yl(e, t) {
	let n = (e, t, n) => {
		e !== void 0 && Jl(du(e, n), t, n);
	}, r = (e, t, n) => {
		e !== void 0 && fu(e, t).forEach((e, r) => n(e, `${t}.${r}`));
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
		let i = du(e, t);
		n(i, ["conjunction", "items"], t), r(i.items, `${t}.items`, (e, t) => {
			let r = du(e, t);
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
	for (let e of ["fieldConfigs", "groupConfigs"]) t[e] !== void 0 && Object.entries(du(t[e], `snapshot.state.${e}`)).forEach(([t, n]) => a(n, `snapshot.state.${e}.${t}`));
	if (n(t.queryLibrary, [
		"view",
		"segments",
		"parameters"
	], "snapshot.state.queryLibrary"), t.graph !== void 0) {
		let e = du(t.graph, "snapshot.state.graph");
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
			let r = du(e, t);
			n(r.transform, [
				"type",
				"window",
				"alpha"
			], `${t}.transform`);
		});
	}
}
function Xl(e) {
	let t = du(e, "snapshot.publication");
	return {
		fingerprint: pu(t.fingerprint, "snapshot.publication.fingerprint"),
		...t.publication === void 0 ? {} : { publication: pu(t.publication, "snapshot.publication.publication") }
	};
}
function Zl(e) {
	let t = du(e, "snapshot.presentation"), n = t.timezone === void 0 ? void 0 : pu(t.timezone, "snapshot.presentation.timezone");
	if (n !== void 0) try {
		new Intl.DateTimeFormat("en", { timeZone: n });
	} catch {
		throw _u("snapshot.presentation.timezone", "unknown execution timezone");
	}
	return {
		...n === void 0 ? {} : { timezone: n },
		...t.locale === void 0 ? {} : { locale: pu(t.locale, "snapshot.presentation.locale") },
		...t.asOf === void 0 ? {} : { asOf: pu(t.asOf, "snapshot.presentation.asOf") }
	};
}
function Ql(e, t) {
	if (e === void 0) return;
	let n = du(e, t), r = {};
	for (let [e, i] of Object.entries(n)) {
		if (e.length === 0) throw _u(t, "expected non-empty query option names");
		r[e] = pu(i, `${t}.${e}`);
	}
	return Object.keys(r).length > 0 ? r : void 0;
}
function $l(e, t) {
	if (e === void 0) return;
	let n = du(e, t), r = du(n.parameters ?? {}, `${t}.parameters`);
	return {
		...n.view === void 0 ? {} : { view: pu(n.view, `${t}.view`) },
		segments: mu(n.segments ?? [], `${t}.segments`),
		parameters: r
	};
}
function eu(e, t) {
	if (e !== void 0) return Object.fromEntries(Object.entries(du(e, t)).map(([e, n]) => {
		if (e.length === 0) throw _u(t, "expected non-empty field IDs");
		return [e, tu(n, `${t}.${e}`)];
	}));
}
function tu(e, t) {
	let n = du(e, t), r = n.format === void 0 ? void 0 : au(n.format, `${t}.format`), i = n.groupFormat === void 0 ? void 0 : ou(n.groupFormat, `${t}.groupFormat`), a = n.prefixLength === void 0 ? void 0 : hu(n.prefixLength, `${t}.prefixLength`);
	if (a !== void 0 && (a < 1 || a > 10)) throw _u(`${t}.prefixLength`, "expected an integer from 1 to 10");
	return {
		...n.alias === void 0 ? {} : { alias: pu(n.alias, `${t}.alias`) },
		...r === void 0 ? {} : { format: r },
		...i === void 0 ? {} : { groupFormat: i },
		...n.bucketRanges === void 0 ? {} : { bucketRanges: pu(n.bucketRanges, `${t}.bucketRanges`) },
		...a === void 0 ? {} : { prefixLength: a },
		...n.excludeArticles === void 0 ? {} : { excludeArticles: gu(n.excludeArticles, `${t}.excludeArticles`) }
	};
}
function nu(e, t) {
	return fu(e, t).map((e, n) => {
		let r = du(e, `${t}.${n}`), i = pu(r.direction, `${t}.${n}.direction`);
		if (i !== "asc" && i !== "desc") throw _u(`${t}.${n}.direction`, "expected 'asc' or 'desc'");
		return {
			field: pu(r.field, `${t}.${n}.field`),
			direction: i
		};
	});
}
function ru(e, t) {
	return fu(e, t).map((e, n) => iu(e, `${t}.${n}`));
}
function iu(e, t) {
	let n = du(e, t), r = pu(n.function, `${t}.function`);
	if (!vu.includes(r)) throw _u(`${t}.function`, "expected a supported aggregate function");
	return {
		field: pu(n.field, `${t}.field`),
		function: r,
		...n.alias === void 0 ? {} : { alias: pu(n.alias, `${t}.alias`) },
		...n.format === void 0 ? {} : { format: au(n.format, `${t}.format`) },
		...n.ignoreNulls === void 0 ? {} : { ignoreNulls: n.ignoreNulls === "auto" ? "auto" : gu(n.ignoreNulls, `${t}.ignoreNulls`) },
		...n.bucketRanges === void 0 ? {} : { bucketRanges: pu(n.bucketRanges, `${t}.bucketRanges`) }
	};
}
function au(e, t) {
	let n = pu(e, t);
	if (!xu.includes(n)) throw _u(t, "expected a supported display format");
	return n;
}
function ou(e, t) {
	let n = pu(e, t);
	if (!Su.includes(n)) throw _u(t, "expected a supported group format");
	return n;
}
function su(e, t) {
	let n = du(e, t), r = pu(n.conjunction, `${t}.conjunction`);
	if (r !== "and" && r !== "or") throw _u(`${t}.conjunction`, "expected 'and' or 'or'");
	return {
		conjunction: r,
		items: fu(n.items, `${t}.items`).map((e, n) => {
			let r = `${t}.items.${n}`, i = du(e, r);
			return "items" in i ? su(i, r) : cu(i, r);
		})
	};
}
function cu(e, t) {
	let n = pu(e.operator, `${t}.operator`);
	if (!yu.includes(n)) throw _u(`${t}.operator`, "expected a supported filter operator");
	return {
		id: e.id === void 0 ? t : pu(e.id, `${t}.id`),
		field: pu(e.field, `${t}.field`),
		operator: n,
		...e.value === void 0 ? {} : { value: e.value },
		...e.valueTo === void 0 ? {} : { valueTo: e.valueTo },
		...e.promoted === void 0 ? {} : { promoted: gu(e.promoted, `${t}.promoted`) },
		...e.groupConfig === void 0 ? {} : { groupConfig: tu(e.groupConfig, `${t}.groupConfig`) }
	};
}
function lu(e, t) {
	if (e === void 0) return;
	let n = du(e, t), r = n.chartType === void 0 ? void 0 : pu(n.chartType, `${t}.chartType`);
	if (r !== void 0 && !bu.includes(r)) throw _u(`${t}.chartType`, "expected a supported chart type");
	let i = n.seriesGroup ?? n.series, a = n.valueScale === void 0 ? void 0 : Cu(n.valueScale, `${t}.valueScale`), o = n.xScale === void 0 ? void 0 : Cu(n.xScale, `${t}.xScale`), s = n.relativeMultiplier === void 0 || n.relativeMultiplier === null ? void 0 : n.relativeMultiplier === "min" || n.relativeMultiplier === "max" ? n.relativeMultiplier : (() => {
		throw _u(`${t}.relativeMultiplier`, "expected 'min' or 'max'");
	})();
	return {
		...n.xAxis === void 0 ? {} : { xAxis: pu(n.xAxis, `${t}.xAxis`) },
		...n.yAxis === void 0 ? {} : { yAxis: iu(n.yAxis, `${t}.yAxis`) },
		...i === void 0 ? {} : { seriesGroup: pu(i, `${t}.seriesGroup`) },
		...n.showTable === void 0 ? {} : { showTable: gu(n.showTable, `${t}.showTable`) },
		...n.measures === void 0 ? {} : { measures: Tu(n.measures, `${t}.measures`) },
		...r === void 0 ? {} : { chartType: r },
		...a === void 0 ? {} : { valueScale: a },
		...o === void 0 ? {} : { xScale: o },
		...n.showValues === void 0 ? {} : { showValues: gu(n.showValues, `${t}.showValues`) },
		...s === void 0 ? {} : { relativeMultiplier: s },
		...n.colorBy === void 0 ? {} : { colorBy: pu(n.colorBy, `${t}.colorBy`) },
		...n.patternBy === void 0 ? {} : { patternBy: pu(n.patternBy, `${t}.patternBy`) },
		...n.palette === void 0 ? {} : { palette: pu(n.palette, `${t}.palette`) },
		...n.colorPalette && typeof n.colorPalette == "object" && !Array.isArray(n.colorPalette) ? { colorPalette: n.colorPalette } : {},
		...Array.isArray(n.referenceLines) ? { referenceLines: n.referenceLines } : {}
	};
}
function uu(e, t) {
	if (e === void 0) return;
	let n = du(e, t), r = hu(n.number, `${t}.number`), i = hu(n.size, `${t}.size`);
	if (r < 1) throw _u(`${t}.number`, "expected a positive integer");
	if (i < 1 || i > 500) throw _u(`${t}.size`, "expected an integer from 1 through 500");
	return {
		number: r,
		size: i
	};
}
function du(e, t) {
	if (typeof e != "object" || !e || Array.isArray(e)) throw _u(t, "expected an object");
	return e;
}
function fu(e, t) {
	if (!Array.isArray(e)) throw _u(t, "expected an array");
	return e;
}
function pu(e, t) {
	if (typeof e != "string" || e.length === 0) throw _u(t, "expected a non-empty string");
	return e;
}
function mu(e, t) {
	return fu(e, t).map((e, n) => pu(e, `${t}.${n}`));
}
function hu(e, t) {
	if (!Number.isInteger(e)) throw _u(t, "expected an integer");
	return e;
}
function gu(e, t) {
	if (typeof e != "boolean") throw _u(t, "expected a boolean");
	return e;
}
function _u(e, t) {
	return /* @__PURE__ */ Error(`Invalid Selecto explorer snapshot at ${e}: ${t}.`);
}
var vu = [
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
], yu = [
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
], bu = [
	"bar",
	"horizontal_bar",
	"stacked_bar",
	"line",
	"area",
	"pie",
	"doughnut",
	"scatter",
	"dumbbell"
], xu = [
	...Cl.map((e) => e.value),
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
], Su = [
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
function Cu(e, t) {
	if (e !== "linear" && e !== "log") throw _u(t, "expected 'linear' or 'log'");
	return e;
}
function wu(e, t) {
	return fu(e, t).map((e, n) => {
		let r = du(e, `${t}.${n}`);
		return {
			field: pu(r.field, `${t}.${n}.field`),
			...r.alias === void 0 ? {} : { alias: pu(r.alias, `${t}.${n}.alias`) },
			...r.format === void 0 ? {} : { format: au(r.format, `${t}.${n}.format`) }
		};
	});
}
function Tu(e, t) {
	return fu(e, t).map((e, n) => {
		let r = du(e, `${t}.${n}`), i = `${t}.${n}`, a = (e) => r[e] === void 0 ? {} : { [e]: typeof r[e] == "string" ? r[e] : pu(r[e], `${i}.${e}`) }, o;
		if (r.transform !== void 0) {
			let e = du(r.transform, `${i}.transform`);
			o = {
				type: pu(e.type, `${i}.transform.type`),
				...e.window === void 0 ? {} : { window: hu(e.window, `${i}.transform.window`) },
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
function Eu(e) {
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
function Du(e) {
	try {
		let t = ql({
			...e,
			state: Eu(e.state)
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
var Ou = /* @__PURE__ */ t({
	CanonicalHttpError: () => ku,
	CanonicalWireError: () => q,
	EXPLORER_PROFILE: () => Hd,
	assertAsOf: () => $u,
	assertCatalog: () => Vu,
	assertColumn: () => Ju,
	assertDomain: () => Wu,
	assertError: () => Gu,
	assertExactResultNumbers: () => ad,
	assertExplorerFeatures: () => Qd,
	assertExplorerResult: () => nf,
	assertManifest: () => Hu,
	assertNestedDetailFeatures: () => Od,
	assertNestedDetailQuery: () => Fd,
	assertNestedDetailResult: () => Vd,
	assertNestedDetailScalar: () => Pd,
	assertPeriodOn: () => Zu,
	assertQueryResult: () => nd,
	assertRootPredicateFeatures: () => gd,
	assertRootPredicateQuery: () => vd,
	assertRootPredicateResult: () => Cd,
	assertRootScalar: () => _d,
	assertScalar: () => td,
	assertTimezone: () => yd,
	assertUnicode: () => cd,
	buildExplorerRequest: () => $d,
	buildNestedDetailRequest: () => Ld,
	buildRemoteRequest: () => od,
	buildRootPredicateRequest: () => xd,
	canonicalRootFields: () => hd,
	createCanonicalClient: () => sd,
	encodeNestedDetailContext: () => Md,
	explorerAggregates: () => Kd,
	explorerExportMediaTypes: () => Ud,
	explorerFieldTypes: () => Wd,
	explorerGroupFormats: () => Gd,
	integer: () => Fu,
	keys: () => Ru,
	markNestedDetailRefusal: () => Mu,
	nestedDetailContext: () => Ad,
	nestedDetailRefusal: () => ju,
	nonEmptyString: () => Pu,
	parseCanonicalRequestText: () => Sd,
	parseNestedDetailRequestText: () => Rd,
	parseStrictJSON: () => ld,
	record: () => J,
	routePath: () => Uu,
	safePath: () => Nu
}), q = class extends Error {
	constructor(e, t, n) {
		super(`${e}: ${t}`), this.name = "CanonicalWireError", this.code = "invalid_response", this.path = e, n !== void 0 && (this.validationReason = n);
	}
}, ku = class extends Error {
	constructor(e, t) {
		super(t.error.message), this.name = "CanonicalHttpError", this.status = e, this.code = t.error.code, this.details = t.error.details, this.requestId = t.meta?.request_id, this.envelope = t;
	}
}, Au = Object.freeze(Object.assign(Object.create(null), {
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
function ju(e) {
	try {
		let t = e?.nestedDetailRefusalReason, n = e?.nestedDetailRefusalFamily;
		return typeof t == "string" && Object.hasOwn(Au, t) && n === Au[t] ? {
			reason: t,
			family: n
		} : null;
	} catch {
		return null;
	}
}
function Mu(e, t) {
	if (!Object.hasOwn(Au, t)) throw TypeError("Unknown nested refusal reason");
	return !(e instanceof Error) || ju(e) || !Object.isExtensible(e) || Object.hasOwn(e, "nestedDetailRefusalReason") || Object.hasOwn(e, "nestedDetailRefusalFamily") || Object.defineProperties(e, {
		nestedDetailRefusalReason: { value: t },
		nestedDetailRefusalFamily: { value: Au[t] }
	}), e;
}
function Nu(e) {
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
function Pu(e, t) {
	if (typeof e != "string" || !e.length) throw new q(t, "expected a non-empty string");
	return e;
}
function Fu(e, t, n = 0) {
	if (!Number.isSafeInteger(e) || e < n) throw new q(t, `expected an integer >= ${n}`);
	return e;
}
function Iu(e, t) {
	if (typeof e != "boolean") throw new q(t, "expected a boolean");
}
function Lu(e, t, n) {
	if (!t.includes(e)) throw new q(n, `expected one of ${t.join(", ")}`);
}
function Ru(e, t, n) {
	J(e, n);
	let r = Object.keys(e).filter((e) => !t.includes(e));
	if (r.length) throw new q(n, `unsupported members: ${r.join(", ")}`);
}
function zu(e, t) {
	if (!Array.isArray(e)) throw new q(t, "expected an array");
	return e;
}
function Bu(e, t, n) {
	if (J(e, n), e.format !== t || e.format_version !== 1) throw new q(n, `expected ${t} version 1`);
}
function Vu(e) {
	Bu(e, "selecto.domain-catalog", "catalog");
	let t = /* @__PURE__ */ new Set();
	return zu(e.domains, "catalog.domains").forEach((e, n) => {
		if (J(e, `catalog.domains.${n}`), Pu(e.id, "catalog.domain.id"), Pu(e.label, "catalog.domain.label"), Pu(e.publication, "catalog.domain.publication"), Nu(e.manifest), Nu(e.explorer_metadata), t.has(e.id)) throw new q("catalog.domains", "duplicate domain id");
		t.add(e.id);
	}), e;
}
function Hu(e) {
	Bu(e, "selecto.canonical-domain-api", "manifest"), J(e.domain, "manifest.domain"), Pu(e.domain.fingerprint, "manifest.domain.fingerprint");
	let t = /* @__PURE__ */ new Set();
	if (zu(e.routes, "manifest.routes").forEach((e) => {
		if (J(e, "manifest.route"), Pu(e.operation_id, "manifest.route.operation_id"), Pu(e.method, "manifest.route.method"), [
			"queryDomain",
			"getDomain",
			"getOpenApi",
			"getExplorerMetadata",
			"getDomainCatalog",
			"getRootPredicateFeatures",
			"getNestedDetailFeatures",
			"getExplorerFeatures",
			"queryExplorer"
		].includes(e.operation_id) && Nu(e.path), t.has(e.operation_id)) throw new q("manifest.routes", "duplicate operation id");
		t.add(e.operation_id);
	}), zu(e.profiles, "manifest.profiles").forEach((e) => Pu(e, "manifest.profile")), !e.profiles.includes("remote_query.v1")) throw new q("manifest.profiles", "remote_query.v1 is required");
	return Uu(e, "queryDomain", "POST"), e;
}
function Uu(e, t, n) {
	let r = e.routes.find((e) => e.operation_id === t && e.method.toUpperCase() === n);
	if (!r) throw new q("manifest.routes", `missing ${n} ${t}`);
	return Nu(r.path);
}
function Wu(e, t) {
	if (J(e, "domain"), e.domain_fingerprint !== t) throw new q("domain.domain_fingerprint", "differs from manifest fingerprint");
	return J(e.source, "domain.source"), J(e.source.columns, "domain.source.columns"), zu(e.source.fields, "domain.source.fields").forEach((e) => Pu(e, "domain.source.field")), e;
}
function Gu(e) {
	if (J(e, "error response"), e.ok !== !1) throw new q("error response.ok", "expected false");
	return J(e.error, "error response.error"), Pu(e.error.code, "error.code"), Pu(e.error.message, "error.message"), J(e.error.details, "error.details"), e.meta !== void 0 && (J(e.meta, "error.meta"), e.meta.request_id !== void 0 && Pu(e.meta.request_id, "error.meta.request_id")), e;
}
var Ku = [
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
], qu = [
	"json",
	"string",
	"decimal-string",
	"rfc3339",
	"base64"
];
function Ju(e, t = "column") {
	return J(e, t), Pu(e.id, `${t}.id`), Pu(e.label, `${t}.label`), Lu(e.type, Ku, `${t}.type`), Lu(e.encoding, qu, `${t}.encoding`), Iu(e.nullable, `${t}.nullable`), e;
}
function Yu(e) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(e)) return !1;
	let t = /* @__PURE__ */ new Date(`${e}T00:00:00Z`);
	return Number.isFinite(t.getTime()) && t.toISOString().slice(0, 10) === e;
}
var Xu = /* @__PURE__ */ new Set([
	"date",
	"datetime",
	"naive_datetime",
	"utc_datetime",
	"epoch_datetime"
]);
function Zu(e, t, n = "on.value") {
	let r = typeof e == "string" && /^(\d{4})(?:-(\d{2})(?:-(\d{2})(?:[T ](\d{2})(?::(\d{2}))?)?)?)?$/.exec(e), i = r && `${r[1]}-${r[2] || "01"}-${r[3] || "01"}`;
	if (!Xu.has(t) || !r || r[1] === "0000" || !Yu(i) || r[4] !== void 0 && (t === "date" || +r[4] > 23) || r[5] !== void 0 && +r[5] > 59) throw new q(n, "on requires a valid calendar period (year, month, day, hour or minute; date fields allow year/month/day only)");
	return e.replace(" ", "T");
}
function Qu(e, t) {
	if (Array.isArray(e)) for (let n of e) {
		if (!n || typeof n != "object" || (Qu(n.all, t), Qu(n.any, t), n.not && Qu([n.not], t), n.op !== "on")) continue;
		let e = t?.find((e) => e.path === n.field);
		if (t && (!e || !e.operators?.includes("on"))) throw new q("filters", "on is not published for this field");
		Zu(n.value, e?.type || "datetime");
	}
}
function $u(e) {
	let t = typeof e == "string" && e.length <= 45 && /^([0-9]{4}-[0-9]{2}-[0-9]{2})(?:T([0-9]{2}):([0-9]{2}):([0-9]{2})(\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})?)?$/.exec(e), n = t && t[6];
	if (!t || e.startsWith("0000-") || !Yu(t[1]) || t[2] !== void 0 && (+t[2] > 23 || +t[3] > 59 || +t[4] > 59) || n && n !== "Z" && (+n.slice(1, 3) > 23 || +n.slice(4) > 59)) throw new q("as_of", "must be a valid ISO date or timestamp");
	return e;
}
function ed(e) {
	return typeof e == "number" ? Number.isFinite(e) && (!Number.isInteger(e) || Number.isSafeInteger(e)) : e === null || ["string", "boolean"].includes(typeof e) ? !0 : Array.isArray(e) ? e.every(ed) : e && typeof e == "object" && Object.values(e).every(ed);
}
function td(e, t, n) {
	if (e === null) {
		if (!t.nullable) throw new q(n, "null in non-nullable column");
		return;
	}
	let r = !1;
	if (r = t.encoding === "decimal-string" ? typeof e == "string" && (t.type === "integer" ? /^-?(0|[1-9]\d*)$/ : /^-?(0|[1-9]\d*)(\.\d+)?$/).test(e) : t.type === "integer" ? Number.isSafeInteger(e) : t.type === "decimal" ? typeof e == "number" && Number.isFinite(e) : t.type === "boolean" ? typeof e == "boolean" : t.type === "date" ? typeof e == "string" && Yu(e) : t.type === "time" ? typeof e == "string" && /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?$/.test(e) : t.type === "datetime" ? typeof e == "string" && /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(e) && Yu(e.slice(0, 10)) : t.type === "uuid" ? typeof e == "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(e) : t.type === "binary" ? typeof e == "string" && t.encoding === "base64" && /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(e) : ["json", "unknown"].includes(t.type) ? ed(e) : typeof e == "string", !r) throw new q(n, `invalid ${t.type}/${t.encoding} value`);
}
function nd(e, t, n = {}) {
	if (J(e, "response"), e.ok !== !0) throw new q("response.ok", "expected true");
	let r = J(e.data, "response.data");
	if (Bu(r, "selecto.remote-query-result", "response.data"), Pu(J(r.domain, "response.data.domain").fingerprint, "response.data.domain.fingerprint"), t !== void 0 && r.domain.fingerprint !== t) throw new q("response.data.domain", "Domain fingerprint drift");
	let i = zu(r.columns, "response.data.columns"), a = /* @__PURE__ */ new Set();
	i.forEach((e, t) => {
		if (Ju(e, `columns.${t}`), a.has(e.id)) throw new q("columns", "duplicate column id");
		a.add(e.id);
	});
	let o = r.row_format ?? "arrays";
	if (Lu(o, ["arrays", "objects"], "response.data.row_format"), o !== (n.row_format ?? "arrays")) throw new q("response.data.row_format", "does not match request");
	let s = zu(r.rows, "response.data.rows");
	if (s.forEach((e, t) => {
		if (o === "arrays") {
			if (!Array.isArray(e) || e.length !== i.length) throw new q(`rows.${t}`, "row width differs from columns");
		} else if (J(e, `rows.${t}`), Object.keys(e).length !== a.size || Object.keys(e).some((e) => !a.has(e))) throw new q(`rows.${t}`, "row keys differ from columns");
		i.forEach((n, r) => td(o === "arrays" ? e[r] : e[n.id], n, `rows.${t}.${n.id}`));
	}), Fu(r.row_count, "response.data.row_count") !== s.length) throw new q("row_count", "differs from returned rows");
	if (J(r.page, "response.data.page"), Fu(r.page.limit, "page.limit", 1), Fu(r.page.offset, "page.offset"), Iu(r.page.has_more, "page.has_more"), s.length > r.page.limit || n.limit !== void 0 && n.limit !== r.page.limit || n.offset !== void 0 && n.offset !== r.page.offset) throw new q("page", "does not match requested page");
	return e;
}
function rd(e) {
	return String(e).replace(/~/g, "~0").replace(/\//g, "~1");
}
function id(e) {
	let t = e.startsWith("-") ? e.slice(1) : e, n = e.startsWith("-");
	return t.includes(".") && (t = t.replace(/0+$/, "").replace(/\.$/, "")), t === "0" ? "0" : `${n ? "-" : ""}${t}`;
}
function ad(e, t) {
	if (!t) return e;
	let n = e.data;
	return n.rows.forEach((e, r) => n.columns.forEach((n, i) => {
		if (!["integer", "decimal"].includes(n.type) || n.encoding !== "json") return;
		let a = t.get(`/data/rows/${r}/${Array.isArray(e) ? i : rd(n.id)}`);
		if (a !== void 0 && !(n.type === "integer" ? /^-?(?:0|[1-9]\d*)$/.test(a) && Number.isSafeInteger(Number(a)) : /^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(a) && !/e/i.test(String(Number(a))) && id(a) === id(String(Number(a))))) throw new q(`rows.${r}.${n.id}`, "inexact numeric lexeme; exact values require decimal-string");
	})), e;
}
function od(e, t, n) {
	if (e !== void 0 && Pu(e, "domain.fingerprint"), Ru(t, [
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
	if (t.select !== void 0 && !zu(t.select, "query.select").length) throw new q("query.select", "selection cannot be empty");
	if (t.limit !== void 0 && (Fu(t.limit, "query.limit", 1), t.limit > 1e4)) throw new q("query.limit", "exceeds protocol maximum");
	if (t.offset !== void 0 && Fu(t.offset, "query.offset"), t.row_format !== void 0 && Lu(t.row_format, ["arrays", "objects"], "query.row_format"), t.timezone !== void 0 && Pu(t.timezone, "query.timezone"), t.as_of !== void 0 && $u(t.as_of), Qu(t.filters), !ed(t)) throw new q("query", "must contain finite JSON values");
	let r = {
		format: "selecto.remote-query",
		format_version: 1,
		...e === void 0 ? {} : { domain: { fingerprint: e } },
		query: t
	};
	if (n !== void 0) {
		if (Pu(n, "request_id"), n.length > 128) throw new q("request_id", "too long");
		r.request_id = n;
	}
	return r;
}
function sd(e = {}) {
	let t = Nu((e.baseUrl ?? "/api/v1/selecto").replace(/\/+$/, "")), n = e.fetch ?? globalThis.fetch;
	async function r(t, r = {}, i = void 0) {
		let a = new Headers(typeof e.headers == "function" ? e.headers() : e.headers);
		a.set("accept", "application/json"), r.body !== void 0 && a.set("content-type", "application/json"), new Headers(r.headers).forEach((e, t) => a.set(t, e));
		let o = await n(Nu(t), {
			...r,
			headers: a,
			credentials: "same-origin",
			redirect: "error"
		}), s = i?.exact ? Infinity : i ? o.ok ? 262144 : 8192 : Infinity, c = await o.arrayBuffer().then((e) => ld(new TextDecoder("utf-8", {
			fatal: !0,
			ignoreBOM: !!i
		}).decode(e), {
			maxBytes: s,
			tokens: !!i
		})).catch((e) => {
			throw e?.name === "AbortError" ? e : new q("response", "server did not return JSON");
		}), l = i ? c.value : c;
		if (!o.ok) throw i?.context && Bd(l, i.context, o.status), new ku(o.status, Gu(l));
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
			return Vu((await r(e.catalogPath ?? `${t}/catalog`, { signal: n })).payload);
		},
		async manifest(e = `${t}/`, n) {
			return Hu((await r(e, { signal: n })).payload);
		},
		async domain(e, t) {
			return Wu((await r(Uu(e, "getDomain", "GET"), { signal: t })).payload, e.domain.fingerprint);
		},
		async metadata(e, t) {
			return (await r(e, { signal: t })).payload;
		},
		async query(e, t, n = {}) {
			Hu(e);
			let i = od(n.pinDomain === !1 && e.query_capabilities?.optional_domain_pin === !0 ? void 0 : n.fingerprint ?? e.domain.fingerprint, t, n.requestId), a = await r(Uu(e, "queryDomain", "POST"), {
				method: "POST",
				body: JSON.stringify(i),
				signal: n.signal
			}, { exact: !0 });
			return nd(a.payload, i.domain?.fingerprint, t), ad(a.payload, a.numberTokens), a.payload;
		},
		async nestedDetailFeatures(e, t) {
			if (Hu(e), !e.profiles.includes("remote_query.v1")) throw new q("manifest.profiles", "nested detail unavailable");
			let n = await r(Uu(e, "getNestedDetailFeatures", "GET"), { signal: t }, { featuresOnly: !0 });
			for (let e of [
				"/format_version",
				"/request_format_version",
				"/result/format_version"
			]) if (n.numberTokens.get(e) !== "1") throw new q("nested.features", "lexical version1 required");
			return Od(n.payload);
		},
		async queryNestedDetail(e, t, n = {}) {
			let r = Ld(n.context?.fingerprint, t, n);
			return this.queryNestedDetailText(e, JSON.stringify(r), n);
		},
		async queryNestedDetailText(e, t, n = {}) {
			if (Hu(e), !e.profiles.includes("remote_query.v1") || e.domain.fingerprint !== n.context?.fingerprint) throw new q("manifest", "nested profile/binding unavailable");
			Uu(e, "getNestedDetailFeatures", "GET");
			let i = Rd(t, n), a = Ad(n.features), o = await r(Uu(e, "queryDomain", "POST"), {
				method: "POST",
				body: i.raw,
				signal: n.signal,
				headers: { "Selecto-Nested-Detail-Context": Md(a) }
			}, { context: a });
			if (Vd(o.payload, {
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
			return gd((await r(Uu(e, "getRootPredicateFeatures", "GET"), { signal: t })).payload);
		},
		async queryRootPredicate(e, t, n = {}) {
			let r = xd(n.fingerprint ?? e.domain.fingerprint, t, n);
			return this.queryText(e, JSON.stringify(r), n);
		},
		async queryText(e, t, n = {}) {
			let i = Sd(t, {
				manifest: e,
				features: n.features
			}), a = await r(Uu(e, "queryDomain", "POST"), {
				method: "POST",
				body: i.raw,
				signal: n.signal
			});
			return i.request.format_version === 2 ? Cd(a.payload, {
				fingerprint: i.request.domain.fingerprint,
				query: i.request.query,
				features: n.features
			}) : nd(a.payload, i.request.domain?.fingerprint, i.request.query), a.payload;
		},
		async explorerFeatures(e, t, n) {
			if (Hu(e), !e.profiles.includes("remote_query.explorer.v1")) throw new q("manifest.profiles", `${Hd} unavailable`);
			return Uu(e, "queryExplorer", "POST"), Qd((await r(Uu(e, "getExplorerFeatures", "GET"), { signal: t })).payload, {
				manifest: e,
				entry: n
			});
		},
		async queryExplorer(e, t, n, i = {}) {
			let a = $d(t, n, i.requestId);
			if (e.domain.fingerprint !== t.domain.fingerprint) throw new q("features.domain.fingerprint", "differs from manifest fingerprint");
			let o = await r(Uu(e, "queryExplorer", "POST"), {
				method: "POST",
				body: JSON.stringify(a),
				signal: i.signal
			}, { exact: !0 });
			return nf(o.payload, {
				features: t,
				query: n,
				requestId: a.request_id
			}), ad(o.payload, o.numberTokens), o.payload;
		},
		async exportExplorer(t, r, i, a, o = {}) {
			if (!Object.hasOwn(Ud, a)) throw new q("export.format", "unknown export format");
			if (!r.supports.export.includes(a)) throw new q("export.format", "export format not advertised");
			if (!i.export) throw new q("query.export", "export member required");
			let s = $d(r, i, o.requestId), c = new Headers(typeof e.headers == "function" ? e.headers() : e.headers);
			c.set("accept", Ud[a]), c.set("content-type", "application/json");
			let l = await n(Nu(Uu(t, "queryExplorer", "POST")), {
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
					e = ld(new TextDecoder("utf-8", { fatal: !0 }).decode(u), { maxBytes: 8192 });
				} catch {
					throw new q("response", "server did not return JSON");
				}
				throw new ku(l.status, Gu(e));
			}
			let d = (l.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
			if (d !== Ud[a]) throw new q("export.content-type", "differs from the requested media type");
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
function cd(e, t = "string", n = Infinity, r = !1) {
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
function ld(e, t = {}) {
	cd(e, "JSON", t.maxBytes ?? 1048576, !0);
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
				return cd(r, "JSON string", Infinity, !0), r;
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
var ud = [
	"eq",
	"ne",
	"gt",
	"gte",
	"lt",
	"lte",
	"is_null",
	"is_not_null"
], dd = {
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
}, fd = {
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
function pd(e, t, n) {
	if (Ru(e, t, n), t.some((t) => !Object.hasOwn(e, t))) throw new q(n, "missing required member");
}
function md(e, t) {
	if (!{
		integer: ["json", "decimal-string"],
		decimal: ["decimal-string"],
		string: ["string"],
		boolean: ["json"],
		date: ["string"]
	}[e.type]?.includes(e.encoding)) throw new q(t, "unsupported type/encoding pair");
	if (typeof e.nullable != "boolean") throw new q(t, "nullable must be boolean");
}
function hd(e) {
	return J(e?.source?.columns, "domain.source.columns"), zu(e.source.fields, "domain.source.fields").map((t) => {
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
function gd(e, t) {
	if (pd(e, [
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
	], "features"), Bu(e, "selecto.root-predicate-features", "features"), e.profile !== "canonical_root_predicates.v1" || e.wire_profile !== "remote_query.v2" || e.request_format_version !== 2) throw new q("features.profile", "unsupported root predicate profile");
	cd(Pu(e.revision, "features.revision"), "features.revision"), pd(e.domain, [
		"id",
		"fingerprint",
		"publication"
	], "features.domain"), Object.values(e.domain).forEach((e) => cd(Pu(e, "features.domain"), "features.domain")), pd(e.result, ["format", "format_version"], "features.result"), Bu(e.result, "selecto.remote-query-result", "features.result");
	for (let [t, n] of [["limits", dd], ["supports", fd]]) {
		pd(e[t], Object.keys(n), `features.${t}`);
		for (let [r, i] of Object.entries(n)) if (e[t][r] !== i) throw new q(`features.${t}.${r}`, "unsupported capability or bound");
	}
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = zu(e.fields, "features.fields");
	if (!i.length) throw new q("features.fields", "empty fields");
	i.forEach((e, t) => {
		let i = `features.fields.${t}`;
		if (pd(e, [
			"id",
			"path",
			"label",
			"type",
			"encoding",
			"nullable",
			"operators"
		], i), cd(Pu(e.id, `${i}.id`), `${i}.id`, 16384), cd(Pu(e.label, `${i}.label`), `${i}.label`, 16384), typeof e.path != "string" || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(e.path)) throw new q(`${i}.path`, "expected public root path");
		md(e, i);
		let a = zu(e.operators, `${i}.operators`), o = e.type === "boolean" ? [
			"eq",
			"ne",
			"is_null",
			"is_not_null"
		] : ud;
		if (!a.length || new Set(a).size !== a.length || a.some((e) => !o.includes(e))) throw new q(`${i}.operators`, "unsupported operators");
		if (n.has(e.id) || r.has(e.path)) throw new q(i, "duplicate field ID or path");
		n.add(e.id), r.add(e.path);
	});
	let a = zu(e.default_select, "features.default_select");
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
		let r = t.canonical_fields ?? (t.canonicalDomain ? hd(t.canonicalDomain) : void 0);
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
function _d(e, t, n = "value", r = !1) {
	if (md(t, n), typeof e == "string" && cd(e, n, 16384), r && typeof e != "string" && typeof e != "boolean") throw new q(n, "author scalar must be typed text or boolean");
	let i = !1;
	if (t.type === "integer") {
		if (typeof e == "number") i = Number.isSafeInteger(e);
		else if (typeof e == "string" && /^(?:0|[1-9]\d*|-[1-9]\d*)$/.test(e)) {
			let t = BigInt(e);
			i = t >= -9223372036854775808n && t <= 9223372036854775807n;
		}
	} else t.type === "decimal" ? i = typeof e == "number" ? Number.isSafeInteger(e) : typeof e == "string" && /^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(e) : t.type === "boolean" ? i = typeof e == "boolean" : t.type === "string" ? i = typeof e == "string" : t.type === "date" && (i = typeof e == "string" && !e.startsWith("0000-") && Yu(e));
	if (!i) throw new q(n, `invalid exact ${t.type} scalar`);
	return e;
}
function vd(e, t, n = {}) {
	gd(t), Ru(e, [
		"select",
		"where",
		"order_by",
		"limit",
		"offset",
		"timezone",
		"row_format"
	], "query");
	let r = new Map(t.fields.map((e) => [e.path, e])), i = zu(e.select, "query.select");
	if (!i.length || i.length > 100 || new Set(i).size !== i.length || i.some((e) => !r.has(e))) throw new q("query.select", "unresolved, duplicate or excessive root selection");
	let a = 0;
	function o(e, t, i) {
		if (J(e, i), ++a > 20 || t > 4) throw new q(i, "predicate node/depth bound exceeded");
		let s = ["and", "or"].filter((t) => Object.hasOwn(e, t));
		if (s.length) {
			pd(e, s.length === 1 ? s : [], i);
			let n = zu(e[s[0]], i);
			if (!n.length) throw new q(i, "empty executable group");
			n.forEach((e, n) => o(e, t + 1, `${i}/${s[0]}/${n}`));
			return;
		}
		let c = ["is_null", "is_not_null"].includes(e.op);
		pd(e, c ? ["field", "op"] : [
			"field",
			"op",
			"value"
		], i);
		let l = r.get(e.field);
		if (!l) throw new q(i, "unresolved root field");
		if (!l.operators.includes(e.op)) throw new q(i, "operator unavailable for field");
		if (!c) {
			_d(e.value, l, `${i}/value`);
			let t = n.numberTokens?.get(`${i}/value`);
			if (t && !/^-?(?:0|[1-9]\d*)$/.test(t)) throw new q(i, "fraction/exponent numeric token unavailable");
		}
	}
	if (Object.hasOwn(e, "where") && o(e.where, 1, "/query/where"), Object.hasOwn(e, "order_by")) {
		let t = zu(e.order_by, "query.order_by");
		if (t.length > 10) throw new q("query.order_by", "order bound exceeded");
		let n = /* @__PURE__ */ new Set();
		t.forEach((e) => {
			if (pd(e, ["field", "direction"], "order"), !r.has(e.field) || n.has(e.field) || !["asc", "desc"].includes(e.direction)) throw new q("order", "invalid or duplicate root order");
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
		if (Fu(e[t], `query.${t}`, i), e[t] > r) throw new q(`query.${t}`, "paging bound exceeded");
		let a = n.numberTokens?.get(`/query/${t}`);
		if (a && !/^(?:0|[1-9]\d*)$/.test(a)) throw new q(`query.${t}`, "integer token required");
	}
	return Object.hasOwn(e, "row_format") && Lu(e.row_format, ["arrays", "objects"], "query.row_format"), Object.hasOwn(e, "timezone") && yd(e.timezone), e;
}
function yd(e) {
	cd(Pu(e, "timezone"), "timezone", 16384);
	try {
		new Intl.DateTimeFormat("en-US", { timeZone: e });
	} catch {
		throw new q("timezone", "unknown IANA timezone");
	}
	return e;
}
function bd(e) {
	if (cd(Pu(e, "request_id"), "request_id", 128), /[\r\n]/.test(e)) throw new q("request_id", "line breaks unavailable");
}
function xd(e, t, n = {}) {
	if (cd(Pu(e, "domain.fingerprint"), "domain.fingerprint"), !n.features) throw new q("features", "root feature context required");
	vd(t, n.features);
	let r = {
		format: "selecto.remote-query",
		format_version: 2,
		domain: { fingerprint: e },
		query: t
	};
	return n.requestId !== void 0 && (bd(n.requestId), r.request_id = n.requestId), ld(JSON.stringify(r)), r;
}
function Sd(e, t) {
	let { value: n, numberTokens: r } = ld(e, { tokens: !0 }), i = [
		"format",
		"format_version",
		"query"
	];
	if (Object.hasOwn(n, "domain") && i.push("domain"), Object.hasOwn(n, "request_id") && i.push("request_id"), pd(n, i, "request"), n.format !== "selecto.remote-query") throw new q("request.format", "remote envelope required");
	if (Object.hasOwn(n, "domain")) pd(n.domain, ["fingerprint"], "request.domain"), cd(Pu(n.domain.fingerprint, "request.domain.fingerprint"), "request.domain.fingerprint");
	else if (n.format_version !== 1 || t.manifest?.query_capabilities?.optional_domain_pin !== !0) throw new q("request.domain", "domain pin required by this profile");
	if (n.request_id !== void 0 && bd(n.request_id), n.format_version === 2) {
		if (r.get("/format_version") !== "2" || !t.manifest?.profiles.includes("remote_query.v2")) throw new q("request.format_version", "root v2 unavailable or noninteger token");
		if (!t.features) throw new q("features", "root features unavailable");
		vd(n.query, t.features, { numberTokens: r });
	} else if (n.format_version === 1) od(n.domain?.fingerprint, n.query, n.request_id);
	else throw new q("request.format_version", "unsupported protocol version");
	return {
		request: n,
		raw: e
	};
}
function Cd(e, t) {
	let { fingerprint: n, query: r, features: i } = t;
	nd(e, n, r);
	let a = new Map(i.fields.map((e) => [e.path, e]));
	if (e.data.columns.length !== r.select.length) throw new q("response.columns", "selection width mismatch");
	if (e.data.columns.forEach((e, t) => {
		let n = a.get(r.select[t]);
		if (!n || e.id !== n.path || e.field !== n.path || e.label !== n.label || e.type !== n.type || e.nullable !== n.nullable || !(e.encoding === n.encoding || n.type === "integer" && n.encoding === "json" && e.encoding === "decimal-string")) throw new q("response.columns", "selection/type/codec binding mismatch");
	}), e.data.page.limit !== (r.limit ?? 100) || e.data.page.offset !== (r.offset ?? 0)) throw new q("response.page", "effective page mismatch");
	return e;
}
var wd = {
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
}, Td = {
	row_formats: ["arrays", "objects"],
	complete_children: !0,
	root_filters: "flat-and",
	child_filtering: !1,
	child_ordering: "fixed-public-pk-asc",
	root_required_order: !1,
	root_boolean: !1,
	partial_children: !1
};
function Ed(e, t, n = 1024) {
	if (cd(Pu(e, t), t, n), /[\r\n]/.test(e)) throw new q(t, "line breaks unavailable");
	return e;
}
function Dd(e, t, n = !1) {
	pd(e, n ? [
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
	]) Ed(e[n], `${t}.${n}`, 256);
	if (!(n ? /^[A-Za-z_][A-Za-z0-9_]*\.[A-Za-z_][A-Za-z0-9_]*$/ : /^[A-Za-z_][A-Za-z0-9_]*$/).test(e.path)) throw new q(t, "invalid public path");
	if (md(e, t), !n) {
		let n = e.type === "boolean" ? [
			"eq",
			"ne",
			"is_null",
			"is_not_null"
		] : ud;
		if (!Array.isArray(e.operators) || e.operators.includes("on") && e.type !== "date" || new Set(e.operators).size !== e.operators.length || JSON.stringify(e.operators.filter((e) => e !== "on")) !== JSON.stringify(n)) throw new q(t, "unsupported operator inventory");
	}
}
function Od(e, t) {
	if (pd(e, [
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
	], "nested.features"), Bu(e, "selecto.nested-detail-features", "nested.features"), e.profile !== "canonical_nested_detail.v1" || e.wire_profile !== "remote_query.v1" || e.request_format_version !== 1) throw new q("nested.features", "unsupported selected profile");
	Ed(e.revision, "nested.features.revision"), pd(e.domain, [
		"id",
		"fingerprint",
		"publication"
	], "nested.features.domain");
	for (let t of Object.keys(e.domain)) Ed(e.domain[t], `nested.features.domain.${t}`);
	pd(e.result, ["format", "format_version"], "nested.features.result"), Bu(e.result, "selecto.remote-query-result", "nested.features.result");
	for (let [t, n] of [["limits", wd], ["supports", Td]]) {
		let r = t === "supports" && Object.hasOwn(e.supports, "optional_domain_pin") ? ["optional_domain_pin"] : [];
		pd(e[t], [...Object.keys(n), ...r], `nested.features.${t}`), r.length && Iu(e.supports.optional_domain_pin, "nested.features.supports.optional_domain_pin");
		for (let [r, i] of Object.entries(n)) if (Array.isArray(i) ? JSON.stringify(e[t][r]) !== JSON.stringify(i) : e[t][r] !== i) throw new q(`nested.features.${t}.${r}`, "unsupported bound/capability");
	}
	let n = zu(e.root_fields, "nested.root_fields"), r = zu(e.collections, "nested.collections");
	if (!n.length || n.length > 20 || r.length !== 1) throw new q("nested.features", "root/collection bounds");
	let i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = (e, t, n = !1) => {
		if (Dd(e, t, n), i.has(e.id) || a.has(e.path)) throw new q(t, "duplicate ID/path");
		i.add(e.id), a.add(e.path);
	};
	n.forEach((e, t) => o(e, `nested.root_fields.${t}`));
	let s = n.find((t) => t.path === e.root_primary_key);
	if (!s || s.type !== "integer" || s.nullable) throw new q("nested.root_primary_key", "published nonnull integer PK required");
	let c = r[0];
	pd(c, [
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
	]) Ed(c[e], `nested.collection.${e}`, 256);
	if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(c.path) || c.result_id !== c.path || a.has(c.path) || i.has(c.id) || c.limit !== 20 || c.complete !== !0) throw new q("nested.collection", "invalid complete collection");
	i.add(c.id), a.add(c.path);
	let l = zu(c.fields, "nested.collection.fields");
	if (!l.length || l.length > 20) throw new q("nested.collection.fields", "child field bound");
	l.forEach((e, t) => {
		if (o(e, `nested.collection.fields.${t}`, !0), e.path.split(".")[0] !== c.path) throw new q("nested.collection.fields", "foreign child scope");
	});
	let u = l.find((e) => e.path === c.primary_key), d = zu(c.order_by, "nested.collection.order_by");
	if (d.length !== 1) throw new q("nested.collection.order_by", "one fixed child order required");
	if (pd(d[0], ["field", "direction"], "nested.collection.order_by.0"), !u || u.type !== "integer" || u.nullable || d[0].field !== c.primary_key || d[0].direction !== "asc") throw new q("nested.collection.primary_key", "published nonnull integer PK/fixed order required");
	let f = new Set(l.map((e) => e.path)), p = zu(c.default_select, "nested.collection.default_select");
	if (!p.length || p.length > 20 || new Set(p).size !== p.length || p.some((e) => !f.has(e))) throw new q("nested.collection.default_select", "unpublished/duplicate default");
	if (pd(e.defaults, [
		"select",
		"limit",
		"offset",
		"row_format"
	], "nested.defaults"), e.defaults.limit !== 25 || e.defaults.offset !== 0 || e.defaults.row_format !== "arrays") throw new q("nested.defaults", "unsupported default page/format");
	if (kd(e.defaults.select, e), Md({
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
		Hu(i), Uu(i, "getNestedDetailFeatures", "GET");
		let a = t.canonicalDomain;
		Wu(a, e.domain.fingerprint);
		let o = hd(a), s = new Map(o.map((e) => [e.path, e]));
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
function kd(e, t) {
	zu(e, "nested.select");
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
function Ad(e) {
	return Od(e), {
		profile: e.profile,
		fingerprint: e.domain.fingerprint,
		publication: e.domain.publication,
		revision: e.revision
	};
}
function jd(e, t) {
	pd(e, [
		"profile",
		"fingerprint",
		"publication",
		"revision"
	], "nested.context");
	for (let t of Object.keys(e)) Ed(e[t], `nested.context.${t}`);
	let n = Ad(t);
	if (Object.keys(n).some((t) => e[t] !== n[t])) throw new q("nested.context", "stale nested detail context");
}
function Md(e) {
	if (pd(e, [
		"profile",
		"fingerprint",
		"publication",
		"revision"
	], "nested.context"), e.profile !== "canonical_nested_detail.v1") throw new q("nested.context", "unknown profile");
	for (let t of Object.keys(e)) Ed(e[t], `nested.context.${t}`);
	let t = new TextEncoder().encode(JSON.stringify(e)), n = "";
	for (let e of t) n += String.fromCharCode(e);
	let r = btoa(n).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
	if (r.length > 8192) throw new q("nested.context", "header limit");
	return r;
}
function Nd(e) {
	return typeof e == "string" && /^(?:0|[1-9]\d*|-[1-9]\d*)$/.test(e) && e.length <= 20 && BigInt(e) >= -9223372036854775808n && BigInt(e) <= 9223372036854775807n;
}
function Pd(e, t, n = "nested.scalar", r = {}) {
	if (md(t, n), e === null) {
		if (r.author || !t.nullable) throw new q(n, "unexpected null");
		return e;
	}
	typeof e == "string" && cd(e, n, 16384);
	let i = !1;
	if (t.type === "integer") i = r.author ? Nd(e) : t.encoding === "json" ? Number.isSafeInteger(e) : Nd(e), typeof e == "number" && r.numberToken !== void 0 && !/^-?(?:0|[1-9]\d*)$/.test(r.numberToken) && (i = !1);
	else if (t.type === "decimal") {
		let t = r.author ? /^-?(?:0|[1-9]\d{0,31})(?:\.\d{1,6})?$/ : /^-?(?:0|[1-9]\d{0,31})\.\d{6}$/;
		i = typeof e == "string" && t.test(e);
	} else t.type === "boolean" ? i = typeof e == "boolean" : t.type === "date" ? i = typeof e == "string" && !e.startsWith("0000-") && Yu(e) : t.type === "string" && (i = typeof e == "string");
	if (!i) throw new q(n, `invalid nested ${t.type}/${t.encoding}`);
	return e;
}
function Fd(e, t, n = {}) {
	Od(t), Ru(e, [
		"select",
		"filters",
		"order_by",
		"limit",
		"offset",
		"row_format",
		"timezone",
		"as_of"
	], "nested.query"), e.as_of !== void 0 && $u(e.as_of), kd(e.select, t);
	let r = new Map(t.root_fields.map((e) => [e.path, e]));
	if (Object.hasOwn(e, "filters")) {
		let t = zu(e.filters, "nested.filters");
		if (t.length > 20) throw new q("nested.filters", "filter bound");
		t.forEach((e, t) => {
			let i = ["is_null", "is_not_null"].includes(e?.op);
			pd(e, i ? ["field", "op"] : [
				"field",
				"op",
				"value"
			], `nested.filters.${t}`);
			let a = r.get(e.field);
			if (!a || !a.operators.includes(e.op)) throw new q("nested.filters", "unpublished field/operator");
			if (e.op === "on") Zu(e.value, a.type, `nested.filters.${t}.value`);
			else if (!i) {
				if (typeof e.value == "number") {
					if (!["integer", "decimal"].includes(a.type) || !Number.isSafeInteger(e.value)) throw new q("nested.filters", "unsafe/nonnumeric integer");
					let r = n.numberTokens?.get(`/query/filters/${t}/value`);
					if (r !== void 0 && !/^-?(?:0|[1-9]\d*)$/.test(r)) throw new q("nested.filters", "noninteger numeric token");
				} else Pd(e.value, a, `nested.filters.${t}.value`, { author: !0 });
			}
		});
	}
	if (Object.hasOwn(e, "order_by")) {
		let t = zu(e.order_by, "nested.order_by"), n = /* @__PURE__ */ new Set();
		if (t.length > 10) throw new q("nested.order_by", "order bound");
		t.forEach((e) => {
			if (pd(e, ["field", "direction"], "nested.order"), !r.has(e.field) || n.has(e.field) || !["asc", "desc"].includes(e.direction)) throw new q("nested.order", "invalid/duplicate root order");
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
		if (Fu(e[t], `nested.query.${t}`, r), e[t] > i) throw new q(t, "page bound");
		let a = n.numberTokens?.get(`/query/${t}`);
		if (a !== void 0 && !/^(?:0|[1-9]\d*)$/.test(a)) throw new q(t, "noninteger page token");
	}
	return Object.hasOwn(e, "row_format") && Lu(e.row_format, ["arrays", "objects"], "nested.row_format"), Object.hasOwn(e, "timezone") && yd(e.timezone), e;
}
function Id(e) {
	if (Ed(e, "nested.request_id", 128), /[\u0000-\u001f\u007f]/.test(e)) throw new q("nested.request_id", "control unavailable");
}
function Ld(e, t, n = {}) {
	if (jd(n.context, n.features), e !== n.context.fingerprint) throw new q("nested.fingerprint", "context/body mismatch");
	Fd(t, n.features);
	let r = {
		format: "selecto.remote-query",
		format_version: 1,
		...n.pinDomain === !1 && n.features.supports.optional_domain_pin === !0 ? {} : { domain: { fingerprint: e } },
		query: t
	};
	return n.requestId !== void 0 && (Id(n.requestId), r.request_id = n.requestId), ld(JSON.stringify(r)), r;
}
function Rd(e, t) {
	let { value: n, numberTokens: r } = ld(e, {
		tokens: !0,
		maxBytes: 1048576
	}), i = [
		"format",
		"format_version",
		"query"
	];
	if (Object.hasOwn(n, "domain") && i.push("domain"), Object.hasOwn(n, "request_id") && i.push("request_id"), pd(n, i, "nested.request"), n.format !== "selecto.remote-query" || n.format_version !== 1 || r.get("/format_version") !== "1") throw new q("nested.request", "lexical version1 required");
	if (jd(t.context, t.features), Object.hasOwn(n, "domain")) {
		if (pd(n.domain, ["fingerprint"], "nested.request.domain"), Pu(n.domain.fingerprint, "nested.request.domain.fingerprint"), n.domain.fingerprint !== t.context.fingerprint) throw new q("nested.request.domain", "stale context/body binding");
	} else if (t.features.supports.optional_domain_pin !== !0) throw new q("nested.request.domain", "domain pin required by this profile");
	return Object.hasOwn(n, "request_id") && Id(n.request_id), Fd(n.query, t.features, { numberTokens: r }), {
		request: n,
		raw: e,
		numberTokens: r
	};
}
function zd(e, t, n) {
	if (e === void 0) {
		if (n) throw new q("nested.meta", "context required");
		return;
	}
	if (Ru(e, [
		"selecto_nested_detail",
		"request_id",
		"as_of"
	], "nested.meta"), Object.hasOwn(e, "as_of") && $u(e.as_of), Object.hasOwn(e, "request_id") && Id(e.request_id), Object.hasOwn(e, "selecto_nested_detail")) {
		if (pd(e.selecto_nested_detail, [
			"profile",
			"fingerprint",
			"publication",
			"revision"
		], "nested.meta.context"), Object.keys(t).some((n) => e.selecto_nested_detail[n] !== t[n])) throw new q("nested.meta.context", "context drift");
	} else if (n) throw new q("nested.meta.context", "missing admitted context");
}
function Bd(e, t, n) {
	if (pd(e, Object.hasOwn(e, "meta") ? [
		"ok",
		"error",
		"meta"
	] : ["ok", "error"], "nested.error"), Gu(e), pd(e.error, [
		"code",
		"message",
		"details"
	], "nested.error.error"), pd(e.error.details, [], "nested.error.details"), Lu(e.error.code, [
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
	], "nested.error.code"), cd(e.error.message, "nested.error.message", 512), n !== {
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
	zd(e.meta, t, !1);
}
function Vd(e, { query: t, features: n, context: r, numberTokens: i, pinDomain: a = !0 } = {}) {
	if (Fd(t, n), jd(r, n), pd(e, [
		"ok",
		"data",
		"meta"
	], "nested.response"), e.ok !== !0) throw new q("nested.response", "success required");
	zd(e.meta, r, !0);
	let o = e.data;
	if (pd(o, [
		"format",
		"format_version",
		"domain",
		"columns",
		"rows",
		"row_count",
		"page",
		"row_format",
		"subtables"
	], "nested.data"), Bu(o, "selecto.remote-query-result", "nested.data"), pd(o.domain, ["fingerprint"], "nested.data.domain"), Pu(o.domain.fingerprint, "nested.data.domain.fingerprint"), a && o.domain.fingerprint !== r.fingerprint) throw new q("nested.data.domain", "fingerprint drift");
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
	let c = n.collections[0], l = kd(t.select, n), u = new Map(n.root_fields.map((e) => [e.path, e])), d = zu(o.columns, "nested.columns");
	if (d.length !== t.select.length) throw new q("nested.columns", "selection width");
	let f = l.map((e) => c.fields.find((t) => t.path === e));
	d.forEach((e, n) => {
		pd(e, [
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
	}), pd(o.subtables, [c.result_id], "nested.subtables");
	let p = o.subtables[c.result_id];
	if (pd(p, [
		"columns",
		"limit",
		"complete"
	], "nested.subtable"), JSON.stringify(p.columns) !== JSON.stringify(l) || p.limit !== 20 || p.complete !== !0) throw new q("nested.subtable", "selection/completeness drift");
	if (o.row_format !== (t.row_format ?? "arrays")) throw new q("nested.row_format", "request mismatch");
	let m = zu(o.rows, "nested.rows");
	if (Fu(o.row_count, "nested.row_count"), o.row_count !== m.length) throw new q("nested.row_count", "row count mismatch");
	if (pd(o.page, [
		"limit",
		"offset",
		"has_more"
	], "nested.page"), Fu(o.page.limit, "nested.page.limit", 1), Fu(o.page.offset, "nested.page.offset"), Iu(o.page.has_more, "nested.page.has_more"), o.page.limit !== (t.limit ?? 25) || o.page.offset !== (t.offset ?? 0) || m.length > o.page.limit || m.length > 25) throw new q("nested.page", "request/page mismatch");
	let h = (e, t, n) => {
		if (o.row_format === "arrays") {
			if (!Array.isArray(e) || e.length !== t.length) throw new q(n, "row width");
		} else pd(e, t.map((e) => e.path), n);
	}, g = 0;
	return m.forEach((e, n) => {
		h(e, d.map((e) => ({ path: e.id })), `nested.rows.${n}`), d.forEach((r, a) => {
			let s = o.row_format === "arrays" ? e[a] : e[r.id], c = `/data/rows/${n}/${o.row_format === "arrays" ? a : r.id}`;
			if (Array.isArray(t.select[a])) {
				let e = zu(s, "nested.children");
				if (e.length > 20 || (g += e.length) > 500) throw new q("nested.children", "complete child bound");
				e.forEach((e, t) => {
					h(e, f, `nested.children.${t}`), f.forEach((n, r) => Pd(o.row_format === "arrays" ? e[r] : e[n.path], n, `nested.children.${t}.${n.path}`, { numberToken: i?.get(`${c}/${t}/${o.row_format === "arrays" ? r : n.path}`) }));
				});
			} else Pd(s, u.get(r.field), `nested.rows.${n}.${r.id}`, { numberToken: i?.get(c) });
		});
	}), e;
}
var Hd = "remote_query.explorer.v1", Ud = Object.freeze({
	csv: "text/csv",
	tsv: "text/tab-separated-values",
	json: "application/json",
	xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
}), Wd = Object.freeze([
	"integer",
	"decimal",
	"string",
	"boolean",
	"date",
	"naive_datetime",
	"utc_datetime"
]), Gd = Object.freeze([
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
]), Kd = Object.freeze([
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
]), qd = [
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
], Jd = [
	"numeric",
	"year",
	"elapsed_days",
	"relative_days"
], Yd = [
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
], Xd = [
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
function Zd(e, t, n) {
	if (zu(e, t).forEach((e, r) => {
		if (Pu(e, `${t}.${r}`), n && !n.includes(e)) throw new q(`${t}.${r}`, `unknown value ${JSON.stringify(e)}`);
	}), new Set(e).size !== e.length) throw new q(t, "duplicate entries");
	return e;
}
function Qd(e, t = {}) {
	if (Bu(e, "selecto.explorer-features", "features"), e.profile !== "remote_query.explorer.v1") throw new q("features.profile", `expected ${Hd}`);
	cd(Pu(e.revision, "features.revision"), "features.revision", 128), J(e.domain, "features.domain");
	for (let t of [
		"id",
		"fingerprint",
		"publication"
	]) Pu(e.domain[t], `features.domain.${t}`);
	if (t.manifest && t.manifest.domain.fingerprint !== e.domain.fingerprint) throw new q("features.domain.fingerprint", "differs from manifest fingerprint");
	if (t.entry && (t.entry.id !== e.domain.id || t.entry.publication !== e.domain.publication)) throw new q("features.domain", "differs from catalog publication");
	let n = J(e.supports, "features.supports");
	for (let e of Yd) Iu(n[e], `features.supports.${e}`);
	Lu(n.timezones, ["utc", "iana"], "features.supports.timezones"), Zd(n.export, "features.supports.export", Object.keys(Ud));
	let r = J(e.limits, "features.limits");
	for (let e of Xd) Fu(r[e], `features.limits.${e}`);
	n.count_exact && Fu(r.max_count_rows, "features.limits.max_count_rows");
	let i = zu(e.collections, "features.collections"), a = /* @__PURE__ */ new Set();
	i.forEach((e, t) => {
		let n = `features.collections.${t}`;
		J(e, n);
		for (let t of [
			"id",
			"path",
			"label"
		]) Pu(e[t], `${n}.${t}`);
		if (Fu(e.limit, `${n}.limit`), a.has(e.id)) throw new q(n, "duplicate collection id");
		a.add(e.id);
	});
	let o = zu(e.fields, "features.fields");
	if (!o.length) throw new q("features.fields", "expected published fields");
	let s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set();
	o.forEach((e, t) => {
		let n = `features.fields.${t}`;
		J(e, n);
		for (let t of [
			"id",
			"path",
			"label"
		]) Pu(e[t], `${n}.${t}`);
		Lu(e.type, Wd, `${n}.type`), Lu(e.encoding, [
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
		]) Iu(e[t], `${n}.${t}`);
		if (Zd(e.operators, `${n}.operators`, qd), e.operators.includes("on") && !Xu.has(e.type)) throw new q(n, "on requires a temporal field");
		if (Zd(e.aggregates, `${n}.aggregates`, Kd), Zd(e.group_formats, `${n}.group_formats`, Gd), Zd(e.buckets, `${n}.buckets`, Jd), Zd(e.date_shortcuts, `${n}.date_shortcuts`), e.collection !== null && !a.has(e.collection)) throw new q(`${n}.collection`, "unknown collection");
		if (e.collection !== null && (e.operators.length || e.sortable || e.groupable || e.aggregates.length)) throw new q(n, "to-many fields are selectable only inside a collection");
		if (s.has(e.id) || c.has(e.path)) throw new q(n, "duplicate field id or path");
		s.add(e.id), c.add(e.path);
	}), J(e.query_library, "features.query_library"), e.query_library.segments !== void 0 && zu(e.query_library.segments, "features.query_library.segments").forEach((e, t) => {
		J(e, `features.query_library.segments.${t}`), Pu(e.name, `features.query_library.segments.${t}.name`), zu(e.parameters ?? [], `features.query_library.segments.${t}.parameters`).forEach((e, n) => {
			J(e, `features.query_library.segments.${t}.parameters.${n}`), Pu(e.name, `features.query_library.segments.${t}.parameters.${n}.name`);
		});
	}), J(e.services, "features.services");
	for (let [t, n] of Object.entries(e.services)) J(n, `features.services.${t}`), Nu(n.path);
	return e.default !== void 0 && J(e.default, "features.default"), e.links !== void 0 && J(e.links, "features.links"), e;
}
function $d(e, t, n) {
	if (J(e, "features"), J(e.domain, "features.domain"), Pu(e.domain.fingerprint, "domain.fingerprint"), Ru(t, [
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
	], "query"), !zu(t.select, "query.select").length) throw new q("query.select", "selection cannot be empty");
	t.limit !== void 0 && Fu(t.limit, "query.limit"), t.offset !== void 0 && Fu(t.offset, "query.offset"), t.row_format !== void 0 && Lu(t.row_format, ["arrays", "objects"], "query.row_format"), t.as_of !== void 0 && $u(t.as_of), t.count !== void 0 && Lu(t.count, ["none", "exact"], "query.count");
	for (let e of ["rollup", "complete"]) t[e] !== void 0 && Iu(t[e], `query.${e}`);
	if (t.timezone !== void 0 && yd(t.timezone), Qu(t.filters, e.fields), !ed(t)) throw new q("query", "must contain finite JSON values");
	let r = {
		format: "selecto.explorer-query",
		format_version: 1,
		domain: { fingerprint: e.domain.fingerprint },
		features: { revision: e.revision },
		query: t
	};
	if (n !== void 0) {
		if (cd(Pu(n, "request_id"), "request_id", 128), n.length > 128) throw new q("request_id", "too long");
		r.request_id = n;
	}
	return r;
}
var ef = [...Wd, "collection"];
function tf(e, t, n) {
	if (e === null) {
		if (!t.nullable) throw new q(n, "null in non-nullable column");
		return;
	}
	let r;
	if (r = t.encoding === "decimal-string" ? typeof e == "string" && (t.type === "integer" ? /^-?(0|[1-9]\d*)$/ : /^-?(0|[1-9]\d*)(\.\d+)?$/).test(e) : t.type === "integer" ? Number.isSafeInteger(e) : t.type === "decimal" ? typeof e == "number" && Number.isFinite(e) : t.type === "boolean" ? typeof e == "boolean" : t.type === "date" ? typeof e == "string" && Yu(e) : t.type === "naive_datetime" ? typeof e == "string" && /^\d{4}-\d{2}-\d{2}[T ](?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?$/.test(e) && Yu(e.slice(0, 10)) : t.type === "utc_datetime" ? typeof e == "string" && /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(e) && Yu(e.slice(0, 10)) : typeof e == "string", !r) throw new q(n, `invalid ${t.type}/${t.encoding} value`);
}
function nf(e, { features: t, query: n = {}, requestId: r } = {}) {
	if (J(e, "response"), e.ok !== !0) throw new q("response.ok", "expected true");
	let i = J(e.data, "response.data");
	if (Bu(i, "selecto.explorer-query-result", "response.data"), J(i.domain, "response.data.domain").fingerprint !== t.domain.fingerprint) throw new q("response.data.domain", "Domain fingerprint drift");
	if (J(i.features, "response.data.features").revision !== t.revision) throw new q("response.data.features", "explorer features revision drift");
	let a = zu(i.columns, "response.data.columns"), o = /* @__PURE__ */ new Set();
	a.forEach((e, t) => {
		let n = `columns.${t}`;
		if (J(e, n), Pu(e.id, `${n}.id`), Pu(e.label, `${n}.label`), Lu(e.type, ef, `${n}.type`), Lu(e.encoding, [
			"json",
			"string",
			"decimal-string"
		], `${n}.encoding`), Iu(e.nullable, `${n}.nullable`), Lu(e.role, [
			"field",
			"group",
			"aggregate"
		], `${n}.role`), e.role === "aggregate" && Lu(e.aggregate, Kd, `${n}.aggregate`), o.has(e.id)) throw new q("columns", "duplicate column id");
		o.add(e.id);
	});
	let s = i.subtables === void 0 ? {} : J(i.subtables, "response.data.subtables");
	for (let e of a) if (e.type === "collection") {
		let t = J(s[e.id], `subtables.${e.id}`);
		if (Zd(t.columns, `subtables.${e.id}.columns`), Fu(t.limit, `subtables.${e.id}.limit`), t.complete !== !0) throw new q(`subtables.${e.id}.complete`, "collections are complete");
	}
	let c = i.row_format ?? "arrays";
	if (Lu(c, ["arrays", "objects"], "response.data.row_format"), c !== (n.row_format ?? "arrays")) throw new q("response.data.row_format", "does not match request");
	let l = zu(i.rows, "response.data.rows"), u = (e, t, n) => c === "arrays" ? e[n] : e[t.id];
	if (l.forEach((e, t) => {
		if (c === "arrays") {
			if (!Array.isArray(e) || e.length !== a.length) throw new q(`rows.${t}`, "row width differs from columns");
		} else if (J(e, `rows.${t}`), Object.keys(e).length !== o.size || Object.keys(e).some((e) => !o.has(e))) throw new q(`rows.${t}`, "row keys differ from columns");
		a.forEach((n, r) => {
			let i = u(e, n, r);
			if (n.type !== "collection") {
				tf(i, n, `rows.${t}.${n.id}`);
				return;
			}
			zu(i, `rows.${t}.${n.id}`).forEach((e, r) => {
				let i = s[n.id].columns.length;
				if (Array.isArray(e) ? e.length !== i : Object.keys(J(e, `rows.${t}.${n.id}.${r}`)).length !== i) throw new q(`rows.${t}.${n.id}.${r}`, "child width differs from subtable columns");
			});
		});
	}), Fu(i.row_count, "response.data.row_count") !== l.length) throw new q("row_count", "differs from returned rows");
	if (J(i.page, "response.data.page"), Fu(i.page.limit, "page.limit"), Fu(i.page.offset, "page.offset"), Iu(i.page.has_more, "page.has_more"), !n.export && (l.length > i.page.limit || n.limit !== void 0 && n.limit !== i.page.limit || (n.offset ?? 0) !== i.page.offset)) throw new q("page", "does not match requested page");
	if (n.complete === !0 && (i.complete !== !0 || i.page.has_more)) throw new q("response.data.complete", "a complete result never has more rows");
	if (i.total_count !== void 0 && Fu(i.total_count, "response.data.total_count"), n.count === "exact" && i.total_count === void 0) throw new q("response.data.total_count", "exact count requested");
	if (Array.isArray(n.group_by) && n.group_by.length > 0) {
		let e = zu(i.row_meta, "response.data.row_meta");
		if (e.length !== l.length) throw new q("row_meta", "one entry per row required");
		e.forEach((e, t) => {
			if (J(e, `row_meta.${t}`), Fu(e.level, `row_meta.${t}.level`), Lu(e.kind, [
				"detail",
				"subtotal",
				"total"
			], `row_meta.${t}.kind`), e.drilldown === null) return;
			if (J(e.drilldown, `row_meta.${t}.drilldown`), !o.has(e.drilldown.column)) throw new q(`row_meta.${t}.drilldown.column`, "unknown column");
			let n = zu(e.drilldown.filters, `row_meta.${t}.drilldown.filters`);
			if (!n.length) throw new q(`row_meta.${t}.drilldown.filters`, "expected leaves");
			n.forEach((e, n) => {
				let r = `row_meta.${t}.drilldown.filters.${n}`;
				Ru(e, [
					"field",
					"op",
					"value",
					"format"
				], r), Pu(e.field, `${r}.field`), Lu(e.op, ["eq", "is_null"], `${r}.op`), e.format !== void 0 && Lu(e.format, Gd, `${r}.format`);
			});
		});
	} else if (i.row_meta !== void 0) throw new q("row_meta", "present only with group_by");
	if (e.meta !== void 0 && (J(e.meta, "response.meta"), r !== void 0 && e.meta.request_id !== void 0 && e.meta.request_id !== r)) throw new q("response.meta.request_id", "request ID echo mismatch");
	return e;
}
//#endregion
//#region node_modules/@selecto/explorer-client/dist/index.js
var rf = {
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
}, af = Object.fromEntries(Object.entries(rf).map(([e, t]) => [t, e])), { record: of, nonEmptyString: sf, integer: cf, keys: lf, safePath: uf, CanonicalWireError: df } = Ou, ff = class extends Error {
	constructor(e, t, n = "operation_unsupported") {
		super(`${e}: ${t}`), this.name = "ExplorerIntentError", this.path = e, this.code = n, this.details = { path: e };
	}
};
function Y(e, t, n) {
	throw new ff(e, t, n);
}
function pf(e, t) {
	return e instanceof ff || e instanceof df ? Mu(e, t) : e;
}
function mf(e, t, n, r) {
	throw Mu(new ff(e, t, n), r);
}
function hf(e) {
	return String(e).replaceAll("_", " ").split(/\s+/u).filter(Boolean).map((e) => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()).join(" ");
}
function gf(e) {
	return typeof e.label == "string" && e.label.trim() && e.label !== e.path && e.label !== e.id ? e.label : String(e.path ?? e.id).split(".").map(hf).join(" ");
}
function _f(e) {
	let t = e?.metadata?.canonical?.unsupported;
	return Array.isArray(t) ? t.filter((e) => e && typeof e.id == "string" && typeof e.label == "string" && typeof e.reason == "string") : [];
}
function vf(e, t) {
	return !_f(e).some((e) => e.id === t);
}
function yf(e, t) {
	if (e?.metadata?.canonical?.transport !== "canonical") return t;
	let n = (t, n) => {
		let r = _f(e).find((e) => e.id === t);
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
function bf(e) {
	return e == null || e === !1 || Array.isArray(e) && !e.length || typeof e == "object" && !Object.keys(e).length;
}
function xf(e, t, n, r) {
	if (of(e, "metadata"), e.format !== "selecto.explorer-metadata" || e.format_version !== 1) throw new df("metadata", "expected selecto.explorer-metadata version 1");
	if (of(e.domain, "metadata.domain"), sf(e.domain.id, "metadata.domain.id"), sf(e.domain.fingerprint, "metadata.domain.fingerprint"), sf(e.domain.publication, "metadata.domain.publication"), t && t.domain.fingerprint !== e.domain.fingerprint) throw new df("metadata.domain.fingerprint", "differs from manifest fingerprint");
	if (n && (n.id !== e.domain.id || n.publication !== e.domain.publication)) throw new df("metadata.domain", "differs from catalog publication");
	if (sf(e.label, "metadata.label"), !Array.isArray(e.fields) || !e.fields.length) throw new df("metadata.fields", "expected non-empty fields");
	let i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
	if (e.fields.forEach((e, t) => {
		if (Ju(e, `metadata.fields.${t}`), sf(e.path, `metadata.fields.${t}.path`), r && (!r.source.fields.includes(e.path) || !Object.hasOwn(r.source.columns, e.path))) throw new df(`metadata.fields.${t}.path`, "field absent from canonical publication");
		if (i.has(e.id) || a.has(e.path)) throw new df("metadata.fields", "duplicate field id or path");
		i.add(e.id), a.add(e.path);
	}), !Array.isArray(e.default_select) || e.default_select.some((e) => !i.has(e)) || new Set(e.default_select).size !== e.default_select.length) throw new df("metadata.default_select", "expected unique published field IDs");
	if (of(e.query, "metadata.query"), e.query.profile !== "remote_query.v1") throw new df("metadata.query.profile", "requires remote_query.v1");
	if (!Array.isArray(e.query.operators) || e.query.operators.some((e) => typeof e != "string")) throw new df("metadata.query.operators", "expected operator IDs");
	of(e.query.supports, "metadata.query.supports");
	for (let t of [
		"detail",
		"nested",
		"recursive_filters",
		"aggregates"
	]) if (typeof e.query.supports[t] != "boolean") throw new df(`metadata.query.supports.${t}`, "expected boolean");
	if (!e.query.supports.detail) throw new df("metadata.query.supports.detail", "Detail profile unavailable");
	if (of(e.query.limits, "metadata.query.limits"), cf(e.query.limits.max_limit, "metadata.query.limits.max_limit", 1), cf(e.query.limits.max_offset, "metadata.query.limits.max_offset"), cf(e.query.limits.max_filters, "metadata.query.limits.max_filters"), of(e.services, "metadata.services"), e.links !== void 0 && (of(e.links, "metadata.links"), e.links.api_console !== void 0 && (sf(e.links.api_console, "metadata.links.api_console"), uf(e.links.api_console.split("?")[0]), e.links.api_console.includes("#")))) throw new df("metadata.links.api_console", "fragments are reserved for request handoff");
	return e;
}
function Sf(e) {
	return xf(e), {
		schema: "selecto.spa.domain-descriptor/v1",
		schemaVersion: 1,
		id: e.domain.id,
		name: e.label,
		source: e.label,
		capabilities: ["detail"],
		protocolFeatures: e.links?.api_console ? ["api_console"] : [],
		fields: e.fields.map((t) => ({
			id: t.id,
			label: gf(t),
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
			].includes(t.type)).map((e) => af[e]).filter(Boolean)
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
			unsupported: Cf(e)
		} }
	};
}
function Cf(e) {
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
	]) (!n.has(t) || !rf[e]) && i.push({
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
function wf(e, t) {
	xf(t), lf(e, [
		"schema",
		"domainId",
		"view",
		"state",
		"filters",
		"page",
		"presentation",
		"publication",
		"exportShape"
	], "request"), yf(Sf(t), e), e.schema !== "selecto.spa.query-request/v1" && Y("request.schema", "unknown SPA request version", "invalid_query"), e.domainId !== t.domain.id && Y("request.domainId", "does not match publication", "invalid_query"), e.view !== "detail" && Y("request.view", "only Detail is supported"), e.publication !== void 0 && (lf(e.publication, ["fingerprint", "publication"], "request.publication"), (e.publication.fingerprint !== t.domain.fingerprint || e.publication.publication !== void 0 && e.publication.publication !== t.domain.publication) && Y("request.publication", "publication changed; reload the domain", "stale_domain_fingerprint")), e.exportShape !== void 0 && Y("request.exportShape", "export is not available");
	let n = of(e.state, "request.state");
	lf(n, [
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
	]) bf(n[e]) || Y(`request.state.${e}`, "requires a richer profile");
	n.preventDenormalization !== void 0 && n.preventDenormalization !== !0 && Y("request.state.preventDenormalization", "denormalization is unavailable"), n.rowClickAction && n.rowClickAction !== "__default_modal__" && Y("request.state.rowClickAction", "configured row actions are unavailable"), n.columns !== void 0 && !bf(n.columns) && Y("request.state.columns", "repeated/formatted columns require a richer profile");
	for (let e of ["fieldConfigs", "groupConfigs"]) if (n[e] !== void 0) for (let [t, r] of Object.entries(of(n[e], `request.state.${e}`))) {
		let n = Object.keys(of(r, `request.state.${e}.${t}`)).filter((e) => !["alias", "format"].includes(e));
		n.length && Y(`request.state.${e}.${t}`, `unsupported members: ${n.join(", ")}; they change query semantics and require a richer profile`), r.alias !== void 0 && typeof r.alias != "string" && Y(`request.state.${e}.${t}.alias`, "expected text", "invalid_query"), r.format !== void 0 && typeof r.format != "string" && Y(`request.state.${e}.${t}.format`, "expected a display format", "invalid_query");
	}
	let r = new Map(t.fields.map((e) => [e.id, e]));
	function i(e, t) {
		let n = r.get(e);
		return n || Y(t, `unresolved field ${JSON.stringify(e)}`, "invalid_field"), n;
	}
	(!Array.isArray(n.selected) || !n.selected.length || new Set(n.selected).size !== n.selected.length) && Y("request.state.selected", "expected unique non-empty fields", "invalid_query");
	let a = { select: n.selected.map((e) => i(e, "request.state.selected").path) }, o = of(e.filters, "request.filters");
	return lf(o, ["conjunction", "items"], "request.filters"), (o.conjunction !== "and" || !Array.isArray(o.items)) && Y("request.filters", "only flat AND filters are supported"), o.items.length > t.query.limits.max_filters && Y("request.filters", "exceeds advertised filter limit", "invalid_query"), a.filters = o.items.map((e, n) => {
		let r = `request.filters.items.${n}`;
		(e?.items !== void 0 || e?.conjunction !== void 0) && Y(r, "recursive filters require a richer profile"), lf(e, [
			"id",
			"field",
			"operator",
			"value",
			"valueTo",
			"promoted",
			"groupConfig"
		], r), bf(e.groupConfig) || Y(r, "grouping semantics require a richer profile");
		let a = rf[e.operator];
		(!a || !t.query.operators.includes(a)) && Y(`${r}.operator`, "operator not supported by this profile"), e.valueTo !== void 0 && a !== "between" && Y(`${r}.valueTo`, "only between carries an end value", "invalid_query");
		let o = {
			field: i(e.field, `${r}.field`).path,
			op: a
		};
		return a === "on" ? o.value = Zu(e.value, i(e.field, `${r}.field`).type, `${r}.value`) : a === "between" ? ((!Object.hasOwn(e, "value") || !Object.hasOwn(e, "valueTo")) && Y(r, "between requires value and valueTo", "invalid_query"), o.value = e.value, o.end = e.valueTo) : a === "in" || a === "not_in" ? ((!Array.isArray(e.value) || !e.value.length) && Y(`${r}.value`, "a non-empty list is required", "invalid_query"), o.value = e.value) : ["is_null", "is_not_null"].includes(a) ? e.value !== void 0 && e.value !== null && e.value !== "" && Y(`${r}.value`, "null test cannot carry a value", "invalid_query") : (Object.hasOwn(e, "value") || Y(`${r}.value`, "a value is required", "invalid_query"), o.value = e.value), o;
	}), Array.isArray(n.orderBy) || Y("request.state.orderBy", "expected an array", "invalid_query"), a.order_by = n.orderBy.map((e, t) => (lf(e, ["field", "direction"], `request.state.orderBy.${t}`), ["asc", "desc"].includes(e.direction) || Y("request.state.orderBy", "invalid direction", "invalid_query"), {
		field: i(e.field, "request.state.orderBy").path,
		direction: e.direction
	})), lf(e.page, ["number", "size"], "request.page"), cf(e.page.number, "request.page.number", 1), cf(e.page.size, "request.page.size", 1), a.limit = e.page.size, a.offset = (e.page.number - 1) * e.page.size, (!Number.isSafeInteger(a.offset) || a.limit > t.query.limits.max_limit || a.offset > t.query.limits.max_offset) && Y("request.page", "exceeds advertised paging limits", "invalid_query"), e.presentation !== void 0 && (lf(e.presentation, ["timezone", "locale"], "request.presentation"), e.presentation.timezone !== void 0 && (sf(e.presentation.timezone, "request.presentation.timezone"), a.timezone = e.presentation.timezone), e.presentation.locale !== void 0 && sf(e.presentation.locale, "request.presentation.locale")), od(t.domain.fingerprint, a), a;
}
function Tf(e, t, n) {
	let r = wf(t, n);
	nd(e, n.domain.fingerprint, r);
	let i = new Map(n.fields.map((e) => [e.path, e])), a = e.data.columns.map((e) => {
		let t = i.get(e.field ?? e.id);
		if (!t) throw new df("response.columns", "unresolved canonical field");
		return {
			id: t.id,
			label: gf(t),
			type: e.type === "string" || e.type === "binary" ? "text" : e.type,
			encoding: e.encoding
		};
	});
	if (a.length !== r.select.length || a.some((e, n) => e.id !== t.state.selected[n])) throw new df("response.columns", "selection differs from requested fields");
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
function Ef(e = {}) {
	let t = sd(e);
	async function n(e, n) {
		let r = (await t.catalog(n)).domains.find((t) => t.id === e);
		r || Y("domainId", "domain is unavailable in the current publication", "operation_forbidden");
		let [i, a] = await Promise.all([t.manifest(r.manifest, n), t.metadata(r.explorer_metadata, n)]), o = await t.domain(i, n);
		return {
			entry: r,
			manifest: i,
			canonicalDomain: o,
			metadata: xf(a, i, r, o)
		};
	}
	async function r(e, r) {
		let i = await n(e, r), a = await t.rootPredicateFeatures(i.manifest, r);
		return gd(a, {
			...i,
			domain: i.metadata.domain
		}), {
			...i,
			features: a,
			binding: $f(a)
		};
	}
	async function i(e, n) {
		try {
			let r = (await t.catalog(n)).domains.find((t) => t.id === e);
			r || Y("domainId", "domain unavailable in current publication", "operation_forbidden");
			let i = await t.manifest(r.manifest, n), a = await t.domain(i, n), o = await t.nestedDetailFeatures(i, n);
			return Od(o, {
				entry: r,
				manifest: i,
				canonicalDomain: a
			}), {
				entry: r,
				manifest: i,
				canonicalDomain: a,
				features: o,
				binding: cp(o)
			};
		} catch (e) {
			throw e instanceof ku && e.status === 401 && e.code === "authentication_required" ? Mu(e, "authentication-required") : pf(e, "nested-unavailable");
		}
	}
	return {
		async getNestedDetailContext(e, t = {}) {
			return i(e, t.signal);
		},
		async executeNestedDetailIntent(e, n = {}) {
			let r = ld(JSON.stringify(e));
			up(r);
			let a = await i(r.binding.domain_id, n.signal), o = mp(r, a);
			return yp(await t.queryNestedDetail(a.manifest, o, {
				...n,
				features: a.features,
				context: Ad(a.features)
			}), r, a);
		},
		async getRootPredicateContext(e, t = {}) {
			return r(e, t.signal);
		},
		async executeRootPredicateIntent(e, n = {}) {
			let i = ld(JSON.stringify(e)), a = await r(i.binding.domain_id, n.signal), o = rp(i, a);
			return sp(await t.queryRootPredicate(a.manifest, o, {
				...n,
				features: a.features,
				fingerprint: i.binding.fingerprint
			}), i, a);
		},
		async listDomains() {
			let e = await t.catalog();
			return Promise.all(e.domains.map(async (e) => {
				let [n, r] = await Promise.all([t.manifest(e.manifest), t.metadata(e.explorer_metadata)]);
				return Sf(xf(r, n, e, await t.domain(n)));
			}));
		},
		async getDomain(e) {
			return Sf((await n(e)).metadata);
		},
		async execute(e, r = {}) {
			let { manifest: i, metadata: a } = await n(e.domainId, r.signal), o = wf(e, a);
			return Tf(await t.query(i, o, r), e, a);
		}
	};
}
async function Df(e = {}) {
	let { mode: t = "auto", baseUrl: n = "/api/v1/selecto", catalogPath: r, signal: i } = e;
	if (t === "spa" || t === "canonical") return t;
	if (t !== "auto") throw TypeError("transport mode must be \"spa\", \"canonical\" or \"auto\"");
	let a = Nu(r ?? `${String(n).replace(/\/+$/, "")}/catalog`), o = new Headers(typeof e.headers == "function" ? e.headers() : e.headers);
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
	if (!s.ok) throw new ku(s.status, { error: {
		code: "transport_selection_failed",
		message: `canonical catalog probe failed (${s.status})`
	} });
	let c;
	try {
		c = JSON.parse(await s.text());
	} catch {
		return "spa";
	}
	return !c || typeof c != "object" || c.format !== "selecto.domain-catalog" ? "spa" : (Vu(c), "canonical");
}
var Of = class extends Error {
	constructor(e = "superseded by a newer request") {
		super(e), this.name = "AbortError", this.code = "stale_result", this.stale = !0;
	}
}, kf = Object.freeze({
	id: "remote_query.v1",
	accepts({ manifest: e, entry: t }) {
		return e.profiles.includes("remote_query.v1") && typeof t.explorer_metadata == "string";
	},
	async discover({ client: e, entry: t, manifest: n, canonicalDomain: r, signal: i }) {
		let a = xf(await e.metadata(t.explorer_metadata, i), n, t, r);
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
		return Sf(e.metadata);
	},
	translate(e, t) {
		return wf(e, t.metadata);
	},
	run(e, t, n, r) {
		return e.query(t.manifest, n, r);
	},
	toResponse(e, t, n) {
		return Tf(e, t, n.metadata);
	}
}), Af = {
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
}, jf = Object.fromEntries(Object.entries(Af).map(([e, t]) => [t, e])), Mf = {
	count: "Count",
	count_distinct: "Distinct count",
	sum: "Sum",
	avg: "Average",
	min: "Min",
	max: "Max",
	true_count: "True count",
	false_count: "False count",
	true_percentage: "True percentage"
}, Nf = /* @__PURE__ */ new Set([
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
]), Pf = {
	buckets: "numeric",
	age_buckets: "elapsed_days",
	custom_buckets: "relative_days",
	year_buckets: "year"
}, Ff = {
	buckets: "numeric",
	age_buckets: "elapsed_days"
}, If = [
	["saved_views", "Saved views"],
	["actions", "Actions"],
	["canned_pages", "Canned pages"],
	["record_editors", "Record editors"],
	["row_refresh", "Row refresh"],
	["diagnostics", "SQL debug"],
	["localization", "Localized descriptors"]
];
function Lf(e) {
	return e.path.includes(".") ? e.path : `source.${e.path}`;
}
function Rf(e) {
	return e === "string" ? "text" : e === "naive_datetime" || e === "utc_datetime" ? "datetime" : e;
}
function zf(e, t) {
	let n = String(e).replace(/[^A-Za-z0-9_]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 56) || "c";
	/^[A-Za-z_]/.test(n) || (n = `c_${n}`.slice(0, 56));
	let r = n, i = 1;
	for (; t.has(r);) r = `${n}_${++i}`;
	return t.add(r), r;
}
function Bf(e, t, n = {}) {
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
function Vf(e) {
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
	for (let [t, r] of If) Object.hasOwn(e.services ?? {}, t) || n.push({
		id: `service.${t}`,
		label: r,
		reason: "host service not advertised"
	});
	return n;
}
function Hf(e) {
	Qd(e);
	let t = e.supports, n = new Map(e.collections.map((e) => [e.id, e])), r = e.fields.filter((e) => e.collection === null || t.nested).map((e) => {
		let r = e.aggregates.filter((e) => e !== "bucket_count" && (t.boolean_aggregates || !e.startsWith("true_") && e !== "false_count"));
		if (t.buckets) for (let [t, n] of Object.entries(Ff)) e.buckets.includes(n) && r.push(t);
		let i = {
			id: Lf(e),
			label: gf(e),
			...e.description ? { metadata: { description: e.description } } : {},
			type: Rf(e.type),
			encoding: e.encoding,
			selectable: e.selectable,
			sortable: e.sortable,
			groupable: e.groupable,
			aggregatable: r.length > 0,
			aggregateFunctions: r,
			filterOperators: e.operators.map((e) => jf[e]).filter(Boolean)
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
				collectionLabel: gf(t),
				targetSchema: t.id,
				field: e.path.slice(t.path.length + 1)
			};
		}
		return i;
	}), i = new Map(e.fields.map((e) => [e.path, Lf(e)])), a = (e) => i.get(e) ?? e, o = [];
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
		name: gf({
			id: e.domain.id,
			label: e.label
		}),
		source: gf({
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
			profile: Hd,
			fingerprint: e.domain.fingerprint,
			publication: e.domain.publication,
			revision: e.revision,
			supports: {
				...t,
				export: [...t.export]
			},
			limits: { ...e.limits },
			services: { ...e.services },
			unsupported: Vf(e)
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
function Uf(e, t, n) {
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
function Wf(e, t, n = {}) {
	try {
		return Gf(e, t, n);
	} catch (e) {
		throw e instanceof df ? new ff(e.path, e.message.replace(/^[^:]*: /, ""), "invalid_query") : e;
	}
}
function Gf(e, t, n) {
	lf(e, [
		"schema",
		"domainId",
		"view",
		"state",
		"filters",
		"page",
		"presentation",
		"publication",
		"exportShape"
	], "request"), e.schema !== "selecto.spa.query-request/v1" && Y("request.schema", "unknown SPA request version", "invalid_query"), e.domainId !== t.domain.id && Y("request.domainId", "does not match publication", "invalid_query"), e.publication !== void 0 && (lf(e.publication, ["fingerprint", "publication"], "request.publication"), (e.publication.fingerprint !== t.domain.fingerprint || e.publication.publication !== void 0 && e.publication.publication !== t.domain.publication) && Y("request.publication", "publication changed; reload the domain", "stale_domain_fingerprint")), yf(Hf(t), e);
	let r = t.supports, i = t.limits, a = e.view;
	(![
		"detail",
		"aggregate",
		"graph"
	].includes(a) || !r[a]) && Y("request.view", `the ${a} view is not available on this host`);
	let o = of(e.state, "request.state");
	lf(o, [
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
	let s = new Map(t.fields.map((e) => [Lf(e), e])), c = (e, t) => {
		let n = s.get(e);
		return n || Y(t, `unresolved field ${JSON.stringify(e)}`, "invalid_field"), n;
	}, l = {
		select: [],
		row_format: "arrays"
	}, u = [], d = /* @__PURE__ */ new Set(), f = 0;
	function p(e, t, n) {
		if (e && typeof e == "object" && Object.hasOwn(e, "items")) {
			lf(e, [
				"conjunction",
				"items",
				"id"
			], n), t > i.max_filter_depth && Y(n, `filters nest deeper than ${i.max_filter_depth} groups`, "invalid_query"), (!["and", "or"].includes(e.conjunction ?? "and") || !Array.isArray(e.items)) && Y(n, "invalid filter group", "invalid_query");
			let a = e.items.map((e, r) => p(e, t + 1, `${n}.items.${r}`)).filter(Boolean);
			return a.length ? a.length === 1 ? a[0] : (r.recursive_filters || Y(n, "OR and nested filter groups are not available on this host"), { [(e.conjunction ?? "and") === "or" ? "any" : "all"]: a }) : null;
		}
		lf(e, [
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
		let o = e.groupConfig && !bf(e.groupConfig) ? of(e.groupConfig, `${n}.groupConfig`) : null;
		if (o) return (Object.keys(o).filter((e) => ![
			"groupFormat",
			"alias",
			"format"
		].includes(e)).length || !Nf.has(o.groupFormat)) && Y(`${n}.groupConfig`, "only date group formats can be drilled into on this profile"), ["equals", "is_null"].includes(e.operator) || Y(`${n}.operator`, "a group drilldown compares with equals or is null", "invalid_query"), e.operator === "is_null" ? {
			field: a.path,
			format: o.groupFormat,
			op: "is_null"
		} : (typeof e.value != "string" && Y(`${n}.value`, "a formatted group value is text", "invalid_query"), {
			field: a.path,
			format: o.groupFormat,
			op: "eq",
			value: e.value
		});
		let s = Af[e.operator];
		(!s || !a.operators.includes(s)) && Y(`${n}.operator`, `operator ${e.operator} is not available for ${gf(a)}`), e.valueTo !== void 0 && e.valueTo !== null && e.valueTo !== "" && s !== "between" && Y(`${n}.valueTo`, "only between carries an end value", "invalid_query");
		let l = {
			field: a.path,
			op: s
		};
		if (s === "on") l.value = Zu(e.value, a.type, `${n}.value`);
		else if (s === "between") l.value = Uf(e.value, a, `${n}.value`), l.end = Uf(e.valueTo, a, `${n}.valueTo`);
		else if (s === "in" || s === "not_in") {
			let t = Array.isArray(e.value) ? e.value : typeof e.value == "string" ? e.value.split(",").map((e) => e.trim()).filter(Boolean) : null;
			t?.length || Y(`${n}.value`, "a non-empty list is required", "invalid_query"), t.length > i.max_filter_values && Y(`${n}.value`, `at most ${i.max_filter_values} values`, "invalid_query"), l.value = t.map((e, t) => Uf(e, a, `${n}.value.${t}`));
		} else s === "date_shortcut" ? (a.date_shortcuts.includes(e.value) || Y(`${n}.value`, "unknown date shortcut", "invalid_query"), l.value = e.value) : s !== "is_null" && s !== "not_null" ? l.value = Uf(e.value, a, `${n}.value`) : e.value !== void 0 && e.value !== null && e.value !== "" && Y(`${n}.value`, "null test cannot carry a value", "invalid_query");
		return l;
	}
	let m = p(of(e.filters, "request.filters"), 0, "request.filters");
	if (l.filters = m ? Object.hasOwn(m, "all") ? m.all : [m] : [], o.queryLibrary !== void 0 && !bf(o.queryLibrary)) {
		lf(o.queryLibrary, [
			"view",
			"segments",
			"parameters"
		], "request.state.queryLibrary");
		let e = new Set((t.query_library.segments ?? []).map((e) => e.name)), n = [.../* @__PURE__ */ new Set([...o.queryLibrary.segments ?? [], ...(t.query_library.views ?? []).find((e) => e.name === o.queryLibrary.view)?.segments ?? []])];
		o.queryLibrary.view !== void 0 && !(t.query_library.views ?? []).some((e) => e.name === o.queryLibrary.view) && Y("request.state.queryLibrary.view", "unknown query library view", "invalid_query"), n.forEach((t) => {
			e.has(t) || Y("request.state.queryLibrary.segments", `unknown segment ${JSON.stringify(t)}`, "invalid_query");
		}), n.length && (l.segments = n), o.queryLibrary.parameters !== void 0 && !bf(o.queryLibrary.parameters) && (l.parameters = { ...of(o.queryLibrary.parameters, "request.state.queryLibrary.parameters") });
	}
	e.presentation !== void 0 && (lf(e.presentation, ["timezone", "locale"], "request.presentation"), e.presentation.timezone !== void 0 && (l.timezone = yd(e.presentation.timezone))), lf(e.page, ["number", "size"], "request.page"), (!Number.isSafeInteger(e.page.number) || e.page.number < 1) && Y("request.page.number", "expected a page number of at least 1", "invalid_query"), (!Number.isSafeInteger(e.page.size) || e.page.size < 1) && Y("request.page.size", "expected a page size of at least 1", "invalid_query");
	let h = e.page.size, g = (e.page.number - 1) * e.page.size, _ = l.timezone ?? "UTC", v = (e, t) => {
		e.type === "utc_datetime" && r.timezones === "utc" && _ !== "UTC" && Y(t, "this host converts instants to UTC only");
	}, y = !1, b = !1, x = [], S = [];
	if (a === "detail") {
		o.preventDenormalization === !1 && t.fields.some((e) => e.collection !== null) && Y("request.state.preventDenormalization", "denormalized to-many rows are unavailable; collections are nested"), (!Array.isArray(o.selected) || !o.selected.length || new Set(o.selected).size !== o.selected.length) && Y("request.state.selected", "expected unique non-empty fields", "invalid_query");
		let e = o.selected.map((e) => ({ field: e }));
		if (o.columns !== void 0 && !bf(o.columns)) {
			Array.isArray(o.columns) || Y("request.state.columns", "expected an array", "invalid_query");
			let t = [...new Set(o.columns.map((e) => of(e, "request.state.columns").field))];
			(t.length !== o.selected.length || t.some((e, t) => e !== o.selected[t])) && Y("request.state.columns", "columns must list the selected fields", "invalid_query"), e = o.columns;
		}
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
		for (let n of e) {
			lf(n, [
				"field",
				"alias",
				"format"
			], "request.state.columns");
			let e = c(n.field, "request.state.selected");
			e.collection !== null && !r.nested && Y("request.state.selected", "nested collection columns are not available on this host"), e.selectable || Y("request.state.selected", `${e.label} is not selectable`, "invalid_field");
			let o = typeof n.alias == "string" && n.alias.trim() ? n.alias : gf(e);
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
								label: gf(r),
								type: "nested",
								nestedFields: []
							}
						}
					}, a.set(e.collection, n), l.select.push(n.children), n.column.wire = r.path, u.push(n.column);
				}
				if (n.children.includes(e.path)) continue;
				n.children.push(e.path), n.column.spa.nestedFields.push({
					id: Lf(e),
					key: Lf(e),
					label: o,
					type: Rf(e.type),
					encoding: e.encoding,
					nullable: e.nullable
				});
				continue;
			}
			let s = (i.get(Lf(e)) ?? 0) + 1;
			i.set(Lf(e), s);
			let f = s === 1 && !d.has(e.path) ? e.path : zf(`${e.path}_${s}`, d);
			d.add(f), l.select.push(f === e.path ? e.path : {
				field: e.path,
				alias: f
			});
			let p = {
				id: s === 1 ? Lf(e) : `${Lf(e)}~${s}`,
				label: o,
				type: Rf(e.type),
				encoding: e.encoding
			};
			typeof n.format == "string" && (p.format = n.format), s > 1 && Object.assign(p, {
				field: Lf(e),
				occurrence: s
			}), u.push({
				kind: "field",
				field: e,
				wire: f,
				spa: p
			});
		}
		Array.isArray(o.orderBy) || Y("request.state.orderBy", "expected an array", "invalid_query"), l.order_by = o.orderBy.map((e, t) => {
			lf(e, ["field", "direction"], `request.state.orderBy.${t}`);
			let n = c(e.field, `request.state.orderBy.${t}.field`);
			return n.sortable || Y(`request.state.orderBy.${t}.field`, `${n.label} is not sortable`, "invalid_field"), {
				field: n.path,
				direction: qf(e, `request.state.orderBy.${t}.direction`)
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
				label: typeof a.alias == "string" && a.alias.trim() ? a.alias : gf(n),
				type: Rf(n.type),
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
			let l = zf(`${n.path}_${s}`, d);
			if (Nf.has(s)) return (!r.group_formats || !n.group_formats.includes(s)) && Y(`request.state.groupConfigs.${e}.groupFormat`, `grouping by ${s} is not available for ${gf(n)}`), v(n, `request.state.groupConfigs.${e}`), Object.assign(o, {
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
			let u = Pf[s];
			return u || Y(`request.state.groupConfigs.${e}.groupFormat`, `group format ${s} is not part of remote_query.explorer.v1`), (!r.buckets || !n.buckets.includes(u)) && Y(`request.state.groupConfigs.${e}.groupFormat`, `${s} are not available for ${gf(n)}`), v(n, `request.state.groupConfigs.${e}`), Object.assign(o, {
				type: "text",
				encoding: "string"
			}), delete o.format, {
				entry: {
					field: n.path,
					alias: l,
					buckets: Bf(a.bucketRanges, u, { maxBuckets: i.max_buckets })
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
			lf(n, [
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
			let f = Ff[n.function];
			if (f) {
				(!r.buckets || !t.buckets.includes(f)) && Y(`request.state.aggregates.${e}.function`, `${n.function} are not available for ${gf(t)}`), v(t, `request.state.aggregates.${e}`);
				let s = Bf(n.bucketRanges, f, {
					allowStep: !1,
					maxBuckets: i.max_buckets
				}), c = zf(o, d);
				l.select.push({
					aggregate: "bucket_count",
					field: t.path,
					alias: c,
					buckets: s
				});
				let p = a ? n.alias : gf(t);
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
			(!Mf[p] || !t.aggregates.includes(p)) && Y(`request.state.aggregates.${e}.function`, `${p} is not available for ${gf(t)}`), (p.startsWith("true_") || p === "false_count") && (r.boolean_aggregates || Y(`request.state.aggregates.${e}.function`, "boolean aggregates are not available on this host"));
			let h = zf(o, d), g = {
				aggregate: p,
				field: t.path,
				alias: h
			};
			n.ignoreNulls !== void 0 && n.ignoreNulls !== !1 && ((p !== "sum" || n.ignoreNulls !== !0 && n.ignoreNulls !== "auto") && Y(`request.state.aggregates.${e}.ignoreNulls`, "null handling applies to sums only", "invalid_query"), g.ignore_nulls = "auto"), l.select.push(g);
			let _ = {
				id: o,
				label: a ? n.alias : `${Mf[p]} of ${gf(t)}`,
				type: [
					"count",
					"count_distinct",
					"true_count",
					"false_count"
				].includes(p) ? "integer" : ["avg", "true_percentage"].includes(p) ? "decimal" : Rf(t.type)
			};
			typeof n.format == "string" && (_.format = n.format), u.push({
				kind: "aggregate",
				wire: h,
				spa: _
			});
		}
		l.select.length > i.max_select && Y("request.state", `at most ${i.max_select} result columns`, "invalid_query"), y = a === "aggregate" && o.aggregateGrid === !0, y && (r.grid || Y("request.state.aggregateGrid", "the aggregate grid is not available on this host"), (e.length !== 2 || t.length !== 1 || Ff[t[0].function]) && Y("request.state.aggregateGrid", "the grid needs two groups and one measure", "invalid_query")), b = a === "aggregate" && !y && e.length > 0 && o.rollup !== !1, b && !r.rollup && (b = !1);
		let _ = Array.isArray(o.orderBy) ? o.orderBy : [];
		_.forEach((e, t) => qf(e ?? {}, `request.state.orderBy.${t}.direction`));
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
function Kf(e, t, n = {}) {
	return Wf(e, t, n).query;
}
function qf(e, t) {
	let n = e.direction ?? "asc";
	return n !== "asc" && n !== "desc" && Y(t, "sort direction must be asc or desc", "invalid_query"), n;
}
function Jf(e, t, n) {
	let r = e.map((e) => e[t]).map((e) => typeof e == "number" ? e : typeof e == "string" && e.trim() !== "" ? Number(e) : NaN).filter(Number.isFinite), i = r.filter((e) => e > 0);
	return {
		scale: n === "log" ? "log" : "linear",
		measure: t,
		minimum: r.length ? Math.min(...r) : null,
		maximum: r.length ? Math.max(...r) : null,
		minimumPositive: i.length ? Math.min(...i) : null
	};
}
function Yf(e, t, n) {
	let r = Wf(t, n);
	nf(e, {
		features: n,
		query: r.query
	});
	let i = e.data;
	if (i.columns.length !== r.columns.length) throw new df("response.columns", "result columns differ from the requested selection");
	let a = new Map(n.fields.map((e) => [e.path, e])), o = /* @__PURE__ */ new Map(), s = r.columns.map((e, t) => {
		let n = i.columns[t];
		if (n.id !== e.wire) throw new df(`response.columns.${t}`, "column differs from the requested selection");
		let r = { ...e.spa };
		return e.kind !== "collection" && (!e.bucket && !e.format && (r.type = Rf(n.type)), r.encoding = n.encoding), o.set(n.id, r.id), r;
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
			profile: Hd,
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
				if (!t) throw new df("response.row_meta", "drilldown names an unpublished field");
				return {
					field: Lf(t),
					operator: e.op === "is_null" ? "is_null" : "equals",
					...e.op === "eq" ? { value: e.value } : {},
					...e.format ? { groupConfig: { groupFormat: e.format } } : {}
				};
			})
		}]
	}))), r.grid && t.state.aggregateGridColorize === !0 && (l.gridColor = Jf(c, s[2].id, t.state.aggregateGridColorScale)), l;
}
var Xf = Object.freeze({
	id: Hd,
	accepts({ manifest: e }) {
		return e.profiles.includes("remote_query.explorer.v1") && ["getExplorerFeatures", "queryExplorer"].every((t) => e.routes.some((e) => e.operation_id === t));
	},
	async discover({ client: e, entry: t, manifest: n, canonicalDomain: r, signal: i }) {
		let a = await e.explorerFeatures(n, i, t);
		return {
			profile: Hd,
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
		return Hf(e.features);
	},
	translate(e, t) {
		return Kf(e, t.features);
	},
	run(e, t, n, r) {
		return e.queryExplorer(t.manifest, t.features, n, r);
	},
	toResponse(e, t, n) {
		return Yf(e, t, n.features);
	},
	async export(e, t, n, r, i) {
		let a = Kf(n, t.features, { export: !0 });
		return t.features.supports.export.includes(r) || Y("export", `${r} export is not available on this host`), e.exportExplorer(t.manifest, t.features, a, r, i);
	}
});
function Zf(e = {}) {
	let { profiles: t = [Xf, kf], supersede: n = !1, ...r } = e;
	if (!Array.isArray(t) || !t.length) throw TypeError("At least one canonical profile strategy is required");
	if (![
		!1,
		"domain",
		"adapter"
	].includes(n)) throw TypeError("supersede must be false, \"domain\" or \"adapter\"");
	let i = sd(r), a = Ef(r), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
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
			n !== null && (s.set(n, r), c.get(n)?.abort(new Of()));
			let a = new AbortController(), o = () => a.abort(t.signal.reason);
			t.signal?.aborted ? o() : t.signal?.addEventListener("abort", o, { once: !0 }), n !== null && c.set(n, a);
			try {
				let { strategy: o, context: c, effective: l } = await d(e, a.signal), u = o.translate(l, c), f = await o.run(i, c, u, {
					signal: a.signal,
					requestId: t.requestId
				});
				if (n !== null && s.get(n) !== r) throw new Of();
				if (a.signal.aborted) throw a.signal.reason ?? new Of("request cancelled");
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
function Qf(e, t, n) {
	lf(e, t, n), t.some((t) => !Object.hasOwn(e, t)) && Y(n, "missing required member", "invalid_query");
}
function $f(e) {
	return gd(e), {
		domain_id: e.domain.id,
		fingerprint: e.domain.fingerprint,
		publication: e.domain.publication,
		wire_profile: e.wire_profile,
		feature_profile: e.profile,
		feature_revision: e.revision
	};
}
function ep(e) {
	Qf(e, [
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
	], "intent"), (e.format !== "selecto.root-predicate-ui-intent" || e.format_version !== 1 || e.mode !== "recursive") && Y("intent", "unknown root intent format/version/mode", "invalid_query"), Qf(e.binding, [
		"domain_id",
		"fingerprint",
		"publication",
		"wire_profile",
		"feature_profile",
		"feature_revision"
	], "intent.binding"), Object.values(e.binding).forEach((e) => cd(sf(e, "intent.binding"), "intent.binding", 16384)), (e.binding.wire_profile !== "remote_query.v2" || e.binding.feature_profile !== "canonical_root_predicates.v1") && Y("intent.binding", "unsupported bound profile", "invalid_query"), (!Array.isArray(e.select) || !e.select.length || e.select.length > 100 || new Set(e.select).size !== e.select.length) && Y("intent.select", "unique nonempty selection required", "invalid_query"), e.select.forEach((e) => cd(sf(e, "intent.select"), "intent.select", 16384)), Qf(e.predicate, e.predicate?.kind === "absent" ? ["kind"] : ["kind", "tree"], "intent.predicate"), ["absent", "tree"].includes(e.predicate.kind) || Y("intent.predicate", "unknown predicate kind", "invalid_query");
	let t = 0;
	function n(e, r) {
		of(e, "intent.predicate.tree"), (++t > 20 || r > 4) && Y("intent.predicate.tree", "node/depth bound exceeded", "invalid_query");
		let i = ["and", "or"].filter((t) => Object.hasOwn(e, t));
		if (i.length) {
			i.length !== 1 && Y("intent.predicate.tree", "mixed group kinds", "invalid_query"), Qf(e, i, "intent.predicate.tree"), (!Array.isArray(e[i[0]]) || !e[i[0]].length) && Y("intent.predicate.tree", "empty executable group", "invalid_query"), e[i[0]].forEach((e) => n(e, r + 1));
			return;
		}
		let a = ["is_null", "is_not_null"].includes(e.op);
		Qf(e, a ? ["field", "op"] : [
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
		].includes(e.op) || Y("intent.predicate.tree.op", "unsupported operator"), cd(sf(e.field, "intent.predicate.tree.field"), "intent.predicate.tree.field", 16384), !a && typeof e.value != "string" && typeof e.value != "boolean" && Y("intent.predicate.tree.value", "typed text or boolean required", "invalid_query"), typeof e.value == "string" && cd(e.value, "intent.predicate.tree.value", 16384);
	}
	e.predicate.kind === "tree" && n(e.predicate.tree, 1), (!Array.isArray(e.order_by) || e.order_by.length > 10) && Y("intent.order_by", "order bound exceeded", "invalid_query");
	let r = /* @__PURE__ */ new Set();
	e.order_by.forEach((e) => {
		Qf(e, ["field", "direction"], "intent.order_by"), cd(sf(e.field, "intent.order_by.field"), "intent.order_by.field", 16384), (r.has(e.field) || !["asc", "desc"].includes(e.direction)) && Y("intent.order_by", "duplicate or invalid order", "invalid_query"), r.add(e.field);
	}), cf(e.limit, "intent.limit", 1), cf(e.offset, "intent.offset"), (e.limit > 100 || e.offset > 1e5) && Y("intent", "paging bound exceeded", "invalid_query"), Qf(e.presentation, ["timezone", "locale"], "intent.presentation"), yd(e.presentation.timezone), cd(sf(e.presentation.locale, "intent.presentation.locale"), "intent.presentation.locale", 16384);
	try {
		new Intl.NumberFormat(e.presentation.locale);
	} catch {
		Y("intent.presentation.locale", "unknown locale", "invalid_query");
	}
	return e;
}
function tp(e) {
	let t = e?.features;
	return t || Y("features", "recursive mode unavailable"), gd(t, e.canonical_fields ? e : {
		domain: e.metadata?.domain ?? t.domain,
		manifest: e.manifest,
		canonicalDomain: e.canonicalDomain
	}), t;
}
function np(e, t) {
	ep(e);
	let n = tp(t), r = $f(n);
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
		t.operators.includes(e.op) || Y("intent.predicate.tree.op", "operator unavailable for field"), ["is_null", "is_not_null"].includes(e.op) || _d(e.value, t, "intent.predicate.tree.value", !0);
	}
	return e.predicate.kind === "tree" && o(e.predicate.tree), e;
}
function rp(e, t) {
	np(e, t);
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
	return e.predicate.kind === "tree" && (i.where = r(e.predicate.tree)), vd(i, t.features), i;
}
function ip(e, t) {
	let { value: n, numberTokens: r } = ld(e, {
		tokens: !0,
		maxBytes: 65536
	});
	return Qf(n, [
		"format",
		"format_version",
		"intent"
	], "state"), (n.format !== "selecto.root-predicate-state" || n.format_version !== 1 || r.get("/format_version") !== "1" || r.get("/intent/format_version") !== "1") && Y("state", "unknown/noninteger root state version", "invalid_query"), ep(n.intent), t && np(n.intent, t), n;
}
function ap(e) {
	let t = JSON.stringify(e);
	ip(t);
	let n = encodeURIComponent(t);
	return n.length > 65536 && Y("state", "encoded state exceeds 64KiB", "invalid_query"), n;
}
function op(e, t) {
	(typeof e != "string" || e.length > 65536) && Y("state", "encoded state exceeds 64KiB", "invalid_query");
	let n = e;
	if (!n.trimStart().startsWith("{")) try {
		n = decodeURIComponent(n);
	} catch {
		Y("state", "invalid URI escaping", "invalid_query");
	}
	return ip(n, t);
}
function sp(e, t, n) {
	let r = rp(t, n);
	Cd(e, {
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
function cp(e) {
	return Od(e), {
		domain_id: e.domain.id,
		fingerprint: e.domain.fingerprint,
		publication: e.domain.publication,
		wire_profile: "remote_query.v1",
		feature_profile: "canonical_nested_detail.v1",
		feature_revision: e.revision
	};
}
function lp(e, t, n = 256) {
	return cd(sf(e, t), t, n), /[\r\n]/.test(e) && Y(t, "line breaks unavailable", "invalid_query"), e;
}
function up(e) {
	try {
		Qf(e, [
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
		], "nested.intent"), Object.hasOwn(e, "as_of") && $u(e.as_of);
	} catch (t) {
		throw e && typeof e == "object" && !Array.isArray(e) && [
			"where",
			"child_order_by",
			"formatter"
		].some((t) => Object.hasOwn(e, t)) ? pf(t, "closed-intent-violation") : t;
	}
	(e.format !== "selecto.nested-detail-ui-intent" || e.format_version !== 1 || e.mode !== "nested") && Y("nested.intent", "unknown nested mode/version", "invalid_query"), Qf(e.binding, [
		"domain_id",
		"fingerprint",
		"publication",
		"wire_profile",
		"feature_profile",
		"feature_revision"
	], "nested.intent.binding");
	for (let t of Object.values(e.binding)) lp(t, "nested.intent.binding", 1024);
	(e.binding.wire_profile !== "remote_query.v1" || e.binding.feature_profile !== "canonical_nested_detail.v1") && Y("nested.intent.binding", "unsupported bound profile"), lp(e.collection_id, "nested.intent.collection_id"), (!Array.isArray(e.select) || e.select.length < 2 || e.select.length > 21) && Y("nested.intent.select", "selection bound", "invalid_query");
	let t = /* @__PURE__ */ new Set(), n = 0;
	e.select.forEach((e) => {
		Array.isArray(e) ? (n++, (!e.length || e.length > 20 || new Set(e).size !== e.length) && Y("nested.intent.select", "child selection bound/duplicate", "invalid_query"), e.forEach((e) => lp(e, "nested.intent.child"))) : (lp(e, "nested.intent.select"), t.has(e) && Y("nested.intent.select", "duplicate root ID", "invalid_query"), t.add(e));
	}), (n !== 1 || !t.size || t.size > 20) && Y("nested.intent.select", "one collection and root selection required", "invalid_query"), (!Array.isArray(e.filters) || e.filters.length > 20) && Y("nested.intent.filters", "filter bound", "invalid_query");
	let r = /* @__PURE__ */ new Set();
	e.filters.forEach((e) => {
		let t = ["is_null", "is_not_null"].includes(e?.op);
		Qf(e, t ? [
			"id",
			"field",
			"op"
		] : [
			"id",
			"field",
			"op",
			"value"
		], "nested.intent.filter"), lp(e.id, "nested.intent.filter.id", 128), (/[\u0000-\u001f\u007f]/.test(e.id) || r.has(e.id)) && Y("nested.intent.filter.id", "control/duplicate filter ID", "invalid_query"), r.add(e.id), lp(e.field, "nested.intent.filter.field"), [
			"eq",
			"ne",
			"gt",
			"gte",
			"lt",
			"lte",
			"is_null",
			"is_not_null",
			"on"
		].includes(e.op) || Y("nested.intent.filter.op", "unknown operator"), t || (typeof e.value != "string" && typeof e.value != "boolean" && Y("nested.intent.filter.value", "typed text/boolean required", "invalid_query"), typeof e.value == "string" && cd(e.value, "nested.intent.filter.value", 16384));
	}), (!Array.isArray(e.order_by) || e.order_by.length > 10) && Y("nested.intent.order_by", "order bound", "invalid_query");
	let i = /* @__PURE__ */ new Set();
	return e.order_by.forEach((e) => {
		Qf(e, ["field", "direction"], "nested.intent.order"), lp(e.field, "nested.intent.order.field"), (i.has(e.field) || !["asc", "desc"].includes(e.direction)) && Y("nested.intent.order", "duplicate/direction", "invalid_query"), i.add(e.field);
	}), cf(e.limit, "nested.intent.limit", 1), cf(e.offset, "nested.intent.offset"), (e.limit > 25 || e.offset > 1e5) && Y("nested.intent.page", "page bound", "invalid_query"), ["arrays", "objects"].includes(e.row_format) || Y("nested.intent.row_format", "unknown format", "invalid_query"), Qf(e.presentation, ["timezone", "locale"], "nested.intent.presentation"), (e.presentation.timezone !== "UTC" || e.presentation.locale !== "en-US") && Y("nested.intent.presentation", "first browser presentation is UTC/en-US"), e;
}
function dp(e) {
	let t = cp(e), n = e.collections[0], r = new Map(e.root_fields.map((e) => [e.path, e.id])), i = new Map(n.fields.map((e) => [e.path, e.id]));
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
function fp(e, t, n = {}) {
	try {
		return pp(e, t);
	} catch (e) {
		throw pf(e, n.origin === "state" ? "invalid-nested-state" : "invalid-nested-intent");
	}
}
function pp(e, t) {
	up(e);
	let n = t?.features;
	n || mf("nested.features", "nested detail unavailable", "operation_unsupported", "nested-unavailable");
	try {
		Od(n, t);
	} catch (e) {
		throw pf(e, "nested-unavailable");
	}
	let r = cp(n);
	Object.keys(r).some((t) => e.binding[t] !== r[t]) && mf("nested.intent.binding", "publication/revision changed; retain state", "stale_nested_detail_context", "stale-nested-context");
	let i = n.collections[0], a = new Map(n.root_fields.map((e) => [e.id, e])), o = new Map(i.fields.map((e) => [e.id, e]));
	e.collection_id !== i.id && mf("nested.intent.collection_id", "unpublished collection", "invalid_field", "unpublished-field-id");
	let s = (e, t) => {
		let n = t.get(e);
		return n || mf("nested.intent.field", "unpublished opaque ID", "invalid_field", "unpublished-field-id"), n;
	};
	return e.select.forEach((e) => Array.isArray(e) ? e.forEach((e) => s(e, o)) : s(e, a)), e.order_by.forEach((e) => s(e.field, a)), e.filters.forEach((e) => {
		let t = s(e.field, a);
		t.operators.includes(e.op) || Y("nested.intent.filter.op", "unavailable operator"), e.op === "on" ? Zu(e.value, t.type, "nested.intent.filter.value") : Object.hasOwn(e, "value") && Pd(e.value, t, "nested.intent.filter.value", { author: !0 });
	}), e;
}
function mp(e, t) {
	fp(e, t);
	let n = t.features.collections[0], r = new Map(t.features.root_fields.map((e) => [e.id, e])), i = new Map(n.fields.map((e) => [e.id, e])), a = {
		select: e.select.map((e) => Array.isArray(e) ? e.map((e) => i.get(e).path) : r.get(e).path),
		filters: e.filters.map((e) => ({
			field: r.get(e.field).path,
			op: e.op,
			...Object.hasOwn(e, "value") ? { value: e.op === "on" ? Zu(e.value, r.get(e.field).type) : e.value } : {}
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
	return e.as_of !== void 0 && (a.as_of = e.as_of), Fd(a, t.features), a;
}
function hp(e, t) {
	try {
		let { value: n, numberTokens: r } = ld(e, {
			tokens: !0,
			maxBytes: 65536
		});
		Qf(n, [
			"format",
			"format_version",
			"intent"
		], "nested.state"), (n.format !== "selecto.nested-detail-state" || n.format_version !== 1 || r.get("/format_version") !== "1" || r.get("/intent/format_version") !== "1") && Y("nested.state", "unknown/noninteger version", "invalid_query");
		for (let e of ["limit", "offset"]) /^(?:0|[1-9]\d*)$/.test(r.get(`/intent/${e}`) ?? "") || Y("nested.state", "noninteger page token", "invalid_query");
		return up(n.intent), t && fp(n.intent, t, { origin: "state" }), n;
	} catch (e) {
		throw pf(e, e instanceof df && e.path === "JSON" && e.validationReason === "utf8-byte-limit" ? "state-limit" : "invalid-nested-state");
	}
}
function gp(e) {
	let t = JSON.stringify(e);
	hp(t);
	let n = encodeURIComponent(t);
	return n.length > 65536 && mf("nested.state", "encoded state exceeds64KiB", "invalid_query", "state-limit"), n;
}
function _p(e, t) {
	typeof e != "string" && mf("nested.state", "state exceeds64KiB", "invalid_query", "invalid-nested-state"), e.length > 65536 && mf("nested.state", "state exceeds64KiB", "invalid_query", "state-limit");
	let n = e;
	if (!n.trimStart().startsWith("{")) try {
		n = decodeURIComponent(n);
	} catch {
		mf("nested.state", "invalid URI layer", "invalid_query", "invalid-nested-state");
	}
	return hp(n, t);
}
function vp(e, t) {
	sf(e, "nested.console.path"), e.includes("#") && Y("nested.console.path", "fragment reserved for nested handoff"), uf(e.split("?")[0]);
	let n = new URLSearchParams();
	return n.set("nested_request", gp(t)), `${e}#${n}`;
}
function yp(e, t, n, r = {}) {
	let i = mp(t, n), a = n.features;
	Vd(e, {
		query: i,
		features: a,
		context: Ad(a),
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
			nestedContext: Ad(a),
			completeChildren: !0
		} }
	};
}
//#endregion
//#region src/api/validation.ts
var bp = class extends Error {
	issues;
	constructor(e) {
		super(e.map((e) => e.message).join("; ")), this.name = "SelectoProtocolError", this.issues = e;
	}
};
function xp(e, t) {
	let n = [];
	try {
		yf(e, t);
	} catch (e) {
		n.push(X("unsupported_protocol", "request", e instanceof Error ? e.message : String(e)));
	}
	t.state.aggregateGrid && (!e.capabilities.includes("aggregate_grid") || t.view !== "aggregate" || t.state.groupBy.length !== 2 || t.state.aggregates.length !== 1 || t.state.rollup !== !1) && n.push(X("invalid_grid_shape", "state.aggregateGrid", "Grid requires host support, two groups, one measure and rollup disabled."));
	let r = new Set(e.fields.map((e) => e.id));
	t.schema !== Dl.queryRequest && n.push(X("unsupported_protocol", "schema", `Expected query schema '${Dl.queryRequest}', got '${t.schema}'.`)), t.domainId !== e.id && n.push(X("domain_mismatch", "domainId", `Expected domain '${e.id}', got '${t.domainId}'.`)), e.views.some((e) => e.id === t.view) || n.push(X("unknown_view", "view", `Unknown view '${t.view}'.`)), t.state.selected.forEach((t, i) => {
		if (!r.has(t)) {
			n.push(X("unknown_field", `state.selected.${i}`, `Unknown selected field '${t}'.`));
			return;
		}
		Pp(e, t)?.selectable === !1 && n.push(X("field_not_selectable", `state.selected.${i}`, `Field '${t}' is not selectable.`));
	}), Dp(e, t.state.fieldConfigs, new Set(t.state.selected), "state.fieldConfigs", n, !1), t.state.orderBy.forEach((t, r) => {
		wp(e, t, `state.orderBy.${r}`, n);
	});
	let i = /* @__PURE__ */ new Set();
	t.state.groupBy.forEach((t, r) => {
		let a = Np(e, t, `state.groupBy.${r}`, n, "field_not_groupable", "groupable");
		if (a?.dimension) {
			let e = `${a.dimension.keyField}\u0000${a.dimension.displayField}`;
			i.has(e) && n.push(X("duplicate_dimension_group", `state.groupBy.${r}`, `Dimension '${a.dimension.label ?? a.label}' can only be grouped once.`)), i.add(e);
		}
	}), Dp(e, t.state.groupConfigs, new Set(t.state.groupBy), "state.groupConfigs", n, !0), t.state.aggregates.forEach((t, r) => {
		Tp(e, t, `state.aggregates.${r}`, n);
	}), Bp(e, t, n), Wp(e, t, n), Gp(t, n);
	let a = t.state.rowClickAction, o = /* @__PURE__ */ new Set([
		"",
		"__default_modal__",
		...(e.detailActions ?? []).map((e) => e.id),
		...(e.rowActions ?? []).map((e) => e.id)
	]);
	return a !== void 0 && !o.has(a) && n.push(X("unknown_row_click_action", "state.rowClickAction", `Unknown row click action '${a}'.`)), Sp(e, t, n), jp(e, t.filters, "filters", n), (!Number.isInteger(t.page.number) || t.page.number < 1) && n.push(X("invalid_page", "page.number", "Page number must be a positive integer.")), (!Number.isInteger(t.page.size) || t.page.size < 1 || t.page.size > 500) && n.push(X("invalid_page", "page.size", "Page size must be between 1 and 500.")), n;
}
function Sp(e, t, n) {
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
function Cp(e, t) {
	let n = xp(e, t);
	if (n.length > 0) throw new bp(n);
}
function wp(e, t, n, r) {
	Np(e, t.field, `${n}.field`, r, "field_not_sortable", "sortable"), t.direction !== "asc" && t.direction !== "desc" && r.push(X("invalid_sort_direction", `${n}.direction`, "Sort direction must be 'asc' or 'desc'."));
}
function Tp(e, t, n, r) {
	let i = Np(e, t.field, `${n}.field`, r, "field_not_aggregatable", "aggregatable");
	i && ((i.aggregateFunctions ?? ["count"]).includes(t.function) || r.push(X("unsupported_aggregate_function", `${n}.function`, `Field '${t.field}' does not support '${t.function}'.`)), t.format && Ap([
		"count",
		"count_distinct",
		"true_count",
		"false_count",
		"buckets",
		"age_buckets"
	].includes(t.function) ? "integer" : t.function === "avg" || t.function === "true_percentage" ? "decimal" : i.type, t.format, `${n}.format`, r), t.ignoreNulls !== void 0 && t.ignoreNulls !== !0 && t.ignoreNulls !== !1 && t.ignoreNulls !== "auto" && r.push(X("unsupported_aggregate_option", `${n}.ignoreNulls`, "NULL handling must be true, false, or \"auto\".")), t.ignoreNulls !== void 0 && t.function !== "sum" && r.push(X("unsupported_aggregate_option", `${n}.ignoreNulls`, "NULL handling can only be configured for SUM measures.")), ["buckets", "age_buckets"].includes(t.function) ? Ep(t.bucketRanges) || r.push(X("unsupported_aggregate_option", `${n}.bucketRanges`, "Bucket measures require explicit ranges such as '0-10, 11-25, 26+'.")) : t.bucketRanges !== void 0 && r.push(X("unsupported_aggregate_option", `${n}.bucketRanges`, "Bucket ranges can only be configured for bucket measures.")));
}
function Ep(e) {
	return e?.trim() ? e.split(",").every((e) => {
		let t = e.trim();
		if (/^\d+$/.test(t) || /^\d+\+$/.test(t) || /^-\d+$/.test(t)) return !0;
		let n = /^(\d+)-(\d+)$/.exec(t);
		return n !== null && Number(n[1]) <= Number(n[2]);
	}) : !1;
}
function Dp(e, t, n, r, i, a) {
	Object.entries(t ?? {}).forEach(([t, o]) => {
		let s = Pp(e, t);
		if (!s || !n.has(t)) {
			if (!a) return;
			i.push(X("inactive_field_configuration", `${r}.${t}`, `Configuration references inactive field '${t}'.`));
			return;
		}
		o.format && Ap(s.type, o.format, `${r}.${t}.format`, i), a ? Op(s, o, `${r}.${t}`, i) : (o.groupFormat || o.bucketRanges || o.prefixLength || o.excludeArticles) && i.push(X("invalid_group_configuration", `${r}.${t}`, "Grouping options are only valid for active group fields."));
	});
}
function Op(e, t, n, r) {
	let i = t.groupFormat;
	if (!i) return;
	if (e.dimension) {
		r.push(X("unsupported_group_format", `${n}.groupFormat`, `Dimension '${e.dimension.label ?? e.label}' uses its governed display field and cannot be reformatted.`));
		return;
	}
	let a = e.type;
	if (!Fl(e).some((e) => e.value === i)) {
		r.push(X("unsupported_group_format", `${n}.groupFormat`, `Group format '${i}' is not supported for '${a}' values.`));
		return;
	}
	let o = [
		"buckets",
		"age_buckets",
		"custom_buckets",
		"year_buckets"
	].includes(i);
	o && !kp(t.bucketRanges, i === "custom_buckets", i === "buckets" || i === "year_buckets") && r.push(X("invalid_group_configuration", `${n}.bucketRanges`, "Enter comma-separated ranges such as 0-10, 11+, -5, or */10.")), !o && t.bucketRanges !== void 0 && r.push(X("invalid_group_configuration", `${n}.bucketRanges`, "Bucket ranges require a bucket group format.")), i === "text_prefix" ? t.prefixLength !== void 0 && (!Number.isInteger(t.prefixLength) || t.prefixLength < 1 || t.prefixLength > 10) && r.push(X("invalid_group_configuration", `${n}.prefixLength`, "Prefix length must be an integer from 1 to 10.")) : (t.prefixLength !== void 0 || t.excludeArticles !== void 0) && r.push(X("invalid_group_configuration", n, "Prefix options require the Text prefix group format."));
}
function kp(e, t, n) {
	return e?.trim() ? n && /^\s*\*\/[1-9]\d*\s*$/.test(e) ? !0 : e.split(",").every((e) => {
		let n = e.trim();
		return /^\d+$/.test(n) || /^\d+-\d+$/.test(n) || /^\d+\+$/.test(n) || /^-\d+$/.test(n) ? !0 : t && /^(today|yesterday|tomorrow)$/i.test(n);
	}) : !1;
}
function Ap(e, t, n, r) {
	Nl(e).some((e) => e.value === t) || r.push(X("unsupported_display_format", n, `Display format '${t}' is not supported for '${e}' values.`));
}
function jp(e, t, n, r) {
	t.conjunction !== "and" && t.conjunction !== "or" && r.push(X("invalid_filter_conjunction", `${n}.conjunction`, "Filter conjunction must be 'and' or 'or'.")), t.items.forEach((t, i) => {
		let a = `${n}.items.${i}`;
		if (Fp(t)) {
			jp(e, t, a, r);
			return;
		}
		Mp(e, t, a, r);
	});
}
function Mp(e, t, n, r) {
	let i = Pp(e, t.field);
	if (!i) {
		r.push(X("unknown_field", `${n}.field`, `Unknown filter field '${t.field}'.`));
		return;
	}
	if ((i.filterOperators ?? []).includes(t.operator) || r.push(X("unsupported_filter_operator", `${n}.operator`, `Field '${t.field}' does not support '${t.operator}'.`)), t.groupConfig && Op(i, t.groupConfig, `${n}.groupConfig`, r), t.operator === "on") try {
		Zu(t.value, i.type);
	} catch (e) {
		r.push(X("invalid_filter_value", `${n}.value`, e instanceof Error ? e.message : String(e)));
	}
	if ((t.operator === "in" || t.operator === "not_in") && !t.groupConfig) {
		let e = Array.isArray(t.value) ? t.value : [t.value];
		(e.length < 1 || e.length > 1e3 || e.some((e) => !zp(e))) && r.push(X("invalid_filter_value", `${n}.value`, "Choose between 1 and 1000 values."));
	}
	if (i.choices && i.choices.length > 0 && !t.groupConfig && Ip.has(t.operator)) {
		let e = new Set(i.choices.map((e) => Rp(e.value))), a = Array.isArray(t.value) ? t.value : [t.value];
		(t.operator !== "equals" && t.operator !== "not_equals" || t.value !== "" && t.value !== null && t.value !== void 0) && a.some((t) => !e.has(Rp(t))) && r.push(X("invalid_filter_choice", `${n}.value`, `Choose an available value for '${i.label}'.`));
	}
	let a = new Set(Al(i).flatMap((e) => e.choices.map((e) => e.value)));
	t.operator === "date_shortcut" && (typeof t.value != "string" || !a.has(t.value)) && r.push(X("invalid_date_shortcut", `${n}.value`, `Date shortcut '${String(t.value ?? "")}' is not available.`));
}
function Np(e, t, n, r, i, a) {
	let o = Pp(e, t);
	return o ? (o[a] || r.push(X(i, n, `Field '${t}' is not ${a}.`)), o) : (r.push(X("unknown_field", n, `Unknown field '${t}'.`)), null);
}
function Pp(e, t) {
	return e.fields.find((e) => e.id === t);
}
function Fp(e) {
	return "conjunction" in e;
}
function X(e, t, n) {
	return {
		code: e,
		path: t,
		message: n
	};
}
var Ip = /* @__PURE__ */ new Set([
	"equals",
	"not_equals",
	"in",
	"not_in"
]), Lp = /* @__PURE__ */ new Set([
	...Cl.map((e) => e.value),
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
function Rp(e) {
	return typeof e == "string" ? e : JSON.stringify(e ?? null);
}
function zp(e) {
	return typeof e == "string" ? e.length > 0 : typeof e == "number" && Number.isFinite(e) || typeof e == "boolean";
}
function Bp(e, t, n) {
	let r = t.state.columns;
	if (r === void 0) return;
	if (!Array.isArray(r) || r.length < 1 || r.length > 200) {
		n.push(X("invalid_columns", "state.columns", "Detail columns must list 1 to 200 entries."));
		return;
	}
	let i = [], a = /* @__PURE__ */ new Map();
	r.forEach((t, r) => {
		let o = `state.columns.${r}`, s = Pp(e, t.field);
		s ? s.selectable === !1 && n.push(X("field_not_selectable", `${o}.field`, `Field '${t.field}' is not selectable.`)) : n.push(X("unknown_field", `${o}.field`, `Unknown column field '${t.field}'.`)), i.includes(t.field) || i.push(t.field), a.set(t.field, (a.get(t.field) ?? 0) + 1), s?.relationship?.cardinality === "many" && (a.get(t.field) ?? 0) > 1 && n.push(X("unsupported_repeated_column", o, `To-many field '${t.field}' can appear only once.`)), t.alias !== void 0 && (t.alias.length > 80 || /[\u0000-\u001f\u007f]/u.test(t.alias)) && n.push(X("invalid_column_alias", `${o}.alias`, "Column labels are limited to 80 printable characters.")), t.format !== void 0 && !Lp.has(t.format) && n.push(X("unsupported_column_format", `${o}.format`, `Display format '${t.format}' is not supported.`));
	}), i.join("\0") !== t.state.selected.join("\0") && n.push(X("columns_mismatch", "state.columns", "Distinct column fields must equal the selected fields in order."));
}
var Vp = /^[a-z][a-z0-9_]{0,63}$/u, Hp = /^[a-z][a-z0-9_]{0,31}$/u, Up = /^#[0-9a-f]{6}$/iu;
function Wp(e, t, n) {
	let r = t.state.graph;
	if (!r) return;
	r.seriesGroup !== void 0 && !t.state.groupBy.includes(r.seriesGroup) && n.push(X("invalid_series_group", "state.graph.seriesGroup", "The series group must be one of the selected groups."));
	let i = r.measures ?? [];
	i.length > Math.min(12, t.state.aggregates.length) && n.push(X("invalid_graph_series", "state.graph.measures", "Graph series options must align with at most 12 measures."));
	let a = /* @__PURE__ */ new Set();
	i.forEach((r, i) => {
		let o = `state.graph.measures.${i}`;
		if (r.seriesId !== void 0 && (Vp.test(r.seriesId) ? a.has(r.seriesId) && n.push(X("duplicate_series_id", `${o}.seriesId`, `Duplicate series id '${r.seriesId}'.`)) : n.push(X("invalid_series_id", `${o}.seriesId`, "Series ids use lowercase letters, digits, and underscores.")), a.add(r.seriesId)), r.chartType !== void 0 && ![
			"auto",
			"bar",
			"line",
			"area",
			"tail"
		].includes(r.chartType) && n.push(X("unsupported_series_chart_type", `${o}.chartType`, "Series style must be auto, bar, line, area, or tail.")), r.axis !== void 0 && ![
			"auto",
			"left",
			"right"
		].includes(r.axis) && n.push(X("unsupported_series_axis", `${o}.axis`, "Series axis must be auto, left, or right.")), r.stack !== void 0 && r.stack !== "" && !Hp.test(r.stack) && n.push(X("invalid_series_stack", `${o}.stack`, "Stack groups use lowercase letters, digits, and underscores.")), r.color !== void 0 && r.color !== "" && !Up.test(r.color) && n.push(X("invalid_series_color", `${o}.color`, "Series colors must be #RRGGBB.")), r.transform) {
			let a = t.state.aggregates[i];
			(a ? Pp(e, a.field)?.graphTransforms?.[a.function] ?? [] : []).includes(r.transform.type) || n.push(X("unsupported_transform", `${o}.transform.type`, `Transform '${r.transform.type}' is not available for this measure.`));
			let { window: s, alpha: c } = r.transform;
			(s !== void 0 && (!Number.isInteger(s) || s < 2 || s > 365) || c !== void 0 && (!(c > 0) || c > 1)) && n.push(X("invalid_transform_parameters", `${o}.transform`, "Window must be 2-365 and alpha in (0, 1]."));
		}
	});
}
function Gp(e, t) {
	let { aggregateGridColorize: n, aggregateGridColorScale: r, aggregateGrid: i } = e.state;
	n && !i && t.push(X("invalid_grid_colorize", "state.aggregateGridColorize", "Colorize requires the aggregate grid.")), r !== void 0 && r !== "linear" && r !== "log" && t.push(X("unsupported_grid_color_scale", "state.aggregateGridColorScale", "Color scale must be linear or log."));
}
//#endregion
//#region src/lib/columnOccurrences.ts
function Kp(e, t = !0) {
	return t && e.columns && e.columns.length > 0 ? e.columns.map((e) => ({ ...e })) : e.selected.map((t) => Zp({
		field: t,
		alias: e.fieldConfigs?.[t]?.alias,
		format: e.fieldConfigs?.[t]?.format
	}));
}
function qp(e, t = {}) {
	let n = [], r = {}, i = !1;
	return e.forEach((e) => {
		if (n.includes(e.field)) {
			i = !0;
			return;
		}
		n.push(e.field);
		let a = {
			...Qp(t[e.field]),
			...e.alias ? { alias: e.alias } : {},
			...e.format ? { format: e.format } : {}
		};
		Object.keys(a).length > 0 && (r[e.field] = a);
	}), {
		selected: n,
		fieldConfigs: r,
		...i ? { columns: e.map(Zp) } : {}
	};
}
function Jp(e, t) {
	let n = e[t].field, r = e.slice(0, t + 1).filter((e) => e.field === n).length;
	return r === 1 ? n : `${n}~${r}`;
}
function Yp(e) {
	return Object.fromEntries(e.flatMap((t, n) => {
		let { field: r, ...i } = Zp(t);
		return Object.keys(i).length > 0 ? [[Jp(e, n), i]] : [];
	}));
}
function Xp(e, t, n) {
	return t.map((t, r) => t === null || e[t] === void 0 ? n(r) : e[t]);
}
function Zp(e) {
	return {
		field: e.field,
		...e.alias ? { alias: e.alias } : {},
		...e.format ? { format: e.format } : {}
	};
}
function Qp(e) {
	if (!e) return {};
	let { alias: t, format: n, ...r } = e;
	return r;
}
var $p = "Add a column again to show it twice with its own label and format.", em = "Each column can be added once; this host does not support repeated columns.", tm = "Already set; this host does not support adding it again";
function nm(e, t) {
	if (t || e.columns === void 0) return e;
	let { columns: n, ...r } = e;
	return r;
}
//#endregion
//#region src/lib/filterChoices.ts
var rm = /* @__PURE__ */ new Set([
	"equals",
	"not_equals",
	"in",
	"not_in"
]);
function im(e) {
	return e === "in" || e === "not_in";
}
function am(e, t) {
	return (e?.choices?.length ?? 0) > 0 && rm.has(t.operator) && !t.groupConfig;
}
function om(e, t) {
	let n = new Set(lm(t).map(Rp)), r = /* @__PURE__ */ new Set(), i = (e.choices ?? []).map((e) => {
		let t = Rp(e.value);
		return r.add(t), {
			key: t,
			label: e.label,
			selected: n.has(t),
			unavailable: !1
		};
	});
	return lm(t).forEach((e) => {
		let t = Rp(e);
		r.has(t) || i.push({
			key: t,
			label: "Unavailable option",
			selected: !0,
			unavailable: !0
		});
	}), i;
}
function sm(e, t, n) {
	let r = new Map((e.choices ?? []).map((e) => [Rp(e.value), e.value])), i = new Map(lm(n).map((e) => [Rp(e), e]));
	return t.filter((e) => e !== "").map((e) => r.has(e) ? r.get(e) : i.get(e) ?? e);
}
function cm(e, t) {
	return e?.choices?.find((e) => Rp(e.value) === Rp(t))?.label ?? String(t ?? "");
}
function lm(e) {
	return Array.isArray(e) ? e : e == null || e === "" ? [] : [e];
}
function um(e) {
	return (e.choices?.length ?? 0) > 0 ? "choice" : /date|time/iu.test(e.type) ? "date" : e.type === "integer" || e.type === "decimal" || e.type === "float" ? "number" : e.type === "boolean" ? "boolean" : "text";
}
var dm = new Map(Ol.flatMap((e) => e.choices.map((e) => [e.value, e.label])));
function fm(e) {
	let t = String(e ?? "");
	return dm.get(t) ?? t;
}
var pm = {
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
function mm(e, t) {
	let n = t.operator ?? "equals";
	if (n === "is_null") return "Empty";
	if (n === "is_not_null") return "Not empty";
	if (n === "date_shortcut") return fm(t.value);
	if (n === "between") {
		let e = hm(t.value), n = hm(t.valueTo);
		return !e && !n ? "Any" : n ? e ? `${e} – ${n}` : `until ${n}` : `from ${e}`;
	}
	let r = gm(t.value);
	if (r.length === 0) return "Any";
	let i;
	if ((e?.choices?.length ?? 0) > 0) {
		let t = r.map((t) => cm(e, t));
		i = t.length > 2 ? `${t.slice(0, 2).join(", ")} +${t.length - 2}` : t.join(", ");
	} else i = r.map(hm).join(", ");
	return (pm[n] ?? "") + i;
}
function hm(e) {
	return e == null ? "" : typeof e == "boolean" ? e ? "True" : "False" : String(e);
}
function gm(e) {
	return e == null ? [] : (Array.isArray(e) ? e : typeof e == "string" ? e.split(",").map((e) => e.trim()) : [e]).filter((e) => e != null && String(e) !== "");
}
function _m(e) {
	return "field" in e;
}
function vm(e) {
	return e.conjunction !== "and" && e.items.length > 1 ? [] : e.items.flatMap((e) => _m(e) ? [e] : vm(e));
}
function ym(e) {
	return e.promoted === !0 && !e.groupConfig;
}
function bm(e) {
	let t = /* @__PURE__ */ new Set();
	return vm(e).filter((e) => !ym(e) || t.has(e.field) ? !1 : (t.add(e.field), !0));
}
function xm(e, t) {
	let n = new Map(e.fields.map((e) => [e.id, e]));
	return bm(t).flatMap((e) => {
		let t = n.get(e.field);
		return t ? [{
			field: e.field,
			label: t.label,
			type: t.type,
			kind: um(t),
			rule: e,
			summary: mm(t, e)
		}] : [];
	});
}
function Sm(e, t) {
	let n = /* @__PURE__ */ new Map();
	return t.forEach((t) => {
		xm(e, t.filters).forEach((e) => {
			let r = n.get(e.field);
			r ? r.viewIds.push(t.id) : n.set(e.field, {
				...e,
				viewIds: [t.id]
			});
		});
	}), [...n.values()];
}
function Cm(e, t) {
	let n = new Set(bm(e).filter((e) => Object.prototype.hasOwnProperty.call(t, e.field)));
	if (n.size === 0) return e;
	let r = (e) => ({
		...e,
		items: e.items.map((e) => {
			if (!_m(e)) return r(e);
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
function wm(e) {
	return {
		operator: e.operator,
		...e.value === void 0 ? {} : { value: e.value },
		...e.valueTo === void 0 ? {} : { valueTo: e.valueTo }
	};
}
function Tm(e, t = {}, n = {}) {
	let r = e.view === "graph" ? n.graphLimit ?? 30 : n.rowLimit ?? 5;
	return {
		schema: Dl.queryRequest,
		domainId: e.domainId,
		view: e.view,
		state: Eu(e.state),
		filters: Cm(e.filters, t),
		page: {
			number: 1,
			size: r
		},
		...n.presentation ? { presentation: n.presentation } : {}
	};
}
function Em(e) {
	let t = e.state;
	if (e.view === "detail") return {
		...t.fieldConfigs ?? {},
		...Yp(Kp(t))
	};
	let n = { ...t.groupConfigs ?? {} };
	return t.aggregates.forEach((e) => {
		n[e.alias || `${e.function}:${e.field}`] = {
			...e.alias ? { alias: e.alias } : {},
			...e.format ? { format: e.format } : {}
		};
	}), n;
}
function Dm(e) {
	return e.scope ?? (e.readonly ? "client" : "user");
}
function Om(e) {
	return e.readonly === !0 || Dm(e) !== "user";
}
function km(e) {
	let t = Dm(e);
	return t === "priv" ? "Privilege" : t === "client" ? "Client" : "Personal";
}
function Am(e, t) {
	if (t) {
		let n = new Map(e.map((e) => [e.id, e]));
		return t.flatMap((e) => n.get(e) ?? []);
	}
	return [...e].sort((e, t) => (e.folder ?? "").localeCompare(t.folder ?? "") || e.name.localeCompare(t.name));
}
//#endregion
//#region node_modules/lucide-vue-next/dist/esm/shared/src/utils.js
var jm = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Mm = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), Nm = (e) => {
	let t = Mm(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, Pm = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), Fm = (e) => e === "", Im = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, Lm = ({ name: e, iconNode: t, absoluteStrokeWidth: n, "absolute-stroke-width": r, strokeWidth: i, "stroke-width": a, size: o = Im.width, color: s = Im.stroke, ...c }, { slots: l }) => Ka("svg", {
	...Im,
	...c,
	width: o,
	height: o,
	stroke: s,
	"stroke-width": Fm(n) || Fm(r) || n === !0 || r === !0 ? Number(i || a || Im["stroke-width"]) * 24 / Number(o) : i || a || Im["stroke-width"],
	class: Pm("lucide", c.class, ...e ? [`lucide-${jm(Nm(e))}-icon`, `lucide-${jm(e)}`] : ["lucide-icon"])
}, [...t.map((e) => Ka(...e)), ...l.default ? [l.default()] : []]), Rm = (e, t) => (n, { slots: r, attrs: i }) => Ka(Lm, {
	...i,
	...n,
	iconNode: t,
	name: e
}, r), zm = Rm("arrow-down", [["path", {
	d: "M12 5v14",
	key: "s699le"
}], ["path", {
	d: "m19 12-7 7-7-7",
	key: "1idqje"
}]]), Bm = Rm("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]), Vm = Rm("chart-column", [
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
]), Hm = Rm("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]), Um = Rm("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]), Wm = Rm("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]), Gm = Rm("download", [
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
]), Km = Rm("external-link", [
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
]), qm = Rm("folder-plus", [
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
]), Jm = Rm("grip-vertical", [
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
]), Ym = Rm("list-tree", [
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
]), Xm = Rm("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]), Zm = Rm("map", [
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
]), Qm = Rm("pin-off", [
	["path", {
		d: "M12 17v5",
		key: "bb1du9"
	}],
	["path", {
		d: "M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89",
		key: "znwnzq"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}],
	["path", {
		d: "M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11",
		key: "c9qhm2"
	}]
]), $m = Rm("pin", [["path", {
	d: "M12 17v5",
	key: "bb1du9"
}], ["path", {
	d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
	key: "1nkz8b"
}]]), eh = Rm("play", [["path", {
	d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
	key: "10ikf1"
}]]), th = Rm("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]), nh = Rm("rows-3", [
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
]), rh = Rm("shield-check", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]), ih = Rm("sliders-horizontal", [
	["path", {
		d: "M10 5H3",
		key: "1qgfaw"
	}],
	["path", {
		d: "M12 19H3",
		key: "yhmn1j"
	}],
	["path", {
		d: "M14 3v4",
		key: "1sua03"
	}],
	["path", {
		d: "M16 17v4",
		key: "1q0r14"
	}],
	["path", {
		d: "M21 12h-9",
		key: "1o4lsq"
	}],
	["path", {
		d: "M21 19h-5",
		key: "1rlt1p"
	}],
	["path", {
		d: "M21 5h-7",
		key: "1oszz2"
	}],
	["path", {
		d: "M8 10v4",
		key: "tgpxqk"
	}],
	["path", {
		d: "M8 12H3",
		key: "a7s4jb"
	}]
]), ah = Rm("trash-2", [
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
]), oh = Rm("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]), sh = /* @__PURE__ */ cr({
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
}), ch = /* @__PURE__ */ new Map(), lh = /* @__PURE__ */ new Map(), uh = /* @__PURE__ */ Zt(0);
function dh(e, t) {
	if (!e || typeof t != "function") throw TypeError("Selecto cell renderer requires a non-empty name and a renderer function.");
	ch.set(e, t), uh.value += 1;
}
function fh(e) {
	let t = ch.delete(e);
	return t && (uh.value += 1), t;
}
function ph(e, t) {
	if (!e || typeof t != "function") throw TypeError("Selecto filter renderer requires a non-empty name and a renderer function.");
	lh.set(e, t), uh.value += 1;
}
function mh(e) {
	let t = lh.delete(e);
	return t && (uh.value += 1), t;
}
function hh(e) {
	if (uh.value, ch.size !== 0) return e.htmlFormat && ch.has(e.htmlFormat) ? ch.get(e.htmlFormat) : e.format && ch.has(e.format) ? ch.get(e.format) : ch.get(e.id);
}
function gh(e, t) {
	if (uh.value, lh.size === 0) return;
	let n = e?.metadata && typeof e.metadata.renderer == "string" ? e.metadata.renderer : void 0;
	return n && lh.has(n) ? lh.get(n) : lh.get(t);
}
function _h() {
	(ch.size !== 0 || lh.size !== 0) && (ch.clear(), lh.clear(), uh.value += 1);
}
function vh(e) {
	let t = e.replace(/^field:/u, ""), n = t.indexOf(".");
	if (n <= 0) return "";
	let r = t.slice(0, n);
	return r === "source" ? "" : r;
}
function yh(e, t = "Main record") {
	let n = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		let r = vh(e.sectionFieldId), i = n.get(r);
		i || (i = {
			key: r,
			label: r === "" ? t : bh(r, e.field),
			items: []
		}, n.set(r, i)), i.items.push(e);
	}), [...n.values()].sort((e, t) => e.key === "" ? -1 : t.key === "" ? 1 : e.label.localeCompare(t.label, void 0, { sensitivity: "base" }));
}
function bh(e, t) {
	let n = t?.relationship;
	return n?.collectionLabel && n.path[0] === e ? n.collectionLabel : xh(e);
}
function xh(e) {
	return e.replace(/([a-z])([A-Z])/gu, "$1 $2").replace(/[_-]+/gu, " ").trim().replace(/\b\p{L}/gu, (e) => e.toLocaleUpperCase());
}
function Sh(e, t) {
	if (!t) return e;
	let n = e.toLocaleLowerCase(), r = t.toLocaleLowerCase();
	if (!n.startsWith(r)) return e;
	let i = e.slice(t.length).replace(/^\s*[-:·]?\s*/u, "");
	return i.length > 0 && i !== e ? i : e;
}
function Ch(e) {
	let t = 2166136261;
	for (let n of e) t = Math.imul(t ^ n.charCodeAt(0), 16777619);
	return t ^= t >>> 16, (t >>> 0) % 8;
}
function wh(e, t) {
	return t ? ["selecto-is-picked", `selecto-pick-tone-${Ch(e)}`] : [];
}
//#endregion
//#region src/components/FilterRuleEditor.vue?vue&type=script&setup=true&lang.ts
var Th = { class: "selecto-filter-card__header" }, Eh = ["aria-label"], Dh = { class: "selecto-filter-card__controls" }, Oh = { key: 0 }, kh = ["value"], Ah = ["value"], jh = ["value", "aria-label"], Mh = ["value"], Nh = {
	key: 1,
	class: "selecto-filter-card__value-wide"
}, Ph = {
	key: 2,
	class: "selecto-filter-card__no-value"
}, Fh = {
	key: 3,
	class: "selecto-filter-card__value-wide"
}, Ih = ["value", "aria-label"], Lh = ["label"], Rh = ["value"], zh = {
	key: 4,
	class: "selecto-filter-card__value-wide"
}, Bh = [
	"multiple",
	"size",
	"aria-label"
], Vh = ["selected"], Hh = ["value", "selected"], Uh = {
	key: 5,
	class: "selecto-filter-card__value-wide"
}, Wh = ["value", "aria-label"], Gh = {
	key: 6,
	class: "selecto-filter-card__range"
}, Kh = [
	"value",
	"type",
	"aria-label"
], qh = [
	"value",
	"type",
	"aria-label"
], Jh = {
	key: 7,
	class: "selecto-filter-card__value-wide"
}, Yh = [
	"value",
	"type",
	"placeholder",
	"aria-label"
], Xh = {
	key: 8,
	class: "selecto-filter-card__promotion"
}, Zh = ["checked", "aria-label"], Qh = /* @__PURE__ */ cr({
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
		let n = e, r = t, i = K(() => n.fields.find((e) => e.id === n.modelValue.field)), a = K(() => gh(i.value, n.modelValue.field)), o = K(() => i.value?.filterOperators ?? ["equals"]), s = K(() => {
			if (n.modelValue.operator === "on" || im(n.modelValue.operator)) return "text";
			let e = i.value?.type;
			return i.value?.encoding === "decimal-string" ? "text" : e === "date" ? "date" : e === "datetime" ? "datetime-local" : e === "time" ? "time" : e === "integer" || e === "decimal" || e === "float" ? "number" : "text";
		});
		function c(e) {
			let t = b(e), i = n.fields.find((e) => e.id === t);
			if (!i) return;
			let a = Ll(i);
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
				let e = Al(i.value).flatMap((e) => e.choices), t = i.value?.metadata?.canonical?.dateShortcuts;
				a = e.some((e) => e.value === a) ? a : t?.[0] ?? "this_week";
			} else r ? a = _(i.value?.type ?? "text") : im(t) && !Array.isArray(a) ? a = a === "" || a === void 0 ? [] : [a] : !im(t) && Array.isArray(a) && (a = a[0] ?? "");
			p({
				operator: t,
				value: a,
				valueTo: t === "between" ? n.modelValue.valueTo : void 0
			});
		}
		function u(e, t) {
			let r = b(t), i = im(n.modelValue.operator) && e === "value" ? r.split(",").map((e) => h(e.trim())).filter((e) => e !== "") : h(r);
			p({ [e]: i });
		}
		let d = K(() => i.value ? om(i.value, n.modelValue.value) : []);
		function f(e) {
			if (!i.value) return;
			let t = e.target, r = Array.from(t.selectedOptions, (e) => e.value), a = sm(i.value, r, n.modelValue.value);
			p({ value: im(n.modelValue.operator) ? a : a[0] ?? "" });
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
		return (t, n) => (z(), B("article", { class: k(["selecto-filter-card", [{ "selecto-filter-card--promoted": e.appearance === "promoted" }, e.appearance === "promoted" ? [] : I(wh)(e.modelValue.field, !0)]]) }, [H("header", Th, [H("span", null, [H("strong", null, A(i.value?.label ?? e.modelValue.field), 1), H("small", null, A(i.value?.type ?? "unknown") + " · " + A(e.modelValue.field), 1)]), e.showRemove ? (z(), B("button", {
			key: 0,
			class: k(["selecto-icon-button", { "selecto-filter-card__dismiss": e.appearance === "promoted" }]),
			type: "button",
			"aria-label": `Remove ${i.value?.label ?? e.modelValue.field} filter`,
			title: "Remove filter",
			onClick: n[0] ||= (e) => t.$emit("remove")
		}, [e.appearance === "promoted" ? (z(), V(I(oh), {
			key: 0,
			"aria-hidden": "true"
		})) : (z(), V(I(ah), {
			key: 1,
			"aria-hidden": "true"
		}))], 10, Eh)) : G("", !0)]), H("div", Dh, [
			e.allowFieldChange ? (z(), B("label", Oh, [n[7] ||= H("span", null, "Field", -1), H("select", {
				value: e.modelValue.field,
				"aria-label": "Filter field",
				onChange: c
			}, [(z(!0), B(R, null, L(e.fields, (e) => (z(), B("option", {
				key: e.id,
				value: e.id
			}, A(e.label), 9, Ah))), 128))], 40, kh)])) : G("", !0),
			H("label", null, [n[8] ||= H("span", null, "Match", -1), H("select", {
				value: e.modelValue.operator,
				"aria-label": e.appearance === "promoted" ? `Match mode for ${i.value?.label ?? e.modelValue.field}` : "Filter operator",
				onChange: l
			}, [(z(!0), B(R, null, L(o.value, (e) => (z(), B("option", {
				key: e,
				value: e
			}, A(y(e)), 9, Mh))), 128))], 40, jh)]),
			a.value ? (z(), B("div", Nh, [U(sh, { render: () => a.value({
				rule: e.modelValue,
				field: i.value,
				onChange: (e) => r("update:modelValue", e)
			}) }, null, 8, ["render"])])) : v(e.modelValue.operator) ? (z(), B("div", Ph, " No value needed ")) : e.modelValue.operator === "date_shortcut" ? (z(), B("label", Fh, [n[9] ||= H("span", null, "Period", -1), H("select", {
				value: String(e.modelValue.value ?? "this_week"),
				"aria-label": e.appearance === "promoted" ? `Period for ${i.value?.label ?? e.modelValue.field}` : "Filter period",
				onChange: n[1] ||= (e) => u("value", e)
			}, [(z(!0), B(R, null, L(I(Al)(i.value), (e) => (z(), B("optgroup", {
				key: e.group,
				label: e.group
			}, [(z(!0), B(R, null, L(e.choices, (e) => (z(), B("option", {
				key: e.value,
				value: e.value
			}, A(e.label), 9, Rh))), 128))], 8, Lh))), 128))], 40, Ih)])) : i.value && I(am)(i.value, e.modelValue) ? (z(), B("label", zh, [H("span", null, A(I(im)(e.modelValue.operator) ? "Values" : "Value"), 1), H("select", {
				multiple: I(im)(e.modelValue.operator),
				size: I(im)(e.modelValue.operator) ? Math.min(8, Math.max(3, i.value.choices.length)) : void 0,
				"aria-label": `Choices for ${i.value.label}`,
				onChange: f
			}, [I(im)(e.modelValue.operator) ? G("", !0) : (z(), B("option", {
				key: 0,
				value: "",
				selected: d.value.every((e) => !e.selected)
			}, "Choose a value", 8, Vh)), (z(!0), B(R, null, L(d.value, (e) => (z(), B("option", {
				key: e.key,
				value: e.key,
				selected: e.selected
			}, A(e.label), 9, Hh))), 128))], 40, Bh)])) : i.value?.type === "boolean" ? (z(), B("label", Uh, [n[11] ||= H("span", null, "Value", -1), H("select", {
				value: String(e.modelValue.value ?? !0),
				"aria-label": e.appearance === "promoted" ? `Value for ${i.value.label}` : "Filter value",
				onChange: n[2] ||= (e) => p({ value: b(e) === "true" })
			}, [...n[10] ||= [H("option", { value: "true" }, "True", -1), H("option", { value: "false" }, "False", -1)]], 40, Wh)])) : e.modelValue.operator === "between" ? (z(), B("div", Gh, [H("label", null, [n[12] ||= H("span", null, "Start", -1), H("input", {
				value: g(e.modelValue.value),
				type: s.value,
				"aria-label": e.appearance === "promoted" ? `Start value for ${i.value?.label ?? e.modelValue.field}` : "Filter value from",
				onInput: n[3] ||= (e) => u("value", e)
			}, null, 40, Kh)]), H("label", null, [n[13] ||= H("span", null, "End", -1), H("input", {
				value: g(e.modelValue.valueTo),
				type: s.value,
				"aria-label": e.appearance === "promoted" ? `End value for ${i.value?.label ?? e.modelValue.field}` : "Filter value to",
				onInput: n[4] ||= (e) => u("valueTo", e)
			}, null, 40, qh)])])) : (z(), B("label", Jh, [n[14] ||= H("span", null, "Value", -1), H("input", {
				value: g(e.modelValue.value),
				type: s.value,
				placeholder: I(im)(e.modelValue.operator) ? "Comma-separated values" : void 0,
				"aria-label": e.appearance === "promoted" ? `Value for ${i.value?.label ?? e.modelValue.field}` : "Filter value",
				onInput: n[5] ||= (e) => u("value", e)
			}, null, 40, Yh)])),
			e.showPromotion ? (z(), B("label", Xh, [H("input", {
				type: "checkbox",
				checked: e.modelValue.promoted === !0,
				"aria-label": `Promote ${i.value?.label ?? e.modelValue.field} to View Controller`,
				onChange: n[6] ||= (e) => p({ promoted: e.target.checked || void 0 })
			}, null, 40, Zh), n[15] ||= H("span", null, [H("strong", null, "Promote to View Controller"), H("small", null, "Show this as a quick filter above the results.")], -1)])) : G("", !0)
		])], 2));
	}
}), $h = {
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
	"pagination.pageOf": "Page {number} of {total}",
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
function eg(e, t = {}) {
	return e.replace(/\{(\w+)\}/gu, (e, n) => n in t ? String(t[n]) : e);
}
function tg(e) {
	return (t, n) => eg(e?.[t] ?? $h[t], n);
}
//#endregion
//#region src/composables/useMessages.ts
var ng = Symbol("selecto-messages");
function rg(e) {
	let t = K(() => tg(e()));
	return Ln(ng, t), t;
}
function ig() {
	return Rn(ng, K(() => tg(void 0)));
}
//#endregion
//#region src/components/ActionMarkerIcon.vue?vue&type=script&setup=true&lang.ts
var ag = ["fill"], og = {
	key: 0,
	d: "M12 20.5C12 20.5 4 15.2 4 9.2C4 6.2 6.3 4 9 4C10.6 4 11.6 4.8 12 5.9C12.4 4.8 13.4 4 15 4C17.7 4 20 6.2 20 9.2C20 15.2 12 20.5 12 20.5Z"
}, sg = {
	key: 1,
	d: "M12 3L14.7 8.5L20.8 9.4L16.4 13.7L17.4 19.8L12 16.9L6.6 19.8L7.6 13.7L3.2 9.4L9.3 8.5L12 3Z"
}, cg = {
	key: 2,
	d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"
}, lg = {
	key: 3,
	d: "M10.6 10.6C8.5 7.2 9.4 3.5 12 3.5C14.6 3.5 15.5 7.2 13.4 10.6C16.8 8.5 20.5 9.4 20.5 12C20.5 14.6 16.8 15.5 13.4 13.4C15.5 16.8 14.6 20.5 12 20.5C9.4 20.5 8.5 16.8 10.6 13.4C7.2 15.5 3.5 14.6 3.5 12C3.5 9.4 7.2 8.5 10.6 10.6Z"
}, ug = {
	key: 4,
	d: "M12 3L19.5 12L12 21L4.5 12Z"
}, dg = {
	key: 5,
	d: "M5 4V13A7 7 0 0 0 19 13V4H15.5V13A3.5 3.5 0 0 1 8.5 13V4Z"
}, fg = {
	key: 1,
	class: "selecto-action-marker__glyph",
	"aria-hidden": "true"
}, pg = /* @__PURE__ */ cr({
	__name: "ActionMarkerIcon",
	props: {
		id: {},
		symbol: {},
		filled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = K(() => {
			let e = (t.id ?? "").toLowerCase(), n = (t.symbol ?? "").trim();
			return e.includes("heart") || n === "♥" || n === "♡" || n === "❤" ? "heart" : e.includes("star") || n === "★" || n === "☆" ? "star" : e.includes("moon") || n === "●" || n === "○" || n === "☾" || n === "☽" || n === "🌙" ? "moon" : e.includes("clover") || n === "✤" || n === "☘" || n === "♣" || n === "♧" ? "clover" : e.includes("diamond") || n === "◆" || n === "◇" || n === "♦" ? "diamond" : e.includes("horseshoe") || n === "∩" || n === "🧲" ? "horseshoe" : null;
		});
		return (t, r) => n.value ? (z(), B("svg", {
			key: 0,
			class: "selecto-action-marker__svg",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			fill: e.filled ? "currentColor" : "none",
			stroke: "currentColor",
			"stroke-width": "1.85",
			"stroke-linecap": "round",
			"stroke-linejoin": "round"
		}, [n.value === "heart" ? (z(), B("path", og)) : n.value === "star" ? (z(), B("path", sg)) : n.value === "moon" ? (z(), B("path", cg)) : n.value === "clover" ? (z(), B("path", lg)) : n.value === "diamond" ? (z(), B("path", ug)) : n.value === "horseshoe" ? (z(), B("path", dg)) : G("", !0)], 8, ag)) : (z(), B("span", fg, A(e.symbol), 1));
	}
}), mg = /* @__PURE__ */ new Set(/* @__PURE__ */ "ALL.AND.AS.ASC.BETWEEN.BY.CASE.CAST.CROSS.DESC.DISTINCT.ELSE.END.EXCEPT.EXISTS.FALSE.FETCH.FIRST.FROM.FULL.GROUP.HAVING.ILIKE.IN.INNER.INTERSECT.IS.JOIN.LAST.LEFT.LIKE.LIMIT.NOT.NULL.NULLS.OFFSET.ON.OR.ORDER.OUTER.OVER.PARTITION.RECURSIVE.RIGHT.SELECT.THEN.TRUE.UNION.USING.WHEN.WHERE.WINDOW.WITH".split(".")), hg = /(--[^\n]*|\/\*[\s\S]*?\*\/)|('(?:''|[^'])*')|("(?:""|[^"])*")|(\$\d+|\?(?:\d+)?|:[A-Za-z_][A-Za-z0-9_]*|@[A-Za-z_][A-Za-z0-9_]*)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)/gu;
function gg(e) {
	let t = yg(e.trim());
	return bg(vg(t.sql.replace(/\s+/gu, " ")).replace(/\s+(FROM|(?:LEFT|RIGHT|FULL|INNER|CROSS) JOIN|WHERE|GROUP BY|ORDER BY|HAVING|LIMIT|OFFSET)\s+/giu, "\n$1 ").replace(/\s+(AND|OR)\s+/giu, "\n  $1 ").replace(/\s+ON\s+/giu, "\n  ON "), t.segments);
}
function _g(e) {
	let t = gg(e), n = [], r = 0;
	for (let e of t.matchAll(hg)) {
		let i = e.index;
		i > r && n.push({
			kind: "text",
			text: t.slice(r, i)
		}), n.push({
			kind: xg(e),
			text: e[0]
		}), r = i + e[0].length;
	}
	return r < t.length && n.push({
		kind: "text",
		text: t.slice(r)
	}), n;
}
function vg(e) {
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
function yg(e) {
	let t = [];
	return {
		sql: e.replace(/--[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|"(?:""|[^"])*"/gu, (e) => {
			let n = `\uE000${t.length}\uE001`;
			return t.push(e), n;
		}),
		segments: t
	};
}
function bg(e, t) {
	return e.replace(/\uE000(\d+)\uE001/gu, (e, n) => t[Number(n)] ?? "");
}
function xg(e) {
	return e[1] ? "comment" : e[2] ? "string" : e[3] ? "identifier" : e[4] ? "parameter" : e[5] ? "number" : e[6] && mg.has(e[6].toUpperCase()) ? "keyword" : "text";
}
//#endregion
//#region src/components/SqlCode.vue?vue&type=script&setup=true&lang.ts
var Sg = {
	class: "selecto-sql",
	"aria-label": "Formatted SQL"
}, Cg = /* @__PURE__ */ cr({
	__name: "SqlCode",
	props: { sql: {} },
	setup(e) {
		let t = e, n = K(() => _g(t.sql));
		return (e, t) => (z(), B("pre", null, [H("code", Sg, [(z(!0), B(R, null, L(n.value, (e, t) => (z(), B("span", {
			key: t,
			class: k(e.kind === "text" ? void 0 : `selecto-sql-${e.kind}`)
		}, A(e.text), 3))), 128))])]));
	}
});
//#endregion
//#region src/lib/debugPresentation.ts
function wg(e) {
	return e == null ? "NULL" : JSON.stringify(typeof e == "object" ? e : String(e));
}
function Tg(e) {
	return typeof e == "number" && Number.isFinite(e) ? `${e} ms` : "—";
}
function Eg(e) {
	return typeof e == "number" && Number.isFinite(e) ? new Intl.NumberFormat().format(e) : "—";
}
function Dg(e) {
	let t = e.debug?.timings ?? {};
	return [
		["Total query time", Tg(t.total)],
		["Data execution", Tg(t.data ?? t.execution)],
		["Count execution", Tg(t.count)],
		["Query construction", Tg(t.build)],
		["Server total", Tg(t.server)],
		["Rows returned", Eg(e.debug?.rowCount)],
		["Rows matched", Eg(e.page?.totalRows)]
	];
}
//#endregion
//#region src/lib/rowTemplates.ts
function Og(e) {
	let t = {};
	return Object.entries(e).forEach(([e, n]) => {
		t[e] = n;
		let r = e.split(".").at(-1);
		r in t || (t[r] = n);
	}), t;
}
function kg(e, t, n) {
	let r = Og(t);
	return e.replace(/\{\{\s*([^}]+?)\s*\}\}/gu, (e, t) => {
		let i = r[t.trim()];
		if (i == null || typeof i == "object") return "";
		let a = String(i);
		return n ? encodeURIComponent(a) : a;
	});
}
function Ag(e, t = globalThis.location?.href ?? "http://localhost/") {
	let n = e.trim(), r = n.toLowerCase();
	if (!n || n.includes("\0") || n.includes("\\") || /\s/u.test(n) || n.startsWith("//") || r.startsWith("javascript:") || r.startsWith("data:") || r.startsWith("vbscript:")) return null;
	try {
		let e = new URL(n, t);
		return e.protocol !== "http:" && e.protocol !== "https:" ? null : n;
	} catch {
		return null;
	}
}
function jg(e, t = "_self") {
	if (t === "_blank") {
		globalThis.open?.(e, "_blank", "noopener");
		return;
	}
	((t === "_parent" ? globalThis.parent : t === "_top" ? globalThis.top : globalThis) ?? globalThis).location.assign(e);
}
function Mg(e) {
	return e === !0 || e === 1 || e === "1" || e === "true" || e === "t";
}
//#endregion
//#region src/lib/rowRefresh.ts
function Ng(e) {
	return `${typeof e}:${String(e)}`;
}
function Pg(e, t) {
	let { exportShape: n, ...r } = e;
	return {
		schema: "selecto.spa.row-refresh-request/v1",
		query: r,
		rowIds: t.slice(0, 100)
	};
}
function Fg(e, t) {
	let n = new Set(e.state.orderBy.map((e) => e.field));
	return t.some((e) => n.has(e));
}
function Ig(e, t, n = /* @__PURE__ */ new Map()) {
	let r = t.primaryKey, i = new Map(t.rows.map((e) => [Ng(e[r]), e])), a = new Map(t.tombstones.map((e) => [Ng(e.rowId), e.reason === "unavailable" ? "unavailable" : "filtered_out"])), o = (e, t) => e.get(Ng(t)) ?? e.get(Ng(String(t))) ?? (typeof t == "string" && t.trim() !== "" && Number.isFinite(Number(t)) ? e.get(Ng(Number(t))) : void 0), s = new Map(n), c = 0, l = e.rows.map((e, t) => {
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
function Lg(e) {
	return e === "unavailable" ? "Updated — no longer available" : "Updated — no longer matches this result";
}
//#endregion
//#region src/lib/chartModel.ts
var Rg = [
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
], zg = "All rows";
function Bg(e, t) {
	if (e.graph) return qg(e, e.graph, t);
	let n = e.columns.filter((e) => !e.hidden && e.type !== "nested");
	if (e.rows.length === 0 || n.length === 0) return Hg(e);
	let r = new Set(t.groupBy), i = n.filter((e) => r.has(e.id));
	i.length === 0 && t.groupBy.length > 0 && (i = n.slice(0, Math.min(t.groupBy.length, n.length - 1)));
	let a = new Set(i), o = n.filter((e) => !a.has(e));
	if (o.length === 0) return Hg(e);
	let s = t.columnLabel ?? ((e) => e.label), c = t.formatValue ?? ((e) => e == null ? "[NULL]" : String(e)), l = i.find((e) => e.id === t.seriesGroup), u = l ? i.filter((e) => e !== l) : i, d = l ? t.groupBy.indexOf(l.id) : -1, f = [], p = /* @__PURE__ */ new Map(), m = [], h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map();
	e.rows.forEach((t, n) => {
		let r = e.rowMeta?.[n];
		if (r?.rollupKind === "subtotal" || r?.rollupKind === "total") return;
		let i = u.map((e) => t[e.id]), a = JSON.stringify(i), o = p.get(a), s = r?.drilldowns?.find((e) => e.constraints.length > 0) ?? r?.drilldowns?.[0];
		if (s && _.set(n, s), o === void 0) {
			o = f.length, p.set(a, o);
			let e = i[0], t = Vg(s, d), n = u.length > 0 && Wg(e) ? Number(e) : void 0;
			f.push({
				key: a,
				label: u.length === 0 ? zg : u.map((e, t) => c(i[t], e)).join(" · "),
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
				color: Rg[v.length % Rg.length],
				values: r.map((n) => n === null ? null : Ug(e.rows[n][t.id])),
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
function Vg(e, t) {
	if (!e || e.constraints.length === 0) return;
	if (t < 0) return e;
	let n = e.constraints.filter((e, n) => n !== t);
	return n.length > 0 ? {
		columnId: e.columnId,
		constraints: n
	} : void 0;
}
function Hg(e) {
	let t = e.chart;
	return t ? {
		points: t.labels.map((e, t) => ({
			key: `${t}`,
			label: e
		})),
		series: t.series.map((e, n) => ({
			id: `chart-${n}`,
			label: e.name,
			color: Rg[n % Rg.length],
			values: t.labels.map((t, n) => Ug(e.values[n])),
			rowIndices: t.labels.map(() => null)
		})),
		drilldowns: /* @__PURE__ */ new Map()
	} : {
		points: [],
		series: [],
		drilldowns: /* @__PURE__ */ new Map()
	};
}
function Ug(e) {
	if (typeof e == "number") return Number.isFinite(e) ? e : null;
	if (typeof e == "string" && e.trim() !== "") {
		let t = Number(e);
		return Number.isFinite(t) ? t : null;
	}
	return null;
}
function Wg(e) {
	return Ug(e) !== null && typeof e != "boolean";
}
function Gg(e, t, n = 5) {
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
function Kg(e, t) {
	let n = e > 0 && Number.isFinite(e) ? e : 1, r = t > n && Number.isFinite(t) ? t : n * 10, i = Math.floor(Math.log10(n)), a = Math.ceil(Math.log10(r)), o = Math.max(1, a - i), s = [];
	for (let e = i; e <= a; e++) {
		let t = 10 ** e;
		s.push(Number(t.toPrecision(12))), o <= 2 && e < a && (s.push(Number((2 * t).toPrecision(12))), s.push(Number((5 * t).toPrecision(12))));
	}
	return s;
}
function qg(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	e.rowMeta?.forEach((e, t) => {
		let n = e?.drilldowns?.find((e) => e.constraints.length > 0);
		n && e.rollupKind !== "subtotal" && e.rollupKind !== "total" && r.set(t, n);
	});
	let i = t.seriesGroup?.field, a = i ? n.groupBy.indexOf(i) : -1, o = t.labels.map((e, n) => {
		let i = t.labelFields.length === 0 && e === "" ? zg : e, o = t.series.map((e) => e.rows[n]).find((e) => e != null), s = o == null ? void 0 : Vg(r.get(o), a), c = Number(i);
		return {
			key: `${n}:${i}`,
			label: i,
			...s ? { axisDrilldown: s } : {},
			...i.trim() !== "" && Number.isFinite(c) ? { x: c } : {}
		};
	}), s = t.series.map((e, t) => ({
		id: e.id,
		label: e.name,
		color: e.color && /^#[0-9a-f]{6}$/iu.test(e.color) ? e.color : Rg[t % Rg.length],
		values: e.values.map(Ug),
		rawValues: e.rawValues?.map(Ug),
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
function Jg(e) {
	return e ? e.kind === "percentage" ? "%" : e.kind === "currency" ? e.code ?? "Currency" : e.code ? `${e.code.charAt(0).toUpperCase()}${e.code.slice(1)}s` : e.kind.charAt(0).toUpperCase() + e.kind.slice(1) : "";
}
function Yg(e, t, n = !1) {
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
var Xg = ["aria-label"], Zg = {
	key: 0,
	class: "selecto-chart-legend",
	"aria-label": "Chart legend"
}, Qg = [
	"aria-pressed",
	"aria-label",
	"onClick"
], $g = {
	key: 1,
	class: "selecto-empty"
}, e_ = {
	key: 2,
	class: "selecto-chart__canvas"
}, t_ = ["viewBox", "aria-label"], n_ = { key: 0 }, r_ = [
	"d",
	"fill",
	"tabindex",
	"role",
	"aria-label",
	"onClick",
	"onKeydown",
	"onMouseenter",
	"onFocus"
], i_ = {
	class: "selecto-chart-axis",
	"aria-hidden": "true"
}, a_ = [
	"x1",
	"x2",
	"y1",
	"y2"
], o_ = [
	"x1",
	"x2",
	"y1",
	"y2"
], s_ = ["x", "y"], c_ = ["x", "y"], l_ = ["x", "y"], u_ = ["y", "transform"], d_ = [
	"x",
	"y",
	"transform"
], f_ = [
	"x1",
	"x2",
	"y1",
	"y2"
], p_ = [
	"x1",
	"x2",
	"y1",
	"y2"
], m_ = {
	key: 0,
	class: "selecto-chart-reflines",
	"aria-hidden": "true"
}, h_ = [
	"x1",
	"x2",
	"y1",
	"y2",
	"stroke"
], g_ = [
	"x1",
	"x2",
	"y1",
	"y2",
	"stroke"
], __ = [
	"x",
	"y",
	"text-anchor",
	"fill"
], v_ = { class: "selecto-chart-axis selecto-chart-axis--category" }, y_ = [
	"x",
	"y",
	"text-anchor",
	"transform",
	"tabindex",
	"role",
	"aria-label",
	"onClick",
	"onKeydown"
], b_ = {
	key: 1,
	class: "selecto-chart-dumbbells"
}, x_ = [
	"x1",
	"x2",
	"y1",
	"y2",
	"stroke"
], S_ = [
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
], C_ = [
	"cx",
	"cy",
	"tabindex",
	"role",
	"aria-label",
	"onClick",
	"onKeydown",
	"onMouseenter",
	"onFocus"
], w_ = ["d", "fill"], T_ = ["d", "stroke"], E_ = {
	key: 0,
	class: "selecto-chart-tails",
	"aria-hidden": "true"
}, D_ = [
	"x1",
	"x2",
	"y1",
	"y2",
	"stroke"
], O_ = [
	"x1",
	"x2",
	"y1",
	"y2",
	"stroke"
], k_ = {
	key: 3,
	class: "selecto-chart-annotations",
	"aria-hidden": "true"
}, A_ = [
	"x",
	"y",
	"font-weight",
	"fill",
	"fill-opacity"
], j_ = {
	key: 3,
	class: "selecto-chart-hint"
}, M_ = 760, N_ = /* @__PURE__ */ cr({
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
				right: M_ - t,
				top: r,
				bottom: i
			};
		}), ee = K(() => s.value ? n.model.points.map((e, t) => ({
			key: e.key,
			label: e.label || "[blank]",
			color: je(t),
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
		let ce = K(() => ({
			left: D("left") ? Kg(E.value.left.minPos, E.value.left.max) : Gg(E.value.left.min, E.value.left.max),
			right: D("right") ? Kg(E.value.right.minPos, E.value.right.max) : Gg(E.value.right.min, E.value.right.max)
		}));
		function le(e, t) {
			let n = ce.value[t], r = n[0] ?? 0, i = n.at(-1) ?? 1, a;
			if (D(t)) {
				let t = Math.log10(Math.max(r, 1e-12)), n = Math.log10(Math.max(i, r * 10, 1e-11));
				a = (Math.log10(Math.max(e, r)) - t) / (n - t || 1);
			} else a = (e - r) / (i - r || 1);
			return u.value ? w.value.left + a * (w.value.right - w.value.left) : w.value.bottom - a * (w.value.bottom - w.value.top);
		}
		let ue = K(() => D("left") ? ce.value.left[0] ?? 1 : 0), de = K(() => le(ue.value, "left")), fe = K(() => le(ue.value, "left")), pe = K(() => (n.model.referenceLines ?? []).filter((e) => Number.isFinite(e.value) && (!D(e.axis === "right" ? "right" : "left") || e.value > 0)).map((e) => ({
			pos: le(e.value, e.axis === "right" ? "right" : "left"),
			label: e.label ?? "",
			color: e.color ?? "#f59e0b"
		})));
		function me(e) {
			let t = n.model.axes?.[e];
			if (t) return t;
			let r = y.value.find((t) => T(t) === e);
			return r === void 0 ? void 0 : n.model.series[r].unit;
		}
		function ge(e) {
			return Jg(me(e));
		}
		let O = K(() => {
			let e = n.model.points.map((e) => e.x);
			if (n.chartType !== "scatter" && n.model.xScale !== "log" || e.some((e) => e === void 0)) return null;
			let t = e, r = Math.min(...t), i = Math.max(...t), a = n.model.xScale === "log" && r > 0;
			return {
				min: r,
				max: i === r ? r + 1 : i,
				log: a
			};
		});
		function _e() {
			return (u.value ? w.value.bottom - w.value.top : w.value.right - w.value.left) / Math.max(1, n.model.points.length);
		}
		function ve(e) {
			let t = O.value;
			if (t && !u.value) {
				let r = n.model.points[e], i = t.log ? (Math.log2(r.x) - Math.log2(t.min)) / (Math.log2(t.max) - Math.log2(t.min) || 1) : (r.x - t.min) / (t.max - t.min);
				return w.value.left + 16 + i * (w.value.right - w.value.left - 32);
			}
			return (u.value ? w.value.top : w.value.left) + _e() * (e + .5);
		}
		function ye(e, t) {
			let r = n.model.pointColors?.[t];
			return r && ie.value.length <= 1 ? r : n.model.series[e].color;
		}
		function be(e) {
			return ie.value.length <= 1 && n.model.pointPatterns?.[e] === "hatch";
		}
		function xe(e, t) {
			let r = n.model.series[e]?.rowIndices[t];
			return r != null && n.model.drilldowns.has(r);
		}
		function Se(e) {
			let t = n.model.series[e], r = T(e), i = ne(e), a = _e(), o = D(r) ? ce.value[r][0] ?? 1 : 0, s = [];
			return t.values.forEach((t, n) => {
				if (t === null || D(r) && t <= 0) return;
				let l = ve(n), u = xe(e, n), d = ye(e, n);
				if (i !== "bar") {
					let e = le(t, r);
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
				let f = re(e), p = f ?? `series:${e}`, m = Math.max(1, oe.value.length), h = Math.max(0, oe.value.indexOf(p)), g = a * .8 / m, _ = Math.max(2, g - 2), v = l - a * .8 / 2 + g * h + (g - _) / 2, y = le(f ? se(e, n, !0) : o, r), b = le(f ? se(e, n, !1) : t, r), x = Math.min(y, b), S = Math.max(2, Math.abs(b - y) - (f ? 2 : 0)), C = c.value ? {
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
					hatched: be(n),
					drillable: u,
					tipX: c.value ? b : v + _ / 2,
					tipY: c.value ? v : b
				});
			}), s;
		}
		let Ce = K(() => {
			if (!c.value || b.value.length === 0 || ie.value.length === 0) return [];
			let e = ie.value[0], t = n.model.series[e], r = [];
			for (let i of b.value) {
				let a = n.model.series[i], o = T(i);
				a.values.forEach((n, a) => {
					let s = t.values[a];
					n !== null && s != null && (D(o) && (n <= 0 || s <= 0) || n <= s || r.push({
						seriesIndex: i,
						pointIndex: a,
						startX: le(s, o),
						endX: le(n, o),
						y: ve(a),
						color: ye(e, a)
					}));
				});
			}
			return r;
		}), we = K(() => {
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
					startX: le(c, "left"),
					endX: u ? le(l, "left") : null,
					y: ve(s),
					color: n.model.pointColors?.[s] ?? r.color,
					drillable: xe(e, s)
				});
			}), a;
		}), Te = K(() => {
			if (!C.value || y.value.length === 0) return [];
			let e = l.value ? y.value[0] : ie.value[0] ?? y.value[0], t = n.model.series[e], r = n.model.relativeMultiplier ?? null, i = t.values.filter((e) => typeof e == "number" && Number.isFinite(e) && e > 0), a = r === "min" ? i.length ? Math.min(...i) : null : r === "max" && i.length ? Math.max(...i) : null, o = [];
			return t.values.forEach((e, i) => {
				if (e == null || D("left") && e <= 0) return;
				let s = le(e, "left");
				for (let e of Ce.value) e.pointIndex === i && (s = Math.max(s, e.endX));
				if (l.value) {
					let e = we.value.find((e) => e.pointIndex === i);
					e && e.endX !== null && (s = Math.max(s, e.endX + 4));
				}
				let c = [];
				n.model.showValues && c.push(Yg(e, t.unit, !0));
				let u = !1;
				if (a !== null && e > 0) {
					let t = r === "min" ? e / a : a / e;
					u = t <= 1.005, c.push(`${t.toFixed(t >= 10 ? 1 : 2)}×`);
				}
				c.length > 0 && o.push({
					pointIndex: i,
					x: Math.min(s + 6, 752),
					y: ve(i) + 4,
					text: c.join(" · "),
					isBest: u
				});
			}), o;
		});
		function Ee(e) {
			let t = T(e), r = [], i = [];
			return n.model.series[e].values.forEach((e, n) => {
				if (e === null || D(t) && e <= 0) {
					i.length > 0 && r.push(i), i = [];
					return;
				}
				i.push([ve(n), le(e, t)]);
			}), i.length > 0 && r.push(i), r;
		}
		function De(e) {
			return e.map(([e, t], n) => `${n === 0 ? "M" : "L"}${e.toFixed(1)},${t.toFixed(1)}`).join(" ");
		}
		function Oe(e, t) {
			let n = T(t), r = le(D(n) ? ce.value[n][0] ?? 1 : 0, n).toFixed(1), i = e[0], a = e.at(-1);
			return `${De(e)} L${a[0].toFixed(1)},${r} L${i[0].toFixed(1)},${r} Z`;
		}
		let ke = K(() => {
			let e = M_ / 2, t = v.value / 2, r = Math.min(M_, v.value) / 2 - 12, i = n.chartType === "doughnut" ? r * .45 : 0, o = y.value, s = (r - i) / Math.max(1, o.length);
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
							path: Ae(e, t, d, f, a, h),
							drillable: xe(c, r),
							tipX: e + Math.cos(o) * s,
							tipY: t + Math.sin(o) * s
						}];
					})
				};
			});
		});
		function Ae(e, t, n, r, i, a) {
			a - i >= Math.PI * 2 - 1e-6 && (a = i + Math.PI * 2 - 1e-4);
			let o = +(a - i > Math.PI), s = (n, r) => `${(e + Math.cos(r) * n).toFixed(2)},${(t + Math.sin(r) * n).toFixed(2)}`;
			return r <= 0 ? `M${e},${t} L${s(n, i)} A${n},${n} 0 ${o} 1 ${s(n, a)} Z` : `M${s(n, i)} A${n},${n} 0 ${o} 1 ${s(n, a)} L${s(r, a)} A${r},${r} 0 ${o} 0 ${s(r, i)} Z`;
		}
		function je(e) {
			return Rg[e % Rg.length];
		}
		function j(e, t) {
			return Yg(e, me(t), !0);
		}
		function Me(e, t) {
			let r = n.model.series[e], i = r.values[t];
			if (i == null) return "—";
			let a = Yg(i, r.unit), o = r.rawValues?.[t];
			return r.transform && o != null && o !== i ? `${a} (${Yg(o, void 0)} before transform)` : a;
		}
		function Ne(e, t) {
			let r = n.model.series[e], i = n.model.points[t]?.label || "[blank]", a = r.label || "Value", o = xe(e, t) ? ". Drill down to Detail" : "";
			return `${i}, ${a}: ${Me(e, t)}${o}`;
		}
		function Pe(e) {
			let t = u.value ? 24 : g.value ? 16 : Math.max(6, Math.floor(_e() / 7)), n = e || "[blank]";
			return n.length > t ? `${n.slice(0, Math.max(1, t - 1))}…` : n;
		}
		function M(e, t, r, a) {
			let o = n.model.series[e];
			i.value = {
				x: r,
				y: a,
				point: n.model.points[t]?.label || "[blank]",
				series: o.label || "Value",
				value: Me(e, t),
				color: s.value ? je(t) : ye(e, t)
			};
		}
		function Fe() {
			i.value = null;
		}
		function N(e, t) {
			let i = n.model.series[e]?.rowIndices[t], a = i == null ? void 0 : n.model.drilldowns.get(i);
			a && r("drilldown", a);
		}
		function Ie(e) {
			let t = n.model.points[e]?.axisDrilldown;
			t && r("drilldown", t);
		}
		return (t, n) => (z(), B("div", {
			class: k(["selecto-chart", `selecto-chart--${e.chartType}`]),
			role: "group",
			"aria-label": `${o.value} graph results`
		}, [
			ee.value.length > 0 ? (z(), B("ul", Zg, [(z(!0), B(R, null, L(ee.value, (e) => (z(), B("li", { key: e.key }, [H("button", {
				type: "button",
				class: k(["selecto-chart-legend__item", { "is-hidden": e.hidden }]),
				"aria-pressed": e.hidden ? "false" : "true",
				"aria-label": `${e.hidden ? "Show" : "Hide"} ${e.label}`,
				onClick: (t) => te(e.key)
			}, [H("span", {
				class: k(["selecto-chart-legend__swatch", {
					"selecto-chart-legend__swatch--dot": e.marker === "dot",
					"selecto-chart-legend__swatch--ring": e.marker === "ring"
				}]),
				style: he(e.marker === "ring" ? { borderColor: e.color } : { background: e.color }),
				"aria-hidden": "true"
			}, null, 6), W(" " + A(e.label), 1)], 10, Qg)]))), 128))])) : G("", !0),
			e.model.points.length === 0 || e.model.series.length === 0 ? (z(), B("p", $g, " The query returned no chartable rows. ")) : (z(), B("div", e_, [(z(), B("svg", {
				viewBox: `0 0 ${M_} ${v.value}`,
				class: "selecto-chart__svg",
				role: "img",
				"aria-label": `${o.value} chart of ${f.value} by ${p.value}`,
				preserveAspectRatio: "xMidYMid meet"
			}, [_.value ? (z(), B("defs", n_, [...n[0] ||= [H("pattern", {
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
			})], -1)]])) : G("", !0), s.value ? (z(!0), B(R, { key: 1 }, L(ke.value, (e) => (z(), B("g", { key: e.seriesIndex }, [(z(!0), B(R, null, L(e.slices, (t) => (z(), B("path", {
				key: t.pointIndex,
				class: k(["selecto-chart-mark", { "is-drillable": t.drillable }]),
				d: t.path,
				fill: je(t.pointIndex),
				tabindex: t.drillable ? 0 : void 0,
				role: t.drillable ? "button" : void 0,
				"aria-label": Ne(e.seriesIndex, t.pointIndex),
				onClick: (n) => N(e.seriesIndex, t.pointIndex),
				onKeydown: [ss(as((n) => N(e.seriesIndex, t.pointIndex), ["prevent"]), ["enter"]), ss(as((n) => N(e.seriesIndex, t.pointIndex), ["prevent"]), ["space"])],
				onMouseenter: (n) => M(e.seriesIndex, t.pointIndex, t.tipX, t.tipY),
				onFocus: (n) => M(e.seriesIndex, t.pointIndex, t.tipX, t.tipY),
				onMouseleave: Fe,
				onBlur: Fe
			}, [H("title", null, A(Ne(e.seriesIndex, t.pointIndex)), 1)], 42, r_))), 128))]))), 128)) : (z(), B(R, { key: 2 }, [
				H("g", i_, [
					(z(!0), B(R, null, L(ce.value.left, (e) => (z(), B(R, { key: `l${e}` }, [u.value ? (z(), B("line", {
						key: 0,
						x1: le(e, "left"),
						x2: le(e, "left"),
						y1: w.value.top,
						y2: w.value.bottom,
						class: "selecto-chart-grid"
					}, null, 8, a_)) : (z(), B("line", {
						key: 1,
						x1: w.value.left,
						x2: w.value.right,
						y1: le(e, "left"),
						y2: le(e, "left"),
						class: "selecto-chart-grid"
					}, null, 8, o_)), u.value ? (z(), B("text", {
						key: 2,
						x: le(e, "left"),
						y: w.value.bottom + 16,
						"text-anchor": "middle"
					}, A(j(e, "left")), 9, s_)) : (z(), B("text", {
						key: 3,
						x: w.value.left - 8,
						y: le(e, "left") + 4,
						"text-anchor": "end"
					}, A(j(e, "left")), 9, c_))], 64))), 128)),
					S.value ? (z(!0), B(R, { key: 0 }, L(ce.value.right, (e) => (z(), B("text", {
						key: `r${e}`,
						x: w.value.right + 8,
						y: le(e, "right") + 4,
						"text-anchor": "start"
					}, A(j(e, "right")), 9, l_))), 128)) : G("", !0),
					ge("left") && !u.value ? (z(), B("text", {
						key: 1,
						class: "selecto-chart-axis__title",
						x: "18",
						y: (w.value.top + w.value.bottom) / 2,
						transform: `rotate(-90 18 ${(w.value.top + w.value.bottom) / 2})`,
						"text-anchor": "middle"
					}, A(ge("left")), 9, u_)) : G("", !0),
					S.value && ge("right") ? (z(), B("text", {
						key: 2,
						class: "selecto-chart-axis__title",
						x: 742,
						y: (w.value.top + w.value.bottom) / 2,
						transform: `rotate(90 742 ${(w.value.top + w.value.bottom) / 2})`,
						"text-anchor": "middle"
					}, A(ge("right")), 9, d_)) : G("", !0),
					u.value ? (z(), B("line", {
						key: 3,
						x1: de.value,
						x2: de.value,
						y1: w.value.top,
						y2: w.value.bottom,
						class: "selecto-chart-baseline"
					}, null, 8, f_)) : (z(), B("line", {
						key: 4,
						x1: w.value.left,
						x2: w.value.right,
						y1: fe.value,
						y2: fe.value,
						class: "selecto-chart-baseline"
					}, null, 8, p_))
				]),
				pe.value.length > 0 ? (z(), B("g", m_, [(z(!0), B(R, null, L(pe.value, (e, t) => (z(), B(R, { key: `ref-${t}` }, [u.value ? (z(), B("line", {
					key: 0,
					x1: e.pos,
					x2: e.pos,
					y1: w.value.top,
					y2: w.value.bottom,
					stroke: e.color,
					"stroke-width": "1.5",
					"stroke-dasharray": "4 3"
				}, null, 8, h_)) : (z(), B("line", {
					key: 1,
					x1: w.value.left,
					x2: w.value.right,
					y1: e.pos,
					y2: e.pos,
					stroke: e.color,
					"stroke-width": "1.5",
					"stroke-dasharray": "4 3"
				}, null, 8, g_)), e.label ? (z(), B("text", {
					key: 2,
					x: u.value ? e.pos : w.value.right - 4,
					y: u.value ? w.value.top - 7 : e.pos - 4,
					"text-anchor": u.value ? "middle" : "end",
					fill: e.color,
					"font-size": "11",
					"font-weight": "600"
				}, A(e.label), 9, __)) : G("", !0)], 64))), 128))])) : G("", !0),
				H("g", v_, [(z(!0), B(R, null, L(e.model.points, (e, t) => (z(), B("text", {
					key: e.key,
					class: k({ "is-drillable": !!e.axisDrilldown }),
					x: u.value ? w.value.left - 8 : ve(t),
					y: u.value ? ve(t) + 4 : w.value.bottom + 16,
					"text-anchor": u.value || g.value ? "end" : "middle",
					transform: !u.value && g.value ? `rotate(-35 ${ve(t)} ${w.value.bottom + 16})` : void 0,
					tabindex: e.axisDrilldown ? 0 : void 0,
					role: e.axisDrilldown ? "button" : void 0,
					"aria-label": e.axisDrilldown ? `Drill down to Detail for ${e.label || "[blank]"}` : void 0,
					onClick: (e) => Ie(t),
					onKeydown: [ss(as((e) => Ie(t), ["prevent"]), ["enter"]), ss(as((e) => Ie(t), ["prevent"]), ["space"])]
				}, [W(A(Pe(e.label)), 1), H("title", null, A(e.label), 1)], 42, y_))), 128))]),
				l.value ? (z(), B("g", b_, [(z(!0), B(R, null, L(we.value, (e) => (z(), B(R, { key: `db-${e.pointIndex}` }, [
					e.endX === null ? G("", !0) : (z(), B("line", {
						key: 0,
						x1: e.startX,
						x2: e.endX,
						y1: e.y,
						y2: e.y,
						stroke: e.color,
						"stroke-width": "2.5",
						"stroke-opacity": "0.7"
					}, null, 8, x_)),
					H("circle", {
						class: k(["selecto-chart-mark selecto-chart-mark--start", { "is-drillable": e.drillable }]),
						cx: e.startX,
						cy: e.y,
						r: "4.5",
						fill: e.color,
						tabindex: e.drillable ? 0 : void 0,
						role: e.drillable ? "button" : void 0,
						"aria-label": Ne(e.startSeries, e.pointIndex),
						onClick: (t) => N(e.startSeries, e.pointIndex),
						onKeydown: [ss(as((t) => N(e.startSeries, e.pointIndex), ["prevent"]), ["enter"]), ss(as((t) => N(e.startSeries, e.pointIndex), ["prevent"]), ["space"])],
						onMouseenter: (t) => M(e.startSeries, e.pointIndex, e.startX, e.y),
						onFocus: (t) => M(e.startSeries, e.pointIndex, e.startX, e.y),
						onMouseleave: Fe,
						onBlur: Fe
					}, [H("title", null, A(Ne(e.startSeries, e.pointIndex)), 1)], 42, S_),
					e.endX !== null && e.endSeries !== null ? (z(), B("circle", {
						key: 1,
						class: k(["selecto-chart-mark selecto-chart-mark--end", { "is-drillable": e.drillable }]),
						cx: e.endX,
						cy: e.y,
						r: "5",
						style: he({ stroke: e.color }),
						tabindex: e.drillable ? 0 : void 0,
						role: e.drillable ? "button" : void 0,
						"aria-label": Ne(e.endSeries, e.pointIndex),
						onClick: (t) => N(e.endSeries, e.pointIndex),
						onKeydown: [ss(as((t) => N(e.endSeries, e.pointIndex), ["prevent"]), ["enter"]), ss(as((t) => N(e.endSeries, e.pointIndex), ["prevent"]), ["space"])],
						onMouseenter: (t) => M(e.endSeries, e.pointIndex, e.endX, e.y),
						onFocus: (t) => M(e.endSeries, e.pointIndex, e.endX, e.y),
						onMouseleave: Fe,
						onBlur: Fe
					}, [H("title", null, A(Ne(e.endSeries, e.pointIndex)), 1)], 46, C_)) : G("", !0)
				], 64))), 128))])) : (z(), B(R, { key: 2 }, [
					(z(!0), B(R, null, L(ae.value, (t) => (z(), B(R, { key: `line-${t}` }, [(z(!0), B(R, null, L(Ee(t), (n, r) => Fn((z(), B("path", {
						key: `area-${r}`,
						class: "selecto-chart-area",
						d: Oe(n, t),
						fill: e.model.series[t].color,
						"aria-hidden": "true"
					}, null, 8, w_)), [[oo, ne(t) === "area"]])), 128)), (z(!0), B(R, null, L(Ee(t), (n, r) => (z(), B("path", {
						key: `stroke-${r}`,
						class: "selecto-chart-line",
						d: De(n),
						stroke: e.model.series[t].color,
						"aria-hidden": "true"
					}, null, 8, T_))), 128))], 64))), 128)),
					(z(!0), B(R, null, L(x.value, (t) => (z(), B("g", { key: e.model.series[t].id }, [(z(!0), B(R, null, L(Se(t), (e) => (z(), B(R, { key: e.pointIndex }, [(z(), V(Br(e.shape), wa({ ref_for: !0 }, e.attributes, {
						class: ["selecto-chart-mark", { "is-drillable": e.drillable }],
						fill: e.color,
						tabindex: e.drillable ? 0 : void 0,
						role: e.drillable ? "button" : void 0,
						"aria-label": Ne(t, e.pointIndex),
						onClick: (n) => N(t, e.pointIndex),
						onKeydown: [ss(as((n) => N(t, e.pointIndex), ["prevent"]), ["enter"]), ss(as((n) => N(t, e.pointIndex), ["prevent"]), ["space"])],
						onMouseenter: (n) => M(t, e.pointIndex, e.tipX, e.tipY),
						onFocus: (n) => M(t, e.pointIndex, e.tipX, e.tipY),
						onMouseleave: Fe,
						onBlur: Fe
					}), {
						default: Pn(() => [H("title", null, A(Ne(t, e.pointIndex)), 1)]),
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
					])), e.shape === "rect" && e.hatched ? (z(), B("rect", wa({
						key: 0,
						ref_for: !0
					}, e.attributes, {
						fill: "url(#selecto-chart-hatch)",
						"pointer-events": "none",
						"aria-hidden": "true"
					}), null, 16)) : G("", !0)], 64))), 128))]))), 128)),
					Ce.value.length > 0 ? (z(), B("g", E_, [(z(!0), B(R, null, L(Ce.value, (e) => (z(), B(R, { key: `tail-${e.seriesIndex}-${e.pointIndex}` }, [H("line", {
						x1: e.startX,
						x2: e.endX,
						y1: e.y,
						y2: e.y,
						stroke: e.color,
						"stroke-width": "1.6",
						"stroke-opacity": "0.85"
					}, null, 8, D_), H("line", {
						x1: e.endX,
						x2: e.endX,
						y1: e.y - 4,
						y2: e.y + 4,
						stroke: e.color,
						"stroke-width": "1.6",
						"stroke-opacity": "0.9"
					}, null, 8, O_)], 64))), 128))])) : G("", !0)
				], 64)),
				Te.value.length > 0 ? (z(), B("g", k_, [(z(!0), B(R, null, L(Te.value, (e) => (z(), B("text", {
					key: `ann-${e.pointIndex}`,
					x: e.x,
					y: e.y,
					"text-anchor": "start",
					"font-size": "11",
					"font-weight": e.isBest ? "700" : "400",
					fill: e.isBest ? "#22c55e" : "currentColor",
					"fill-opacity": e.isBest ? "1" : "0.8"
				}, A(e.text), 9, A_))), 128))])) : G("", !0)
			], 64))], 8, t_)), i.value ? (z(), B("div", {
				key: 0,
				class: "selecto-chart-tooltip",
				role: "presentation",
				style: he({
					left: `${i.value.x / M_ * 100}%`,
					top: `${i.value.y / v.value * 100}%`
				})
			}, [H("strong", null, A(i.value.point), 1), H("span", null, [H("i", {
				style: he({ background: i.value.color }),
				"aria-hidden": "true"
			}, null, 4), W(A(i.value.series) + ": " + A(i.value.value), 1)])], 4)) : G("", !0)])),
			m.value ? (z(), B("p", j_, " Click a data point or horizontal-axis label to drill down to detail rows. ")) : G("", !0)
		], 10, Xg));
	}
}), P_ = { class: "selecto-table-wrap" }, F_ = {
	class: "selecto-table selecto-nested-detail-table",
	"aria-label": "Nested detail query results"
}, I_ = ["aria-label"], L_ = { key: 0 }, R_ = ["colspan"], z_ = ["aria-label"], B_ = { key: 0 }, V_ = ["colspan"], H_ = /* @__PURE__ */ cr({
	__name: "NestedDetailResults",
	props: { response: {} },
	setup(e) {
		function t(e) {
			return e === null ? "NULL" : String(e);
		}
		function n(e, t) {
			return e[t];
		}
		return (r, i) => (z(), B("div", P_, [H("table", F_, [H("thead", null, [H("tr", null, [(z(!0), B(R, null, L(e.response.columns, (e) => (z(), B("th", { key: e.id }, [W(A(e.label) + " ", 1), e.type === "nested" ? (z(), B("table", {
			key: 0,
			class: "selecto-nested-table selecto-child-schema",
			"aria-label": `${e.label} child schema`
		}, [H("thead", null, [H("tr", null, [(z(!0), B(R, null, L(e.nestedFields, (e) => (z(), B("th", { key: e.id }, A(e.label), 1))), 128))])])], 8, I_)) : G("", !0)]))), 128))])]), H("tbody", null, [e.response.rows.length === 0 ? (z(), B("tr", L_, [H("td", { colspan: e.response.columns.length }, "No rows", 8, R_)])) : G("", !0), (z(!0), B(R, null, L(e.response.rows, (r, i) => (z(), B("tr", { key: i }, [(z(!0), B(R, null, L(e.response.columns, (e) => (z(), B("td", { key: e.id }, [e.type === "nested" ? (z(), B("table", {
			key: 0,
			class: "selecto-nested-table",
			"aria-label": `${e.label} related rows`
		}, [H("thead", null, [H("tr", null, [(z(!0), B(R, null, L(e.nestedFields, (e) => (z(), B("th", { key: e.id }, A(e.label), 1))), 128))])]), H("tbody", null, [(z(!0), B(R, null, L(n(r, e.id), (n, r) => (z(), B("tr", { key: r }, [(z(!0), B(R, null, L(e.nestedFields, (e) => (z(), B("td", { key: e.id }, A(t(n[e.key])), 1))), 128))]))), 128)), n(r, e.id).length === 0 ? (z(), B("tr", B_, [H("td", { colspan: e.nestedFields.length }, "No children", 8, V_)])) : G("", !0)])], 8, z_)) : (z(), B(R, { key: 1 }, [W(A(t(r[e.key])), 1)], 64))]))), 128))]))), 128))])])]));
	}
}), U_ = { class: "selecto-results" }, W_ = { class: "selecto-results__header" }, G_ = { key: 0 }, K_ = {
	key: 0,
	class: "selecto-empty selecto-empty--large"
}, q_ = {
	key: 1,
	class: "selecto-empty selecto-empty--large"
}, J_ = { class: "selecto-empty__content" }, Y_ = {
	key: 4,
	class: "selecto-empty selecto-empty--large"
}, X_ = {
	class: "selecto-table",
	"aria-label": "Selecto query results"
}, Z_ = {
	key: 0,
	class: "selecto-action-select-all"
}, Q_ = [
	"checked",
	".indeterminate",
	"disabled",
	"aria-label",
	"onChange"
], $_ = {
	key: 0,
	class: "selecto-row-retired",
	"aria-disabled": "true"
}, ev = ["colspan"], tv = { class: "selecto-row-retired-identity" }, nv = {
	class: "selecto-row-retired-badge",
	role: "status"
}, rv = [
	"data-rollup-level",
	"tabindex",
	"aria-label",
	"onClick",
	"onKeydown"
], iv = [
	"disabled",
	"title",
	"checked",
	"aria-label",
	"onChange"
], av = ["aria-label"], ov = [
	"aria-label",
	"aria-pressed",
	"onClick"
], sv = {
	key: 1,
	class: "selecto-action-target-missing",
	title: "The host did not return this action's target field"
}, cv = [
	"disabled",
	"title",
	"aria-label",
	"onClick"
], lv = {
	key: 0,
	class: "selecto-nested-result"
}, uv = ["aria-label"], dv = { key: 0 }, fv = [
	"href",
	"target",
	"rel",
	"onClick"
], pv = { class: "selecto-vin-suffix" }, mv = { class: "selecto-vin-suffix" }, hv = { key: 0 }, gv = ["colspan"], _v = {
	key: 1,
	class: "selecto-nested-empty"
}, vv = ["aria-label", "onClick"], yv = {
	key: 1,
	class: "selecto-rollup-total-label"
}, bv = [
	"href",
	"target",
	"rel",
	"onClick"
], xv = { class: "selecto-vin-suffix" }, Sv = { class: "selecto-vin-suffix" }, Cv = {
	key: 2,
	class: "selecto-row-retired-notice"
}, wv = ["colspan"], Tv = {
	class: "selecto-row-retired-badge",
	role: "status"
}, Ev = {
	key: 6,
	class: "selecto-debug"
}, Dv = { class: "selecto-debug-stats" }, Ov = { class: "selecto-debug-parameters" }, kv = {
	key: 0,
	class: "selecto-debug-params"
}, Av = {
	key: 1,
	class: "selecto-debug-no-params"
}, jv = /* @__PURE__ */ cr({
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
			return n !== void 0 && !Mg(t[n]);
		}
		function c(e, t) {
			let r = O(t, e);
			return r === null || s(e, t) ? !1 : _e(e.id, r) ? !0 : (n.actionSelections?.[e.id]?.length ?? 0) < e.selection.maxSelected;
		}
		function l(e) {
			return (n.response?.rows ?? []).flatMap((t, r) => {
				let i = O(t, e);
				return i !== null && !s(e, t) && !n.tombstones?.has(r) ? [i] : [];
			});
		}
		function u(e) {
			let t = l(e), n = t.filter((t) => _e(e.id, t)).length;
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
				let n = be(e.row), i = be(t.row);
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
		}), h = ig(), g = (e, t) => h.value(e, t), _ = K(() => n.activeView === "aggregate" ? g("results.aggregate") : n.activeView === "graph" ? g("results.graph") : g("results.detail")), v = K(() => n.response ? g("results.rendered", { count: n.response.rows.length }) : g("results.noQuery")), y = K(() => n.response ? Bg(n.response, {
			groupBy: n.groupBy ?? [],
			seriesGroup: n.seriesGroup,
			columnLabel: E,
			formatValue: (e, t) => e == null ? "[NULL]" : Me(e, t)
		}) : {
			points: [],
			series: [],
			drilldowns: /* @__PURE__ */ new Map()
		}), b = K(() => {
			let e = y.value.seriesGroup;
			return i.value.filter((t) => (n.groupBy ?? []).includes(t.id) && t.id !== e).map(E).join(" and ");
		}), x = K(() => !!n.response && !n.loading && ((n.response?.rows.length ?? 0) > 0 || n.exactScalars === !0) && (n.activeView !== "graph" || n.showGraphTable === !0)), S = K(() => Math.max(0, ...n.response?.rowMeta?.map((e) => e.rollupLevel ?? 0) ?? [])), C = K(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of n.fields ?? []) t.format && e.set(t.id, t.format);
			return e;
		}), w = K(() => {
			if (n.activeView === "detail" || S.value < 2) return !1;
			let e = n.response?.rowMeta ?? [];
			return e.find((e) => e.rollupKind !== "total")?.rollupKind === "subtotal" && e.some((e) => e.rollupKind === "detail");
		});
		function ee(e) {
			if (n.activeView === "detail") return -1;
			if (n.groupBy && n.groupBy.length > 0) {
				let t = n.groupBy.indexOf(e.id);
				return t >= 0 ? t : e.field ? n.groupBy.indexOf(e.field) : -1;
			}
			if (S.value > 0) {
				let t = i.value.findIndex((t) => t.id === e.id);
				return t >= 0 && t < S.value ? t : -1;
			}
			return -1;
		}
		function te(e) {
			return ee(e) >= 0;
		}
		function T(e, t, r) {
			let i = n.response?.rowMeta?.[e];
			if (i?.rollupLevel === void 0) return !1;
			if (t >= i.rollupLevel && t < S.value) return !0;
			if (w.value && i.rollupLevel > 0) {
				let e = r ? ee(r) : t;
				if (e >= 0 && e !== i.rollupLevel - 1) return !0;
			}
			return !1;
		}
		function ne(e, t) {
			return n.response?.rowMeta?.[e]?.rollupKind === "total" && t === 0;
		}
		function re(e, t) {
			if (!w.value) return;
			let r = n.response?.rowMeta?.[e], i = ee(t);
			if (!(!r?.rollupLevel || i !== r.rollupLevel - 1)) return `selecto-rollup-level-${r.rollupLevel}`;
		}
		function ie(e, t) {
			if (!w.value) return;
			let r = n.response?.rowMeta?.[e], i = ee(t);
			if (!(!r?.rollupLevel || r.rollupLevel <= 1 || i !== r.rollupLevel - 1)) return { "--selecto-rollup-level": String(r.rollupLevel) };
		}
		function ae(e, t, r, i) {
			return n.activeView === "detail" || !te(r) || n.response?.rowMeta?.[t]?.rollupKind === "total" || T(t, i, r) ? !1 : e[r.id] === null || e[r.id] === void 0;
		}
		function oe(e, t, r) {
			if (w.value || e <= 0 || n.activeView === "detail" || n.response?.rowMeta?.[t]?.rollupKind !== "detail") return !1;
			let a = ee(r), o = n.groupBy?.length || S.value;
			if (a < 0 || a >= o - 1) return !1;
			let s = p.value[e - 1], c = p.value[e];
			if (!s || !c || n.response?.rowMeta?.[s.sourceIndex]?.rollupKind !== "detail") return !1;
			for (let e = 0; e <= a; e += 1) {
				let t = i.value[e];
				if (!t || s.row[t.id] !== c.row[t.id]) return !1;
			}
			return !0;
		}
		function se(e) {
			if (n.activeView === "detail" || te(e)) return C.value.get(e.field ?? e.id);
		}
		function E(e) {
			return n.columnConfigs?.[e.id]?.alias || e.label;
		}
		function D(e, t) {
			let r = n.response?.rowMeta?.[e];
			if (!r || r.rollupKind === "total" || T(e, i.value.findIndex((e) => e.id === t.id), t)) return;
			let a = r.drilldowns?.find((e) => e.columnId === t.id);
			if (a) return a;
			if (n.activeView === "detail" || !r.drilldowns || r.drilldowns.length === 0) return;
			let o = ee(t);
			if (o < 0) return;
			let s = r.drilldowns.reduce((e, t) => !e || t.constraints.length > e.constraints.length ? t : e, void 0);
			if (!(!s || o >= s.constraints.length)) return {
				columnId: t.id,
				constraints: s.constraints.slice(0, o + 1)
			};
		}
		function ce(e, t, r) {
			let a = n.response?.rowMeta?.[t], o = i.value.findIndex((e) => e.id === r.id);
			return a?.rollupKind === "total" && o === 0 ? "Total" : T(t, o, r) ? "" : le(e[r.id], r, te(r));
		}
		function le(e, t, r) {
			return n.activeView === "detail" || e != null ? Me(e, t) : r ? "[NULL]" : "—";
		}
		function ue(e, t) {
			return e == null ? "[NULL]" : Me(e, t);
		}
		function de(e) {
			let t = n.response?.rowMeta?.[e]?.rollupKind;
			return t ? `selecto-rollup-row selecto-rollup-row--${t}` : void 0;
		}
		let fe = K(() => a.value.length + o.value.length + i.value.length);
		function pe(e, t) {
			let r = n.recordIdField ? e[n.recordIdField] : void 0;
			return String(r ?? t + 1);
		}
		function me(e) {
			return !n.tombstones?.has(e) && n.rowClickEnabled === !0 && n.activeView === "detail" && !n.response?.rowMeta?.[e]?.rollupKind;
		}
		function ge(e) {
			me(e) && r("rowclick", e);
		}
		function O(e, t) {
			let n = e[t.selection.targetField];
			return typeof n == "string" || typeof n == "number" ? n : null;
		}
		function _e(e, t) {
			return (n.actionSelections?.[e] ?? []).some((e) => Ce(e) === Ce(t));
		}
		function ve(e, t, n) {
			r("toggleaction", e.id, t, n.target.checked);
		}
		function ye(e, t) {
			return n.actionGroupAssignments?.[e]?.[Ce(t)];
		}
		function be(e) {
			let t = f.value;
			if (!t) return;
			let n = O(e, t);
			return n === null ? void 0 : ye(t.id, n);
		}
		function xe(e, t) {
			let r = ye(e.id, t);
			if (r) return e.selection.palette.filter((e) => e.id === r);
			let i = new Set(Object.values(n.actionGroupAssignments?.[e.id] ?? {})), a = e.selection.palette.slice(0, e.selection.maxGroups), o = a.find((e) => !i.has(e.id));
			return a.filter((e) => i.has(e.id) || e.id === o?.id);
		}
		function Se(e, t, n) {
			r("assignaction", e.id, t, ye(e.id, t) === n ? null : n);
		}
		function Ce(e) {
			return `${typeof e}:${String(e)}`;
		}
		function we(e, t) {
			let n = e[t.id];
			return Array.isArray(n) ? n.filter((e) => typeof e == "object" && !!e) : [];
		}
		function Te(e) {
			return e.nestedFields?.filter((e) => !e.hidden) ?? [];
		}
		function Ee(e) {
			return n.columnConfigs?.[e.id]?.alias || e.label;
		}
		function De(e, t) {
			return Me(e[t.key], {
				id: t.id,
				label: t.label,
				type: t.type,
				format: t.format,
				encoding: t.encoding
			});
		}
		function Oe(e, t) {
			let n = t.link, r = n ? e[n.targetField] : void 0;
			if (!(!n || typeof r != "string" && typeof r != "number" || String(r).length === 0) && !(!n.urlTemplate.startsWith("/") || n.urlTemplate.startsWith("//") || !n.urlTemplate.includes("{{id}}"))) return n.urlTemplate.replaceAll("{{id}}", encodeURIComponent(String(r)));
		}
		function ke(e, t) {
			return t.htmlFormat === "vin_last_six" && typeof e == "string" && /^[A-Za-z0-9]{17}$/u.test(e);
		}
		function Ae(e, t, n) {
			let r = hh(n);
			return r ? r({
				value: e[n.id],
				row: e,
				rowIndex: t,
				column: n,
				formatted: ce(e, t, n)
			}) : null;
		}
		function je(e) {
			return typeof e == "string" ? e.slice(0, 11) : "";
		}
		function j(e) {
			return typeof e == "string" ? e.slice(11) : "";
		}
		function Me(e, t) {
			if (n.exactScalars) return e === null ? "NULL" : e === void 0 ? "" : String(e);
			if (e == null) return "";
			if (t.encoding === "decimal-string") return String(e);
			let r = n.columnConfigs?.[t.id]?.format ?? t.format ?? se(t), i = El(e, t.type, r);
			if (i !== void 0) return i;
			if (r === "yes_no" && typeof e == "boolean") return e ? "Yes" : "No";
			if (r === "plain" && typeof e != "object") return String(e);
			if (Ne(t.type) || r === "number" || r === "percent") {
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
				let t = Pe(e, r.startsWith("time"));
				if (t) return M(t, r);
			}
			return typeof e == "object" ? JSON.stringify(e) : String(e);
		}
		function Ne(e) {
			return e === "integer" || e === "decimal" || e === "float";
		}
		function Pe(e, t) {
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
		return (t, n) => (z(), B("section", U_, [
			H("div", W_, [H("div", null, [H("h2", null, A(_.value), 1), H("p", null, A(v.value), 1)]), e.response?.page?.totalRows === void 0 ? G("", !0) : (z(), B("span", G_, A(e.response.page.totalRows) + " rows", 1))]),
			e.loading ? (z(), B("div", K_, A(g("explorer.runningQuery")), 1)) : e.response ? e.nestedDetailResponse ? (z(), V(H_, {
				key: 2,
				response: e.nestedDetailResponse
			}, null, 8, ["response"])) : e.activeView === "graph" ? (z(), V(N_, {
				key: 3,
				model: y.value,
				"chart-type": e.chartType,
				"axis-label": b.value,
				onDrilldown: n[0] ||= (e) => r("drilldown", e)
			}, null, 8, [
				"model",
				"chart-type",
				"axis-label"
			])) : e.response.rows.length === 0 ? (z(), B("div", Y_, A(g("results.noRows")), 1)) : G("", !0) : (z(), B("div", q_, [H("div", J_, [H("p", null, A(g("results.configure")), 1), Wr(t.$slots, "empty-actions")])])),
			x.value && !e.nestedDetailResponse ? (z(), B("div", {
				key: 5,
				class: k(["selecto-table-wrap", { "selecto-graph-table": e.activeView === "graph" }])
			}, [H("table", X_, [H("thead", null, [H("tr", null, [
				(z(!0), B(R, null, L(a.value, (e) => (z(), B("th", {
					key: `action-${e.id}`,
					class: "selecto-action-column"
				}, [e.selection.mode === "multiple" ? (z(), B("label", Z_, [H("input", {
					type: "checkbox",
					checked: u(e) === "all",
					".indeterminate": u(e) === "some",
					disabled: l(e).length === 0,
					"aria-label": `${e.label}: select all rows on this page`,
					onChange: (t) => r("selectpage", e.id, l(e), t.target.checked)
				}, null, 40, Q_), H("span", null, A(e.label), 1)])) : (z(), B(R, { key: 1 }, [W(A(e.label), 1)], 64))]))), 128)),
				(z(!0), B(R, null, L(o.value, (e) => (z(), B("th", {
					key: `inline-${e.id}`,
					class: "selecto-action-column"
				}, A(e.label), 1))), 128)),
				(z(!0), B(R, null, L(i.value, (e) => (z(), B("th", {
					key: e.id,
					class: k({ "selecto-numeric": Ne(e.type) })
				}, A(E(e)), 3))), 128))
			])]), H("tbody", null, [(z(!0), B(R, null, L(p.value, ({ row: t, sourceIndex: l }, u) => (z(), B(R, { key: `${l}:${be(t) ?? "unassigned"}` }, [e.tombstones?.get(l) === "unavailable" ? (z(), B("tr", $_, [H("td", { colspan: fe.value }, [
				H("span", tv, "Record " + A(pe(t, l)), 1),
				H("span", nv, A(I(Lg)("unavailable")), 1),
				H("button", {
					class: "selecto-button selecto-button--small",
					type: "button",
					onClick: n[1] ||= (e) => r("refreshresults")
				}, A(g("results.refresh")), 1)
			], 8, ev)])) : (z(), B("tr", {
				key: 1,
				class: k([de(l), {
					"selecto-row-retired": e.tombstones?.has(l),
					"selecto-row-clickable": me(l),
					"selecto-action-grouped-row": be(t) !== void 0
				}]),
				"data-rollup-level": e.response?.rowMeta?.[l]?.rollupLevel,
				tabindex: me(l) ? 0 : void 0,
				"aria-label": me(l) ? `Open record ${l + 1} details` : void 0,
				onClick: (e) => ge(l),
				onKeydown: [ss((e) => ge(l), ["enter"]), ss(as((e) => ge(l), ["prevent"]), ["space"])]
			}, [
				(z(!0), B(R, null, L(a.value, (e) => (z(), B("td", {
					key: `action-${e.id}`,
					class: "selecto-action-column",
					onClick: n[2] ||= as(() => {}, ["stop"]),
					onKeydown: n[3] ||= as(() => {}, ["stop"])
				}, [O(t, e) === null ? (z(), B("span", sv, "—")) : (z(), B(R, { key: 0 }, [e.selection.mode === "multiple" ? (z(), B("input", {
					key: 0,
					type: "checkbox",
					disabled: !c(e, t),
					title: s(e, t) ? "Not available for this row" : void 0,
					checked: _e(e.id, O(t, e)),
					"aria-label": `${e.label}: select row ${l + 1}`,
					onChange: (n) => ve(e, O(t, e), n)
				}, null, 40, iv)) : (z(), B("span", {
					key: 1,
					class: "selecto-action-marker-choices",
					"aria-label": `${e.label}: assign row ${l + 1} to a group`
				}, [(z(!0), B(R, null, L(xe(e, O(t, e)), (n) => (z(), B("button", {
					key: n.id,
					class: k(["selecto-action-marker", { "selecto-action-marker--filled": ye(e.id, O(t, e)) === n.id }]),
					style: he({ "--selecto-marker-color": n.color }),
					type: "button",
					"aria-label": `${ye(e.id, O(t, e)) === n.id ? "Remove from" : "Assign to"} ${n.label}`,
					"aria-pressed": ye(e.id, O(t, e)) === n.id,
					onClick: (r) => Se(e, O(t, e), n.id)
				}, [U(pg, {
					id: n.id,
					symbol: n.symbol,
					filled: ye(e.id, O(t, e)) === n.id
				}, null, 8, [
					"id",
					"symbol",
					"filled"
				])], 14, ov))), 128))], 8, av))], 64))], 32))), 128)),
				(z(!0), B(R, null, L(o.value, (i) => (z(), B("td", {
					key: `inline-${i.id}`,
					class: "selecto-action-column",
					onClick: n[4] ||= as(() => {}, ["stop"]),
					onKeydown: n[5] ||= as(() => {}, ["stop"])
				}, [O(t, i) === null ? G("", !0) : (z(), B("button", {
					key: 0,
					class: "selecto-button selecto-button--small",
					type: "button",
					disabled: s(i, t) || e.tombstones?.has(l),
					title: s(i, t) ? "Not available for this row" : void 0,
					"aria-label": `${i.label}: row ${l + 1}`,
					onClick: (e) => r("rowaction", i, O(t, i), l)
				}, A(i.label), 9, cv))], 32))), 128)),
				(z(!0), B(R, null, L(i.value, (e, n) => (z(), B("td", {
					key: e.id,
					class: k({
						"selecto-numeric": Ne(e.type),
						"selecto-rollup-repeat": oe(u, l, e)
					})
				}, [e.type === "nested" ? (z(), B("div", lv, [Te(e).length > 0 ? (z(), B("table", {
					key: 0,
					class: "selecto-nested-table",
					"aria-label": `${E(e)} related rows`,
					style: he({ minWidth: `${Math.max(Te(e).length * 120, 300)}px` })
				}, [
					H("colgroup", null, [(z(!0), B(R, null, L(Te(e), (t) => (z(), B("col", {
						key: t.id,
						style: he({ width: `${100 / Math.max(Te(e).length, 1)}%` })
					}, null, 4))), 128))]),
					u === 0 ? (z(), B("thead", dv, [H("tr", null, [(z(!0), B(R, null, L(Te(e), (e) => (z(), B("th", {
						key: e.id,
						class: k({ "selecto-numeric": Ne(e.type) })
					}, A(Ee(e)), 3))), 128))])])) : G("", !0),
					H("tbody", null, [(z(!0), B(R, null, L(we(t, e), (t, n) => (z(), B("tr", { key: n }, [(z(!0), B(R, null, L(Te(e), (e) => (z(), B("td", {
						key: e.id,
						class: k({ "selecto-numeric": Ne(e.type) })
					}, [Oe(t, e) ? (z(), B("a", {
						key: 0,
						class: "selecto-object-link",
						href: Oe(t, e),
						target: e.link?.target,
						rel: e.link?.target === "_blank" ? "noopener" : void 0,
						onClick: as((n) => d(n, Oe(t, e), e), ["stop"])
					}, [ke(t[e.key], e) ? (z(), B(R, { key: 0 }, [W(A(je(t[e.key])), 1), H("strong", pv, A(j(t[e.key])), 1)], 64)) : (z(), B(R, { key: 1 }, [W(A(De(t, e)), 1)], 64))], 8, fv)) : ke(t[e.key], e) ? (z(), B(R, { key: 1 }, [W(A(je(t[e.key])), 1), H("strong", mv, A(j(t[e.key])), 1)], 64)) : (z(), B(R, { key: 2 }, [W(A(De(t, e)), 1)], 64))], 2))), 128))]))), 128)), we(t, e).length === 0 ? (z(), B("tr", hv, [H("td", {
						class: "selecto-nested-empty",
						colspan: Math.max(Te(e).length, 1)
					}, "No data", 8, gv)])) : G("", !0)])
				], 12, uv)) : (z(), B("span", _v, "No data"))])) : (z(), B(R, { key: 1 }, [D(l, e) ? (z(), B("button", {
					key: 0,
					class: k(["selecto-drilldown-link", [re(l, e), { "selecto-drilldown-link--null": t[e.id] == null }]]),
					style: he(ie(l, e)),
					type: "button",
					"aria-label": `Drill down to Detail for ${ue(t[e.id], e)}`,
					onClick: as((t) => r("drilldown", D(l, e)), ["stop"])
				}, A(ue(t[e.id], e)), 15, vv)) : ne(l, n) ? (z(), B("span", yv, "Total")) : Oe(t, e) ? (z(), B("a", {
					key: 2,
					class: "selecto-object-link",
					href: Oe(t, e),
					target: e.link?.target,
					rel: e.link?.target === "_blank" ? "noopener" : void 0,
					onClick: as((n) => d(n, Oe(t, e), e), ["stop"])
				}, [ke(t[e.id], e) ? (z(), B(R, { key: 0 }, [W(A(je(t[e.id])), 1), H("strong", xv, A(j(t[e.id])), 1)], 64)) : (z(), B(R, { key: 1 }, [W(A(ce(t, l, e)), 1)], 64))], 8, bv)) : I(hh)(e) ? (z(), V(sh, {
					key: 3,
					render: () => Ae(t, l, e)
				}, null, 8, ["render"])) : ke(t[e.id], e) ? (z(), B(R, { key: 4 }, [W(A(je(t[e.id])), 1), H("strong", Sv, A(j(t[e.id])), 1)], 64)) : ae(t, l, e, n) ? (z(), B("span", {
					key: 5,
					class: k(["selecto-null-token", re(l, e)]),
					style: he(ie(l, e))
				}, "[NULL]", 6)) : ie(l, e) ? (z(), B("span", {
					key: 6,
					class: k(["selecto-rollup-value", re(l, e)]),
					style: he(ie(l, e))
				}, A(ce(t, l, e)), 7)) : (z(), B(R, { key: 7 }, [W(A(ce(t, l, e)), 1)], 64))], 64))], 2))), 128))
			], 42, rv)), e.tombstones?.get(l) === "filtered_out" ? (z(), B("tr", Cv, [H("td", { colspan: fe.value }, [H("span", Tv, A(I(Lg)("filtered_out")), 1), H("button", {
				class: "selecto-button selecto-button--small",
				type: "button",
				onClick: n[6] ||= (e) => r("refreshresults")
			}, A(g("results.refresh")), 1)], 8, wv)])) : G("", !0)], 64))), 128))])])], 2)) : G("", !0),
			e.response?.debug && (e.response.debug.sql || e.response.debug.countSql) ? (z(), B("details", Ev, [
				n[8] ||= H("summary", null, "SQL and timing", -1),
				H("div", Dv, [(z(!0), B(R, null, L(I(Dg)(e.response), ([e, t]) => (z(), B("article", {
					key: e,
					class: "selecto-debug-stat"
				}, [H("span", null, A(e), 1), H("strong", null, A(t), 1)]))), 128))]),
				(z(!0), B(R, null, L(m.value, (e) => (z(), B(R, { key: e.title }, [
					H("h3", null, A(e.title), 1),
					U(Cg, { sql: e.sql }, null, 8, ["sql"]),
					H("div", Ov, [n[7] ||= H("h4", null, "Bound parameters", -1), e.params.length > 0 ? (z(), B("ol", kv, [(z(!0), B(R, null, L(e.params, (e, t) => (z(), B("li", { key: t }, [H("span", null, "$" + A(t + 1), 1), H("code", null, A(I(wg)(e)), 1)]))), 128))])) : (z(), B("p", Av, "No bound parameters."))])
				], 64))), 128))
			])) : G("", !0)
		]));
	}
}), Mv = ["aria-labelledby", "data-selecto-color-scheme"], Nv = { class: "selecto-dashboard-header" }, Pv = { class: "selecto-eyebrow" }, Fv = ["id"], Iv = {
	key: 0,
	role: "status"
}, Lv = {
	key: 1,
	class: "selecto-alert selecto-dashboard-alert",
	role: "alert"
}, Rv = {
	key: 2,
	class: "selecto-note",
	role: "status",
	"aria-live": "polite"
}, zv = ["aria-labelledby"], Bv = { class: "selecto-dashboard-filters__heading" }, Vv = ["id"], Hv = { class: "selecto-dashboard-filters__grid" }, Uv = ["data-selecto-dashboard-filter"], Wv = { class: "selecto-dashboard-filter__summary" }, Gv = { class: "selecto-dashboard-filter__value" }, Kv = {
	key: 1,
	class: "selecto-note selecto-dashboard-empty"
}, qv = {
	key: 2,
	class: "selecto-dashboard-tiles"
}, Jv = [
	"aria-labelledby",
	"aria-busy",
	"data-selecto-dashboard-tile"
], Yv = { class: "selecto-dashboard-tile__header" }, Xv = ["id"], Zv = { class: "selecto-dashboard-tile__meta" }, Qv = {
	key: 0,
	class: "selecto-dashboard-tile__folder"
}, $v = ["title"], ey = { class: "selecto-dashboard-badge__scope" }, ty = { class: "selecto-dashboard-tile__kind" }, ny = { class: "selecto-dashboard-tile__body" }, ry = {
	class: "selecto-dashboard-tile__status",
	role: "status",
	"aria-live": "polite"
}, iy = {
	key: 0,
	class: "selecto-alert selecto-dashboard-tile__error",
	role: "alert"
}, ay = {
	key: 1,
	class: "selecto-empty selecto-dashboard-tile__empty"
}, oy = { class: "selecto-dashboard-tile__footer" }, sy = ["href", "aria-label"], cy = /* @__PURE__ */ cr({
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
		let t = e, n = `selecto-dashboard-${lr() ?? "0"}`, r = K(() => (xs(t.theme), bs(t.theme)));
		gs(r);
		let i = /* @__PURE__ */ F(null), a = /* @__PURE__ */ F([]), o = /* @__PURE__ */ F(!0), s = /* @__PURE__ */ F(null), c = /* @__PURE__ */ F({}), l = /* @__PURE__ */ F({}), u = /* @__PURE__ */ F([]), d = /* @__PURE__ */ F({}), f = /* @__PURE__ */ new Map(), p = 0, m = K(() => i.value ? Sm(i.value, a.value) : []);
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
				n && (e[t] = wm(n));
			}), d.value = e, C();
		}
		function v() {
			d.value = {}, h(), C();
		}
		function y(e) {
			let t = i.value?.fields.find((t) => t.id === e.field), n = d.value[e.field];
			return n ? mm(t, n) : e.summary;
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
				let i = Tm(r, d.value, {
					rowLimit: t.rowLimit,
					graphLimit: t.graphLimit,
					presentation: x()
				}), a = r.domainId === e.id ? xp(e, i) : [{ message: `This view belongs to domain '${r.domainId}'.` }];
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
			let { presentation: n, ...r } = c.value[e.id]?.request ?? Tm(e, d.value, {
				rowLimit: t.rowLimit,
				graphLimit: t.graphLimit
			}), i = {
				...Vl(r),
				page: {
					number: 1,
					size: e.view === "graph" ? t.graphLimit : 30
				}
			};
			if (t.explorerHref) return t.explorerHref(i, e);
			let a = globalThis.location === void 0 ? "" : globalThis.location.pathname, o = Gl(i);
			return o.set(Bl, e.id), `${a}?${o.toString()}`;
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
				i.value = n, a.value = Am(r.filter((e) => e.domainId === t.domainId), t.savedViewIds), h(), o.value = !1, C();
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
			style: he(r.value.style),
			"data-selecto-color-scheme": r.value.scheme
		}, [H("header", Nv, [H("p", Pv, A(i.value?.name ?? "Loading domain"), 1), H("h1", { id: `${n}-title` }, A(e.title), 9, Fv)]), e.adapter.listSavedViews ? s.value ? (z(), B("p", Lv, A(s.value), 1)) : o.value ? (z(), B("p", Rv, "Loading saved views…")) : i.value ? (z(), B(R, { key: 3 }, [m.value.length > 0 ? (z(), B("form", {
			key: 0,
			class: "selecto-dashboard-filters",
			role: "region",
			"aria-labelledby": `${n}-filters`,
			onSubmit: as(_, ["prevent"])
		}, [H("div", Bv, [H("div", null, [u[0] ||= H("small", null, "Dashboard", -1), H("h2", { id: `${n}-filters` }, "Shared filters", 8, Vv)]), H("div", { class: "selecto-dashboard-filters__actions" }, [u[1] ||= H("button", {
			class: "selecto-button selecto-button--primary",
			type: "submit"
		}, "Apply to all views", -1), H("button", {
			class: "selecto-button",
			type: "button",
			onClick: v
		}, "Reset")])]), H("div", Hv, [(z(!0), B(R, null, L(m.value, (e) => (z(), B("div", {
			key: e.field,
			class: "selecto-dashboard-filter",
			"data-selecto-dashboard-filter": e.field
		}, [U(Qh, {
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
		]), H("p", Wv, [H("span", Gv, A(y(e)), 1), H("small", null, A(b(e)), 1)])], 8, Uv))), 128))])], 40, zv)) : G("", !0), a.value.length === 0 ? (z(), B("p", Kv, "No saved views to show.")) : (z(), B("div", qv, [(z(!0), B(R, null, L(a.value, (e, t) => (z(), B("article", {
			key: e.id,
			class: "selecto-dashboard-tile",
			"aria-labelledby": `${n}-tile-${t}`,
			"aria-busy": c.value[e.id]?.loading === !0,
			"data-selecto-dashboard-tile": e.id
		}, [
			H("header", Yv, [H("h2", { id: `${n}-tile-${t}` }, A(e.name), 9, Xv), H("div", Zv, [
				e.folder ? (z(), B("span", Qv, A(e.folder), 1)) : G("", !0),
				I(Om)(e) ? (z(), B("span", {
					key: 1,
					class: "selecto-dashboard-badge",
					title: `${I(km)(e)}${e.readonly ? ", read-only" : ""}`
				}, [u[2] ||= W("Shared", -1), H("span", ey, " · " + A(I(km)(e)), 1)], 8, $v)) : G("", !0),
				H("span", ty, A(re(e.view)), 1)
			])]),
			H("div", ny, [H("p", ry, [c.value[e.id]?.loading ? (z(), B(R, { key: 0 }, [W("Loading…")], 64)) : c.value[e.id]?.response?.page?.totalRows === void 0 ? G("", !0) : (z(), B(R, { key: 1 }, [W(A(ne(c.value[e.id].response.page.totalRows)), 1)], 64))]), c.value[e.id]?.errors ? (z(), B("div", iy, [H("ul", null, [(z(!0), B(R, null, L(c.value[e.id].errors, (e, t) => (z(), B("li", { key: t }, A(e), 1))), 128))])])) : c.value[e.id]?.response && e.view !== "graph" && c.value[e.id].response.rows.length === 0 ? (z(), B("p", ay, "No rows match.")) : c.value[e.id]?.response ? (z(), V(jv, {
				key: 2,
				class: "selecto-dashboard-result",
				response: T(e, c.value[e.id].response),
				"active-view": e.view,
				"chart-type": c.value[e.id].request.state.graph?.chartType ?? "bar",
				"column-configs": I(Em)(c.value[e.id].request),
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
			H("footer", oy, [H("a", {
				class: "selecto-dashboard-tile__link",
				href: ie(e),
				"aria-label": `Open ${e.name} in Explorer`
			}, "Open in Explorer", 8, sy)])
		], 8, Jv))), 128))]))], 64)) : G("", !0) : (z(), B("p", Iv, "Saved views are unavailable for this host."))], 12, Mv));
	}
}), ly = 0;
function uy(e, t, n) {
	return ly += 1, {
		selecto: !0,
		selectoKey: `selecto-${Date.now().toString(36)}-${ly}`,
		snapshot: hy(e),
		executed: t,
		...n ? { savedView: {
			id: n.id,
			name: n.name
		} } : {}
	};
}
function dy(e) {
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
function fy(e, t) {
	return {
		...e && typeof e == "object" ? { ...e } : {},
		...t
	};
}
function py(e, t) {
	return e.domainId === t.domainId && e.view === t.view && gy(e.state) === gy(t.state) && gy(e.filters) === gy(t.filters);
}
var my = class {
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
function hy(e) {
	return JSON.parse(JSON.stringify(e));
}
function gy(e) {
	return JSON.stringify(_y(e));
}
function _y(e) {
	return Array.isArray(e) ? e.map(_y) : e && typeof e == "object" ? Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0).sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => [e, _y(t)])) : e;
}
//#endregion
//#region src/lib/graphMeasures.ts
function vy(e, t, n) {
	return n ? n.map((t) => t === null ? {} : e[t] ?? {}) : Array.from({ length: t }, (t, n) => e[n] ?? {});
}
function yy(e) {
	let t = e.map(by), n = t.length;
	for (; n > 0 && Object.keys(t[n - 1]).length === 0;) --n;
	return t.slice(0, n);
}
function by(e) {
	let t = {};
	return e.seriesId && (t.seriesId = e.seriesId), e.chartType && e.chartType !== "auto" && (t.chartType = e.chartType), e.axis && e.axis !== "auto" && (t.axis = e.axis), e.stack && (t.stack = e.stack), e.color && (t.color = e.color.toLowerCase()), e.transform?.type && (t.transform = { ...e.transform }), t;
}
var xy = [
	"percent_of_total",
	"percent_change",
	"index_to_first",
	"cumulative",
	"moving_average"
];
function Sy(e, t, n) {
	return (t?.graphTransforms?.[e.function] ?? []).filter((e) => xy.includes(e)).map((e) => n.find((t) => t.id === e) ?? {
		id: e,
		label: e.replaceAll("_", " "),
		result: "preserve",
		requiresOrderedAxis: !1,
		parameters: {}
	});
}
function Cy(e) {
	return {
		type: e.id,
		...e.parameters.window || e.id === "moving_average" ? { window: 3 } : {}
	};
}
//#endregion
//#region src/composables/useSelectoExplorer.ts
function wy(e) {
	let { page: t, deferCount: n, ...r } = e;
	return JSON.stringify(Ty(r));
}
function Ty(e) {
	return Array.isArray(e) ? e.map(Ty) : e && typeof e == "object" ? Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0).sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => [e, Ty(t)])) : e;
}
function Ey(e) {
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
	}), a = /* @__PURE__ */ F(jl()), o = /* @__PURE__ */ F({
		number: 1,
		size: e.pageSize ?? 30
	}), s = /* @__PURE__ */ F({
		locale: Intl.DateTimeFormat().resolvedOptions().locale,
		timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
	}), c = /* @__PURE__ */ F(), l = /* @__PURE__ */ F(null), u = /* @__PURE__ */ F(!1), d = /* @__PURE__ */ F(!1), f = /* @__PURE__ */ F(null), p = /* @__PURE__ */ F([]), m = /* @__PURE__ */ F(null), h = /* @__PURE__ */ F([]), g = /* @__PURE__ */ F(!1), _ = 0, v = 0, y = 0, b = null, x = null, S = null, C = null, w = !1, ee = K(() => n.value?.fields ?? []), te = K(() => n.value?.views.find((e) => e.id === r.value)), T = K(() => u.value || d.value), ne = K(() => o.value.number > 1), re = K(() => {
		let e = l.value?.page?.totalRows, t = l.value?.page?.hasMore;
		if (e === void 0 && typeof t == "boolean") return t;
		let n = l.value?.metadata?.canonical?.hasMore;
		return e === void 0 && typeof n == "boolean" ? n : e === void 0 ? (l.value?.rows.length ?? 0) >= o.value.size : o.value.number * o.value.size < e;
	});
	async function ie() {
		let n = ++_;
		u.value = !0, f.value = null;
		try {
			let r = await e.adapter.listDomains();
			if (n !== _) return;
			t.value = r;
			let i = e.initialSnapshot, a = e.domainId ?? i?.domainId ?? r[0]?.id;
			if (!a) throw Error("No Selecto domains were returned by the host.");
			let o = await e.adapter.getDomain(a);
			n === _ && (N(o, i), await Ee());
		} catch (e) {
			n === _ && (f.value = We(e));
		} finally {
			n === _ && (u.value = !1);
		}
	}
	async function ae(t) {
		let n = ++_;
		Ue(), u.value = !0, f.value = null;
		try {
			let r = await e.adapter.getDomain(t);
			n === _ && (N(r), await Ee());
		} catch (e) {
			n === _ && (f.value = We(e));
		} finally {
			n === _ && (u.value = !1);
		}
	}
	function oe(e) {
		r.value = e, e !== "aggregate" && (i.value = {
			...i.value,
			aggregateGrid: !1
		}), Be(), l.value = null;
	}
	function se(e) {
		let { columns: t, ...n } = i.value;
		i.value = {
			...n,
			selected: e,
			fieldConfigs: P(i.value.fieldConfigs, e)
		}, Be();
	}
	function E(e) {
		let { columns: t, ...n } = i.value;
		i.value = {
			...n,
			...qp(e, i.value.fieldConfigs)
		}, Be();
	}
	function D(e) {
		let { columns: t, ...n } = i.value;
		i.value = {
			...n,
			fieldConfigs: P(e, i.value.selected)
		}, l.value = null;
	}
	function ce(e) {
		i.value = {
			...i.value,
			preventDenormalization: e
		}, Be(), l.value = null;
	}
	function le(e) {
		i.value = {
			...i.value,
			rowClickAction: e
		}, l.value = null;
	}
	function ue(e) {
		let t = i.value.graph, n = t?.seriesGroup !== void 0 && e.includes(t.seriesGroup);
		i.value = {
			...i.value,
			...t?.seriesGroup !== void 0 && !n ? { graph: we(t) } : {},
			groupBy: e,
			aggregateGrid: e.length === 2 && i.value.aggregateGrid === !0,
			groupConfigs: P(i.value.groupConfigs, e)
		}, Be();
	}
	function de(e) {
		i.value = {
			...i.value,
			groupConfigs: P(e, i.value.groupBy)
		}, l.value = null;
	}
	function fe(e) {
		let { aggregateGridColorize: t, ...n } = i.value;
		i.value = {
			...e ? i.value : n,
			aggregateGrid: e,
			rollup: !e && i.value.rollup
		}, l.value = null, Be();
	}
	function pe(e) {
		let { aggregateGridColorize: t, ...n } = i.value;
		i.value = e && i.value.aggregateGrid ? {
			...n,
			aggregateGridColorize: !0
		} : n;
	}
	function me(e) {
		let { aggregateGridColorScale: t, ...n } = i.value;
		i.value = e === "log" ? {
			...n,
			aggregateGridColorScale: "log"
		} : n;
	}
	function he(e) {
		i.value = {
			...i.value,
			rollup: e,
			aggregateGrid: !e && i.value.aggregateGrid
		}, Be();
	}
	function ge(e, t) {
		let n = i.value.graph, r = n?.measures ? yy(vy(n.measures, e.length, t)) : void 0, { measures: a, ...o } = n ?? {};
		i.value = {
			...i.value,
			...n ? { graph: r && r.length > 0 ? {
				...o,
				measures: r
			} : o } : {},
			aggregates: e,
			aggregateGrid: e.length === 1 && i.value.aggregateGrid === !0
		}, Be();
	}
	function O(e) {
		a.value = e, Be();
	}
	function _e(e) {
		i.value = {
			...i.value,
			orderBy: e
		}, Be();
	}
	async function ve(t, r) {
		let a = { ...i.value.queryOptions ?? {} }, o = n.value?.queryOptions?.find((e) => e.name === t);
		o && r === o.default ? delete a[t] : a[t] = r;
		let { queryOptions: s, ...c } = i.value;
		if (i.value = Object.keys(a).length > 0 ? {
			...c,
			queryOptions: a
		} : c, Be(), l.value = null, n.value) try {
			let t = await e.adapter.getDomain(n.value.id, { queryOptions: a });
			n.value = t;
		} catch {}
	}
	function k(e, t = !1) {
		let a = n.value?.queryLibrary?.views.find((t) => t.id === e.view), { columns: o, ...s } = i.value;
		i.value = {
			...t && a ? s : i.value,
			...t && a ? {
				selected: a.preset.selected,
				fieldConfigs: P(i.value.fieldConfigs, a.preset.selected),
				orderBy: a.preset.orderBy
			} : {},
			queryLibrary: e
		}, t && a && (r.value = "detail"), Be(), l.value = null;
	}
	function ye(e) {
		i.value = {
			...i.value,
			graph: {
				...i.value.graph,
				chartType: e
			}
		}, l.value = null;
	}
	function be(e) {
		let t = i.value.graph ?? {};
		i.value = {
			...i.value,
			graph: e && i.value.groupBy.includes(e) ? {
				...we(t),
				seriesGroup: e
			} : we(t)
		};
	}
	function xe(e) {
		let { showTable: t, ...n } = i.value.graph ?? {};
		i.value = {
			...i.value,
			graph: e ? {
				...n,
				showTable: e
			} : n
		};
	}
	function Se(e, t) {
		let n = { ...i.value.graph ?? {} };
		t == null || t === !1 || t === "" || e === "valueScale" && t === "linear" || e === "xScale" && t === "linear" ? delete n[e] : n[e] = t, i.value = {
			...i.value,
			graph: n
		}, l.value = null;
	}
	function Ce(e) {
		let { measures: t, ...n } = i.value.graph ?? {}, r = yy(e);
		i.value = {
			...i.value,
			graph: r.length > 0 ? {
				...n,
				measures: r
			} : n
		}, l.value = null;
	}
	function we(e) {
		let { series: t, seriesGroup: n, ...r } = e;
		return r;
	}
	function Te(e) {
		o.value = {
			...o.value,
			number: Math.max(1, Math.trunc(e))
		};
	}
	function A(e) {
		o.value = {
			number: 1,
			size: Math.min(500, Math.max(1, Math.trunc(e)))
		};
	}
	async function Ee() {
		let t = n.value;
		if (m.value = null, De(t), !t?.capabilities.includes("saved_views") || !e.adapter.listSavedViews) {
			p.value = [];
			return;
		}
		g.value = !0;
		try {
			p.value = ze(await e.adapter.listSavedViews(t.id));
		} catch (e) {
			m.value = We(e);
		} finally {
			g.value = !1;
		}
	}
	async function De(t) {
		if (h.value = [], !(!t?.protocolFeatures?.includes("saved_views_v2") || !e.adapter.listSavedViewTargets)) try {
			let r = await e.adapter.listSavedViewTargets(t.id);
			n.value?.id === t.id && (h.value = r);
		} catch {
			h.value = [];
		}
	}
	async function Oe(t, n = {}) {
		let r = M();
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
		return p.value = ze([...p.value.filter((e) => e.id !== i.id && (n.operation !== void 0 || e.name !== i.name)), i]), i;
	}
	async function ke(t, r) {
		if (!n.value || !e.adapter.deleteSavedView) throw Error("Saved queries are not available.");
		m.value = null, await e.adapter.deleteSavedView(n.value.id, t, r), p.value = p.value.filter((e) => e.id !== t);
	}
	function Ae(e) {
		if (!n.value || e.domainId !== n.value.id) throw Error("Saved query belongs to another domain.");
		let t = {
			schema: Dl.queryRequest,
			domainId: e.domainId,
			view: e.view,
			state: Eu(e.state),
			filters: e.filters,
			page: {
				number: 1,
				size: o.value.size
			}
		};
		Cp(n.value, t), r.value = e.view, i.value = t.state, a.value = e.filters, o.value = t.page, l.value = null;
	}
	async function j(t = {}) {
		let i = M();
		if (!i) return null;
		try {
			Re(n.value, i), Cp(n.value, i);
		} catch (e) {
			return Ue(), f.value = We(e), null;
		}
		let a = i.view === "detail" ? wy(i) : null, o = t.refreshCount === !0;
		b?.abort(), (o || a === null || C?.key !== a) && Ve(), (o || a === null || S?.key !== a) && (S = null);
		let s = new AbortController();
		b = s;
		let c = ++v;
		d.value = !0, f.value = null;
		let u = r.value === "detail" && n.value?.protocolFeatures?.includes("defer_count") === !0 && e.adapter.countQuery !== void 0 ? {
			...i,
			deferCount: !0
		} : i;
		try {
			let t = await e.adapter.execute(u, { signal: s.signal });
			if (c !== v) return null;
			if (x = a, a !== null && t.page?.totalRows !== void 0 && !t.page.countDeferred) return S = {
				key: a,
				totalRows: t.page.totalRows
			}, C?.key === a && Ve(), l.value = t, t;
			if (a !== null && t.page?.countDeferred && S !== null && S.key === a) {
				let e = He(t, S.totalRows, S.debug);
				return l.value = e, e;
			}
			if (l.value = t, t.page?.countDeferred && e.adapter.countQuery && a !== null) {
				if (C?.key === a) return t;
				let n = new AbortController(), r = ++y;
				C = {
					id: r,
					key: a,
					controller: n
				}, e.adapter.countQuery(i, { signal: n.signal }).then((e) => {
					r === y && (S = {
						key: a,
						totalRows: e.totalRows,
						debug: e.debug
					}, !(x !== a || !l.value) && (l.value = He(l.value, e.totalRows, e.debug)));
				}).catch(() => {
					r === y && x === a && l.value?.page?.countDeferred && (l.value = {
						...l.value,
						page: {
							...l.value.page,
							countDeferred: !1
						}
					});
				}).finally(() => {
					C?.id === r && (C = null);
				});
			}
			return t;
		} catch (e) {
			return c === v && !Ge(e) && (f.value = We(e)), null;
		} finally {
			c === v && (d.value = !1, b === s && (b = null));
		}
	}
	async function Me(t) {
		if (Ue(), f.value = null, n.value?.id === t.domainId) try {
			return Ie(n.value, t), !0;
		} catch (e) {
			return f.value = We(e), !1;
		}
		let r = ++_;
		u.value = !0;
		try {
			let n = await e.adapter.getDomain(t.domainId);
			return r === _ && (N(n, t), await Ee(), !0);
		} catch (e) {
			return r === _ && (f.value = We(e)), !1;
		} finally {
			r === _ && (u.value = !1);
		}
	}
	function Ne(e) {
		Ue();
		let t = M(), n = t && t.view === "detail" ? wy(t) : null;
		if (x = e ? n : null, e && n !== null) {
			if (e.page?.totalRows !== void 0 && !e.page.countDeferred) S = {
				key: n,
				totalRows: e.page.totalRows
			};
			else if (e.page?.countDeferred && S?.key === n) {
				l.value = He(e, S.totalRows, S.debug);
				return;
			}
		}
		l.value = e;
	}
	function Pe() {
		let e = M();
		return e ? Vl(e) : null;
	}
	function M() {
		return n.value ? {
			schema: Dl.queryRequest,
			domainId: n.value.id,
			view: r.value,
			state: n.value.metadata?.canonical ? i.value : nm(Fe(i.value), n.value.protocolFeatures?.includes("column_occurrences") === !0),
			filters: a.value,
			page: o.value,
			presentation: s.value,
			...c.value ? { publication: c.value } : {}
		} : null;
	}
	function Fe(e) {
		let t = e.fieldConfigs === void 0 ? e : {
			...e,
			fieldConfigs: P(e.fieldConfigs, e.selected)
		};
		if (t.aggregateGrid) return t;
		let { aggregateGridColorize: n, aggregateGridColorScale: r, ...i } = t;
		return i;
	}
	function N(t, u) {
		Ve(), S = null, x = null, n.value = t, r.value = t.views[0]?.id ?? "detail", i.value = Ml(t), a.value = jl(), o.value = {
			number: 1,
			size: e.pageSize ?? 30
		}, l.value = null, p.value = [], m.value = null, c.value = Le(t);
		let d = (t.metadata?.canonical)?.supports?.timezones === "utc";
		s.value = {
			locale: Intl.DateTimeFormat().resolvedOptions().locale,
			timezone: d ? "UTC" : t.asOf?.defaultTimezone ?? Intl.DateTimeFormat().resolvedOptions().timeZone,
			...t.asOf?.defaultAsOf ? { asOf: t.asOf.defaultAsOf } : {}
		}, u && u.domainId === t.id && Ie(t, u);
	}
	function Ie(e, t) {
		let n = Hl(t);
		r.value = n.view, i.value = n.state, a.value = n.filters, o.value = n.page, c.value = n.publication ?? Le(e), n.presentation && (s.value = n.presentation), l.value = null, Re(e, M()), Cp(e, n);
	}
	function Le(e) {
		if (!e.release) return;
		let t = e.metadata?.canonical;
		return {
			fingerprint: e.release.fingerprint,
			...t?.publication ? { publication: t.publication } : {}
		};
	}
	function Re(e, t) {
		let n = Le(e);
		if (t.publication && n && (t.publication.fingerprint !== n.fingerprint || t.publication.publication !== void 0 && t.publication.publication !== n.publication)) throw Error("Unresolved saved state: the domain publication changed. Reload the domain before running this query.");
	}
	function ze(e) {
		return [...e].sort((e, t) => (e.folder ?? "").localeCompare(t.folder ?? "", void 0, { sensitivity: "base" }) || e.name.localeCompare(t.name, void 0, { sensitivity: "base" }));
	}
	function Be() {
		o.value.number !== 1 && (o.value = {
			...o.value,
			number: 1
		});
	}
	function P(e, t) {
		let n = new Set(t);
		return Object.fromEntries(Object.entries(e ?? {}).filter(([e]) => n.has(e)));
	}
	function Ve() {
		C &&= (C.controller.abort(), null), y += 1;
	}
	function He(e, t, n) {
		let r = n ? {
			...e.debug ?? {},
			...n.countSql === void 0 ? {} : { countSql: n.countSql },
			...n.countParams === void 0 ? {} : { countParams: n.countParams }
		} : e.debug;
		return {
			...e,
			page: e.page ? {
				...e.page,
				totalRows: t,
				countDeferred: !1
			} : e.page,
			...r ? { debug: r } : {}
		};
	}
	function Ue() {
		b?.abort(), b = null, Ve(), v += 1, d.value = !1;
	}
	function We(e) {
		return e instanceof Error ? e.message : String(e);
	}
	function Ge(e) {
		return e instanceof Error && e.name === "AbortError";
	}
	let Ke = e.adapter.subscribeInvalidations?.(() => {
		!l.value || w || (w = !0, queueMicrotask(() => {
			w = !1, j({ refreshCount: !0 });
		}));
	});
	return je(() => {
		Ue(), Ke?.();
	}), {
		domains: t,
		domain: n,
		activeView: r,
		activeViewDescriptor: te,
		state: i,
		filters: a,
		fields: ee,
		page: o,
		canPreviousPage: ne,
		canNextPage: re,
		result: l,
		loading: T,
		error: f,
		savedViews: p,
		savedViewError: m,
		savedViewTargets: h,
		loadingSavedViews: g,
		load: ie,
		selectDomain: ae,
		setView: oe,
		setSelected: se,
		setColumns: E,
		setFieldConfigs: D,
		setPreventDenormalization: ce,
		setRowClickAction: le,
		setGroupBy: ue,
		setGroupConfigs: de,
		setRollup: he,
		setAggregateGrid: fe,
		setGridColorize: pe,
		setGridColorScale: me,
		setAggregates: ge,
		setFilters: O,
		setOrderBy: _e,
		setQueryOption: ve,
		setQueryLibrary: k,
		setChartType: ye,
		setGraphSeries: be,
		setGraphShowTable: xe,
		setGraphOption: Se,
		setGraphMeasures: Ce,
		setPage: Te,
		setPageSize: A,
		refreshSavedViews: Ee,
		saveCurrentView: Oe,
		deleteSavedView: ke,
		applySavedView: Ae,
		presentation: s,
		setTimezone: (e) => {
			s.value = {
				...s.value,
				timezone: e
			}, Be(), l.value = null;
		},
		setAsOf: (e) => {
			let t = e?.trim(), { asOf: n, ...r } = s.value;
			s.value = t ? {
				...r,
				asOf: t
			} : r, Be(), l.value = null;
		},
		currentRequest: M,
		currentSnapshot: Pe,
		restoreSnapshot: Me,
		showResult: Ne,
		cancel: Ue,
		execute: j
	};
}
//#endregion
//#region src/lib/apiConsole.ts
var Dy = /^\/(?!\/)[A-Za-z0-9/_.-]+(?:\?[^#\s]*)?$/u;
function Oy(e, t) {
	if (!e || !ky(e) || !t) return null;
	let { exportShape: n, ...r } = t;
	return `${e}#request=${encodeURIComponent(JSON.stringify(r))}`;
}
function ky(e) {
	if (!Dy.test(e)) return !1;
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
function Ay(e, t) {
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
function jy(e) {
	let t = Q(e, "domain");
	if (Vy(t.schema, Dl.domainDescriptor, "domain.schema"), t.schemaVersion !== 1) throw new Z("domain.schemaVersion", "expected 1");
	$(t.id, "domain.id"), $(t.name, "domain.name"), By(t.source, "domain.source"), Ky(t.capabilities, "domain.capabilities");
	let n = Ry(t.fields, "domain.fields"), r = /* @__PURE__ */ new Set();
	n.forEach((e, t) => {
		let n = Q(e, `domain.fields.${t}`), i = $(n.id, `domain.fields.${t}.id`);
		if (r.has(i)) throw new Z(`domain.fields.${t}.id`, `duplicate field '${i}'`);
		if (r.add(i), $(n.label, `domain.fields.${t}.label`), $(n.type, `domain.fields.${t}.type`), Uy(n.selectable, `domain.fields.${t}.selectable`), Uy(n.sortable, `domain.fields.${t}.sortable`), Uy(n.groupable, `domain.fields.${t}.groupable`), Uy(n.aggregatable, `domain.fields.${t}.aggregatable`), qy(n.filterOperators, `domain.fields.${t}.filterOperators`), qy(n.aggregateFunctions, `domain.fields.${t}.aggregateFunctions`), Uy(n.pickerHidden, `domain.fields.${t}.pickerHidden`), Hy(n.format, `domain.fields.${t}.format`), n.choices !== void 0 && Ry(n.choices, `domain.fields.${t}.choices`).forEach((e, n) => {
			let r = `domain.fields.${t}.choices.${n}`, i = Q(e, r);
			if (typeof i.value != "string" && typeof i.value != "boolean" && !Zy(i.value)) throw new Z(`${r}.value`, "expected a string, boolean, or finite number");
			$(i.label, `${r}.label`);
		}), n.dimension !== void 0) {
			let e = `domain.fields.${t}.dimension`, r = Q(n.dimension, e);
			$(r.keyField, `${e}.keyField`), $(r.displayField, `${e}.displayField`), Hy(r.label, `${e}.label`);
		}
		if (n.relationship !== void 0) {
			let e = `domain.fields.${t}.relationship`, r = Q(n.relationship, e), i = Ky(r.path, `${e}.path`);
			if (i.length === 0 || i.some((e) => e.length === 0)) throw new Z(`${e}.path`, "expected at least one non-empty relationship segment");
			if (Gy(r.cardinality, ["one", "many"], `${e}.cardinality`), $(r.collectionId, `${e}.collectionId`), $(r.collectionLabel, `${e}.collectionLabel`), $(r.targetSchema, `${e}.targetSchema`), $(r.field, `${e}.field`), r.cardinality === "many" && n.sortable !== !1) throw new Z(`domain.fields.${t}.sortable`, "expected false for a to-many field that cannot order root detail rows");
		}
	});
	let i = Ry(t.views, "domain.views"), a = /* @__PURE__ */ new Set();
	if (i.forEach((e, t) => {
		let n = Q(e, `domain.views.${t}`), r = $(n.id, `domain.views.${t}.id`);
		if (a.has(r)) throw new Z(`domain.views.${t}.id`, `duplicate view '${r}'`);
		a.add(r), $(n.label, `domain.views.${t}.label`), $(n.kind, `domain.views.${t}.kind`);
	}), t.detailActions !== void 0 && $y(t.detailActions, "domain.detailActions", r, ["modal", "iframe_modal"]), t.rowActions !== void 0 && $y(t.rowActions, "domain.rowActions", r, [
		"modal",
		"iframe_modal",
		"external_link",
		"record_editor"
	]), t.aggregatePresets !== void 0) {
		let e = /* @__PURE__ */ new Set();
		Ry(t.aggregatePresets, "domain.aggregatePresets").forEach((t, n) => {
			let i = `domain.aggregatePresets.${n}`, a = Q(t, i), o = $(a.id, `${i}.id`);
			if (e.has(o)) throw new Z(`${i}.id`, `duplicate aggregate preset '${o}'`);
			e.add(o), $(a.label, `${i}.label`);
			let s = $(a.field, `${i}.field`);
			if (!r.has(s)) throw new Z(`${i}.field`, `unknown field '${s}'`);
			$(a.function, `${i}.function`), Hy(a.alias, `${i}.alias`);
		});
	}
	if (t.bulkActions !== void 0 && eb(t.bulkActions, "domain.bulkActions", r, !1), t.actions !== void 0 && eb(t.actions, "domain.actions", r, !0), t.protocolFeatures !== void 0 && Ky(t.protocolFeatures, "domain.protocolFeatures"), t.recordEditors !== void 0 && Ry(t.recordEditors, "domain.recordEditors").forEach((e, t) => {
		let n = `domain.recordEditors.${t}`, r = Q(e, n);
		$(r.id, `${n}.id`), $(r.title, `${n}.title`), Ry(r.fields, `${n}.fields`).forEach((e, t) => {
			let r = Q(e, `${n}.fields.${t}`);
			$(r.field, `${n}.fields.${t}.field`), Gy(r.control, [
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
		Ry(e.segments, "domain.queryLibrary.segments").forEach((e, t) => {
			let r = Q(e, `domain.queryLibrary.segments.${t}`), i = $(r.id, `domain.queryLibrary.segments.${t}.id`);
			if (n.has(i)) throw new Z(`domain.queryLibrary.segments.${t}.id`, `duplicate segment '${i}'`);
			n.add(i), $(r.label, `domain.queryLibrary.segments.${t}.label`), Hy(r.description, `domain.queryLibrary.segments.${t}.description`), Ry(r.parameters, `domain.queryLibrary.segments.${t}.parameters`).forEach((e, n) => {
				let r = Q(e, `domain.queryLibrary.segments.${t}.parameters.${n}`);
				$(r.id, `domain.queryLibrary.segments.${t}.parameters.${n}.id`), $(r.label, `domain.queryLibrary.segments.${t}.parameters.${n}.label`), $(r.type, `domain.queryLibrary.segments.${t}.parameters.${n}.type`), Wy(r.required, `domain.queryLibrary.segments.${t}.parameters.${n}.required`);
			});
		});
		let i = /* @__PURE__ */ new Set();
		Ry(e.views, "domain.queryLibrary.views").forEach((e, t) => {
			let a = Q(e, `domain.queryLibrary.views.${t}`), o = $(a.id, `domain.queryLibrary.views.${t}.id`);
			if (i.has(o)) throw new Z(`domain.queryLibrary.views.${t}.id`, `duplicate query-library view '${o}'`);
			i.add(o), $(a.label, `domain.queryLibrary.views.${t}.label`), Hy(a.description, `domain.queryLibrary.views.${t}.description`), Ky(a.segments, `domain.queryLibrary.views.${t}.segments`).forEach((e, r) => {
				if (!n.has(e)) throw new Z(`domain.queryLibrary.views.${t}.segments.${r}`, `unknown segment '${e}'`);
			});
			let s = Q(a.preset, `domain.queryLibrary.views.${t}.preset`);
			Ky(s.selected, `domain.queryLibrary.views.${t}.preset.selected`).forEach((e, n) => {
				if (!r.has(e)) throw new Z(`domain.queryLibrary.views.${t}.preset.selected.${n}`, `unknown field '${e}'`);
			}), Ry(s.orderBy, `domain.queryLibrary.views.${t}.preset.orderBy`).forEach((e, n) => {
				let i = Q(e, `domain.queryLibrary.views.${t}.preset.orderBy.${n}`), a = $(i.field, `domain.queryLibrary.views.${t}.preset.orderBy.${n}.field`);
				if (!r.has(a)) throw new Z(`domain.queryLibrary.views.${t}.preset.orderBy.${n}.field`, `unknown field '${a}'`);
				Gy(i.direction, ["asc", "desc"], `domain.queryLibrary.views.${t}.preset.orderBy.${n}.direction`);
			});
		});
	}
	if (t.release !== void 0) {
		let e = Q(t.release, "domain.release");
		$(e.schema, "domain.release.schema"), $(e.id, "domain.release.id"), $(e.version, "domain.release.version"), Qy(e.fingerprint, "domain.release.fingerprint"), Hy(e.status, "domain.release.status");
	}
	if (t.artifacts !== void 0) {
		let e = Q(t.artifacts, "domain.artifacts");
		Object.entries(e).forEach(([e, t]) => {
			$(t, `domain.artifacts.${e}`);
		});
	}
}
function My(e) {
	let t = Q(e, "response");
	Vy(t.schema, Dl.queryResponse, "response.schema");
	let n = Ry(t.columns, "response.columns"), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
	n.forEach((e, t) => {
		let n = Q(e, `response.columns.${t}`), a = $(n.id, `response.columns.${t}.id`);
		r.add(a), $(n.label, `response.columns.${t}.label`);
		let o = $(n.type, `response.columns.${t}.type`);
		Uy(n.hidden, `response.columns.${t}.hidden`), Ny(n, `response.columns.${t}`), o === "nested" && (i.add(a), Ry(n.nestedFields, `response.columns.${t}.nestedFields`).forEach((e, n) => {
			let r = `response.columns.${t}.nestedFields.${n}`, i = Q(e, r);
			$(i.id, `${r}.id`), $(i.key, `${r}.key`), $(i.label, `${r}.label`), $(i.type, `${r}.type`), i.encoding !== void 0 && Gy(i.encoding, [
				"json",
				"decimal-string",
				"string",
				"rfc3339",
				"base64"
			], `${r}.encoding`), Uy(i.nullable, `${r}.nullable`), Uy(i.hidden, `${r}.hidden`), Ny(i, r);
		}));
	});
	let a = Ry(t.rows, "response.rows");
	if (a.forEach((e, t) => {
		let n = Q(e, `response.rows.${t}`);
		i.forEach((e) => {
			e in n && Ry(n[e], `response.rows.${t}.${e}`);
		});
	}), t.rowMeta !== void 0) {
		let e = Ry(t.rowMeta, "response.rowMeta");
		if (e.length !== a.length) throw new Z("response.rowMeta", "expected one metadata entry per result row");
		e.forEach((e, t) => {
			let n = Q(e, `response.rowMeta.${t}`);
			Yy(n.rollupLevel, `response.rowMeta.${t}.rollupLevel`), n.rollupKind !== void 0 && Gy(n.rollupKind, [
				"detail",
				"subtotal",
				"total"
			], `response.rowMeta.${t}.rollupKind`), n.drilldowns !== void 0 && Ry(n.drilldowns, `response.rowMeta.${t}.drilldowns`).forEach((e, n) => {
				let i = `response.rowMeta.${t}.drilldowns.${n}`, a = Q(e, i), o = $(a.columnId, `${i}.columnId`);
				if (!r.has(o)) throw new Z(`${i}.columnId`, `unknown result column '${o}'`);
				Ry(a.constraints, `${i}.constraints`).forEach((e, t) => {
					let n = `${i}.constraints.${t}`, r = Q(e, n);
					if ($(r.field, `${n}.field`), Gy(r.operator, ["equals", "is_null"], `${n}.operator`), r.operator === "equals" && !("value" in r)) throw new Z(`${n}.value`, "expected a value for equals");
				});
			});
		});
	}
	if (t.page !== void 0) {
		let e = Q(t.page, "response.page");
		Jy(e.number, "response.page.number"), Jy(e.size, "response.page.size"), Yy(e.totalRows, "response.page.totalRows"), Uy(e.hasMore, "response.page.hasMore"), Uy(e.countDeferred, "response.page.countDeferred");
	}
	if (t.chart !== void 0) {
		let e = Q(t.chart, "response.chart");
		Ry(e.labels, "response.chart.labels").forEach((e, t) => By(e, `response.chart.labels.${t}`)), Ry(e.series, "response.chart.series").forEach((e, t) => {
			let n = Q(e, `response.chart.series.${t}`);
			$(n.name, `response.chart.series.${t}.name`), Ry(n.values, `response.chart.series.${t}.values`).forEach((e, n) => {
				if (typeof e != "number" || !Number.isFinite(e)) throw new Z(`response.chart.series.${t}.values.${n}`, "expected a finite number");
			});
		});
	}
}
function Ny(e, t) {
	if (Hy(e.format, `${t}.format`), e.htmlFormat !== void 0 && Gy(e.htmlFormat, ["vin_last_six"], `${t}.htmlFormat`), e.link === void 0) return;
	let n = Q(e.link, `${t}.link`), r = $(n.urlTemplate, `${t}.link.urlTemplate`);
	if ($(n.targetField, `${t}.link.targetField`), !r.startsWith("/") || r.startsWith("//") || !r.includes("{{id}}") || r.includes("\\")) throw new Z(`${t}.link.urlTemplate`, "expected a same-application path containing {{id}}");
}
function Py(e) {
	let t = Q(e, "actionPreview");
	Vy(t.schema, Dl.actionPreview, "actionPreview.schema"), $(t.actionId, "actionPreview.actionId"), $(t.status, "actionPreview.status"), Hy(t.summary, "actionPreview.summary"), Yy(t.selectedCount, "actionPreview.selectedCount"), zy(t.inputs, "actionPreview.inputs", !0), $(t.previewToken, "actionPreview.previewToken"), Hy(t.expiresAt, "actionPreview.expiresAt");
}
function Fy(e) {
	let t = Q(e, "actionResult");
	Vy(t.schema, Dl.actionResult, "actionResult.schema"), $(t.actionId, "actionResult.actionId"), $(t.status, "actionResult.status"), Yy(t.appliedCount, "actionResult.appliedCount"), Hy(t.message, "actionResult.message"), t.receipt !== void 0 && Q(t.receipt, "actionResult.receipt");
}
function Iy(e) {
	return !Ly(e) || e.schema !== Dl.error || !Ly(e.error) || typeof e.error.code != "string" || e.error.code.length === 0 || typeof e.error.message != "string" || e.error.message.length === 0 ? null : e;
}
function Q(e, t) {
	if (!Ly(e)) throw new Z(t, "expected an object");
	return e;
}
function Ly(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Ry(e, t) {
	if (!Array.isArray(e)) throw new Z(t, "expected an array");
	return e;
}
function zy(e, t, n = !1) {
	let r = /* @__PURE__ */ new Set();
	Ry(e, t).forEach((e, i) => {
		let a = `${t}.${i}`, o = Q(e, a), s = $(o.id, `${a}.id`);
		if (r.has(s)) throw new Z(`${a}.id`, `duplicate action input '${s}'`);
		if (r.add(s), $(o.label, `${a}.label`), Gy(o.type, [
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
			Yy(e.minimumQueryLength, `${a}.lookup.minimumQueryLength`), Jy(e.resultLimit, `${a}.lookup.resultLimit`);
		}
		Wy(o.required, `${a}.required`), o.maxLength !== void 0 && Jy(o.maxLength, `${a}.maxLength`), Xy(o.minimum, `${a}.minimum`), Xy(o.maximum, `${a}.maximum`), Hy(o.choiceSource, `${a}.choiceSource`), Ry(o.choices, `${a}.choices`).forEach((e, t) => {
			let n = `${a}.choices.${t}`, r = Q(e, n);
			if (typeof r.value != "string" && !Zy(r.value)) throw new Z(`${n}.value`, "expected a string or finite number");
			$(r.label, `${n}.label`);
		});
	});
}
function $(e, t) {
	if (typeof e != "string" || e.length === 0) throw new Z(t, "expected a non-empty string");
	return e;
}
function By(e, t) {
	if (typeof e != "string") throw new Z(t, "expected a string");
	return e;
}
function Vy(e, t, n) {
	if (e !== t) throw new Z(n, `expected '${t}'`);
}
function Hy(e, t) {
	e !== void 0 && By(e, t);
}
function Uy(e, t) {
	if (e !== void 0 && typeof e != "boolean") throw new Z(t, "expected a boolean");
}
function Wy(e, t) {
	if (typeof e != "boolean") throw new Z(t, "expected a boolean");
}
function Gy(e, t, n) {
	if (typeof e != "string" || !t.includes(e)) throw new Z(n, `expected one of ${t.join(", ")}`);
}
function Ky(e, t) {
	return Ry(e, t).map((e, n) => $(e, `${t}.${n}`));
}
function qy(e, t) {
	e !== void 0 && Ky(e, t);
}
function Jy(e, t) {
	if (!Number.isInteger(e) || e < 1) throw new Z(t, "expected a positive integer");
	return e;
}
function Yy(e, t) {
	if (e !== void 0 && (!Number.isInteger(e) || e < 0)) throw new Z(t, "expected a non-negative integer");
}
function Xy(e, t) {
	if (e !== void 0 && !Zy(e)) throw new Z(t, "expected a finite number");
}
function Zy(e) {
	return typeof e == "number" && Number.isFinite(e);
}
function Qy(e, t) {
	let n = $(e, t);
	if (!/^sha256:[0-9a-f]{64}$/u.test(n)) throw new Z(t, "expected a sha256 fingerprint");
}
function $y(e, t, n, r) {
	let i = /* @__PURE__ */ new Set();
	Ry(e, t).forEach((e, a) => {
		let o = `${t}.${a}`, s = Q(e, o), c = $(s.id, `${o}.id`);
		if (i.has(c)) throw new Z(`${o}.id`, `duplicate detail action '${c}'`);
		i.add(c), $(s.name, `${o}.name`), Hy(s.description, `${o}.description`);
		let l = $(s.type, `${o}.type`);
		Gy(l, r, `${o}.type`), Ky(s.requiredFields, `${o}.requiredFields`).forEach((e, t) => {
			if (!n.has(e)) throw new Z(`${o}.requiredFields.${t}`, `unknown field '${e}'`);
		});
		let u = Q(s.payload, `${o}.payload`);
		Hy(u.title, `${o}.payload.title`), Hy(u.subtitleField, `${o}.payload.subtitleField`), u.size !== void 0 && Gy(u.size, [
			"sm",
			"md",
			"lg",
			"xl",
			"full",
			"third",
			"fullscreen"
		], `${o}.payload.size`), Uy(u.navigationEnabled, `${o}.payload.navigationEnabled`), Hy(u.urlTemplate, `${o}.payload.urlTemplate`), Hy(u.sandbox, `${o}.payload.sandbox`), Hy(u.referrerPolicy, `${o}.payload.referrerPolicy`), Hy(u.allow, `${o}.payload.allow`), (l === "iframe_modal" || l === "external_link") && $(u.urlTemplate, `${o}.payload.urlTemplate`), u.target !== void 0 && Gy(u.target, [
			"_self",
			"_blank",
			"_parent",
			"_top"
		], `${o}.payload.target`), l === "record_editor" && ($(u.editor, `${o}.payload.editor`), $(u.targetField, `${o}.payload.targetField`));
	});
}
function eb(e, t, n, r) {
	let i = /* @__PURE__ */ new Set();
	Ry(e, t).forEach((e, a) => {
		let o = `${t}.${a}`, s = Q(e, o), c = $(s.id, `${o}.id`);
		if (i.has(c)) throw new Z(`${o}.id`, `duplicate bulk action '${c}'`);
		i.add(c), $(s.label, `${o}.label`), Hy(s.description, `${o}.description`), $(s.submitLabel, `${o}.submitLabel`), Wy(s.destructive, `${o}.destructive`), Wy(s.previewRequired, `${o}.previewRequired`), zy(s.inputs, `${o}.inputs`, r);
		let l = Q(s.selection, `${o}.selection`);
		Gy(l.mode, ["multiple", "groups"], `${o}.selection.mode`);
		let u = $(l.targetField, `${o}.selection.targetField`);
		if (!n.has(u)) throw new Z(`${o}.selection.targetField`, `unknown field '${u}'`);
		let d = Jy(l.maxSelected, `${o}.selection.maxSelected`);
		if (l.presentation !== void 0 && Gy(l.presentation, [
			"toolbar",
			"row_dialog",
			"row_inline"
		], `${o}.selection.presentation`), l.minSelected !== void 0 && Jy(l.minSelected, `${o}.selection.minSelected`) > d) throw new Z(`${o}.selection.minSelected`, "expected at most maxSelected");
		if (l.eligibilityField !== void 0) {
			let e = $(l.eligibilityField, `${o}.selection.eligibilityField`);
			if (!n.has(e)) throw new Z(`${o}.selection.eligibilityField`, `unknown field '${e}'`);
		}
		Jy(l.maxGroups, `${o}.selection.maxGroups`), zy(l.groupInputs, `${o}.selection.groupInputs`);
		let f = /* @__PURE__ */ new Set();
		Ry(l.palette, `${o}.selection.palette`).forEach((e, t) => {
			let n = `${o}.selection.palette.${t}`, r = Q(e, n), i = $(r.id, `${n}.id`);
			if (f.has(i)) throw new Z(`${n}.id`, `duplicate action marker '${i}'`);
			f.add(i), $(r.label, `${n}.label`);
			let a = $(r.color, `${n}.color`);
			if (!/^#[0-9a-f]{6}$/iu.test(a)) throw new Z(`${n}.color`, "expected a six-digit hex color");
			$(r.symbol, `${n}.symbol`);
		});
		let p = /* @__PURE__ */ new Set();
		Ry(l.rowDetails, `${o}.selection.rowDetails`).forEach((e, t) => {
			let r = `${o}.selection.rowDetails.${t}`, i = Q(e, r), a = $(i.id, `${r}.id`);
			if (p.has(a)) throw new Z(`${r}.id`, `duplicate row detail '${a}'`);
			p.add(a);
			let s = $(i.field, `${r}.field`);
			if (!n.has(s)) throw new Z(`${r}.field`, `unknown field '${s}'`);
			$(i.label, `${r}.label`);
		});
	});
}
function tb(e) {
	let t = Q(e, "lookup");
	Vy(t.schema, "selecto.spa.lookup-results/v1", "lookup.schema"), Ry(t.results, "lookup.results").forEach((e, t) => {
		let n = Q(e, `lookup.results.${t}`);
		By(n.value, `lookup.results.${t}.value`), By(n.label, `lookup.results.${t}.label`), Hy(n.description, `lookup.results.${t}.description`);
	});
}
function nb(e) {
	let t = Q(e, "targets");
	Vy(t.schema, "selecto.spa.saved-view-targets/v1", "targets.schema"), Ry(t.targets, "targets.targets").forEach((e, t) => {
		let n = Q(e, `targets.targets.${t}`);
		$(n.id, `targets.targets.${t}.id`), $(n.label, `targets.targets.${t}.label`), Uy(n.default, `targets.targets.${t}.default`);
	});
}
function rb(e) {
	let t = Q(e, "page");
	Vy(t.schema, "selecto.spa.page-descriptor/v1", "page.schema"), $(t.id, "page.id"), $(t.title, "page.title"), $(t.domainId, "page.domainId"), Jy(t.pageSize, "page.pageSize"), Jy(t.maxPageSize, "page.maxPageSize"), Ry(t.views, "page.views").forEach((e, t) => {
		let n = Q(e, `page.views.${t}`);
		$(n.id, `page.views.${t}.id`), $(n.label, `page.views.${t}.label`);
	}), Ry(t.controls, "page.controls").forEach((e, t) => {
		let n = Q(e, `page.controls.${t}`);
		$(n.id, `page.controls.${t}.id`), Gy(n.kind, [
			"facet",
			"range",
			"search"
		], `page.controls.${t}.kind`), $(n.field, `page.controls.${t}.field`);
	});
}
function ib(e) {
	let t = Q(e, "pageResponse");
	if (Vy(t.schema, "selecto.spa.page-query-response/v1", "pageResponse.schema"), Q(t.view, "pageResponse.view"), My(t.result), Q(t.facets, "pageResponse.facets"), t.layout !== void 0 && t.layout !== null) {
		let e = Q(t.layout, "pageResponse.layout");
		Ry(e.columns, "pageResponse.layout.columns"), Ry(e.rows, "pageResponse.layout.rows");
	}
}
function ab(e) {
	let t = Q(e, "recordEditor");
	Vy(t.schema, "selecto.spa.record-editor/v1", "recordEditor.schema"), Q(t.editor, "recordEditor.editor"), Q(t.values, "recordEditor.values"), $(t.originalToken, "recordEditor.originalToken");
}
function ob(e) {
	let t = Q(e, "recordSave");
	Vy(t.schema, "selecto.spa.record-save-result/v1", "recordSave.schema"), $(t.status, "recordSave.status"), Wy(t.authorized, "recordSave.authorized"), t.authorized === !0 && $(t.originalToken, "recordSave.originalToken");
}
function sb(e) {
	let t = Q(e, "rowRefresh");
	Vy(t.schema, "selecto.spa.row-refresh/v1", "rowRefresh.schema"), $(t.primaryKey, "rowRefresh.primaryKey"), Ry(t.rows, "rowRefresh.rows"), Ry(t.tombstones, "rowRefresh.tombstones").forEach((e, t) => {
		$(Q(e, `rowRefresh.tombstones.${t}`).reason, `rowRefresh.tombstones.${t}.reason`);
	});
}
//#endregion
//#region src/api/httpClient.ts
var cb = class extends Error {
	status;
	code;
	issues;
	details;
	requestId;
	constructor(e, t) {
		super(t.error.message), this.name = "SelectoHttpError", this.status = e, this.code = t.error.code, this.issues = t.error.issues, this.details = t.error.details, this.requestId = t.error.requestId;
	}
};
function lb(e = {}) {
	let t = ub(e.baseUrl ?? "/api/selecto"), n = Ay(e), r = e.validateResponses ?? !0, i = e.wsUrl, a, o = /* @__PURE__ */ new Set(), s = null, c = null;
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
			let e = Iy(l) ?? {
				schema: Dl.error,
				error: {
					code: "http_error",
					message: `Selecto request failed: ${c.status} ${c.statusText}`.trim()
				}
			};
			throw new cb(c.status, e);
		}
		return l;
	}
	return {
		async listDomains() {
			let e = await d("/domains");
			if (!Array.isArray(e)) throw Error("Selecto domains response must be an array.");
			return r && e.forEach(jy), e;
		},
		async getDomain(t, n) {
			let o = new URLSearchParams();
			if (n?.queryOptions) for (let [e, t] of Object.entries(n.queryOptions)) t != null && t !== "" && o.set(e, t);
			let s = o.toString() ? `?${o.toString()}` : "", c = await d(`/domains/${encodeURIComponent(t)}${s}`);
			r && jy(c);
			let l = c;
			return a = l.id, !e.wsUrl && l.artifacts?.websocket && (i = l.artifacts.websocket), u(), l;
		},
		execute(t, n) {
			return e.validateRequests ? this.getDomain(t.domainId).then((e) => (Cp(e, t), f(t, n?.signal))) : f(t, n?.signal);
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
			return r && nb(t), t.targets;
		},
		async lookupActionInput(e, t) {
			let n = new URLSearchParams({
				domain: e.domainId,
				q: e.query
			});
			e.selectedIds.forEach((e) => n.append("selectedIds[]", String(e)));
			let i = await d(`/actions/${encodeURIComponent(e.actionId)}/lookups/${encodeURIComponent(e.inputId)}?${n}`, { signal: t?.signal });
			return r && tb(i), i;
		},
		async listPages() {
			let e = await d("/pages");
			if (!e || !Array.isArray(e.pages)) throw Error("Selecto page list must contain a pages array.");
			return e.pages;
		},
		async getPage(e) {
			let t = await d(`/pages/${encodeURIComponent(e)}`);
			return r && rb(t), t;
		},
		async queryPage(e, t) {
			let n = await d(`/pages/${encodeURIComponent(e.pageId)}/query`, {
				method: "POST",
				body: JSON.stringify(e),
				signal: t?.signal
			});
			return r && ib(n), n;
		},
		async loadRecordEditor(e) {
			let t = new URLSearchParams({
				domain: e.domainId,
				editor: e.editorId
			}), n = await d(`/records/${encodeURIComponent(String(e.recordId))}/editor?${t}`);
			return r && ab(n), n;
		},
		async saveRecord(e) {
			let t = await d(`/records/${encodeURIComponent(String(e.recordId))}/editor`, {
				method: "POST",
				body: JSON.stringify(e)
			});
			return r && ob(t), t;
		},
		async refreshRows(e) {
			let t = await d("/rows/refresh", {
				method: "POST",
				body: JSON.stringify(e)
			});
			return r && sb(t), t;
		},
		async previewAction(e, t) {
			let n = await d(`/actions/${encodeURIComponent(e)}/preview`, {
				method: "POST",
				body: JSON.stringify(t)
			});
			return r && Py(n), n;
		},
		async applyAction(e, t) {
			let n = await d(`/actions/${encodeURIComponent(e)}/apply`, {
				method: "POST",
				body: JSON.stringify(t)
			});
			return r && Fy(n), n;
		},
		async export(t, n) {
			return e.validateRequests && Cp(await this.getDomain(t.domainId), t), await p(t, n);
		}
	};
	async function f(e, t) {
		let n = await d("/query", {
			method: "POST",
			body: JSON.stringify(e),
			signal: t
		});
		return r && My(n), n;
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
			let e = Iy(await c.json().catch(() => null)) ?? {
				schema: Dl.error,
				error: {
					code: "http_error",
					message: `Selecto export failed: ${c.status} ${c.statusText}`.trim()
				}
			};
			throw new cb(c.status, e);
		}
		return {
			data: await c.blob(),
			filename: db(c, `${r.domainId}-export.${i}`),
			contentType: c.headers.get("content-type") ?? "application/octet-stream"
		};
	}
}
function ub(e) {
	return e.endsWith("/") ? e.slice(0, -1) : e;
}
function db(e, t) {
	let n = e.headers.get("content-disposition") ?? "", r = n.match(/filename\*=UTF-8''([^;]+)/iu)?.[1];
	return r ? decodeURIComponent(r) : n.match(/filename="([^"]+)"/u)?.[1] ?? t;
}
//#endregion
//#region src/adapters/canonical.ts
function fb(e) {
	let t = Zf(mb(e));
	return {
		transport: "canonical",
		async listDomains() {
			let e = await t.listDomains();
			return e.forEach(jy), e;
		},
		async getDomain(e) {
			let n = await t.getDomain(e);
			return jy(n), n;
		},
		async execute(e, n) {
			let r = await t.execute({
				...e,
				state: { ...e.state }
			}, n);
			return My(r), r;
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
			return My(r), r;
		},
		getNestedDetailContext(e, n) {
			return t.getNestedDetailContext(e, n);
		},
		async executeNestedDetailIntent(e, n) {
			return t.executeNestedDetailIntent(e, n);
		}
	};
}
async function pb(e) {
	let t = e.baseUrl.replace(/\/+$/, ""), n = (e.canonicalBaseUrl ?? (e.mode === "canonical" ? t : `${t}/canonical`)).replace(/\/+$/, ""), r = e.catalogPath ?? `${n}/catalog`;
	return await Df({
		...mb({
			...e,
			baseUrl: n,
			catalogPath: r
		}),
		mode: e.mode ?? "auto"
	}) === "canonical" ? fb({
		...e,
		baseUrl: n,
		catalogPath: r
	}) : lb({
		...e,
		baseUrl: t
	});
}
function mb(e) {
	if (!/^https?:\/\//u.test(e.baseUrl)) return {
		...e,
		fetch: Ay(e)
	};
	let t = new URL(e.baseUrl);
	if (t.username || t.password || t.search || t.hash) throw Error("Invalid canonical base URL");
	let n = new URL(e.catalogPath ?? `${t.pathname.replace(/\/+$/, "")}/catalog`, t.origin);
	if (n.origin !== t.origin || n.username || n.password || n.search || n.hash) throw Error("Canonical catalog must use the configured host origin");
	return {
		...e,
		baseUrl: t.pathname,
		catalogPath: n.pathname,
		fetch: Ay(e, t.origin)
	};
}
//#endregion
//#region src/lib/rootPredicateState.ts
function hb(e) {
	if (globalThis.location === void 0 || e === "disabled") return null;
	if (e === "private") {
		let e = globalThis.history?.state;
		return e?.selectoRoot === !0 && typeof e.rootStateRaw == "string" ? e.rootStateRaw : null;
	}
	let t = new URLSearchParams(globalThis.location.search).get(zl);
	if (!t) return null;
	try {
		let e = JSON.parse(decodeURIComponent(t));
		if (e && typeof e == "object" && ("format" in e || "intent" in e)) return t;
	} catch {}
	return null;
}
function gb(e, t) {
	if (!e || !ky(e)) return null;
	try {
		return `${e}#request=${ap(t)}`;
	} catch {
		return null;
	}
}
//#endregion
//#region src/lib/nestedDetailState.ts
var _b = "nested_state";
function vb(e, t, n) {
	return {
		raw: e,
		error: t,
		refusal: ju(Mu(Error(t), n))
	};
}
function yb(e) {
	if (!e || typeof e != "object" || !("selectoNested" in e) || e.selectoNested !== !0) return {
		raw: null,
		error: null
	};
	let t = e, n = typeof t.nestedStateRaw == "string" ? t.nestedStateRaw : JSON.stringify(t.nestedStateRaw ?? null);
	return t.selectoRoot === !0 ? vb(n, "Conflicting saved query modes.", "invalid-nested-state") : typeof t.nestedStateRaw == "string" ? {
		raw: n,
		error: null
	} : vb(n, "Invalid private nested state.", "invalid-nested-state");
}
function bb(e) {
	if (e === "disabled" || typeof location > "u") return {
		raw: null,
		error: null
	};
	if (e === "private") return yb(globalThis.history?.state);
	let t = new URLSearchParams(location.search), n = t.getAll(_b);
	return n.length ? n.length === 1 ? t.has("selecto_state") ? vb(n[0], "Conflicting saved query modes.", "invalid-nested-state") : {
		raw: n[0],
		error: null
	} : vb(n[0], "Duplicate nested state slots.", "duplicate-state-slot") : {
		raw: null,
		error: null
	};
}
function xb(e, t) {
	if (!e) return null;
	try {
		return vp(e, t);
	} catch {
		return null;
	}
}
//#endregion
//#region src/components/RootPredicateNodeEditor.vue?vue&type=script&setup=true&lang.ts
var Sb = ["data-node-kind", "data-node-path"], Cb = { class: "selecto-control" }, wb = ["value", "aria-label"], Tb = { key: 0 }, Eb = { class: "selecto-root-node__actions" }, Db = { class: "selecto-control" }, Ob = ["value", "aria-label"], kb = ["value"], Ab = ["value"], jb = { class: "selecto-control" }, Mb = ["value", "aria-label"], Nb = ["value"], Pb = {
	key: 0,
	class: "selecto-control"
}, Fb = ["value", "aria-label"], Ib = [
	"value",
	"aria-label",
	"inputmode",
	"placeholder"
], Lb = ["aria-label"], Rb = /* @__PURE__ */ cr({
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
				H("legend", null, A(i.value === "leaf" ? "Condition" : i.value.toUpperCase()), 1),
				i.value === "leaf" ? o.value ? (z(), B(R, { key: 1 }, [
					H("label", Db, [n[11] ||= H("span", null, "Field", -1), H("select", {
						value: o.value.field,
						"aria-label": `Field at ${e.path}`,
						onChange: n[4] ||= (e) => g(c(e))
					}, [s.value ? G("", !0) : (z(), B("option", {
						key: 0,
						value: o.value.field
					}, A(o.value.field) + " (unresolved)", 9, kb)), (z(!0), B(R, null, L(e.fields, (e) => (z(), B("option", {
						key: e.id,
						value: e.id
					}, A(e.label), 9, Ab))), 128))], 40, Ob)]),
					H("label", jb, [n[12] ||= H("span", null, "Operator", -1), H("select", {
						value: o.value.op,
						"aria-label": `Operator at ${e.path}`,
						onChange: n[5] ||= (e) => _(c(e))
					}, [(z(!0), B(R, null, L(s.value?.operators ?? [o.value.op], (e) => (z(), B("option", {
						key: e,
						value: e
					}, A(e), 9, Nb))), 128))], 40, Mb)]),
					l(o.value.op) ? G("", !0) : (z(), B("label", Pb, [n[14] ||= H("span", null, "Value", -1), s.value?.type === "boolean" ? (z(), B("select", {
						key: 0,
						value: String(o.value.value),
						"aria-label": `Value at ${e.path}`,
						onChange: n[6] ||= (e) => v(c(e) === "true")
					}, [...n[13] ||= [H("option", { value: "true" }, "true", -1), H("option", { value: "false" }, "false", -1)]], 40, Fb)) : (z(), B("input", {
						key: 1,
						type: "text",
						value: String(o.value.value ?? ""),
						"aria-label": `Value at ${e.path}`,
						inputmode: s.value?.type === "integer" || s.value?.type === "decimal" ? "decimal" : "text",
						placeholder: s.value?.type === "date" ? "YYYY-MM-DD" : void 0,
						onInput: n[7] ||= (e) => v(c(e))
					}, null, 40, Ib))]))
				], 64)) : G("", !0) : (z(), B(R, { key: 0 }, [
					H("label", Cb, [n[10] ||= H("span", null, "Group", -1), H("select", {
						value: i.value,
						"aria-label": `Group at ${e.path}`,
						onChange: n[0] ||= (e) => f(c(e))
					}, [...n[9] ||= [H("option", { value: "and" }, "AND", -1), H("option", { value: "or" }, "OR", -1)]], 40, wb)]),
					a.value.length === 0 ? (z(), B("p", Tb, "Empty " + A(i.value.toUpperCase()) + " group: add a condition before running.", 1)) : G("", !0),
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
					H("div", Eb, [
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
				}, "Remove", 8, Lb)) : G("", !0)
			], 8, Sb);
		};
	}
}), zb = { class: "selecto-root-predicate-editor" }, Bb = { class: "selecto-control" }, Vb = ["value"], Hb = ["disabled"], Ub = { key: 0 }, Wb = /* @__PURE__ */ cr({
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
		return (t, n) => (z(), B("div", zb, [H("label", Bb, [n[4] ||= H("span", null, "Predicate root", -1), H("select", {
			value: i.value,
			"aria-label": "Predicate root",
			onChange: n[0] ||= (e) => o(e.target.value)
		}, [
			n[1] ||= H("option", { value: "absent" }, "No predicate", -1),
			H("option", {
				value: "leaf",
				disabled: i.value === "and" || i.value === "or"
			}, "Condition", 8, Hb),
			n[2] ||= H("option", { value: "and" }, "AND", -1),
			n[3] ||= H("option", { value: "or" }, "OR", -1)
		], 40, Vb)]), e.modelValue.kind === "absent" ? (z(), B("p", Ub, "No predicate. All authorized rows may match.")) : (z(), V(Rb, {
			key: 1,
			"model-value": e.modelValue.tree,
			fields: e.fields,
			removable: !1,
			"onUpdate:modelValue": a
		}, null, 8, ["model-value", "fields"]))]));
	}
}), Gb = {
	class: "selecto-root-workspace",
	"aria-label": "Recursive query workspace"
}, Kb = { class: "selecto-root-workspace__actions" }, qb = ["href"], Jb = ["href"], Yb = {
	key: 0,
	role: "alert",
	class: "selecto-alert"
}, Xb = { key: 1 }, Zb = {
	key: 2,
	class: "selecto-root-run"
}, Qb = {
	key: 3,
	class: "selecto-root-workspace__body"
}, $b = { "aria-label": "Recursive query controls" }, ex = { class: "selecto-root-selection" }, tx = [
	"value",
	"checked",
	"aria-label",
	"onChange"
], nx = { "aria-label": "Column order" }, rx = [
	"disabled",
	"aria-label",
	"onClick"
], ix = [
	"disabled",
	"aria-label",
	"onClick"
], ax = { class: "selecto-control" }, ox = [
	"value",
	"aria-label",
	"onChange"
], sx = ["value"], cx = { class: "selecto-control" }, lx = [
	"value",
	"aria-label",
	"onChange"
], ux = ["aria-label", "onClick"], dx = { class: "selecto-root-paging" }, fx = { class: "selecto-control" }, px = ["value"], mx = { class: "selecto-control" }, hx = ["value"], gx = { class: "selecto-control" }, _x = ["value"], vx = { class: "selecto-control" }, yx = ["value"], bx = { class: "selecto-root-run" }, xx = { role: "status" }, Sx = {
	key: 0,
	"aria-label": "Recursive results pagination",
	class: "selecto-root-pagination"
}, Cx = ["disabled"], wx = ["disabled"], Tx = {
	open: "",
	class: "selecto-root-state"
}, Ex = { class: "selecto-control" }, Dx = ["value"], Ox = /* @__PURE__ */ cr({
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
		let t = e, n = /* @__PURE__ */ F(t.context), r = /* @__PURE__ */ F(null), i = /* @__PURE__ */ F(t.initialStateRaw ?? ""), a = /* @__PURE__ */ F(!!t.initialStateRaw), o = /* @__PURE__ */ F(!1), s = /* @__PURE__ */ F(null), c = /* @__PURE__ */ F(null), l = /* @__PURE__ */ F(!1), u = 0, d = null, f = !1, p = null, m = null, h = K(() => s.value?.metadata?.canonical?.hasMore === !0), g = K(() => r.value && !o.value ? gb(t.consolePath, v()) : null), _ = K(() => {
			if (!r.value || o.value || typeof location > "u") return null;
			try {
				let e = new URL(location.href);
				return e.searchParams.set(zl, ap(v())), e.searchParams.delete(Bl), e.searchParams.delete(_b), e.toString();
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
				e === u && (c.value = fe(t));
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
				let s = op(i.value);
				if (r.value = s.intent, !t.adapter.getRootPredicateContext) throw Error("Recursive predicates are unavailable for this publication.");
				let c = await t.adapter.getRootPredicateContext(s.intent.binding.domain_id, { signal: l.signal });
				return e === u && (n.value = c, np(s.intent, c), o.value = !1, a.value = !1, i.value.trimStart().startsWith("{") || C(), !0);
			} catch (t) {
				return e === u && (o.value = !0, c.value = `Unresolved saved state: ${fe(t)}`), !1;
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
				n.value = r, np(p, r), ue(e, !0);
				let a = await t.adapter.executeRootPredicateIntent(p, { signal: i.signal });
				return f === u ? (s.value = a, a) : null;
			} catch (e) {
				return f === u && !(e instanceof Error && e.name === "AbortError") && (c.value = fe(e)), null;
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
		async function ce() {
			r.value && h.value && (w({ offset: r.value.offset + r.value.limit }), await se());
		}
		async function le() {
			(a.value || o.value) && !await (m ?? ae()) || (c.value = null, !o.value && r.value && ue(!1, !1));
		}
		function ue(e, n) {
			if (!(t.urlState === "disabled" || typeof history > "u" || !r.value)) try {
				let r = ap(v()), i = new URL(location.href);
				i.searchParams.delete(zl), i.searchParams.delete(Bl), i.searchParams.delete(_b), t.urlState === "shareable" && i.searchParams.set(zl, r);
				let a = {
					...history.state && typeof history.state == "object" ? { ...history.state } : {},
					selectoRoot: !0,
					selectoNested: !1,
					rootStateRaw: JSON.stringify(v()),
					rootExecuted: n
				};
				delete a.nestedStateRaw, e ? history.pushState(a, "", i) : history.replaceState(a, "", i);
			} catch (e) {
				c.value = fe(e);
			}
		}
		async function de(e) {
			!e.state?.selectoRoot || typeof e.state.rootStateRaw != "string" || (i.value = e.state.rootStateRaw, a.value = !0, await ae() && !o.value && e.state.rootExecuted === !0 && await se(!1));
		}
		function fe(e) {
			return e instanceof Error ? e.message : String(e);
		}
		return Hn(() => t.context, (e) => {
			n.value = e, !f && (t.initialStateRaw !== void 0 && t.initialStateRaw !== null ? (f = !0, p = ae()) : e && (f = !0, re(e)));
		}, { immediate: !0 }), Or(async () => {
			t.urlState !== "disabled" && window.addEventListener("popstate", de), !(p && !await p) && t.initialExecuted && !o.value && se(!1);
		}), jr(() => {
			E(), window.removeEventListener("popstate", de);
		}), yr(() => {
			t.urlState !== "disabled" && window.addEventListener("popstate", de);
		}), br(() => {
			E(), window.removeEventListener("popstate", de);
		}), (t, a) => (z(), B("section", Gb, [
			H("div", Kb, [
				H("button", {
					type: "button",
					class: "selecto-button",
					onClick: ie
				}, "New recursive query"),
				e.urlState === "disabled" ? G("", !0) : (z(), B("button", {
					key: 0,
					type: "button",
					class: "selecto-button",
					onClick: le
				}, A(e.urlState === "private" ? "Save private state" : "Update permalink"), 1)),
				e.urlState === "shareable" && _.value ? (z(), B("a", {
					key: 1,
					class: "selecto-button",
					href: _.value
				}, "Permalink", 8, qb)) : G("", !0),
				e.urlState === "shareable" && g.value ? (z(), B("a", {
					key: 2,
					class: "selecto-button",
					href: g.value,
					target: "_blank",
					rel: "noopener",
					"data-selecto-api-console": ""
				}, "API", 8, Jb)) : G("", !0)
			]),
			c.value ? (z(), B("div", Yb, A(c.value), 1)) : G("", !0),
			n.value ? G("", !0) : (z(), B("p", Xb, "Recursive predicates are unavailable for this publication.")),
			r.value ? G("", !0) : (z(), B("div", Zb, [H("button", {
				type: "button",
				class: "selecto-button selecto-button--primary",
				onClick: a[0] ||= (e) => se()
			}, "Run query")])),
			r.value ? (z(), B("div", Qb, [H("aside", $b, [
				H("fieldset", ex, [
					a[7] ||= H("legend", null, "Selected columns", -1),
					(z(!0), B(R, null, L(n.value?.features.fields ?? [], (e) => (z(), B("label", { key: e.id }, [H("input", {
						type: "checkbox",
						value: e.id,
						checked: r.value.select.includes(e.id),
						"aria-label": `Select ${e.label}`,
						onChange: (t) => ee(e.id, t.target.checked)
					}, null, 40, tx), W(" " + A(e.label), 1)]))), 128)),
					H("ol", nx, [(z(!0), B(R, null, L(r.value.select, (e, t) => (z(), B("li", { key: e }, [
						W(A(S(e)) + " ", 1),
						H("button", {
							type: "button",
							disabled: t === 0,
							"aria-label": `Move ${S(e)} column earlier`,
							onClick: (e) => te(t, -1)
						}, "↑", 8, rx),
						H("button", {
							type: "button",
							disabled: t === r.value.select.length - 1,
							"aria-label": `Move ${S(e)} column later`,
							onClick: (e) => te(t, 1)
						}, "↓", 8, ix)
					]))), 128))])
				]),
				U(Wb, {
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
						H("label", ax, [a[8] ||= H("span", null, "Sort field", -1), H("select", {
							value: e.field,
							"aria-label": `Sort field ${t + 1}`,
							onChange: (e) => T(t, { field: y(e) })
						}, [(z(!0), B(R, null, L(n.value?.features.fields ?? [], (e) => (z(), B("option", {
							key: e.id,
							value: e.id
						}, A(e.label), 9, sx))), 128))], 40, ox)]),
						H("label", cx, [a[10] ||= H("span", null, "Direction", -1), H("select", {
							value: e.direction,
							"aria-label": `Sort direction ${t + 1}`,
							onChange: (e) => T(t, { direction: y(e) })
						}, [...a[9] ||= [H("option", { value: "asc" }, "asc", -1), H("option", { value: "desc" }, "desc", -1)]], 40, lx)]),
						H("button", {
							type: "button",
							"aria-label": `Remove sort ${t + 1}`,
							onClick: (e) => w({
								order_by: r.value.order_by.filter((e, n) => n !== t),
								offset: 0
							})
						}, "Remove sort", 8, ux)
					]))), 128)),
					H("button", {
						type: "button",
						class: "selecto-button",
						onClick: ne
					}, "Add sort")
				]),
				H("div", dx, [
					H("label", fx, [a[12] ||= H("span", null, "Limit", -1), H("input", {
						type: "number",
						min: "1",
						max: "100",
						value: r.value.limit,
						"aria-label": "Recursive limit",
						onInput: a[2] ||= (e) => w({
							limit: x(e),
							offset: 0
						})
					}, null, 40, px)]),
					H("label", mx, [a[13] ||= H("span", null, "Offset", -1), H("input", {
						type: "number",
						min: "0",
						max: "100000",
						value: r.value.offset,
						"aria-label": "Recursive offset",
						onInput: a[3] ||= (e) => w({ offset: x(e) })
					}, null, 40, hx)]),
					H("label", gx, [a[14] ||= H("span", null, "Timezone", -1), H("input", {
						type: "text",
						value: r.value.presentation.timezone,
						"aria-label": "Execution timezone",
						onInput: a[4] ||= (e) => w({ presentation: {
							...r.value.presentation,
							timezone: y(e)
						} })
					}, null, 40, _x)]),
					H("label", vx, [a[15] ||= H("span", null, "Locale", -1), H("input", {
						type: "text",
						value: r.value.presentation.locale,
						"aria-label": "Presentation locale",
						onInput: a[5] ||= (e) => w({ presentation: {
							...r.value.presentation,
							locale: y(e)
						} })
					}, null, 40, yx)])
				])
			]), H("main", null, [
				H("div", bx, [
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
					H("span", xx, A(l.value ? "Running…" : ""), 1)
				]),
				U(jv, {
					response: s.value,
					"active-view": "detail",
					"chart-type": "bar",
					loading: l.value,
					"exact-scalars": !0
				}, null, 8, ["response", "loading"]),
				s.value ? (z(), B("nav", Sx, [
					H("button", {
						type: "button",
						class: "selecto-button",
						disabled: r.value.offset === 0 || l.value,
						onClick: D
					}, "Previous", 8, Cx),
					H("span", null, A(h.value ? "More rows available" : "No more rows"), 1),
					H("button", {
						type: "button",
						class: "selecto-button",
						disabled: !h.value || l.value,
						onClick: ce
					}, "Next", 8, wx)
				])) : G("", !0)
			])])) : G("", !0),
			H("details", Tx, [
				a[17] ||= H("summary", null, "Recursive state", -1),
				H("label", Ex, [a[16] ||= H("span", null, "Recursive state JSON", -1), H("textarea", {
					value: i.value,
					"aria-label": "Recursive state JSON",
					rows: "10",
					spellcheck: "false",
					onInput: b
				}, null, 40, Dx)]),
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
function kx(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error(`${t}: expected object`);
	return e;
}
function Ax(e, t, n) {
	if (Object.keys(e).length !== t.length || t.some((t) => !Object.hasOwn(e, t))) throw Error(`${n}: unexpected or missing members`);
}
function jx(e, t) {
	if (!Array.isArray(e)) throw Error(`${t}: expected array`);
	return e;
}
function Mx(e, t, n) {
	fp(t, n);
	let r = kx(e, "nested response");
	if (Ax(r, [
		"schema",
		"columns",
		"rows",
		"page",
		"metadata"
	], "nested response"), r.schema !== "selecto.spa.query-response/v1") throw Error("Invalid nested result schema.");
	let i = kx(kx(r.metadata, "metadata").canonical, "canonical");
	Ax(kx(r.metadata, "metadata"), ["canonical"], "metadata"), Ax(i, [
		"profile",
		"fingerprint",
		"publication",
		"hasMore",
		"nestedContext",
		"completeChildren"
	], "canonical");
	let a = Ad(n.features), o = kx(i.nestedContext, "nested context");
	if (Ax(o, Object.keys(a), "nested context"), i.profile !== "canonical_nested_detail.v1" || i.completeChildren !== !0 || typeof i.hasMore != "boolean" || i.fingerprint !== t.binding.fingerprint || i.publication !== t.binding.publication || Object.entries(a).some(([e, t]) => o[e] !== t)) throw Error("Nested result context or completeness changed.");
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
		let r = kx(e, n);
		Ax(r, Object.keys(t), n);
		for (let [e, i] of Object.entries(t)) if (e === "nestedFields") {
			let t = jx(r[e], n), a = i;
			if (t.length !== a.length) throw Error("Nested child descriptors changed.");
			t.forEach((e, t) => p(e, a[t], `${n}.${t}`));
		} else if (r[e] !== i) throw Error(`${n}.${e}: descriptor changed`);
	}
	let m = jx(r.columns, "columns");
	if (m.length !== f.length) throw Error("Nested selected columns changed.");
	m.forEach((e, t) => p(e, f[t], `columns.${t}`));
	let h = kx(r.page, "page");
	if (Ax(h, ["number", "size"], "page"), h.number !== Math.floor(t.offset / t.limit) + 1 || h.size !== t.limit) throw Error("Nested result page changed.");
	let g = jx(r.rows, "rows");
	if (g.length > t.limit) throw Error("Nested parent limit exceeded.");
	let _ = 0;
	if (g.forEach((e, n) => {
		let r = kx(e, `rows.${n}`);
		Ax(r, f.map((e) => e.id), `rows.${n}`), t.select.forEach((e) => {
			if (!Array.isArray(e)) {
				Pd(r[e], c.get(e), `rows.${n}.${e}`);
				return;
			}
			let t = jx(r[s.id], `rows.${n}.${s.id}`);
			if (t.length > 20) throw Error("Nested child limit exceeded.");
			_ += t.length, t.forEach((e, t) => {
				let n = kx(e, `children.${t}`);
				Ax(n, u, `children.${t}`), u.forEach((e) => Pd(n[e], l.get(e), `children.${t}.${e}`));
			});
		});
	}), _ > 500) throw Error("Nested total child limit exceeded.");
}
//#endregion
//#region src/components/NestedDetailEditor.vue?vue&type=script&setup=true&lang.ts
var Nx = { "aria-label": "Nested detail controls" }, Px = [
	"checked",
	"aria-label",
	"onChange"
], Fx = { class: "selecto-control" }, Ix = ["value"], Lx = ["value"], Rx = [
	"checked",
	"aria-label",
	"onChange"
], zx = { "aria-label": "Child column order" }, Bx = [
	"disabled",
	"aria-label",
	"onClick"
], Vx = [
	"disabled",
	"aria-label",
	"onClick"
], Hx = { "aria-label": "Nested column order" }, Ux = [
	"disabled",
	"aria-label",
	"onClick"
], Wx = [
	"disabled",
	"aria-label",
	"onClick"
], Gx = { class: "selecto-control" }, Kx = [
	"value",
	"aria-label",
	"onChange"
], qx = ["value"], Jx = { class: "selecto-control" }, Yx = [
	"value",
	"aria-label",
	"onChange"
], Xx = ["value"], Zx = {
	key: 0,
	class: "selecto-control"
}, Qx = [
	"value",
	"aria-label",
	"onChange"
], $x = [
	"value",
	"aria-label",
	"onInput"
], eS = ["aria-label", "onClick"], tS = ["disabled"], nS = { class: "selecto-control" }, rS = [
	"value",
	"aria-label",
	"onChange"
], iS = ["value"], aS = { class: "selecto-control" }, oS = [
	"value",
	"aria-label",
	"onChange"
], sS = ["aria-label", "onClick"], cS = ["disabled"], lS = { class: "selecto-control" }, uS = ["value"], dS = { class: "selecto-control" }, fS = ["value"], pS = { class: "selecto-control" }, mS = ["value"], hS = /* @__PURE__ */ cr({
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
		return (t, n) => (z(), B("aside", Nx, [
			H("fieldset", null, [n[4] ||= H("legend", null, "Parent columns", -1), (z(!0), B(R, null, L(e.features.root_fields, (t) => (z(), B("label", {
				key: t.id,
				class: "selecto-nested-choice"
			}, [H("input", {
				type: "checkbox",
				checked: e.modelValue.select.includes(t.id),
				"aria-label": `Select parent ${t.label}`,
				onChange: (e) => d(t.id, s(e))
			}, null, 40, Px), W(" " + A(t.label), 1)]))), 128))]),
			H("fieldset", null, [
				n[6] ||= H("legend", null, "Child collection", -1),
				H("label", Fx, [n[5] ||= H("span", null, "Collection", -1), H("select", {
					value: e.modelValue.collection_id,
					"aria-label": "Nested collection",
					onChange: n[0] ||= (e) => u({ collection_id: o(e) })
				}, [(z(!0), B(R, null, L(e.features.collections, (e) => (z(), B("option", {
					key: e.id,
					value: e.id
				}, A(e.label), 9, Lx))), 128))], 40, Ix)]),
				(z(!0), B(R, null, L(i.value.fields, (e) => (z(), B("label", {
					key: e.id,
					class: "selecto-nested-choice"
				}, [H("input", {
					type: "checkbox",
					checked: a.value.includes(e.id),
					"aria-label": `Select child ${e.label}`,
					onChange: (t) => f(e.id, s(t))
				}, null, 40, Rx), W(" " + A(e.label), 1)]))), 128)),
				H("ol", zx, [(z(!0), B(R, null, L(a.value, (e, t) => (z(), B("li", { key: e }, [
					W(A(l(e)) + " ", 1),
					H("button", {
						type: "button",
						disabled: t === 0,
						"aria-label": `Move ${l(e)} child earlier`,
						onClick: (e) => h(t, -1)
					}, "↑", 8, Bx),
					H("button", {
						type: "button",
						disabled: t === a.value.length - 1,
						"aria-label": `Move ${l(e)} child later`,
						onClick: (e) => h(t, 1)
					}, "↓", 8, Vx)
				]))), 128))])
			]),
			H("fieldset", null, [n[7] ||= H("legend", null, "Parent and collection order", -1), H("ol", Hx, [(z(!0), B(R, null, L(e.modelValue.select, (t, n) => (z(), B("li", { key: Array.isArray(t) ? i.value.id : t }, [
				W(A(Array.isArray(t) ? i.value.label : l(t)) + " ", 1),
				H("button", {
					type: "button",
					disabled: n === 0,
					"aria-label": `Move column ${n + 1} earlier`,
					onClick: (e) => m(n, -1)
				}, "↑", 8, Ux),
				H("button", {
					type: "button",
					disabled: n === e.modelValue.select.length - 1,
					"aria-label": `Move column ${n + 1} later`,
					onClick: (e) => m(n, 1)
				}, "↓", 8, Wx)
			]))), 128))])]),
			H("fieldset", null, [
				n[12] ||= H("legend", null, "Parent filters (AND)", -1),
				(z(!0), B(R, null, L(e.modelValue.filters, (t, r) => (z(), B("div", {
					key: t.id,
					class: "selecto-nested-filter"
				}, [
					H("label", Gx, [n[8] ||= H("span", null, "Field", -1), H("select", {
						value: t.field,
						"aria-label": `Nested filter field ${r + 1}`,
						onChange: (e) => v(r, o(e))
					}, [(z(!0), B(R, null, L(e.features.root_fields, (e) => (z(), B("option", {
						key: e.id,
						value: e.id
					}, A(e.label), 9, qx))), 128))], 40, Kx)]),
					H("label", Jx, [n[9] ||= H("span", null, "Operator", -1), H("select", {
						value: t.op,
						"aria-label": `Nested filter operator ${r + 1}`,
						onChange: (e) => y(r, o(e))
					}, [(z(!0), B(R, null, L(c(t.field)?.operators ?? [], (e) => (z(), B("option", {
						key: e,
						value: e
					}, A(e), 9, Xx))), 128))], 40, Yx)]),
					"value" in t ? (z(), B("label", Zx, [n[11] ||= H("span", null, "Value", -1), c(t.field)?.type === "boolean" ? (z(), B("select", {
						key: 0,
						value: String(t.value),
						"aria-label": `Nested filter value ${r + 1}`,
						onChange: (e) => b(r, o(e) === "true")
					}, [...n[10] ||= [H("option", { value: "true" }, "true", -1), H("option", { value: "false" }, "false", -1)]], 40, Qx)) : (z(), B("input", {
						key: 1,
						type: "text",
						value: t.value,
						"aria-label": `Nested filter value ${r + 1}`,
						onInput: (e) => b(r, o(e))
					}, null, 40, $x))])) : G("", !0),
					H("button", {
						type: "button",
						"aria-label": `Remove nested filter ${r + 1}`,
						onClick: (t) => u({ filters: e.modelValue.filters.filter((e, t) => t !== r) })
					}, "Remove filter", 8, eS)
				]))), 128)),
				H("button", {
					type: "button",
					class: "selecto-button",
					disabled: e.modelValue.filters.length >= 20,
					onClick: x
				}, "Add parent filter", 8, tS)
			]),
			H("fieldset", null, [
				n[16] ||= H("legend", null, "Parent sort order", -1),
				(z(!0), B(R, null, L(e.modelValue.order_by, (t, r) => (z(), B("div", { key: r }, [
					H("label", nS, [n[13] ||= H("span", null, "Field", -1), H("select", {
						value: t.field,
						"aria-label": `Nested sort field ${r + 1}`,
						onChange: (e) => S(r, { field: o(e) })
					}, [(z(!0), B(R, null, L(e.features.root_fields, (e) => (z(), B("option", {
						key: e.id,
						value: e.id
					}, A(e.label), 9, iS))), 128))], 40, rS)]),
					H("label", aS, [n[15] ||= H("span", null, "Direction", -1), H("select", {
						value: t.direction,
						"aria-label": `Nested sort direction ${r + 1}`,
						onChange: (e) => S(r, { direction: o(e) })
					}, [...n[14] ||= [H("option", { value: "asc" }, "asc", -1), H("option", { value: "desc" }, "desc", -1)]], 40, oS)]),
					H("button", {
						type: "button",
						"aria-label": `Remove nested sort ${r + 1}`,
						onClick: (t) => u({ order_by: e.modelValue.order_by.filter((e, t) => t !== r) })
					}, "Remove sort", 8, sS)
				]))), 128)),
				H("button", {
					type: "button",
					class: "selecto-button",
					disabled: e.modelValue.order_by.length >= 10,
					onClick: C
				}, "Add parent sort", 8, cS)
			]),
			H("div", null, [
				H("label", lS, [n[17] ||= H("span", null, "Limit", -1), H("input", {
					type: "number",
					min: "1",
					max: "25",
					value: e.modelValue.limit,
					"aria-label": "Nested limit",
					onInput: n[1] ||= (e) => u({ limit: Number(o(e)) }, !0)
				}, null, 40, uS)]),
				H("label", dS, [n[18] ||= H("span", null, "Offset", -1), H("input", {
					type: "number",
					min: "0",
					max: "100000",
					value: e.modelValue.offset,
					"aria-label": "Nested offset",
					onInput: n[2] ||= (e) => u({ offset: Number(o(e)) }, !1)
				}, null, 40, fS)]),
				H("label", pS, [n[20] ||= H("span", null, "Row format", -1), H("select", {
					value: e.modelValue.row_format,
					"aria-label": "Nested row format",
					onChange: n[3] ||= (e) => u({ row_format: o(e) }, !1)
				}, [...n[19] ||= [H("option", { value: "arrays" }, "arrays", -1), H("option", { value: "objects" }, "objects", -1)]], 40, mS)]),
				n[21] ||= H("p", null, "UTC · en-US", -1)
			])
		]));
	}
}), gS = {
	class: "selecto-root-workspace selecto-nested-workspace",
	"aria-label": "Nested detail workspace"
}, _S = { class: "selecto-root-workspace__actions" }, vS = ["href"], yS = ["href"], bS = ["data-selecto-refusal-reason", "data-selecto-refusal-family"], xS = ["data-selecto-refusal-reason", "data-selecto-refusal-family"], SS = {
	key: 2,
	"data-selecto-refusal-reason": "nested-unavailable",
	"data-selecto-refusal-family": "nested-unavailable"
}, CS = { class: "selecto-root-workspace__body" }, wS = { class: "selecto-root-run" }, TS = { role: "status" }, ES = {
	key: 0,
	"aria-label": "Nested results pagination",
	class: "selecto-root-pagination"
}, DS = ["disabled"], OS = ["disabled"], kS = {
	open: "",
	class: "selecto-root-state"
}, AS = { class: "selecto-control" }, jS = ["value"], MS = /* @__PURE__ */ cr({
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
		let b = K(() => i.value && !s.value ? xb(n.consolePath, y()) : null), x = K(() => {
			if (!i.value || s.value || typeof location > "u") return null;
			try {
				let e = new URL(location.href);
				return e.searchParams.delete(zl), e.searchParams.delete(Bl), e.searchParams.set(_b, gp(y())), e.toString();
			} catch {
				return null;
			}
		});
		function S(e) {
			return e instanceof Error ? e.message : String(e);
		}
		function C(e, t = "") {
			u.value = t + S(e), d.value = ju(e);
		}
		function w() {
			u.value = null, d.value = null;
		}
		function ee() {
			p.value = null, f.value = null;
		}
		function te() {
			let e = Error(c.value);
			return l.value ? Mu(e, l.value.reason) : e;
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
			let t = dp(e.features);
			fp(t, e), r.value = e, i.value = t, s.value = !1, c.value = null, l.value = null, w(), ee(), m.value = null, ne();
		}
		async function oe(e, t) {
			if (!n.adapter.getNestedDetailContext) throw Mu(/* @__PURE__ */ Error("Nested detail is unavailable for this publication."), "nested-unavailable");
			let r = await n.adapter.getNestedDetailContext(e, { signal: t });
			if (r.features.domain.id !== e) throw Mu(/* @__PURE__ */ Error("Nested discovery returned a different domain."), "nested-unavailable");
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
				let n = _p(a.value);
				i.value = n.intent;
				let l = await oe(n.intent.binding.domain_id, t.signal);
				return e === g && (fp(n.intent, l, { origin: "state" }), r.value = l, s.value = !1, o.value = !1, a.value.trimStart().startsWith("{") || ne(), !0);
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
				if (fp(a, i), !n.adapter.executeNestedDetailIntent) throw Mu(/* @__PURE__ */ Error("Nested detail execution is unavailable."), "nested-unavailable");
				let o = await n.adapter.executeNestedDetailIntent(a, { signal: e.signal });
				if (t !== g) return;
				Mx(o, a, i), r.value = i, m.value = o;
				try {
					ce(!0);
				} catch (e) {
					p.value = `Query completed; state could not be saved: ${S(e)}`, f.value = ju(e);
				}
			} catch (e) {
				t === g && !(e instanceof Error && e.name === "AbortError") && C(e);
			} finally {
				t === g && (h.value = !1, _ === e && (_ = null));
			}
		}
		function ce(e) {
			if (n.urlState === "disabled" || !i.value || typeof history > "u") return;
			let t = gp(y()), r = new URL(location.href);
			r.searchParams.delete(zl), r.searchParams.delete(Bl), r.searchParams.delete(_b), n.urlState === "shareable" && r.searchParams.set(_b, t);
			let a = {
				...history.state && typeof history.state == "object" ? history.state : {},
				selectoRoot: !1,
				selectoNested: !0,
				nestedStateRaw: JSON.stringify(y())
			};
			delete a.rootStateRaw, delete a.rootExecuted, e ? history.pushState(a, "", r) : history.replaceState(a, "", r);
		}
		async function le() {
			if (w(), !((o.value || s.value) && !await E())) {
				if (!i.value) {
					u.value = "No nested state to save.";
					return;
				}
				try {
					ce(!1);
				} catch (e) {
					C(e);
				}
			}
		}
		async function ue() {
			i.value && (re({
				...i.value,
				offset: Math.max(0, i.value.offset - i.value.limit)
			}), await D());
		}
		async function de() {
			i.value && m.value?.metadata.canonical.hasMore && (re({
				...i.value,
				offset: i.value.offset + i.value.limit
			}), await D());
		}
		async function fe(e) {
			if (e.state?.selectoNested !== !0 || typeof e.state.nestedStateRaw != "string") return;
			let t = yb(e.state);
			T(), a.value = t.raw, o.value = !0, c.value = t.error, l.value = t.refusal ?? null, await E();
		}
		async function pe(e, t = null, n = null) {
			return T(), a.value = e, o.value = !0, c.value = t, l.value = n, E();
		}
		t({ restoreState: pe }), Hn(() => n.context, (e) => {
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
		function me() {
			n.urlState !== "disabled" && window.addEventListener("popstate", fe);
		}
		return Or(me), yr(me), br(() => {
			T(), window.removeEventListener("popstate", fe);
		}), jr(() => {
			T(), window.removeEventListener("popstate", fe);
		}), (t, n) => (z(), B("section", gS, [
			H("div", _S, [
				H("button", {
					type: "button",
					class: "selecto-button",
					onClick: se
				}, "New nested query"),
				e.urlState === "disabled" ? G("", !0) : (z(), B("button", {
					key: 0,
					type: "button",
					class: "selecto-button",
					onClick: le
				}, A(e.urlState === "private" ? "Save private state" : "Update permalink"), 1)),
				e.urlState === "shareable" && x.value ? (z(), B("a", {
					key: 1,
					class: "selecto-button",
					href: x.value
				}, "Permalink", 8, vS)) : G("", !0),
				e.urlState === "shareable" && b.value ? (z(), B("a", {
					key: 2,
					class: "selecto-button",
					href: b.value,
					target: "_blank",
					rel: "noopener",
					"data-selecto-api-console": ""
				}, "API", 8, yS)) : G("", !0)
			]),
			u.value ? (z(), B("div", {
				key: 0,
				role: "alert",
				class: "selecto-alert",
				"data-selecto-refusal-reason": d.value?.reason,
				"data-selecto-refusal-family": d.value?.family
			}, A(u.value), 9, bS)) : G("", !0),
			p.value ? (z(), B("p", {
				key: 1,
				role: "status",
				"data-selecto-refusal-reason": f.value?.reason,
				"data-selecto-refusal-family": f.value?.family
			}, A(p.value), 9, xS)) : G("", !0),
			r.value ? G("", !0) : (z(), B("p", SS, "Nested detail is unavailable for this publication.")),
			H("div", CS, [i.value && r.value ? (z(), V(hS, {
				key: 0,
				"model-value": i.value,
				features: r.value.features,
				"onUpdate:modelValue": re
			}, null, 8, ["model-value", "features"])) : G("", !0), H("main", null, [
				H("div", wS, [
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
					H("span", TS, A(h.value ? "Running…" : ""), 1)
				]),
				U(jv, {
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
				m.value && i.value ? (z(), B("nav", ES, [
					H("button", {
						type: "button",
						class: "selecto-button",
						disabled: i.value.offset === 0 || h.value,
						onClick: ue
					}, "Previous", 8, DS),
					H("span", null, A(m.value.metadata.canonical.hasMore ? "More rows available" : "No more rows"), 1),
					H("button", {
						type: "button",
						class: "selecto-button",
						disabled: !m.value.metadata.canonical.hasMore || h.value || i.value.offset + i.value.limit > 1e5,
						onClick: de
					}, "Next", 8, OS)
				])) : G("", !0)
			])]),
			H("details", kS, [
				n[1] ||= H("summary", null, "Nested state", -1),
				H("label", AS, [n[0] ||= H("span", null, "Nested state JSON", -1), H("textarea", {
					value: a.value,
					"aria-label": "Nested state JSON",
					rows: "10",
					spellcheck: "false",
					onInput: ie
				}, null, 40, jS)]),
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
function NS(e) {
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
		let a = (r.currentTarget instanceof HTMLElement ? r.currentTarget : null)?.getBoundingClientRect(), o = PS(i, n, a !== void 0 && a.height > 0 && r.clientY > a.top + a.height / 2);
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
function PS(e, t, n) {
	let r = n ? t + 1 : t;
	return e < r && --r, r;
}
function FS(e, t, n) {
	let r = [...e], [i] = r.splice(t, 1);
	return i === void 0 || r.splice(Math.max(0, Math.min(n, r.length)), 0, i), r;
}
//#endregion
//#region src/components/PickerLayout.vue?vue&type=script&setup=true&lang.ts
var IS = [
	"role",
	"aria-modal",
	"aria-label"
], LS = { class: "selecto-picker-heading" }, RS = ["aria-label"], zS = ["aria-label", "placeholder"], BS = { class: "selecto-picker-list" }, VS = [
	"data-section",
	"open",
	"onToggle"
], HS = { class: "selecto-picker-group-items" }, US = [
	"aria-label",
	"aria-disabled",
	"title",
	"onClick"
], WS = {
	key: 0,
	class: "selecto-picker-relationship"
}, GS = {
	key: 0,
	class: "selecto-picker-empty"
}, KS = ["aria-label", "aria-valuenow"], qS = ["aria-label"], JS = { class: "selecto-picker-heading" }, YS = ["aria-expanded", "aria-label"], XS = ["aria-label", "aria-valuenow"], ZS = "(max-width: 620px)", QS = 130, $S = 200, eC = 10, tC = 140, nC = 720, rC = /* @__PURE__ */ cr({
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
		let r = e, i = n, a = ig(), o = (e, t) => a.value(e, t), s = /* @__PURE__ */ F(null), c = /* @__PURE__ */ F(null), l = /* @__PURE__ */ F(null), u = /* @__PURE__ */ F(null), d = /* @__PURE__ */ F(""), f = /* @__PURE__ */ F(!1), p = /* @__PURE__ */ F(!1), m = K(() => f.value && p.value), h = /* @__PURE__ */ F(null), g = /* @__PURE__ */ F(null), _ = /* @__PURE__ */ F(null), v = K(() => ({
			...h.value === null ? {} : { "--selecto-picker-available-width": `${h.value}px` },
			...g.value === null ? {} : { "--selecto-picker-list-height": `${g.value}px` }
		}));
		function y(e) {
			let t = s.value?.getBoundingClientRect().width ?? 0, n = t > 340 ? Math.floor(t - $S - eC) : Math.max(QS, 360);
			return Math.round(Math.max(QS, Math.min(n, e)));
		}
		function b(e) {
			return Math.round(Math.max(tC, Math.min(nC, e)));
		}
		function x() {
			return h.value === null ? Math.round(c.value?.getBoundingClientRect().width || 190) : h.value;
		}
		function S() {
			if (g.value !== null) return g.value;
			let e = s.value?.querySelector(".selecto-picker-list");
			return Math.round(e?.getBoundingClientRect().height || 240);
		}
		function C(e) {
			if (e.button !== 0 && e.pointerType === "mouse") return;
			let t = e.currentTarget, n = s.value;
			if (!t || !n) return;
			e.preventDefault(), _.value = "width", t.setPointerCapture?.(e.pointerId);
			let r = (e) => {
				let t = n.getBoundingClientRect();
				h.value = y(e.clientX - t.left - eC / 2);
			}, i = () => {
				_.value = null, t.releasePointerCapture?.(e.pointerId), t.removeEventListener("pointermove", r), t.removeEventListener("pointerup", i), t.removeEventListener("pointercancel", i), window.removeEventListener("pointermove", r), window.removeEventListener("pointerup", i);
			};
			t.addEventListener("pointermove", r), t.addEventListener("pointerup", i), t.addEventListener("pointercancel", i), window.addEventListener("pointermove", r), window.addEventListener("pointerup", i);
		}
		function w(e) {
			if (e.button !== 0 && e.pointerType === "mouse") return;
			let t = e.currentTarget;
			if (!t) return;
			e.preventDefault(), _.value = "height";
			let n = e.clientY, r = S();
			t.setPointerCapture?.(e.pointerId);
			let i = (e) => {
				g.value = b(r + (e.clientY - n));
			}, a = () => {
				_.value = null, t.releasePointerCapture?.(e.pointerId), t.removeEventListener("pointermove", i), t.removeEventListener("pointerup", a), t.removeEventListener("pointercancel", a), window.removeEventListener("pointermove", i), window.removeEventListener("pointerup", a);
			};
			t.addEventListener("pointermove", i), t.addEventListener("pointerup", a), t.addEventListener("pointercancel", a), window.addEventListener("pointermove", i), window.addEventListener("pointerup", a);
		}
		function ee() {
			h.value = null;
		}
		function te() {
			g.value = null;
		}
		function T(e) {
			let t = e.shiftKey ? 40 : 16;
			e.key === "ArrowLeft" ? (e.preventDefault(), h.value = y(x() - t)) : e.key === "ArrowRight" ? (e.preventDefault(), h.value = y(x() + t)) : (e.key === "Home" || e.key === "0") && (e.preventDefault(), ee());
		}
		function ne(e) {
			let t = e.shiftKey ? 60 : 24;
			e.key === "ArrowUp" ? (e.preventDefault(), g.value = b(S() - t)) : e.key === "ArrowDown" ? (e.preventDefault(), g.value = b(S() + t)) : (e.key === "Home" || e.key === "0") && (e.preventDefault(), te());
		}
		let re = /* @__PURE__ */ Rt({}), ie = null, ae = K(() => d.value.trim().toLocaleLowerCase()), oe = K(() => r.items.filter((e) => !e.field?.pickerHidden || e.picked)), se = K(() => yh(oe.value, r.rootLabel)), E = K(() => {
			let e = ae.value;
			return e ? se.value.flatMap((t) => {
				if (t.label.toLocaleLowerCase().includes(e)) return [t];
				let n = t.items.filter((t) => `${t.label} ${t.detail} ${t.id} ${t.searchText ?? ""}`.toLocaleLowerCase().includes(e));
				return n.length > 0 ? [{
					...t,
					items: n
				}] : [];
			}) : se.value;
		}), D = K(() => E.value.reduce((e, t) => e + t.items.length, 0));
		function ce(e) {
			return re[e] ?? e === "";
		}
		function le(e, t) {
			re[e] = t.target.open;
		}
		Hn(ae, (e, t) => {
			e && !t && (ie = Object.fromEntries(se.value.map((e) => [e.key, ce(e.key)]))), e ? E.value.forEach((e) => {
				re[e.key] = !0;
			}) : ie &&= (Object.assign(re, ie), null);
		});
		function ue(e) {
			e.picked && !r.repeatable || i("choose", e.id);
		}
		async function de() {
			f.value ? pe(!1) : await fe();
		}
		async function fe() {
			f.value = !0, await Sn(), u.value?.focus();
		}
		function pe(e) {
			if (!f.value) return;
			let t = c.value?.contains(document.activeElement) ?? !1;
			f.value = !1, (e || t) && l.value && getComputedStyle(l.value).display !== "none" && l.value.focus();
		}
		function me(e) {
			f.value && (e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), pe(!0)) : m.value && c.value && cc(c.value, e));
		}
		function ge(e) {
			f.value && s.value && e.target instanceof Node && !s.value.contains(e.target) && pe(!1);
		}
		let O = null;
		function _e() {
			p.value = O?.matches ?? !1, pe(!1);
		}
		return Or(() => {
			O = typeof globalThis.matchMedia == "function" ? globalThis.matchMedia(ZS) : null, p.value = O?.matches ?? !1, O?.addEventListener?.("change", _e), document.addEventListener("click", ge);
		}), jr(() => {
			O?.removeEventListener?.("change", _e), document.removeEventListener("click", ge);
		}), t({
			openAvailable: fe,
			closeAvailable: pe
		}), (t, n) => (z(), B("div", {
			ref_key: "root",
			ref: s,
			class: k(["selecto-list-picker", {
				"is-available-open": f.value,
				"is-height-resized": g.value !== null,
				"is-resizing": _.value !== null
			}]),
			style: he(v.value)
		}, [
			H("div", {
				ref_key: "sheet",
				ref: c,
				class: "selecto-picker-pane selecto-picker-available-pane",
				role: m.value ? "dialog" : void 0,
				"aria-modal": m.value ? "true" : void 0,
				"aria-label": m.value ? `Available ${e.noun}` : void 0,
				onKeydown: me
			}, [
				H("div", LS, [
					H("span", null, A(o("picker.available")), 1),
					H("button", {
						class: "selecto-picker-available-close",
						type: "button",
						"aria-label": `Close available ${e.noun}`,
						onClick: n[0] ||= (e) => pe(!0)
					}, A(o("picker.close")), 9, RS),
					H("span", null, A(D.value), 1)
				]),
				Fn(H("input", {
					ref_key: "searchInput",
					ref: u,
					"onUpdate:modelValue": n[1] ||= (e) => d.value = e,
					class: "selecto-picker-filter",
					type: "search",
					"aria-label": e.searchLabel,
					placeholder: e.searchLabel
				}, null, 8, zS), [[Ko, d.value]]),
				H("div", BS, [(z(!0), B(R, null, L(E.value, (t) => (z(), B("details", {
					key: t.key,
					class: "selecto-picker-group",
					"data-section": t.key || "root",
					open: ce(t.key),
					onToggle: (e) => le(t.key, e)
				}, [H("summary", null, [W(A(t.label), 1), H("small", null, A(t.items.length), 1)]), H("div", HS, [(z(!0), B(R, null, L(t.items, (n) => (z(), B("button", {
					key: n.id,
					class: k(["selecto-picker-choice", I(wh)(n.toneKey ?? n.sectionFieldId, n.picked === !0)]),
					type: "button",
					"aria-label": n.ariaLabel,
					"aria-disabled": n.picked && !e.repeatable ? "true" : void 0,
					title: typeof n.field?.metadata?.description == "string" ? n.field.metadata.description : n.picked && !e.repeatable ? I(tm) : void 0,
					onClick: (e) => ue(n)
				}, [H("span", null, [
					H("strong", null, A(t.key ? I(Sh)(n.label, t.label) : n.label), 1),
					H("small", null, A(n.detail), 1),
					n.badge ? (z(), B("em", WS, A(n.badge), 1)) : G("", !0)
				]), n.picked && !e.repeatable ? (z(), V(I(Hm), {
					key: 0,
					"aria-hidden": "true"
				})) : (z(), V(I(th), {
					key: 1,
					"aria-hidden": "true"
				}))], 10, US))), 128))])], 40, VS))), 128)), E.value.length === 0 ? (z(), B("div", GS, A(d.value.trim() ? e.noMatchLabel : e.allSetLabel), 1)) : G("", !0)])
			], 40, IS),
			H("div", {
				class: "selecto-picker-splitter",
				role: "separator",
				"aria-orientation": "vertical",
				"aria-label": `Resize Available and Set ${e.noun} panes`,
				"aria-valuenow": h.value ?? void 0,
				tabindex: "0",
				title: "Drag to resize Available and Set widths (double-click to reset)",
				onPointerdown: C,
				onDblclick: ee,
				onKeydown: T
			}, null, 40, KS),
			H("div", {
				class: "selecto-picker-pane selecto-picker-set-pane",
				"aria-label": e.setLabel
			}, [H("div", JS, [
				H("span", null, A(o("picker.set")), 1),
				H("button", {
					ref_key: "toggle",
					ref: l,
					class: "selecto-picker-available-toggle",
					type: "button",
					"aria-expanded": f.value ? "true" : "false",
					"aria-label": `Show available ${e.noun}`,
					onClick: de
				}, A(o("picker.available")), 9, YS),
				H("span", null, A(e.setCount), 1)
			]), Wr(t.$slots, "default")], 8, qS),
			H("div", {
				class: "selecto-picker-height-handle",
				role: "separator",
				"aria-orientation": "horizontal",
				"aria-label": `Resize ${e.noun} picker height`,
				"aria-valuenow": g.value ?? void 0,
				tabindex: "0",
				title: "Drag to resize box height (double-click to reset)",
				onPointerdown: w,
				onDblclick: te,
				onKeydown: ne
			}, null, 40, XS)
		], 6));
	}
}), iC = {
	class: "selecto-panel selecto-selection-picker selecto-aggregate-picker",
	"aria-label": "Aggregate picker"
}, aC = { class: "selecto-panel__header" }, oC = { class: "selecto-picker-list selecto-picker-set" }, sC = ["onDragstart", "onDrop"], cC = ["aria-label", "onKeydown"], lC = { class: "selecto-picker-set-label" }, uC = { class: "selecto-picker-controls" }, dC = [
	"disabled",
	"aria-label",
	"onClick"
], fC = [
	"disabled",
	"aria-label",
	"onClick"
], pC = ["aria-label", "onClick"], mC = { class: "selecto-selection-config" }, hC = { class: "selecto-selection-config__grid" }, gC = [
	"value",
	"aria-label",
	"onChange"
], _C = ["value"], vC = [
	"value",
	"aria-label",
	"placeholder",
	"onInput"
], yC = { key: 0 }, bC = [
	"value",
	"aria-label",
	"onChange"
], xC = ["value"], SC = { key: 1 }, CC = [
	"value",
	"aria-label",
	"onChange"
], wC = {
	key: 0,
	value: "zero"
}, TC = {
	key: 1,
	value: "auto"
}, EC = [
	"value",
	"aria-label",
	"onChange"
], DC = [
	"value",
	"aria-label",
	"onChange"
], OC = [
	"value",
	"aria-label",
	"onChange"
], kC = { class: "selecto-series-color" }, AC = [
	"value",
	"disabled",
	"aria-label",
	"onInput"
], jC = { class: "selecto-selection-config__checkbox" }, MC = ["checked", "onChange"], NC = [
	"value",
	"aria-label",
	"onChange"
], PC = ["value"], FC = { key: 0 }, IC = [
	"value",
	"aria-label",
	"onChange"
], LC = {
	key: 3,
	class: "selecto-selection-config__wide"
}, RC = [
	"value",
	"aria-label",
	"onInput"
], zC = {
	key: 0,
	class: "selecto-picker-empty"
}, BC = /* @__PURE__ */ cr({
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
		let n = e, r = K(() => n.features?.includes("null_handling_auto") === !0), i = t, a = NS((e, t) => s(e, t)), o = () => n.modelValue.map((e, t) => t);
		function s(e, t) {
			let r = FS(o(), e, t);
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
				detail: e.preset ? `Curated · ${oe(e.preset.function)}` : `${e.id} · ${e.type}`,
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
			t && v(t);
		}
		let d = K(() => n.fields.filter((e) => !e.metadata?.aggregatePreset)), f = (e) => d.value.find((t) => t.id === e) ?? c.value.find((t) => t.preset?.field === e), p = (e) => {
			let t = d.value.find((t) => t.id === e);
			return t ? t.label : n.fields.find((t) => t.metadata?.aggregatePreset && t.metadata.aggregatePreset.field === e)?.metadata?.sourceLabel ?? e;
		};
		function m(e) {
			return e.alias || `${e.function}:${e.field}`;
		}
		function h(e, t = -1) {
			return n.modelValue.some((n, r) => r !== t && m(n) === e);
		}
		function g(e, t = -1) {
			let n = e, r = 2;
			for (; h(n, t);) n = `${e} (${r++})`;
			return n;
		}
		function _(e) {
			return `${oe(e.function)} ${p(e.field)}`;
		}
		function v(e) {
			if (e.preset) {
				i("update:modelValue", [...n.modelValue, {
					field: e.preset.field,
					function: e.preset.function,
					alias: g(e.preset.alias ?? e.preset.label),
					...e.preset.function === "sum" && r.value ? { ignoreNulls: "auto" } : {}
				}], [...o(), null]);
				return;
			}
			let t = e.aggregateFunctions?.[0] ?? "count", a = t === "sum" && r.value ? { ignoreNulls: "auto" } : {}, s = h(`${t}:${e.id}`) ? { alias: g(`${_({
				field: e.id,
				function: t
			})} (2)`) } : {};
			i("update:modelValue", [...n.modelValue, {
				field: e.id,
				function: t,
				...s,
				...a
			}], [...o(), null]);
		}
		function y(e, t) {
			i("update:modelValue", n.modelValue.map((n, r) => r === e ? ne({
				...n,
				...t
			}) : n), o());
		}
		function b(e, t) {
			let i = t.target.value, a = n.modelValue[e], o = a.field;
			y(e, {
				function: i,
				alias: a.alias ? a.alias : h(`${i}:${o}`, e) ? g(`${_({
					field: o,
					function: i
				})} (2)`, e) : void 0,
				format: void 0,
				ignoreNulls: i === "sum" && r.value ? "auto" : void 0,
				bucketRanges: void 0
			});
		}
		function x(e, t) {
			y(e, { alias: t.target.value.trim() || void 0 });
		}
		function S(e, t) {
			let n = t.target.value;
			y(e, { format: n || void 0 });
		}
		function C(e) {
			return e.ignoreNulls === "auto" ? "auto" : e.ignoreNulls ? "zero" : "sql";
		}
		function w(e, t) {
			let n = t.target.value;
			y(e, { ignoreNulls: n === "auto" ? "auto" : n === "zero" || void 0 });
		}
		function ee(e, t) {
			let n = t.target.value;
			y(e, { bucketRanges: n || void 0 });
		}
		function te(e) {
			let t = o().filter((t) => t !== e);
			i("update:modelValue", t.map((e) => n.modelValue[e]), t);
		}
		function T(e, t) {
			let r = e + t;
			r < 0 || r >= n.modelValue.length || s(e, r);
		}
		function ne(e) {
			return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0 && e !== ""));
		}
		function re(e) {
			let t = f(e.field)?.aggregateFunctions ?? [];
			return [.../* @__PURE__ */ new Set([e.function, ...t.length > 0 ? t : ["count"]])];
		}
		function ie(e) {
			let t = f(e.field);
			return t ? Nl(ae(e.function, t.type)) : [];
		}
		function ae(e, t) {
			return [
				"count",
				"count_distinct",
				"true_count",
				"false_count",
				"buckets",
				"age_buckets"
			].includes(e) ? "integer" : e === "avg" || e === "true_percentage" ? "decimal" : t;
		}
		function oe(e) {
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
		function se(e, t, n) {
			let r = e + t, i = n.currentTarget.closest(".selecto-picker-set");
			T(e, t), i && Sn(() => {
				let e = i.querySelectorAll(".selecto-picker-grip");
				e[Math.max(0, Math.min(r, e.length - 1))]?.focus();
			});
		}
		function E(e) {
			return n.graphMeasures?.[e] ?? {};
		}
		function D(e) {
			return e.alias || p(e.field) || e.field;
		}
		function ce(e) {
			return e.target.value;
		}
		function le(e) {
			let t = ce(e).trim().toLowerCase();
			return /^[a-z][a-z0-9_]{0,31}$/u.test(t) ? t : void 0;
		}
		function ue(e) {
			return Sy(e, f(e.field), n.transformCatalog ?? []);
		}
		function de(e, t) {
			let r = vy(n.graphMeasures ?? [], n.modelValue.length);
			r[e] = {
				...r[e],
				...t
			}, i("update:graphMeasures", r);
		}
		function fe(e, t, n) {
			let r = ue(t).find((e) => e.id === n);
			de(e, { transform: r ? Cy(r) : void 0 });
		}
		return (t, n) => (z(), B("section", iC, [H("div", aC, [H("h2", null, A(e.title), 1), H("span", null, A(e.modelValue.length), 1)]), U(rC, {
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
			default: Pn(() => [n[20] ||= H("p", { class: "selecto-picker-hint" }, "Choose domain columns or curated presets, then configure functions, labels, formats, and buckets. Drag or use arrows to reorder.", -1), H("div", oC, [(z(!0), B(R, null, L(e.modelValue, (t, i) => (z(), B("article", {
				key: `${t.field}:${i}`,
				class: k(["selecto-picker-set-item", [I(wh)(t.field, !0), { "is-dragging": I(a).draggingIndex.value === i }]]),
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
					onKeydown: [ss(as((e) => se(i, -1, e), ["prevent"]), ["up"]), ss(as((e) => se(i, 1, e), ["prevent"]), ["down"])]
				}, "⠿", 40, cC),
				H("span", lC, [H("strong", null, A(t.alias || p(t.field)), 1), H("small", null, A(oe(t.function)) + " · " + A(t.alias ? p(t.field) : t.field), 1)]),
				H("span", uC, [
					H("button", {
						type: "button",
						disabled: i === 0,
						"aria-label": `Move ${p(t.field)} up`,
						onClick: (e) => T(i, -1)
					}, "↑", 8, dC),
					H("button", {
						type: "button",
						disabled: i === e.modelValue.length - 1,
						"aria-label": `Move ${p(t.field)} down`,
						onClick: (e) => T(i, 1)
					}, "↓", 8, fC),
					H("button", {
						type: "button",
						"aria-label": `Remove ${p(t.field)}`,
						onClick: (e) => te(i)
					}, "×", 8, pC)
				]),
				H("details", mC, [n[19] ||= H("summary", null, "Configure", -1), H("div", hC, [
					H("label", null, [n[2] ||= H("span", null, "Function", -1), H("select", {
						value: t.function,
						"aria-label": `Aggregate function for ${p(t.field)}`,
						onChange: (e) => b(i, e)
					}, [(z(!0), B(R, null, L(re(t), (e) => (z(), B("option", {
						key: e,
						value: e
					}, A(oe(e)), 9, _C))), 128))], 40, gC)]),
					H("label", null, [n[3] ||= H("span", null, "Measure label", -1), H("input", {
						value: t.alias ?? "",
						"aria-label": `Measure label for ${p(t.field)}`,
						maxlength: "80",
						placeholder: _(t),
						onInput: (e) => x(i, e)
					}, null, 40, vC)]),
					ie(t).length > 0 ? (z(), B("label", yC, [n[5] ||= H("span", null, "Format", -1), H("select", {
						value: t.format ?? "",
						"aria-label": `Aggregate format for ${p(t.field)}`,
						onChange: (e) => S(i, e)
					}, [n[4] ||= H("option", { value: "" }, "Default", -1), (z(!0), B(R, null, L(ie(t), (e) => (z(), B("option", {
						key: e.value,
						value: e.value
					}, A(e.label), 9, xC))), 128))], 40, bC)])) : G("", !0),
					t.function === "sum" ? (z(), B("label", SC, [n[7] ||= H("span", null, "NULL handling", -1), H("select", {
						value: C(t),
						"aria-label": `NULL handling for ${p(t.field)}`,
						onChange: (e) => w(i, e)
					}, [
						n[6] ||= H("option", { value: "sql" }, "Keep SQL SUM behavior", -1),
						e.allowNullZero === !1 ? G("", !0) : (z(), B("option", wC, "Always treat NULL as 0")),
						r.value ? (z(), B("option", TC, "Automatic for view")) : G("", !0)
					], 40, CC)])) : G("", !0),
					e.graphMeasures ? (z(), B(R, { key: 2 }, [
						H("label", null, [n[9] ||= H("span", null, "Series style", -1), H("select", {
							value: E(i).chartType ?? "auto",
							"aria-label": `Series style for ${D(t)}`,
							onChange: (e) => de(i, { chartType: ce(e) })
						}, [...n[8] ||= [
							H("option", { value: "auto" }, "Use chart default", -1),
							H("option", { value: "bar" }, "Bar", -1),
							H("option", { value: "line" }, "Line", -1),
							H("option", { value: "area" }, "Area", -1)
						]], 40, EC)]),
						H("label", null, [n[11] ||= H("span", null, "Y axis", -1), H("select", {
							value: E(i).axis ?? "auto",
							"aria-label": `Y axis for ${D(t)}`,
							onChange: (e) => de(i, { axis: ce(e) })
						}, [...n[10] ||= [
							H("option", { value: "auto" }, "Automatic", -1),
							H("option", { value: "left" }, "Left", -1),
							H("option", { value: "right" }, "Right", -1)
						]], 40, DC)]),
						H("label", null, [n[12] ||= H("span", null, "Stack group", -1), H("input", {
							value: E(i).stack ?? "",
							maxlength: "32",
							pattern: "[a-z][a-z0-9_]*",
							placeholder: "e.g. expenses",
							"aria-label": `Stack group for ${D(t)}`,
							onChange: (e) => de(i, { stack: le(e) })
						}, null, 40, OC)]),
						H("div", kC, [
							n[14] ||= H("span", null, "Series color", -1),
							H("input", {
								type: "color",
								value: E(i).color ?? "#55d6be",
								disabled: !E(i).color,
								"aria-label": `Color for ${D(t)}`,
								onInput: (e) => de(i, { color: ce(e) })
							}, null, 40, AC),
							H("label", jC, [H("input", {
								type: "checkbox",
								checked: !E(i).color,
								onChange: (e) => de(i, { color: e.target.checked ? void 0 : "#55d6be" })
							}, null, 40, MC), n[13] ||= H("span", null, "Automatic contrasting color", -1)])
						]),
						H("label", null, [n[16] ||= H("span", null, "Transform", -1), H("select", {
							value: E(i).transform?.type ?? "",
							"aria-label": `Analytical transform for ${D(t)}`,
							onChange: (e) => fe(i, t, ce(e))
						}, [n[15] ||= H("option", { value: "" }, "None", -1), (z(!0), B(R, null, L(ue(t), (e) => (z(), B("option", {
							key: e.id,
							value: e.id
						}, A(e.label), 9, PC))), 128))], 40, NC)]),
						E(i).transform?.type === "moving_average" ? (z(), B("label", FC, [n[17] ||= H("span", null, "Moving window", -1), H("input", {
							type: "number",
							min: "2",
							max: "365",
							value: E(i).transform.window ?? 3,
							"aria-label": `Moving-average window for ${D(t)}`,
							onChange: (e) => de(i, { transform: {
								...E(i).transform,
								window: Number(ce(e))
							} })
						}, null, 40, IC)])) : G("", !0)
					], 64)) : G("", !0),
					["buckets", "age_buckets"].includes(t.function) ? (z(), B("label", LC, [n[18] ||= H("span", null, "Bucket ranges", -1), H("input", {
						value: t.bucketRanges ?? "",
						"aria-label": `Bucket ranges for ${p(t.field)}`,
						placeholder: "0-10, 11-25, 26+",
						onInput: (e) => ee(i, e)
					}, null, 40, RC)])) : G("", !0)
				])])
			], 42, sC))), 128)), e.modelValue.length === 0 ? (z(), B("div", zC, "Choose aggregate fields or curated measures from Available.")) : G("", !0)])]),
			_: 1
		}, 8, ["items", "set-count"])]));
	}
}), VC = { class: "selecto-action-lookup" }, HC = [
	"id",
	"aria-expanded",
	"aria-activedescendant",
	"aria-required",
	"required",
	"disabled",
	"placeholder"
], UC = ["aria-label"], WC = [
	"id",
	"aria-selected",
	"onMousedown"
], GC = { key: 0 }, KC = {
	class: "selecto-action-lookup__hint",
	"aria-live": "polite"
}, qC = /* @__PURE__ */ cr({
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
		}), (t, n) => (z(), B("div", VC, [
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
					n[1] ||= ss(as((e) => v(1), ["prevent"]), ["down"]),
					n[2] ||= ss(as((e) => v(-1), ["prevent"]), ["up"]),
					ss(_, ["enter"]),
					ss(y, ["escape"])
				],
				onBlur: b
			}, null, 40, HC), [[Ko, a.value]]),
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
				class: k({ "is-active": t === c.value }),
				onMousedown: as((t) => g(e), ["prevent"])
			}, [H("strong", null, A(e.label), 1), e.description ? (z(), B("small", GC, A(e.description), 1)) : G("", !0)], 42, WC))), 128))], 8, UC), [[oo, s.value]]),
			H("small", KC, A(l.value), 1)
		]));
	}
}), JC = ["aria-labelledby", "aria-describedby"], YC = ["id"], XC = ["id"], ZC = { class: "selecto-action-dialog__body" }, QC = {
	key: 0,
	class: "selecto-alert",
	role: "alert"
}, $C = {
	class: "selecto-action-confirmation",
	"aria-labelledby": "selecto-action-selection-heading"
}, ew = {
	key: 0,
	class: "selecto-action-groups"
}, tw = {
	key: 0,
	class: "selecto-action-fields"
}, nw = {
	key: 1,
	class: "selecto-action-selected-rows"
}, rw = {
	key: 1,
	class: "selecto-action-fields",
	"aria-labelledby": "selecto-action-inputs-heading"
}, iw = {
	key: 2,
	class: "selecto-action-preview",
	role: "status",
	"aria-live": "polite"
}, aw = { key: 0 }, ow = {
	key: 3,
	class: "selecto-action-preview",
	role: "status",
	"aria-live": "polite"
}, sw = ["disabled"], cw = ["disabled"], lw = ["disabled"], uw = /* @__PURE__ */ cr({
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
		let n = hc(), r = _s(), i = e, a = /* @__PURE__ */ F(null), o = t, s = `selecto-action-${i.action.id.replace(/[^a-z0-9_-]/giu, "-")}`, c = /* @__PURE__ */ Rt({}), l = /* @__PURE__ */ Rt(Object.fromEntries(i.groups.map((e) => [e.markerId, { ...e.inputs }]))), u = /* @__PURE__ */ F(null), d = /* @__PURE__ */ F(!1), f = null, p = /* @__PURE__ */ F(null), m = K(() => u.value?.inputs ?? i.action.inputs), h = /* @__PURE__ */ cr({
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
					return o = n.type === "lookup" ? Ka(qC, {
						id: r,
						input: n,
						adapter: i.adapter,
						domainId: i.domainId,
						actionId: i.action.id,
						selectedIds: i.selectedIds,
						modelValue: e.modelValue,
						disabled: d.value,
						"onUpdate:modelValue": (e) => t("update:modelValue", e)
					}) : n.type === "select" ? Ka("select", {
						...a,
						value: e.modelValue == null ? "" : String(e.modelValue),
						onChange: (e) => {
							let r = e.target.value, i = n.choices.find((e) => String(e.value) === r);
							t("update:modelValue", r === "" ? void 0 : i?.value ?? r);
						}
					}, [Ka("option", { value: "" }, "Choose…"), ...n.choices.map((e) => Ka("option", { value: String(e.value) }, e.label))]) : n.type === "textarea" ? Ka("textarea", {
						...a,
						maxlength: n.maxLength,
						value: e.modelValue ?? "",
						onInput: (e) => t("update:modelValue", e.target.value)
					}) : n.type === "boolean" ? Ka("input", {
						...a,
						type: "checkbox",
						checked: e.modelValue === !0,
						onChange: (e) => t("update:modelValue", e.target.checked)
					}) : Ka("input", {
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
					}), Ka("label", { class: "selecto-control selecto-action-field" }, [Ka("span", [n.label, n.required ? Ka("em", "Required") : null]), o]);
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
		return lc(a, { onEscape: () => {
			d.value || o("close");
		} }), Or(b), (t, i) => (z(), V(rr, { to: I(n) }, [H("div", wa({ class: "selecto-modal-backdrop selecto-action-dialog-backdrop" }, I(r), { onClick: i[2] ||= as((e) => o("close"), ["self"]) }), [H("section", {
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
				H("h2", { id: `${s}-title` }, A(e.action.label), 9, YC),
				H("p", { id: `${s}-description` }, A(e.action.description || `${e.selectedIds.length} selected row${e.selectedIds.length === 1 ? "" : "s"}.`), 9, XC)
			]), H("button", {
				class: "selecto-modal-close",
				type: "button",
				"aria-label": "Close action dialog",
				onClick: i[0] ||= (e) => o("close")
			}, "×")]),
			H("div", ZC, [
				p.value ? (z(), B("div", QC, A(p.value), 1)) : G("", !0),
				H("section", $C, [H("div", null, [i[4] ||= H("h3", { id: "selecto-action-selection-heading" }, "Selection", -1), H("span", null, A(e.selectedIds.length) + " rows", 1)]), e.groups.length > 0 ? (z(), B("div", ew, [(z(!0), B(R, null, L(e.groups, (t) => (z(), B("article", {
					key: t.markerId,
					class: "selecto-action-group-card"
				}, [
					H("header", { style: he({ borderColor: S(t.markerId)?.color }) }, [
						H("span", {
							class: "selecto-action-marker selecto-action-marker--filled",
							style: he(C(t.markerId)),
							"aria-hidden": "true"
						}, [U(pg, {
							id: t.markerId,
							symbol: S(t.markerId)?.symbol,
							filled: !0
						}, null, 8, ["id", "symbol"])], 4),
						H("strong", null, A(S(t.markerId)?.label), 1),
						H("small", null, A(t.selectedIds.length) + " rows", 1)
					], 4),
					H("ul", null, [(z(!0), B(R, null, L(t.selectedIds, (t) => (z(), B("li", { key: te(t) }, [H("strong", null, A(t), 1), (z(!0), B(R, null, L(e.action.selection.rowDetails, (e) => (z(), B("span", { key: e.id }, A(e.label) + ": " + A(w(t, e.field)), 1))), 128))]))), 128))]),
					e.action.selection.groupInputs.length > 0 ? (z(), B("div", tw, [(z(!0), B(R, null, L(e.action.selection.groupInputs, (e) => (z(), V(I(h), {
						key: e.id,
						input: e,
						"model-value": _(t.markerId, e.id),
						"onUpdate:modelValue": (n) => v(t.markerId, e.id, n)
					}, null, 8, [
						"input",
						"model-value",
						"onUpdate:modelValue"
					]))), 128))])) : G("", !0)
				]))), 128))])) : (z(), B("ul", nw, [(z(!0), B(R, null, L(e.selectedRows, (t) => (z(), B("li", { key: te(t.id) }, [H("strong", null, A(t.id), 1), (z(!0), B(R, null, L(e.action.selection.rowDetails, (e) => (z(), B("span", { key: e.id }, A(e.label) + ": " + A(ee(t.row[e.field])), 1))), 128))]))), 128))]))]),
				m.value.length > 0 ? (z(), B("section", rw, [i[5] ||= H("h3", { id: "selecto-action-inputs-heading" }, "Action details", -1), (z(!0), B(R, null, L(m.value, (e) => (z(), V(I(h), {
					key: e.id,
					input: e,
					"model-value": c[e.id],
					"onUpdate:modelValue": (t) => g(e.id, t)
				}, null, 8, [
					"input",
					"model-value",
					"onUpdate:modelValue"
				]))), 128))])) : G("", !0),
				u.value ? (z(), B("section", iw, [
					i[6] ||= H("strong", null, "Preview ready", -1),
					H("p", null, A(u.value.summary || `${u.value.selectedCount ?? e.selectedIds.length} rows are ready.`), 1),
					u.value.expiresAt ? (z(), B("small", aw, "Expires " + A(u.value.expiresAt), 1)) : G("", !0)
				])) : d.value ? (z(), B("section", ow, [...i[7] ||= [H("strong", null, "Preparing preview…", -1)]])) : G("", !0)
			]),
			H("footer", null, [
				H("button", {
					class: "selecto-button",
					type: "button",
					disabled: d.value,
					onClick: i[1] ||= (e) => o("close")
				}, "Cancel", 8, sw),
				H("button", {
					class: "selecto-button",
					type: "button",
					disabled: d.value,
					onClick: b
				}, A(d.value ? "Working…" : "Preview"), 9, cw),
				H("button", {
					class: k(["selecto-button selecto-button--primary", { "selecto-button--danger": e.action.destructive }]),
					type: "button",
					disabled: d.value || !u.value,
					onClick: x
				}, A(e.action.submitLabel), 11, lw)
			])
		], 8, JC)], 16)], 8, ["to"]));
	}
}), dw = ["aria-label"], fw = { class: "selecto-panel__header" }, pw = {
	key: 0,
	class: "selecto-picker-hint"
}, mw = { class: "selecto-picker-list selecto-picker-set" }, hw = ["onDragstart", "onDrop"], gw = ["aria-label", "onKeydown"], _w = { class: "selecto-picker-set-label" }, vw = {
	key: 0,
	class: "selecto-picker-relationship"
}, yw = { class: "selecto-picker-controls" }, bw = [
	"disabled",
	"aria-label",
	"onClick"
], xw = [
	"disabled",
	"aria-label",
	"onClick"
], Sw = ["aria-label", "onClick"], Cw = {
	key: 0,
	class: "selecto-picker-empty"
}, ww = /* @__PURE__ */ cr({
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
		let n = e, r = t, i = NS((e, t) => a(e, t));
		function a(e, t) {
			let i = FS(n.modelValue.map((e, t) => t), e, t);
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
			class: k(["selecto-panel selecto-selection-picker", e.pickerClass]),
			"aria-label": e.ariaLabel ?? e.title
		}, [H("div", fw, [H("h2", null, A(e.title), 1), H("span", null, A(e.modelValue.length), 1)]), U(rC, {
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
			default: Pn(() => [e.hint ? (z(), B("p", pw, A(e.hint), 1)) : G("", !0), H("div", mw, [(z(!0), B(R, null, L(o.value, (r, a) => (z(), B("article", {
				key: e.repeatable ? `${r.id}:${a}` : r.id,
				class: k(["selecto-picker-set-item", [I(wh)(r.id, !0), { "is-dragging": I(i).draggingIndex.value === a }]]),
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
					onKeydown: [ss(as((e) => d(a, -1, e), ["prevent"]), ["up"]), ss(as((e) => d(a, 1, e), ["prevent"]), ["down"])]
				}, [U(I(Jm), { "aria-hidden": "true" })], 40, gw),
				H("span", _w, [
					H("strong", null, A(r.label), 1),
					H("small", null, A(r.id) + " · " + A(r.type), 1),
					r.relationship?.cardinality === "many" ? (z(), B("em", vw, " Nested table · " + A(r.relationship.collectionLabel), 1)) : G("", !0)
				]),
				H("span", yw, [
					H("button", {
						type: "button",
						disabled: a === 0,
						"aria-label": `Move ${r.label} up`,
						onClick: (e) => u(a, -1)
					}, [U(I(Bm), { "aria-hidden": "true" })], 8, bw),
					H("button", {
						type: "button",
						disabled: a === o.value.length - 1,
						"aria-label": `Move ${r.label} down`,
						onClick: (e) => u(a, 1)
					}, [U(I(zm), { "aria-hidden": "true" })], 8, xw),
					H("button", {
						type: "button",
						"aria-label": `Remove ${r.label}`,
						onClick: (e) => l(a)
					}, [U(I(oh), { "aria-hidden": "true" })], 8, Sw)
				]),
				Wr(t.$slots, "config", {
					field: r,
					index: a
				})
			], 42, hw))), 128)), o.value.length === 0 ? (z(), B("div", Cw, A(e.emptyLabel), 1)) : G("", !0)])]),
			_: 3
		}, 8, [
			"items",
			"search-label",
			"noun",
			"set-label",
			"set-count",
			"repeatable"
		])], 10, dw));
	}
}), Tw = { class: "selecto-selection-config" }, Ew = { class: "selecto-selection-config__grid" }, Dw = [
	"value",
	"aria-label",
	"onInput"
], Ow = { key: 0 }, kw = [
	"value",
	"aria-label",
	"onChange"
], Aw = ["value"], jw = { key: 1 }, Mw = [
	"value",
	"aria-label",
	"onChange"
], Nw = ["value"], Pw = {
	key: 2,
	class: "selecto-selection-config__wide"
}, Fw = [
	"value",
	"aria-label",
	"placeholder",
	"onInput"
], Iw = [
	"value",
	"aria-label",
	"onInput"
], Lw = { class: "selecto-selection-config__checkbox" }, Rw = ["checked", "onChange"], zw = /* @__PURE__ */ cr({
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
		let o = K(() => n.kind === "group" ? "Groups are ordered. Configure the formats and buckets available for each field." : `${n.fields.some((e) => e.relationship?.cardinality === "many") ? "Related to-many fields share an inline nested table. Configure labels and display formats per field." : "Drag or use arrows to reorder columns. Configure labels and display formats per column."} ${n.repeatable ? $p : em}`);
		function s(e, t = e.map(() => null)) {
			if (n.occurrences) {
				let i = n.occurrences;
				r("update:occurrences", Xp(i, t, (t) => ({ field: e[t] })).map((t, n) => t.field === e[n] ? t : { field: e[n] }));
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
		return (t, n) => (z(), V(ww, {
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
			config: Pn(({ field: t, index: r }) => [H("details", Tw, [n[7] ||= H("summary", null, "Configure", -1), H("div", Ew, [
				H("label", null, [H("span", null, A(e.kind === "group" ? "Group label" : "Column label"), 1), H("input", {
					value: a(t.id, r)?.alias ?? "",
					"aria-label": `${e.kind === "group" ? "Group" : "Column"} label for ${t.label}`,
					maxlength: "80",
					placeholder: "Use domain label",
					onInput: (e) => c(t.id, r, { alias: l(e) || void 0 })
				}, null, 40, Dw)]),
				e.kind === "group" && !t.dimension && I(Fl)(t).length > 0 ? (z(), B("label", Ow, [n[1] ||= H("span", null, "Group values", -1), H("select", {
					value: a(t.id, r)?.groupFormat ?? "",
					"aria-label": `Group values for ${t.label}`,
					onChange: (e) => f(t.id, r, e)
				}, [n[0] ||= H("option", { value: "" }, "Default", -1), (z(!0), B(R, null, L(I(Fl)(t), (e) => (z(), B("option", {
					key: e.value,
					value: e.value
				}, A(e.label), 9, Aw))), 128))], 40, kw)])) : G("", !0),
				e.kind !== "group" && I(Nl)(t.type).length > 0 ? (z(), B("label", jw, [n[3] ||= H("span", null, "Format", -1), H("select", {
					value: a(t.id, r)?.format ?? "",
					"aria-label": `Format for ${t.label}`,
					onChange: (e) => c(t.id, r, { format: d(e) })
				}, [n[2] ||= H("option", { value: "" }, "Default", -1), (z(!0), B(R, null, L(I(Nl)(t.type), (e) => (z(), B("option", {
					key: e.value,
					value: e.value
				}, A(e.label), 9, Nw))), 128))], 40, Mw)])) : G("", !0),
				e.kind === "group" && m(a(t.id, r)?.groupFormat) ? (z(), B("label", Pw, [n[4] ||= H("span", null, "Bucket ranges", -1), H("input", {
					value: a(t.id, r)?.bucketRanges ?? "",
					"aria-label": `Bucket ranges for ${t.label}`,
					placeholder: a(t.id, r)?.groupFormat === "custom_buckets" ? "today, yesterday, 2-7, 8+" : "0-10, 11-25, 26+ or */10",
					onInput: (e) => c(t.id, r, { bucketRanges: l(e) || void 0 })
				}, null, 40, Fw)])) : G("", !0),
				e.kind === "group" && a(t.id, r)?.groupFormat === "text_prefix" ? (z(), B(R, { key: 3 }, [H("label", null, [n[5] ||= H("span", null, "Prefix length", -1), H("input", {
					type: "number",
					min: "1",
					max: "10",
					value: a(t.id, r)?.prefixLength ?? 2,
					"aria-label": `Prefix length for ${t.label}`,
					onInput: (e) => c(t.id, r, { prefixLength: p(l(e)) })
				}, null, 40, Iw)]), H("label", Lw, [H("input", {
					type: "checkbox",
					checked: a(t.id, r)?.excludeArticles !== !1,
					onChange: (e) => c(t.id, r, { excludeArticles: u(e) })
				}, null, 40, Rw), n[6] ||= H("span", null, "Ignore leading A, An, and The", -1)])], 64)) : G("", !0)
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
}), Bw = { class: "selecto-filter-group__header" }, Vw = {
	key: 0,
	class: "selecto-filter-conjunction"
}, Hw = ["value", "aria-label"], Uw = ["disabled"], Ww = {
	key: 1,
	class: "selecto-filter-group__title"
}, Gw = { class: "selecto-panel__header-actions" }, Kw = {
	key: 0,
	class: "selecto-empty"
}, qw = {
	key: 1,
	class: "selecto-filter-group__items"
}, Jw = /* @__PURE__ */ cr({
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
			let t = Ll(e);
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
			return z(), B("div", { class: k(["selecto-filter-group", { "selecto-filter-group--nested": e.depth > 0 }]) }, [H("div", Bw, [e.allowRecursive && e.modelValue.items.length > 1 ? (z(), B("div", Vw, [H("label", null, [n[2] ||= H("span", null, "Combine filters", -1), H("select", {
				class: "selecto-compact-select",
				value: e.modelValue.conjunction,
				"aria-label": e.depth === 0 ? "Combine filters" : "Combine nested filters",
				onChange: c
			}, [n[1] ||= H("option", { value: "and" }, "All filters must match (AND)", -1), H("option", {
				value: "or",
				disabled: !e.allowRecursive
			}, "Any filter can match (OR)", 8, Uw)], 40, Hw)]), n[3] ||= H("small", null, "This controls how the filters in this group work together.", -1)])) : e.depth > 0 ? (z(), B("div", Ww, [...n[4] ||= [H("strong", null, "Nested filter group", -1), H("small", null, "Add two or more filters to choose AND or OR.", -1)]])) : G("", !0), H("div", Gw, [
				e.allowAddRule ? (z(), B("button", {
					key: 0,
					class: "selecto-button selecto-button--small",
					type: "button",
					"aria-label": "Add filter",
					onClick: i
				}, [U(I(th), { "aria-hidden": "true" }), n[5] ||= W(" Filter ", -1)])) : G("", !0),
				e.allowRecursive ? (z(), B("button", {
					key: 1,
					class: "selecto-button selecto-button--small",
					type: "button",
					onClick: a
				}, [U(I(qm), { "aria-hidden": "true" }), n[6] ||= W(" Nested Group ", -1)])) : G("", !0),
				e.depth > 0 ? (z(), B("button", {
					key: 2,
					class: "selecto-icon-button",
					type: "button",
					"aria-label": "Remove filter group",
					title: "Remove filter group",
					onClick: n[0] ||= (e) => t.$emit("remove")
				}, [U(I(ah), { "aria-hidden": "true" })])) : G("", !0)
			])]), e.modelValue.items.length === 0 ? (z(), B("div", Kw, "No filters selected")) : (z(), B("div", qw, [(z(!0), B(R, null, L(e.modelValue.items, (t, n) => (z(), B(R, { key: p(t, n) }, [f(t) ? (z(), V(r, {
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
			])) : (z(), V(Qh, {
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
}), Yw = {
	class: "selecto-panel selecto-filter-picker",
	"aria-label": "Filters"
}, Xw = { class: "selecto-panel__header" }, Zw = /* @__PURE__ */ cr({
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
			let t = Ll(e);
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
		return (t, n) => (z(), B("section", Yw, [H("div", Xw, [n[1] ||= H("h2", null, "Filters", -1), H("span", null, A(s.value), 1)]), U(rC, {
			items: i.value,
			"search-label": "Filter available filters",
			noun: "filters",
			"set-count": s.value,
			repeatable: "",
			"no-match-label": "No matching filters",
			"all-set-label": "Every available filter is set",
			onChoose: a
		}, {
			default: Pn(() => [n[2] ||= H("p", { class: "selecto-picker-hint" }, "Filters are shared by Detail, Aggregate, and Graph views.", -1), U(Jw, {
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
}), Qw = {
	class: "selecto-panel",
	"aria-label": "Graph options"
}, $w = { class: "selecto-control selecto-control--wide selecto-graph-options" }, eT = ["value"], tT = ["value"], nT = { class: "selecto-control selecto-control--wide selecto-graph-options" }, rT = ["value", "disabled"], iT = ["value"], aT = { key: 0 }, oT = {
	key: 0,
	class: "selecto-control selecto-control--wide selecto-graph-options"
}, sT = ["value"], cT = ["value"], lT = { class: "selecto-control selecto-control--wide selecto-graph-options" }, uT = ["value"], dT = { class: "selecto-control selecto-control--wide selecto-graph-options" }, fT = ["value"], pT = { class: "selecto-rollup-control" }, mT = ["checked"], hT = { class: "selecto-rollup-control" }, gT = ["checked"], _T = /* @__PURE__ */ cr({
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
		return (t, a) => (z(), B("section", Qw, [
			a[18] ||= H("div", { class: "selecto-panel__header" }, [H("h2", null, "Chart")], -1),
			H("label", $w, [a[7] ||= H("span", null, "Chart type", -1), H("select", {
				value: e.modelValue,
				"aria-label": "Chart type",
				onChange: a[0] ||= (e) => t.$emit("update:modelValue", i(e))
			}, [(z(), B(R, null, L(r, (e) => H("option", {
				key: e.value,
				value: e.value
			}, A(e.label), 9, tT)), 64))], 40, eT)]),
			H("label", nT, [
				a[9] ||= H("span", null, "Separate series by", -1),
				H("select", {
					value: e.seriesGroup ?? "",
					"aria-label": "Separate series by",
					disabled: e.groups.length < 1,
					onChange: a[1] ||= (e) => t.$emit("update:seriesGroup", i(e) || void 0)
				}, [a[8] ||= H("option", { value: "" }, "One series per measure", -1), (z(!0), B(R, null, L(e.groups, (e) => (z(), B("option", {
					key: e.id,
					value: e.id
				}, A(e.label), 9, iT))), 128))], 40, rT),
				e.groups.length < 1 ? (z(), B("small", aT, "Add a group to draw one series per group value.")) : G("", !0)
			]),
			n.value.length > 0 ? (z(), B("label", oT, [a[11] ||= H("span", null, "Color palette", -1), H("select", {
				value: e.palette ?? "",
				"aria-label": "Color palette",
				onChange: a[2] ||= (e) => t.$emit("update:palette", i(e) || void 0)
			}, [a[10] ||= H("option", { value: "" }, "Default palette", -1), (z(!0), B(R, null, L(n.value, (e) => (z(), B("option", {
				key: e,
				value: e
			}, A(e), 9, cT))), 128))], 40, sT)])) : G("", !0),
			H("label", lT, [a[13] ||= H("span", null, "Value scale", -1), H("select", {
				value: e.valueScale ?? "linear",
				"aria-label": "Value scale",
				onChange: a[3] ||= (e) => t.$emit("update:valueScale", i(e))
			}, [...a[12] ||= [H("option", { value: "linear" }, "Linear", -1), H("option", { value: "log" }, "Logarithmic", -1)]], 40, uT)]),
			H("label", dT, [a[15] ||= H("span", null, "Relative multiplier", -1), H("select", {
				value: e.relativeMultiplier ?? "",
				"aria-label": "Relative multiplier",
				onChange: a[4] ||= (e) => t.$emit("update:relativeMultiplier", i(e) || null)
			}, [...a[14] ||= [
				H("option", { value: "" }, "Off", -1),
				H("option", { value: "min" }, "× min (lower is better)", -1),
				H("option", { value: "max" }, "× max (higher is better)", -1)
			]], 40, fT)]),
			H("label", pT, [H("input", {
				type: "checkbox",
				checked: !!e.showValues,
				onChange: a[5] ||= (e) => t.$emit("update:showValues", e.target.checked)
			}, null, 40, mT), a[16] ||= H("span", null, [H("strong", null, "Show value labels on bars"), H("small", null, "Annotates bar tips with exact values and optional relative multipliers.")], -1)]),
			H("label", hT, [H("input", {
				type: "checkbox",
				checked: e.showTable,
				onChange: a[6] ||= (e) => t.$emit("update:showTable", e.target.checked)
			}, null, 40, gT), a[17] ||= H("span", null, [H("strong", null, "Show aggregate data below the graph"), H("small", null, "A series group draws one line or bar set per value. The table shows the underlying aggregate rows.")], -1)])
		]));
	}
});
//#endregion
//#region src/lib/pagination.ts
function vT(e, t, n) {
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
var yT = ["aria-label", "aria-busy"], bT = { class: "selecto-pagination__summary" }, xT = { key: 0 }, ST = {
	key: 1,
	class: "selecto-pagination__counting"
}, CT = {
	class: "selecto-pagination__status",
	role: "status",
	"aria-live": "polite"
}, wT = { class: "selecto-pagination__buttons" }, TT = ["disabled", "aria-disabled"], ET = [
	"aria-label",
	"aria-current",
	"disabled",
	"aria-disabled",
	"onClick"
], DT = ["disabled", "aria-disabled"], OT = /* @__PURE__ */ cr({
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
		let n = e, r = t, i = ig(), a = (e, t) => i.value(e, t), o = K(() => n.pendingPage !== null && n.pendingPage !== void 0), s = K(() => o.value || n.locked === !0), c = K(() => n.response?.totalRows === void 0 ? null : Math.max(1, Math.ceil(n.response.totalRows / Math.max(1, n.page.size)))), l = K(() => vT(n.page.number, n.page.size, n.response?.totalRows));
		function u(e, t) {
			s.value || n.loading || (e === "previous" ? r("previous") : e === "next" ? r("next") : t !== void 0 && r("page", t));
		}
		return (t, n) => (z(), B("nav", {
			class: k(["selecto-pagination", { "is-loading": o.value }]),
			"aria-label": "Results pagination, " + e.position,
			"aria-busy": o.value ? "true" : void 0
		}, [H("div", bT, [
			H("strong", null, A(c.value === null ? a("pagination.page", { number: e.page.number }) : a("pagination.pageOf", {
				number: e.page.number,
				total: c.value
			})), 1),
			e.response?.totalRows === void 0 ? e.response?.countDeferred ? (z(), B("span", ST, "Counting…")) : G("", !0) : (z(), B("span", xT, A(a("pagination.totalRows", { count: e.response.totalRows })), 1)),
			H("span", CT, A(o.value ? a("pagination.loadingPage", { number: e.pendingPage }) : ""), 1)
		]), H("div", wT, [
			H("button", {
				class: k(["selecto-button", { "is-loading": o.value && e.pendingControl === "previous" }]),
				type: "button",
				disabled: !s.value && (e.loading || !e.canPrevious),
				"aria-disabled": s.value ? "true" : void 0,
				onClick: n[0] ||= (e) => u("previous")
			}, [U(I(Um), { "aria-hidden": "true" }), W(" " + A(a("pagination.previous")), 1)], 10, TT),
			(z(!0), B(R, null, L(l.value, (t) => (z(), B("button", {
				key: t,
				class: k(["selecto-button", { "is-loading": o.value && e.pendingControl === "page" && e.pendingPage === t }]),
				type: "button",
				"aria-label": "Page " + t,
				"aria-current": t === e.page.number ? "page" : void 0,
				disabled: !s.value && (e.loading || t === e.page.number),
				"aria-disabled": s.value ? "true" : void 0,
				onClick: (e) => u("page", t)
			}, A(t), 11, ET))), 128)),
			H("button", {
				class: k(["selecto-button", { "is-loading": o.value && e.pendingControl === "next" }]),
				type: "button",
				disabled: !s.value && (e.loading || !e.canNext),
				"aria-disabled": s.value ? "true" : void 0,
				onClick: n[1] ||= (e) => u("next")
			}, [W(A(a("pagination.next")) + " ", 1), U(I(Wm), { "aria-hidden": "true" })], 10, DT)
		])], 10, yT));
	}
}), kT = {
	class: "selecto-promoted-filters",
	"aria-label": "View Controller quick filters"
}, AT = { class: "selecto-promoted-filters__heading" }, jT = ["disabled"], MT = { class: "selecto-promoted-filters__grid" }, NT = /* @__PURE__ */ cr({
	__name: "PromotedFilters",
	props: {
		fields: {},
		rules: {},
		loading: { type: Boolean }
	},
	emits: [
		"update:rule",
		"remove:rule",
		"run"
	],
	setup(e) {
		return (t, n) => (z(), B("section", kT, [H("div", AT, [n[1] ||= H("div", null, [H("small", null, "View Controller"), H("strong", null, "Quick filters")], -1), H("button", {
			class: "selecto-button selecto-button--primary",
			type: "button",
			disabled: e.loading,
			onClick: n[0] ||= (e) => t.$emit("run")
		}, [U(I(eh), { "aria-hidden": "true" }), W(" " + A(e.loading ? "Running" : "Run query"), 1)], 8, jT)]), H("div", MT, [(z(!0), B(R, null, L(e.rules, (n) => (z(), V(Qh, {
			key: n.id,
			appearance: "promoted",
			fields: e.fields,
			"model-value": n,
			"show-promotion": !1,
			"show-remove": !0,
			"onUpdate:modelValue": (e) => t.$emit("update:rule", n.id, e),
			onRemove: (e) => t.$emit("remove:rule", n.id)
		}, null, 8, [
			"fields",
			"model-value",
			"onUpdate:modelValue",
			"onRemove"
		]))), 128))])]));
	}
}), PT = ["aria-label"], FT = { class: "selecto-panel__header" }, IT = { class: "selecto-query-library" }, LT = { class: "selecto-control selecto-control--wide" }, RT = ["value"], zT = ["value"], BT = {
	key: 0,
	class: "selecto-help"
}, VT = {
	key: 1,
	class: "selecto-picker-hint"
}, HT = {
	key: 2,
	class: "selecto-query-library__segments"
}, UT = [
	"checked",
	"disabled",
	"onChange"
], WT = {
	key: 3,
	class: "selecto-query-library__parameters"
}, GT = [
	"value",
	"aria-label",
	"onChange"
], KT = [
	"type",
	"step",
	"value",
	"required",
	"aria-label",
	"onInput"
], qT = { key: 2 }, JT = /* @__PURE__ */ cr({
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
		}, [H("div", FT, [H("h2", null, A(e.section === "filters" ? "Governed filters" : "Named views"), 1), H("span", null, A(e.section === "filters" ? o.value.size : +!!i.value), 1)]), H("div", IT, [
			e.section === "filters" ? G("", !0) : (z(), B(R, { key: 0 }, [
				n[2] ||= H("p", { class: "selecto-picker-hint" }, "Named views seed editable Detail columns and ordering once.", -1),
				H("label", LT, [n[1] ||= H("span", null, "Named view", -1), H("select", {
					value: e.modelValue.view ?? "",
					"aria-label": "Named query view",
					onChange: c
				}, [n[0] ||= H("option", { value: "" }, "Custom query", -1), (z(!0), B(R, null, L(e.library.views, (e) => (z(), B("option", {
					key: e.id,
					value: e.id
				}, A(e.label), 9, zT))), 128))], 40, RT)]),
				i.value?.description ? (z(), B("p", BT, A(i.value.description), 1)) : G("", !0)
			], 64)),
			e.section === "view" ? G("", !0) : (z(), B("p", VT, " Named segments add governed constraints alongside the visual filters. ")),
			e.section !== "view" && e.library.segments.length > 0 ? (z(), B("fieldset", HT, [n[3] ||= H("legend", null, "Segments", -1), (z(!0), B(R, null, L(e.library.segments, (e) => (z(), B("label", {
				key: e.id,
				class: "selecto-check-row"
			}, [H("input", {
				type: "checkbox",
				checked: o.value.has(e.id),
				disabled: a.value.has(e.id),
				onChange: (t) => l(e.id)
			}, null, 40, UT), H("span", null, [H("strong", null, A(e.label), 1), H("small", null, A(e.description ?? e.id), 1)])]))), 128))])) : G("", !0),
			e.section !== "view" && s.value.length > 0 ? (z(), B("div", WT, [(z(!0), B(R, null, L(s.value, (e) => (z(), B("label", {
				key: e.id,
				class: "selecto-control selecto-control--wide"
			}, [
				H("span", null, A(e.label) + A(e.required ? " *" : ""), 1),
				e.type === "boolean" ? (z(), B("select", {
					key: 0,
					value: String(f(e.id) ?? e.default ?? ""),
					"aria-label": e.label,
					onChange: (t) => u(e.id, h(t) === "true")
				}, [...n[4] ||= [
					H("option", { value: "" }, "Choose", -1),
					H("option", { value: "true" }, "True", -1),
					H("option", { value: "false" }, "False", -1)
				]], 40, GT)) : (z(), B("input", {
					key: 1,
					type: p(e.type),
					step: m(e.type),
					value: String(f(e.id) ?? e.default ?? ""),
					required: e.required,
					"aria-label": e.label,
					onInput: (t) => u(e.id, h(t))
				}, null, 40, KT)),
				e.description ? (z(), B("small", qT, A(e.description), 1)) : G("", !0)
			]))), 128))])) : G("", !0)
		])], 8, PT));
	}
}), YT = (e, t) => JSON.stringify([e, t]), XT = (e) => JSON.stringify([
	e.field,
	e.operator,
	e.value ?? null,
	e.groupConfig ?? null
]), ZT = (e) => e == null ? "[NULL]" : String(e);
function QT(e, t = 1e4) {
	if (!Number.isInteger(t) || t < 100 || t > 1e5) throw Error("Invalid grid limit.");
	let n = e.columns.filter((e) => !e.hidden);
	if (n.length !== 3 || e.rows.length > t) throw Error("Grid requires two groups, one measure and a bounded result.");
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
	if (e.rows.forEach((t, o) => {
		let s = e.rowMeta?.[o]?.drilldowns?.find((e) => e.constraints.length === 2)?.constraints;
		if (!s || e.rowMeta?.[o]?.rollupKind === "subtotal" || e.rowMeta?.[o]?.rollupKind === "total") throw Error("Host did not provide governed grid drilldown constraints.");
		let [c, l] = s, u = XT(c), d = XT(l), f = YT(u, d);
		if (a.has(f)) throw Error("Grid contains duplicate governed cells.");
		r.set(u, {
			key: u,
			label: ZT(t[n[0].id]),
			constraint: c
		}), i.set(d, {
			key: d,
			label: ZT(t[n[1].id]),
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
function $T(e, t, n = 50) {
	let r = JSON.stringify(t);
	if (e.some((e) => JSON.stringify(e) === r)) return e.filter((e) => JSON.stringify(e) !== r);
	if (e.length >= n) throw Error("Select at most " + n + " cells or axes.");
	return [...e, t];
}
function eE(e, t, n) {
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
function tE(e, t, n = "linear") {
	let r = typeof e == "number" ? e : typeof e == "string" && e.trim() !== "" ? Number(e) : NaN;
	if (!Number.isFinite(r) || r <= 0 || t == null || !(t > 0)) return null;
	let i = n === "log" ? Math.log(r + 1) / Math.log(t + 1) : r / t;
	return 10 + (Math.min(10, Math.max(1, Math.ceil(i * 10))) - 1) * 6;
}
function nE(e) {
	let t = null;
	return e.cells.forEach((e) => {
		let n = typeof e == "number" ? e : Number(e);
		Number.isFinite(n) && (t === null || n > t) && (t = n);
	}), t;
}
//#endregion
//#region src/components/AggregateGrid.vue?vue&type=script&setup=true&lang.ts
var rE = {
	key: 0,
	role: "alert"
}, iE = {
	key: 1,
	class: "selecto-results",
	"aria-label": "Aggregate grid"
}, aE = ["disabled"], oE = ["disabled"], sE = {
	key: 0,
	role: "alert"
}, cE = { class: "selecto-table-wrap" }, lE = { class: "selecto-table" }, uE = { scope: "col" }, dE = [
	"aria-label",
	"aria-pressed",
	"onClick"
], fE = { scope: "row" }, pE = [
	"aria-label",
	"aria-pressed",
	"onClick"
], mE = ["data-selecto-grid-heat"], hE = [
	"aria-label",
	"aria-pressed",
	"onClick"
], gE = /* @__PURE__ */ cr({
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
					grid: QT(n.response),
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
				a.value = $T(a.value, e), o.value = "";
			} catch (e) {
				o.value = String(e);
			}
		}
		function l(e, t) {
			let n = i.value.grid?.cells.get(YT(e, t));
			return n == null ? "—" : String(n);
		}
		let u = K(() => n.response.gridColor ? n.response.gridColor.maximum : i.value.grid ? nE(i.value.grid) : null);
		function d(e, t) {
			if (!n.colorize) return;
			let r = tE(i.value.grid?.cells.get(YT(e, t)), u.value, n.response.gridColor?.scale ?? n.colorScale ?? "linear");
			return r === null ? void 0 : { background: `color-mix(in srgb, var(--selecto-accent) ${r}%, var(--selecto-panel))` };
		}
		function f(e, t) {
			if (!n.colorize) return;
			let r = tE(i.value.grid?.cells.get(YT(e, t)), u.value, n.response.gridColor?.scale ?? n.colorScale ?? "linear");
			return r === null ? void 0 : String(r);
		}
		function p() {
			i.value.grid && r("drilldown", eE(i.value.grid, a.value, n.filters));
		}
		return (e, t) => i.value.grid ? (z(), B("section", iE, [
			t[1] ||= H("h2", null, "Aggregate grid", -1),
			t[2] ||= H("p", null, "Select cells or whole axes. Selections are combined as a union.", -1),
			H("button", {
				type: "button",
				disabled: !a.value.length,
				onClick: p
			}, "Drill down selected (" + A(a.value.length) + ")", 9, aE),
			H("button", {
				type: "button",
				disabled: !a.value.length,
				onClick: t[0] ||= (e) => a.value = []
			}, "Clear grid selection", 8, oE),
			o.value ? (z(), B("p", sE, A(o.value), 1)) : G("", !0),
			H("div", cE, [H("table", lE, [
				H("caption", null, A(i.value.grid.rowLabel) + " by " + A(i.value.grid.columnLabel) + ": " + A(i.value.grid.measureLabel), 1),
				H("thead", null, [H("tr", null, [H("th", uE, A(i.value.grid.rowLabel), 1), (z(!0), B(R, null, L(i.value.grid.columns, (e) => (z(), B("th", {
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
				}, A(e.label), 9, dE)]))), 128))])]),
				H("tbody", null, [(z(!0), B(R, null, L(i.value.grid.rows, (e) => (z(), B("tr", { key: e.key }, [H("th", fE, [H("button", {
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
				}, A(e.label), 9, pE)]), (z(!0), B(R, null, L(i.value.grid.columns, (t) => (z(), B("td", {
					key: t.key,
					style: he(d(e.key, t.key)),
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
				}, A(l(e.key, t.key)), 9, hE)], 12, mE))), 128))]))), 128))])
			])])
		])) : (z(), B("p", rE, A(i.value.error), 1));
	}
}), _E = { class: "selecto-row-modal__header" }, vE = { key: 0 }, yE = {
	key: 0,
	class: "selecto-row-modal__navigation",
	"aria-label": "Result row navigation"
}, bE = ["disabled"], xE = ["disabled"], SE = {
	key: 1,
	class: "selecto-row-modal__actions",
	"aria-label": "Actions for this row"
}, CE = ["onClick"], wE = { class: "selecto-row-modal__body" }, TE = { class: "selecto-iframe-toolbar" }, EE = ["href"], DE = [
	"src",
	"title",
	"sandbox",
	"referrerpolicy",
	"allow"
], OE = {
	key: 1,
	class: "selecto-empty selecto-empty--large",
	role: "alert"
}, kE = {
	key: 1,
	class: "selecto-row-detail-grid"
}, AE = {
	key: 0,
	class: "selecto-row-detail-nested"
}, jE = { class: "selecto-table-wrap" }, ME = ["aria-label"], NE = { key: 0 }, PE = ["colspan"], FE = {
	key: 1,
	class: "selecto-row-detail-field"
}, IE = { class: "selecto-row-modal__footer" }, LE = /* @__PURE__ */ cr({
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
		let n = hc(), r = _s(), i = e, a = t, o = K(() => (i.rowActions ?? []).filter((e) => {
			let t = l.value[e.selection.targetField], n = e.selection.eligibilityField;
			return (typeof t == "string" || typeof t == "number") && (!n || Mg(l.value[n]));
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
		lc(s, { onEscape: () => a("close") }), Or(() => {
			document.body.classList.add("selecto-modal-open");
		}), jr(() => {
			document.body.classList.remove("selecto-modal-open");
		});
		function v() {
			return Og(l.value);
		}
		function y(e, t) {
			return kg(e, l.value, t);
		}
		function b(e) {
			return Ag(e, window.location.href);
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
			let i = El(e, t, n);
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
		return (t, i) => (z(), V(rr, { to: I(n) }, [H("div", wa({ class: "selecto-modal-backdrop" }, I(r), { onClick: i[4] ||= as((e) => a("close"), ["self"]) }), [H("section", {
			ref_key: "dialog",
			ref: s,
			class: k(["selecto-row-modal", `selecto-row-modal--${d.value}`]),
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": c,
			tabindex: "-1"
		}, [
			H("header", _E, [H("div", null, [
				H("span", null, A(e.action?.type === "iframe_modal" ? "External page" : "Detail row"), 1),
				H("h2", { id: c }, A(h.value), 1),
				g.value ? (z(), B("p", vE, A(g.value), 1)) : G("", !0)
			]), H("button", {
				class: "selecto-modal-close",
				type: "button",
				"aria-label": "Close row details",
				onClick: i[0] ||= (e) => a("close")
			}, [U(I(oh), { "aria-hidden": "true" })])]),
			f.value && e.response.rows.length > 1 ? (z(), B("nav", yE, [
				H("button", {
					type: "button",
					disabled: e.rowIndex === 0,
					onClick: i[1] ||= (t) => a("navigate", e.rowIndex - 1)
				}, [U(I(Um), { "aria-hidden": "true" }), i[5] ||= W(" Previous ", -1)], 8, bE),
				H("span", null, "Record " + A(e.rowIndex + 1) + " of " + A(e.response.rows.length), 1),
				H("button", {
					type: "button",
					disabled: e.rowIndex >= e.response.rows.length - 1,
					onClick: i[2] ||= (t) => a("navigate", e.rowIndex + 1)
				}, [i[6] ||= W(" Next ", -1), U(I(Wm), { "aria-hidden": "true" })], 8, xE)
			])) : G("", !0),
			o.value.length > 0 ? (z(), B("section", SE, [(z(!0), B(R, null, L(o.value, (e) => (z(), B("button", {
				key: e.id,
				class: k(["selecto-button selecto-button--small", { "selecto-button--danger": e.destructive }]),
				type: "button",
				onClick: (t) => a("action", e, l.value[e.selection.targetField])
			}, A(e.label), 11, CE))), 128))])) : G("", !0),
			H("div", wE, [e.action?.type === "iframe_modal" ? (z(), B(R, { key: 0 }, [H("div", TE, [i[8] ||= H("p", null, "This page is supplied by the domain host.", -1), _.value ? (z(), B("a", {
				key: 0,
				href: _.value,
				target: "_blank",
				rel: "noopener noreferrer"
			}, [i[7] ||= W(" Open in new tab ", -1), U(I(Km), { "aria-hidden": "true" })], 8, EE)) : G("", !0)]), _.value ? (z(), B("iframe", {
				key: 0,
				class: "selecto-row-modal__iframe",
				src: _.value,
				title: h.value,
				sandbox: e.action.payload.sandbox ?? "allow-scripts",
				referrerpolicy: m.value,
				allow: e.action.payload.allow,
				loading: "lazy"
			}, null, 8, DE)) : (z(), B("div", OE, " This row did not produce a safe external-page URL. "))], 64)) : (z(), B("div", kE, [(z(!0), B(R, null, L(u.value, (e) => (z(), B(R, { key: e.id }, [e.type === "nested" ? (z(), B("section", AE, [H("h3", null, A(x(e)), 1), H("div", jE, [H("table", {
				class: "selecto-nested-table",
				"aria-label": `${x(e)} row details`
			}, [H("thead", null, [H("tr", null, [(z(!0), B(R, null, L(e.nestedFields ?? [], (e) => (z(), B("th", {
				key: e.id,
				class: k({ "selecto-numeric": T(e.type) })
			}, A(S(e)), 3))), 128))])]), H("tbody", null, [(z(!0), B(R, null, L(C(e), (t, n) => (z(), B("tr", { key: n }, [(z(!0), B(R, null, L(e.nestedFields ?? [], (e) => (z(), B("td", {
				key: e.id,
				class: k({ "selecto-numeric": T(e.type) })
			}, A(te(t[e.key], e.type, ee(e.id, e.format), e.encoding)), 3))), 128))]))), 128)), C(e).length === 0 ? (z(), B("tr", NE, [H("td", {
				colspan: e.nestedFields?.length ?? 1,
				class: "selecto-nested-empty"
			}, "No data", 8, PE)])) : G("", !0)])], 8, ME)])])) : (z(), B("div", FE, [H("dt", null, A(x(e)), 1), H("dd", { class: k({ "selecto-numeric": T(e.type) }) }, A(te(l.value[e.id], e.type, ee(e.id, e.format, e.field), e.encoding) || "—"), 3)]))], 64))), 128))]))]),
			H("footer", IE, [H("button", {
				class: "selecto-button",
				type: "button",
				onClick: i[3] ||= (e) => a("close")
			}, "Close")])
		], 2)], 16)], 8, ["to"]));
	}
});
//#endregion
//#region src/lib/recordEditor.ts
function RE(e) {
	return !e.readonly && e.control !== "datetime-local" && e.type !== "datetime";
}
function zE(e) {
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
function BE(e, t) {
	if (e == null) return "";
	let n = String(e);
	return t === "datetime-local" && (n = n.replace(" ", "T").replace(/(?:Z|[+-]\d\d:?\d\d)$/u, "")), n;
}
function VE(e) {
	return e == null || String(e) === "" ? "—" : String(e);
}
function HE(e) {
	let t = {};
	return e.editor.fields.forEach((n) => {
		if (!RE(n)) return;
		let r = e.values[n.field];
		t[n.field] = n.control === "checkbox" ? r === !0 || r === 1 || r === "1" || r === "true" : BE(r, n.control);
	}), t;
}
function UE(e) {
	return JSON.stringify(Object.keys(e).sort().map((t) => [t, e[t]]));
}
function WE(e, t) {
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
function GE(e, t, n) {
	let r = Object.fromEntries(e.editor.fields.filter(RE).map((e) => [e.field, n[e.field] ?? ""]));
	return {
		schema: "selecto.spa.record-save-request/v1",
		domainId: e.domainId,
		editorId: e.editorId,
		recordId: e.recordId,
		originalToken: t,
		values: r
	};
}
function KE(e) {
	let t = {};
	return (e ?? []).forEach((e) => {
		let n = /^values\.(.+)$/u.exec(e.path ?? "");
		n && !(n[1] in t) && (t[n[1]] = e.message);
	}), t;
}
//#endregion
//#region src/components/SelectoRecordEditor.vue?vue&type=script&setup=true&lang.ts
var qE = { class: "selecto-row-modal__header" }, JE = { key: 0 }, YE = {
	key: 0,
	class: "selecto-row-modal__navigation",
	"aria-label": "Result row navigation"
}, XE = ["disabled"], ZE = ["disabled"], QE = { class: "selecto-row-modal__body" }, $E = {
	key: 0,
	class: "selecto-note",
	role: "status"
}, eD = {
	key: 1,
	class: "selecto-alert",
	role: "alert"
}, tD = { class: "selecto-record-editor__identity" }, nD = ["aria-label"], rD = { key: 0 }, iD = { class: "selecto-record-editor__fields" }, aD = ["data-field"], oD = ["for"], sD = {
	key: 0,
	"aria-hidden": "true"
}, cD = ["id"], lD = [
	"id",
	"onUpdate:modelValue",
	"rows",
	"required",
	"placeholder",
	"aria-invalid",
	"aria-describedby",
	"disabled"
], uD = [
	"id",
	"onUpdate:modelValue",
	"required",
	"aria-invalid",
	"aria-describedby",
	"disabled"
], dD = ["value", "disabled"], fD = [
	"id",
	"onUpdate:modelValue",
	"aria-describedby",
	"disabled"
], pD = [
	"id",
	"onUpdate:modelValue",
	"type",
	"step",
	"required",
	"placeholder",
	"aria-invalid",
	"aria-describedby",
	"disabled"
], mD = ["id"], hD = ["id"], gD = ["aria-label"], _D = { class: "selecto-table-wrap" }, vD = { class: "selecto-nested-table" }, yD = { key: 0 }, bD = ["colspan"], xD = { class: "selecto-record-editor__footer" }, SD = ["disabled"], CD = {
	key: 3,
	class: "selecto-record-editor__actions",
	"aria-labelledby": "selecto-record-editor-actions"
}, wD = ["disabled", "onClick"], TD = "The record was reloaded with its newer values.", ED = /* @__PURE__ */ cr({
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
		let r = hc(), i = e, a = n, o = _s(), s = /* @__PURE__ */ F(null), c = `selecto-record-editor-${Math.random().toString(36).slice(2)}`, l = /* @__PURE__ */ F(null), u = /* @__PURE__ */ F(""), d = /* @__PURE__ */ Rt({}), f = /* @__PURE__ */ F({}), p = /* @__PURE__ */ F(!1), m = /* @__PURE__ */ F(!1), h = /* @__PURE__ */ F(null), g = /* @__PURE__ */ F(null), _ = /* @__PURE__ */ F("success"), v = /* @__PURE__ */ F(!1), y = /* @__PURE__ */ F({}), b = 0, x = K(() => i.title ?? l.value?.editor.title ?? "Edit record"), S = K(() => zE(l.value?.editor.fields ?? [])), C = K(() => UE({ ...d }) !== UE(f.value));
		lc(s, { onEscape: T });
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
			let t = HE(e);
			Object.keys(d).forEach((e) => {
				delete d[e];
			}), Object.assign(d, t), f.value = { ...t };
		}
		async function te() {
			let e = l.value;
			if (!(!e || !i.adapter.saveRecord || !C.value)) {
				m.value = !0, g.value = null, v.value = !1, y.value = {};
				try {
					let t = await i.adapter.saveRecord(GE(e, u.value, { ...d }));
					t.authorized && t.values && t.originalToken ? ee({
						...e,
						values: t.values,
						collections: t.collections ?? e.collections,
						originalToken: t.originalToken
					}) : f.value = { ...d }, g.value = t.message, _.value = "success", a("saved", t);
				} catch (e) {
					let t = e;
					y.value = KE(t.issues), v.value = t.code === "record_changed" || t.code === "invalid_record_token", g.value = t.message ?? "The record could not be saved.", _.value = "error";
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
		}), t({ reload: w }), (t, n) => (z(), V(rr, { to: I(r) }, [H("div", wa({ class: "selecto-modal-backdrop" }, I(o), { onClick: as(T, ["self"]) }), [H("section", {
			ref_key: "dialog",
			ref: s,
			class: k(["selecto-row-modal selecto-record-editor", `selecto-row-modal--${e.size}`]),
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": c,
			tabindex: "-1"
		}, [
			H("header", qE, [H("div", null, [
				n[4] ||= H("span", null, "Record editor", -1),
				H("h2", { id: c }, A(x.value), 1),
				l.value?.editor.description ? (z(), B("p", JE, A(l.value.editor.description), 1)) : G("", !0)
			]), H("button", {
				class: "selecto-modal-close",
				type: "button",
				"aria-label": "Close record editor",
				onClick: T
			}, [U(I(oh), { "aria-hidden": "true" })])]),
			e.navigation && e.navigation.total > 1 ? (z(), B("nav", YE, [
				H("button", {
					type: "button",
					disabled: e.navigation.index === 0,
					onClick: n[0] ||= (e) => ne(-1)
				}, [U(I(Um), { "aria-hidden": "true" }), n[5] ||= W(" Previous ", -1)], 8, XE),
				H("span", null, "Record " + A(e.navigation.index + 1) + " of " + A(e.navigation.total), 1),
				H("button", {
					type: "button",
					disabled: e.navigation.index >= e.navigation.total - 1,
					onClick: n[1] ||= (e) => ne(1)
				}, [n[6] ||= W(" Next ", -1), U(I(Wm), { "aria-hidden": "true" })], 8, ZE)
			])) : G("", !0),
			H("div", QE, [p.value ? (z(), B("p", $E, "Loading record…")) : h.value ? (z(), B("div", eD, [W(A(h.value) + " ", 1), H("button", {
				class: "selecto-button selecto-button--small",
				type: "button",
				onClick: n[2] ||= (e) => w()
			}, "Try again")])) : l.value ? (z(), B("form", {
				key: 2,
				class: "selecto-record-editor__form",
				novalidate: "",
				onSubmit: as(te, ["prevent"])
			}, [
				H("p", tD, [n[7] ||= H("strong", null, "Record:", -1), W(" " + A(l.value.recordId), 1)]),
				(z(!0), B(R, null, L(S.value, (e) => (z(), B("section", {
					key: e.label || "fields",
					class: "selecto-record-editor__section",
					"aria-label": e.label || void 0
				}, [e.label ? (z(), B("h3", rD, A(e.label), 1)) : G("", !0), H("div", iD, [(z(!0), B(R, null, L(e.fields, (e) => (z(), B("div", {
					key: e.field,
					class: k(["selecto-record-editor__field", { "is-readonly": !I(RE)(e) }]),
					"data-field": e.field
				}, [
					H("label", { for: re(e.field) }, [W(A(e.label), 1), e.required && I(RE)(e) ? (z(), B("span", sD, " *")) : G("", !0)], 8, oD),
					I(RE)(e) ? e.control === "textarea" ? Fn((z(), B("textarea", {
						key: 1,
						id: re(e.field),
						"onUpdate:modelValue": (t) => d[e.field] = t,
						rows: e.rows ?? 4,
						required: e.required,
						placeholder: e.placeholder,
						"aria-invalid": y.value[e.field] ? "true" : void 0,
						"aria-describedby": ie(e),
						disabled: m.value
					}, null, 8, lD)), [[Ko, d[e.field]]]) : e.control === "select" ? Fn((z(), B("select", {
						key: 2,
						id: re(e.field),
						"onUpdate:modelValue": (t) => d[e.field] = t,
						required: e.required,
						"aria-invalid": y.value[e.field] ? "true" : void 0,
						"aria-describedby": ie(e),
						disabled: m.value
					}, [(z(!0), B(R, null, L(I(WE)(e, f.value[e.field] ?? ""), (e) => (z(), B("option", {
						key: `${e.legacy ? "legacy:" : ""}${e.value}`,
						value: e.value,
						disabled: e.disabled
					}, A(e.label), 9, dD))), 128))], 8, uD)), [[Xo, d[e.field]]]) : e.control === "checkbox" ? Fn((z(), B("input", {
						key: 3,
						id: re(e.field),
						"onUpdate:modelValue": (t) => d[e.field] = t,
						type: "checkbox",
						"aria-describedby": ie(e),
						disabled: m.value
					}, null, 8, fD)), [[qo, d[e.field]]]) : Fn((z(), B("input", {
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
					}, null, 8, pD)), [[es, d[e.field]]]) : (z(), B("output", {
						key: 0,
						id: re(e.field),
						class: "selecto-record-editor__readonly"
					}, A(I(VE)(l.value.values[e.field])), 9, cD)),
					e.help ? (z(), B("small", {
						key: 5,
						id: `${re(e.field)}-help`,
						class: "selecto-record-editor__help"
					}, A(e.help), 9, mD)) : G("", !0),
					y.value[e.field] ? (z(), B("small", {
						key: 6,
						id: `${re(e.field)}-error`,
						class: "selecto-record-editor__error"
					}, A(y.value[e.field]), 9, hD)) : G("", !0)
				], 10, aD))), 128))])], 8, nD))), 128)),
				(z(!0), B(R, null, L(l.value.editor.collections, (e) => (z(), B("section", {
					key: e.id,
					class: "selecto-record-editor__collection",
					"aria-label": e.label
				}, [H("h3", null, A(e.label), 1), H("div", _D, [H("table", vD, [H("thead", null, [H("tr", null, [(z(!0), B(R, null, L(e.fields, (e) => (z(), B("th", {
					key: e.field,
					scope: "col"
				}, A(e.label), 1))), 128))])]), H("tbody", null, [(z(!0), B(R, null, L(l.value.collections[e.id] ?? [], (t, n) => (z(), B("tr", { key: n }, [(z(!0), B(R, null, L(e.fields, (e) => (z(), B("td", { key: e.field }, A(I(VE)(t[e.field])), 1))), 128))]))), 128)), (l.value.collections[e.id] ?? []).length === 0 ? (z(), B("tr", yD, [H("td", {
					colspan: e.fields.length,
					class: "selecto-nested-empty"
				}, A(e.emptyLabel ?? "No records."), 9, bD)])) : G("", !0)])])])], 8, gD))), 128)),
				g.value ? (z(), B("div", {
					key: 0,
					class: k(["selecto-record-editor__result", `is-${_.value}`]),
					role: "status"
				}, [W(A(g.value) + " ", 1), v.value ? (z(), B("button", {
					key: 0,
					class: "selecto-button selecto-button--small",
					type: "button",
					onClick: n[3] ||= (e) => w(TD)
				}, " Reload the record ")) : G("", !0)], 2)) : G("", !0),
				H("footer", xD, [H("button", {
					class: "selecto-button",
					type: "button",
					onClick: T
				}, "Cancel"), H("button", {
					class: "selecto-button selecto-button--primary",
					type: "submit",
					disabled: m.value || !C.value
				}, A(m.value ? "Saving…" : l.value.editor.submitLabel ?? "Save changes"), 9, SD)])
			], 32)) : G("", !0), l.value && l.value.actions.length > 0 ? (z(), B("section", CD, [
				n[8] ||= H("h3", { id: "selecto-record-editor-actions" }, "Operational actions", -1),
				n[9] ||= H("p", null, "Choose an action to open its form. Actions run separately from profile Save.", -1),
				H("div", null, [(z(!0), B(R, null, L(l.value.actions, (e) => (z(), B("button", {
					key: e.id,
					class: "selecto-button",
					type: "button",
					disabled: m.value,
					onClick: (t) => a("action", e, l.value.recordId)
				}, A(e.label), 9, wD))), 128))])
			])) : G("", !0)])
		], 2)], 16)], 8, ["to"]));
	}
}), DD = { class: "selecto-row-modal__header" }, OD = { class: "selecto-row-modal__body" }, kD = { class: "selecto-iframe-toolbar" }, AD = ["href"], jD = ["src", "title"], MD = /* @__PURE__ */ cr({
	__name: "SelectoLinkModal",
	props: {
		href: {},
		title: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = hc(), r = t, i = _s(), a = /* @__PURE__ */ F(null), o = `selecto-link-modal-${Math.random().toString(36).slice(2)}`;
		return lc(a, { onEscape: () => r("close") }), (t, s) => (z(), V(rr, { to: I(n) }, [H("div", wa({ class: "selecto-modal-backdrop" }, I(i), { onClick: s[1] ||= as((e) => r("close"), ["self"]) }), [H("section", {
			ref_key: "dialog",
			ref: a,
			class: "selecto-row-modal selecto-row-modal--xl",
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": o,
			tabindex: "-1"
		}, [H("header", DD, [H("div", null, [s[2] ||= H("span", null, "Linked page", -1), H("h2", { id: o }, A(e.title), 1)]), H("button", {
			class: "selecto-modal-close",
			type: "button",
			"aria-label": "Close linked page",
			onClick: s[0] ||= (e) => r("close")
		}, [U(I(oh), { "aria-hidden": "true" })])]), H("div", OD, [H("div", kD, [s[4] ||= H("p", null, "This page is supplied by the domain host.", -1), H("a", {
			href: e.href,
			target: "_blank",
			rel: "noopener noreferrer"
		}, [s[3] ||= W("Open in new tab ", -1), U(I(Km), { "aria-hidden": "true" })], 8, AD)]), H("iframe", {
			class: "selecto-row-modal__iframe",
			src: e.href,
			title: e.title,
			sandbox: "allow-scripts",
			referrerpolicy: "strict-origin-when-cross-origin",
			loading: "lazy"
		}, null, 8, jD)])], 512)], 16)], 8, ["to"]));
	}
}), ND = {
	class: "selecto-panel selecto-rows-control",
	"aria-label": "Rows"
}, PD = ["value", "disabled"], FD = ["value"], ID = /* @__PURE__ */ cr({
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
		return (t, n) => (z(), B("section", ND, [
			n[1] ||= H("div", { class: "selecto-panel__header" }, [H("h2", null, "Rows")], -1),
			H("label", null, [n[0] ||= H("span", null, "Rows per page", -1), H("select", {
				value: e.modelValue,
				disabled: e.loading,
				"aria-label": "Rows per page",
				onChange: a
			}, [(z(!0), B(R, null, L(i.value, (e) => (z(), B("option", {
				key: e,
				value: e
			}, A(e), 9, FD))), 128))], 40, PD)]),
			n[2] ||= H("p", null, "Changes apply when you run the query.", -1)
		]));
	}
}), LD = {
	class: "selecto-saved-queries",
	"aria-labelledby": "selecto-saved-queries-heading"
}, RD = { class: "selecto-saved-query-heading" }, zD = { id: "selecto-saved-queries-heading" }, BD = ["disabled"], VD = {
	key: 0,
	class: "selecto-note"
}, HD = {
	key: 1,
	class: "selecto-alert",
	role: "alert"
}, UD = {
	key: 2,
	class: "selecto-note",
	role: "status"
}, WD = {
	key: 3,
	class: "selecto-note"
}, GD = {
	key: 4,
	class: "selecto-saved-query-list"
}, KD = [
	"title",
	"disabled",
	"onClick"
], qD = {
	key: 0,
	class: "selecto-saved-query-scope"
}, JD = {
	key: 1,
	class: "selecto-saved-query-folder"
}, YD = { key: 2 }, XD = ["disabled", "onClick"], ZD = [
	"disabled",
	"aria-label",
	"onClick"
], QD = {
	key: 0,
	class: "selecto-control"
}, $D = ["disabled"], eO = ["value"], tO = { class: "selecto-control" }, nO = ["disabled"], rO = ["disabled"], iO = { key: 1 }, aO = { role: "status" }, oO = { class: "selecto-saved-query-confirm" }, sO = ["disabled"], cO = ["disabled"], lO = /* @__PURE__ */ cr({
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
		let n = e, r = t, i = ig(), a = (e, t) => i.value(e, t), o = /* @__PURE__ */ F(""), s = /* @__PURE__ */ F(""), c = /* @__PURE__ */ F(!1);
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
		return (t, n) => (z(), B("section", LD, [
			H("header", RD, [H("h2", zD, A(a("saved.title")), 1), H("button", {
				class: "selecto-saved-query-refresh",
				type: "button",
				disabled: e.busy,
				onClick: n[0] ||= (e) => t.$emit("refresh")
			}, " Refresh ", 8, BD)]),
			e.v2 && e.loaded?.readonly ? (z(), B("p", VD, A(a("saved.readOnly")), 1)) : G("", !0),
			e.error ? (z(), B("p", HD, A(e.error), 1)) : G("", !0),
			e.loading ? (z(), B("p", UD, "Loading saved queries…")) : e.savedViews.length === 0 ? (z(), B("p", WD, A(a("saved.none")), 1)) : (z(), B("ul", GD, [(z(!0), B(R, null, L(e.savedViews, (n) => (z(), B("li", {
				key: n.id,
				class: k({ "is-loaded": e.loaded?.id === n.id })
			}, [
				H("button", {
					class: "selecto-saved-query-open",
					type: "button",
					title: f(n.view),
					disabled: e.busy,
					onClick: (e) => t.$emit("apply", n)
				}, A(n.name), 9, KD),
				e.v2 ? (z(), B("span", qD, A(d(n)), 1)) : G("", !0),
				e.v2 && n.folder ? (z(), B("small", JD, A(n.folder), 1)) : G("", !0),
				n.readonly ? G("", !0) : (z(), B("div", YD, [e.v2 ? G("", !0) : (z(), B("button", {
					key: 0,
					class: "selecto-button selecto-button--small",
					type: "button",
					disabled: e.busy,
					onClick: (e) => t.$emit("save", { name: n.name })
				}, " Update ", 8, XD)), H("button", {
					class: "selecto-saved-query-delete",
					type: "button",
					disabled: e.busy,
					"aria-label": `Delete saved query ${n.name}`,
					onClick: (e) => t.$emit("delete", n)
				}, " Delete ", 8, ZD)]))
			], 2))), 128))])),
			H("form", {
				class: "selecto-saved-query-form",
				onSubmit: as(l, ["prevent"])
			}, [
				e.v2 && e.targets.length > 0 ? (z(), B("label", QD, [n[4] ||= H("span", null, "Save for", -1), Fn(H("select", {
					"onUpdate:modelValue": n[1] ||= (e) => s.value = e,
					required: "",
					disabled: e.busy
				}, [(z(!0), B(R, null, L(e.targets, (e) => (z(), B("option", {
					key: e.id,
					value: e.id
				}, A(e.label), 9, eO))), 128))], 8, $D), [[Xo, s.value]])])) : G("", !0),
				H("label", tO, [n[5] ||= H("span", null, "Name", -1), Fn(H("input", {
					"onUpdate:modelValue": n[2] ||= (e) => o.value = e,
					maxlength: "30",
					autocomplete: "off",
					placeholder: "e.g. Active catalog",
					required: "",
					disabled: e.busy
				}, null, 8, nO), [[Ko, o.value]])]),
				H("button", {
					class: "selecto-button selecto-button--primary",
					type: "submit",
					disabled: e.busy || o.value.trim() === ""
				}, A(e.busy ? "Saving…" : e.v2 ? a("saved.saveNew") : a("saved.saveCurrent")), 9, rO),
				e.v2 ? G("", !0) : (z(), B("p", iO, "Saving an existing name updates it after the host validates the complete query again."))
			], 32),
			e.v2 && e.loaded && !e.loaded.readonly && e.loaded.revision ? (z(), B("form", {
				key: 5,
				class: "selecto-saved-query-form selecto-saved-query-update",
				onSubmit: as(u, ["prevent"])
			}, [
				H("p", aO, "Editing " + A(e.loaded.name) + " — " + A(e.dirty ? "unsaved changes" : "unchanged"), 1),
				H("label", oO, [Fn(H("input", {
					"onUpdate:modelValue": n[3] ||= (e) => c.value = e,
					type: "checkbox",
					required: "",
					disabled: e.busy
				}, null, 8, sO), [[qo, c.value]]), n[6] ||= H("span", null, "Replace this saved view with the current query", -1)]),
				H("button", {
					class: "selecto-button",
					type: "submit",
					disabled: e.busy || !c.value
				}, A(a("saved.update")), 9, cO)
			], 32)) : G("", !0)
		]));
	}
}), uO = { class: "selecto-selection-config selecto-order-direction" }, dO = [
	"value",
	"aria-label",
	"onChange"
], fO = /* @__PURE__ */ cr({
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
		return (t, n) => (z(), V(ww, {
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
			config: Pn(({ field: e }) => [H("label", uO, [n[1] ||= H("span", null, "Direction", -1), H("select", {
				value: s(e.id)?.direction ?? "asc",
				"aria-label": `Direction for ${e.label}`,
				onChange: (t) => o(e.id, t)
			}, [...n[0] ||= [H("option", { value: "asc" }, "Ascending", -1), H("option", { value: "desc" }, "Descending", -1)]], 40, dO)])]),
			_: 1
		}, 8, ["model-value", "fields"]));
	}
}), pO = ["data-selecto-color-scheme"], mO = { class: "selecto-explorer__topbar" }, hO = { class: "selecto-explorer__identity" }, gO = { class: "selecto-brand" }, _O = ["title"], vO = {
	key: 0,
	class: "selecto-contract-line"
}, yO = ["title"], bO = ["title"], xO = { class: "selecto-explorer__actions" }, SO = { class: "selecto-explorer__domain-control" }, CO = ["value", "disabled"], wO = ["value"], TO = {
	key: 0,
	class: "selecto-private-mode"
}, EO = ["href"], DO = {
	key: 2,
	class: "selecto-export-options",
	role: "group",
	"aria-label": "Export all matched rows"
}, OO = [
	"aria-label",
	"disabled",
	"onClick"
], kO = ["href"], AO = ["href"], jO = {
	key: 0,
	class: "selecto-alert",
	role: "alert"
}, MO = {
	key: 1,
	class: "selecto-alert",
	role: "alert"
}, NO = {
	key: 2,
	class: "selecto-canonical-notice",
	"data-selecto-canonical-unsupported": ""
}, PO = ["data-selecto-unsupported-feature"], FO = {
	key: 3,
	class: "selecto-action-notice",
	role: "status"
}, IO = {
	key: 4,
	class: "selecto-root-mode",
	role: "group",
	"aria-label": "Query mode"
}, LO = ["name", "checked"], RO = { key: 0 }, zO = [
	"name",
	"checked",
	"disabled"
], BO = { key: 1 }, VO = [
	"name",
	"checked",
	"disabled"
], HO = {
	key: 2,
	role: "status"
}, UO = {
	key: 3,
	role: "status"
}, WO = { key: 7 }, GO = ["data-selecto-refusal-reason", "data-selecto-refusal-family"], KO = {
	key: 5,
	class: "selecto-workbench-bar",
	role: "toolbar",
	"aria-label": "Query workbench controls"
}, qO = { class: "selecto-workbench-bar__left" }, JO = ["aria-label", "aria-expanded"], YO = { class: "selecto-workbench-pill__badge" }, XO = {
	key: 0,
	class: "selecto-workbench-bar__right"
}, ZO = ["disabled"], QO = { class: "selecto-builder-tray-header" }, $O = { class: "selecto-builder-tray-header__title" }, ek = { class: "selecto-builder-tray-header__actions" }, tk = ["aria-pressed", "title"], nk = ["aria-label", "title"], rk = {
	class: "selecto-builder-tabs",
	role: "tablist",
	"aria-label": "Explorer sections"
}, ik = ["aria-selected"], ak = ["aria-selected"], ok = ["aria-selected"], sk = { class: "selecto-builder-scroll" }, ck = {
	id: "selecto-builder-view-panel",
	class: "selecto-builder-panel",
	role: "tabpanel",
	"aria-labelledby": "selecto-builder-view-tab"
}, lk = {
	class: "selecto-tabs",
	"aria-label": "View mode"
}, uk = ["onClick"], dk = {
	key: 0,
	class: "selecto-rollup-control selecto-denormalization-control"
}, fk = {
	class: "selecto-row-click-control",
	"aria-labelledby": "selecto-row-click-heading"
}, pk = { class: "selecto-control" }, mk = ["value"], hk = {
	key: 0,
	class: "selecto-row-click-control__description"
}, gk = {
	key: 0,
	class: "selecto-grid-options"
}, _k = ["disabled"], vk = ["checked", "disabled"], yk = { class: "selecto-control" }, bk = ["value", "disabled"], xk = {
	key: 1,
	class: "selecto-rollup-control"
}, Sk = {
	key: 0,
	id: "selecto-builder-saved-panel",
	class: "selecto-builder-panel",
	role: "tabpanel",
	"aria-labelledby": "selecto-builder-saved-tab"
}, Ck = {
	id: "selecto-builder-filters-panel",
	class: "selecto-builder-panel",
	role: "tabpanel",
	"aria-labelledby": "selecto-builder-filters-tab"
}, wk = {
	key: 1,
	class: "selecto-artifact-links",
	"aria-label": "Published domain artifacts"
}, Tk = ["href"], Ek = {
	key: 2,
	role: "status"
}, Dk = {
	key: 3,
	class: "selecto-query-options",
	"data-selecto-query-options": ""
}, Ok = {
	key: 0,
	class: "selecto-rollup-control"
}, kk = ["checked", "onChange"], Ak = {
	key: 1,
	class: "selecto-control"
}, jk = ["value", "onChange"], Mk = ["value"], Nk = ["href"], Pk = {
	key: 4,
	class: "selecto-as-of-controls",
	"data-selecto-as-of": ""
}, Fk = { class: "selecto-control" }, Ik = ["value"], Lk = { class: "selecto-control" }, Rk = ["value"], zk = {
	key: 5,
	class: "selecto-control"
}, Bk = ["value", "disabled"], Vk = {
	class: "selecto-builder-run",
	"aria-label": "Run query controls"
}, Hk = ["disabled"], Uk = ["aria-valuenow"], Wk = ["aria-busy"], Gk = ["aria-label"], Kk = {
	key: 0,
	class: "selecto-note selecto-results-note",
	role: "status",
	"data-selecto-results-note": ""
}, qk = { class: "selecto-workbench-card" }, Jk = [
	"disabled",
	"title",
	"onClick"
], Yk = { class: "selecto-empty__actions" }, Xk = ["disabled"], Zk = /* @__PURE__ */ cr({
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
		apiConsoleUrl: {},
		initialBuilder: { default: "drawer" },
		autoRun: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["titlechange"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = rg(() => n.messages), a = (e, t) => i.value(e, t), o = K(() => (xs(n.theme), bs(n.theme)));
		gs(o);
		let s = /* @__PURE__ */ F(null), c = lr(), l = bb(n.urlState), u = /* @__PURE__ */ F(l.raw), d = /* @__PURE__ */ F(l.error), f = /* @__PURE__ */ F(l.refusal ?? null), p = /* @__PURE__ */ F(hb(n.urlState)), m = /* @__PURE__ */ F(l.raw === null ? p.value === null ? "basic" : "root" : "nested"), h = K({
			get: () => m.value === "root",
			set: (e) => {
				m.value = e ? "root" : "basic";
			}
		}), g = /* @__PURE__ */ F(null), _ = /* @__PURE__ */ F(null), v = /* @__PURE__ */ F(!1), y = /* @__PURE__ */ F(null), b = /* @__PURE__ */ F(null), x = 0, S = /* @__PURE__ */ F(!1), C = /* @__PURE__ */ F(null), w = /* @__PURE__ */ F(!1), ee = /* @__PURE__ */ F(null), te = 0, T = /* @__PURE__ */ F(!1), ne = /* @__PURE__ */ F(!1), re = K(() => p.value !== null || T.value), ie = K(() => u.value !== null || ne.value), ae = K(() => !!M.value && !w.value && !v.value && (!!C.value || !!_.value || re.value || ie.value)), oe = Nr(), se = Fr(), E = /* @__PURE__ */ F(null), D = /* @__PURE__ */ F(null), ce = /* @__PURE__ */ F(null), le = /* @__PURE__ */ F(null), ue = /* @__PURE__ */ F(null), de = new my(), fe = null, pe = !1, me = !1, ge = /* @__PURE__ */ F("view"), O = /* @__PURE__ */ F(n.initialBuilder === "collapsed"), _e = /* @__PURE__ */ F(n.initialBuilder === "pinned"), ve = /* @__PURE__ */ F(null), ye = /* @__PURE__ */ F(null), be = /* @__PURE__ */ F(!1), xe = K(() => {
			let e = {};
			return ye.value !== null && (e["--selecto-builder-width"] = `${ye.value}px`), e;
		});
		function Se(e) {
			let t = ve.value?.getBoundingClientRect().width ?? 1200, n = _e.value ? Math.max(540, Math.floor(t - 360)) : Math.max(520, Math.floor(Math.min(980, t - 24)));
			return Math.round(Math.max(460, Math.min(n, e)));
		}
		function Ce(e) {
			if (e.button !== 0 && e.pointerType === "mouse") return;
			let t = e.currentTarget, n = ve.value;
			if (!t || !n) return;
			e.preventDefault(), be.value = !0, t.setPointerCapture?.(e.pointerId);
			let r = (e) => {
				let t = n.getBoundingClientRect();
				ye.value = Se(e.clientX - t.left);
			}, i = () => {
				be.value = !1, t.releasePointerCapture?.(e.pointerId), t.removeEventListener("pointermove", r), t.removeEventListener("pointerup", i), t.removeEventListener("pointercancel", i), window.removeEventListener("pointermove", r), window.removeEventListener("pointerup", i);
			};
			t.addEventListener("pointermove", r), t.addEventListener("pointerup", i), t.addEventListener("pointercancel", i), window.addEventListener("pointermove", r), window.addEventListener("pointerup", i);
		}
		function we(e) {
			let t = e.shiftKey ? 48 : 20, n = ye.value ?? 600;
			e.key === "ArrowLeft" ? (e.preventDefault(), ye.value = Se(n - t)) : e.key === "ArrowRight" ? (e.preventDefault(), ye.value = Se(n + t)) : (e.key === "Home" || e.key === "0") && (e.preventDefault(), ye.value = null);
		}
		let Te = /* @__PURE__ */ F(null), Ee = /* @__PURE__ */ F(null), De = /* @__PURE__ */ F(null), Oe = /* @__PURE__ */ F(!1), ke = /* @__PURE__ */ F(null), Ae = /* @__PURE__ */ F({}), je = /* @__PURE__ */ F({}), j = /* @__PURE__ */ F(null), Me = /* @__PURE__ */ F(null), Ne = [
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
		], { domains: Pe, domain: M, activeView: Fe, state: N, fields: Ie, filters: Le, page: Re, canPreviousPage: ze, canNextPage: Be, result: P, loading: Ve, error: He, savedViews: Ue, savedViewError: We, savedViewTargets: Ge, loadingSavedViews: Ke, load: qe, selectDomain: Je, setView: Ye, setColumns: Xe, setPreventDenormalization: Ze, setRowClickAction: Qe, setGroupBy: $e, setGroupConfigs: et, setRollup: tt, setAggregateGrid: nt, setGridColorize: rt, setGridColorScale: it, setAggregates: at, setFilters: ot, setOrderBy: st, setQueryOption: ct, setQueryLibrary: lt, setChartType: ut, setGraphSeries: dt, setGraphShowTable: ft, setGraphOption: pt, setGraphMeasures: mt, setPage: ht, setPageSize: gt, refreshSavedViews: _t, saveCurrentView: vt, deleteSavedView: yt, applySavedView: bt, presentation: xt, setTimezone: St, setAsOf: Ct, currentRequest: wt, currentSnapshot: Tt, restoreSnapshot: Et, showResult: Dt, cancel: Ot, execute: kt } = Ey({
			adapter: n.adapter,
			domainId: n.domainId,
			pageSize: n.pageSize,
			initialSnapshot: oe
		}), At = /* @__PURE__ */ F(!1), jt = K({
			get: () => Nt.value.has("graph_series") ? N.value.graph?.showTable === !0 : At.value,
			set: (e) => {
				Nt.value.has("graph_series") ? ft(e) : At.value = e;
			}
		}), Mt = K(() => N.value.groupBy.map((e) => ({
			id: e,
			label: N.value.groupConfigs?.[e]?.alias || Ie.value.find((t) => t.id === e)?.label || e
		}))), Nt = K(() => new Set(M.value?.protocolFeatures ?? [])), Pt = K(() => _f(M.value)), Ft = K(() => M.value?.metadata?.canonical?.supports), It = K(() => Ne.filter((e) => !Ft.value?.export || Ft.value.export.includes(e.format))), Lt = K(() => !!(se && !oe && M.value && !vf(M.value, "service.saved_views"))), Rt = K(() => Ft.value?.aggregates === !1), zt = K(() => {
			let e = M.value?.metadata?.canonical, t = P.value?.metadata?.canonical, n = M.value?.release;
			return Fe.value === "detail" && (e?.profile === "remote_query.v1" || e?.profile === "remote_query.explorer.v1") && !!(n?.fingerprint && n?.id) && e.fingerprint === n?.fingerprint && e.publication === n?.id && t?.fingerprint === e.fingerprint && t?.publication === e.publication;
		}), Bt = K(() => Kp(N.value, Nt.value.has("column_occurrences"))), Vt = K(() => {
			let e = n.headerLinks ?? [], t = Array.isArray(M.value?.metadata?.headerLinks) ? M.value?.metadata?.headerLinks : [];
			return (e.length > 0 ? e : t).filter((e) => e && typeof e.label == "string" && e.label.length > 0 && typeof e.href == "string" && /^\/(?![/\\])[^\s"'<>\\]*$/.test(e.href));
		});
		async function Ht(e, t) {
			await ct(e, t), await Qn();
		}
		let Ut = K(() => {
			let e = n.apiConsoleUrl ?? M.value?.artifacts?.apiConsole;
			if (m.value !== "basic" || !e || n.urlState !== "shareable" || !n.apiConsoleUrl && !Nt.value.has("api_console")) return null;
			let t = wt(), r = M.value?.views.find((e) => e.kind === "detail");
			return !t || !r ? null : Oy(e, {
				...t,
				view: r.id
			});
		}), Wt = K(() => P.value?.page ? {
			number: P.value.page.number,
			size: P.value.page.size
		} : Re.value), Gt = K(() => Ue.value.find((e) => e.id === ue.value?.id) ?? null), Kt = /* @__PURE__ */ F(null), qt = K(() => {
			let e = Tt(), t = Gt.value;
			return !!(t && e && !py(Du(t), Du(e)));
		}), Jt = K(() => {
			let e = ue.value;
			if (!e) return n.title;
			let t = Gt.value, r = Kt.value;
			return t && r && !py(Du(t), Du(r)) ? `${t?.name ?? e.name} (modified)` : t?.name ?? e.name;
		}), Yt = K(() => M.value?.capabilities.includes("saved_views") === !0 && n.adapter.listSavedViews !== void 0 && n.adapter.saveView !== void 0 && n.adapter.deleteSavedView !== void 0), Xt = K(() => {
			let e = M.value;
			return e ? (Nt.value.has("action_presentation") && e.actions ? e.actions : e.bulkActions ?? []).filter((e) => !e.inputs.some((e) => e.type === "lookup") || Nt.value.has("action_lookups") && n.adapter.lookupActionInput !== void 0) : [];
		}), Zt = K(() => M.value?.capabilities.includes("bulk_actions") === !0 && n.adapter.previewAction !== void 0 && n.adapter.applyAction !== void 0), Qt = (e) => e.selection.presentation ?? "toolbar", $t = K(() => Zt.value ? Xt.value.filter((e) => Qt(e) === "toolbar") : []), en = K(() => Zt.value ? Xt.value.filter((e) => Qt(e) === "row_inline") : []), tn = K(() => Zt.value ? Xt.value.filter((e) => Qt(e) === "row_dialog") : []), nn = K(() => $t.value.length > 0), rn = /* @__PURE__ */ F(null), an = K({
			get: () => N.value.preventDenormalization !== !1,
			set: (e) => Ze(e)
		}), on = {
			id: "__default_modal__",
			name: "Built-in detail modal",
			description: "Open the clicked result in the standard row-detail modal.",
			type: "modal",
			requiredFields: [],
			payload: {
				size: "lg",
				navigationEnabled: !0
			}
		}, sn = K(() => [on, ...Nt.value.has("row_actions") && M.value?.rowActions ? M.value.rowActions.filter((e) => e.type !== "record_editor" || Nt.value.has("record_editor") && n.adapter.loadRecordEditor !== void 0 && n.adapter.saveRecord !== void 0) : M.value?.detailActions ?? []]), cn = K({
			get: () => N.value.rowClickAction ?? "__default_modal__",
			set: (e) => {
				De.value = null, Qe(e);
			}
		}), ln = K(() => sn.value.find((e) => e.id === cn.value)), un = K(() => {
			let e = ln.value;
			if (!(cn.value === "__default_modal__" || !e)) return e.type === "modal" || e.type === "iframe_modal" ? e : void 0;
		}), dn = K(() => ln.value?.type === "record_editor" ? ln.value : null), fn = K(() => {
			let e = dn.value?.payload.targetField, t = e && De.value !== null ? P.value?.rows[De.value]?.[e] : void 0;
			return typeof t == "string" || typeof t == "number" ? t : null;
		}), pn = K(() => {
			let e = dn.value?.payload.title, t = De.value === null ? void 0 : P.value?.rows[De.value];
			return e && t ? kg(e, t, !1) : void 0;
		}), mn = /* @__PURE__ */ F(null), hn = /* @__PURE__ */ F(null), gn = /* @__PURE__ */ F(/* @__PURE__ */ new Map()), _n = K(() => {
			let e = M.value?.primaryKey;
			if (e) return e.includes(".") ? e : `source.${e}`;
		}), vn = K({
			get: () => N.value.groupBy,
			set: (e) => $e(e)
		}), yn = K(() => N.value.groupConfigs ?? {}), bn = K({
			get: () => N.value.aggregateGrid === !0,
			set: (e) => nt(e)
		}), xn = K({
			get: () => N.value.rollup !== !1,
			set: (e) => tt(e)
		}), Cn = K({
			get: () => N.value.orderBy,
			set: (e) => st(e)
		}), wn = K({
			get: () => Le.value,
			set: (e) => ot(e)
		}), Tn = K(() => Ie.value.filter((e) => (e.filterOperators?.length ?? 0) > 0)), En = K(() => kn(Ie.value)), Dn = K(() => [...Ie.value.filter((e) => e.aggregatable), ...(M.value?.aggregatePresets ?? []).flatMap((e) => {
			let t = Ie.value.find((t) => t.id === e.field);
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
		})]), On = K(() => Ie.value.filter((e) => e.sortable));
		function kn(e) {
			let t = new Set(e.map((e) => e.id)), n = /* @__PURE__ */ new Set();
			return e.filter((e) => {
				if (!e.groupable) return !1;
				if (!e.dimension) return !0;
				let r = `${e.dimension.keyField}\u0000${e.dimension.displayField}`;
				return n.has(r) || t.has(e.dimension.displayField) && e.id !== e.dimension.displayField ? !1 : (n.add(r), !0);
			});
		}
		let An = K(() => Ie.value.some((e) => e.relationship?.cardinality === "many")), jn = K(() => !!(M.value?.capabilities.includes("export") && n.adapter.export)), Mn = K(() => {
			let e = M.value?.queryLibrary, t = N.value.queryLibrary;
			if (!e || !t) return /* @__PURE__ */ new Set();
			let n = e.views.find((e) => e.id === t.view)?.segments ?? [];
			return /* @__PURE__ */ new Set([...n, ...t.segments]);
		}), Nn = K(() => wr(Le.value) + Mn.value.size), In = K(() => Er(Le.value)), Ln = K(() => {
			if (Fe.value === "detail") return {
				...N.value.fieldConfigs ?? {},
				...Yp(Bt.value)
			};
			let e = { ...N.value.groupConfigs ?? {} };
			return N.value.aggregates.forEach((t) => {
				let n = t.alias || `${t.function}:${t.field}`;
				e[n] = {
					...t.alias ? { alias: t.alias } : {},
					...t.format ? { format: t.format } : {}
				};
			}), e;
		}), Rn = {
			queryContract: "Query contract",
			writeContract: "Write contract",
			operationsManifest: "Operations manifest",
			subscriptionCollection: "Domain subscriptions",
			domain: "Published domain"
		}, zn = K(() => Object.entries(M.value?.artifacts ?? {}).filter((e) => e[0] !== "apiConsole" && e[0] !== "websocket" && typeof e[1] == "string" && e[1].length > 0).map(([e, t]) => ({
			name: e,
			href: t,
			label: Rn[e] ?? Cr(e)
		}))), Bn = K(() => M.value?.views.find((e) => e.id === Fe.value)?.label ?? Fe.value), Vn = K(() => $t.value.reduce((e, t) => e + tr(t).length, 0));
		function Un(e) {
			ge.value = e, O.value = !1;
		}
		function Wn() {
			O.value = !0, _e.value &&= !1;
		}
		function Gn(e) {
			e.key !== "Escape" || e.defaultPrevented || O.value || _e.value || De.value === null && j.value === null && hn.value === null && (O.value = !0);
		}
		function Kn(e) {
			let t = e.target.value;
			m.value = "basic", p.value = null, u.value = null, d.value = null, T.value = !1, ne.value = !1, S.value = !1, ge.value = "view", ue.value = null, ue.value = null, me = !0, Je(t);
		}
		function qn(e) {
			return e === "aggregate" ? Ym : e === "graph" ? Vm : e === "map" ? Zm : nh;
		}
		async function Jn(e, t) {
			await Zn(e, "page", t);
		}
		async function Yn(e) {
			await Zn(Wt.value.number - 1, "previous", e);
		}
		async function Xn(e) {
			await Zn(Wt.value.number + 1, "next", e);
		}
		async function Zn(e, t, n) {
			ht(e), D.value = Re.value.number, ce.value = t, le.value = n;
			try {
				await Qn({
					collapseBuilder: !1,
					refreshCount: !1
				});
			} finally {
				D.value = null, ce.value = null, le.value = null;
			}
		}
		async function Qn(e = {}) {
			if (s.value || Lt.value) return;
			De.value = null, gn.value = /* @__PURE__ */ new Map(), e.collapseBuilder !== !1 && !_e.value && (O.value = !0);
			let t = P.value?.page !== void 0 && P.value.page.size !== Re.value.size, n = e.refreshCount ?? (!t && P.value !== null), r = Rr(e.history !== "replace", !0), i = await kt({ refreshCount: n });
			i && r && fe === r.selectoKey && de.set(r.selectoKey, i);
		}
		function $n(e, t, n) {
			let r = Ae.value[e] ?? [], i = fr(t), a = r.filter((e) => fr(e) !== i);
			n && a.push(t), Ae.value = {
				...Ae.value,
				[e]: a
			};
		}
		function er(e, t, n) {
			let r = fr(t), i = { ...je.value[e] ?? {} };
			n === null ? delete i[r] : i[r] = n, je.value = {
				...je.value,
				[e]: i
			};
		}
		function tr(e) {
			if (e.selection.mode === "multiple") return Ae.value[e.id] ?? [];
			if (!P.value) return [];
			let t = je.value[e.id] ?? {};
			return P.value.rows.flatMap((n) => {
				let r = n[e.selection.targetField];
				return (typeof r == "string" || typeof r == "number") && t[fr(r)] ? [r] : [];
			});
		}
		function nr(e) {
			if (e.selection.mode !== "groups") return [];
			let t = je.value[e.id] ?? {};
			return e.selection.palette.slice(0, e.selection.maxGroups).flatMap((n) => {
				let r = tr(e).filter((e) => t[fr(e)] === n.id);
				return r.length > 0 ? [{
					markerId: n.id,
					selectedIds: r,
					inputs: {}
				}] : [];
			});
		}
		function rr(e) {
			if (!P.value) return [];
			let t = new Set(tr(e).map(fr));
			return P.value.rows.flatMap((n) => {
				let r = n[e.selection.targetField];
				return (typeof r == "string" || typeof r == "number") && t.has(fr(r)) ? [{
					id: r,
					row: n
				}] : [];
			});
		}
		async function ir(e) {
			let t = j.value;
			if (!t) return;
			let n = rn.value;
			if (Me.value = e.message || `${t.label} applied to ${e.appliedCount ?? (n ? 1 : tr(t).length)} rows.`, j.value = null, rn.value = null, n) {
				!await ur([n.id]) && dn.value ? De.value = null : mn.value?.reload("The action was completed.");
				return;
			}
			Ae.value = {
				...Ae.value,
				[t.id]: []
			}, je.value = {
				...je.value,
				[t.id]: {}
			}, await Qn({
				history: "replace",
				refreshCount: !0
			});
		}
		function ar(e) {
			rn.value = null, j.value = e;
		}
		function or(e, t, n) {
			let r = P.value?.rows[n] ?? {};
			rn.value = {
				id: t,
				row: r
			}, j.value = e;
		}
		function sr() {
			j.value = null, rn.value = null;
		}
		function cr(e, t, n) {
			let r = Xt.value.find((t) => t.id === e);
			if (!r) return;
			let i = new Set(t.map(fr)), a = Ae.value[e] ?? [];
			if (!n) {
				Ae.value = {
					...Ae.value,
					[e]: a.filter((e) => !i.has(fr(e)))
				};
				return;
			}
			let o = [...a], s = new Set(a.map(fr));
			for (let e of t) {
				if (o.length >= r.selection.maxSelected) break;
				s.has(fr(e)) || o.push(e);
			}
			Ae.value = {
				...Ae.value,
				[e]: o
			};
		}
		async function ur(e, t = []) {
			let r = wt();
			if (!r || !P.value) return !1;
			if (!Nt.value.has("row_refresh") || !n.adapter.refreshRows || Fg(r, t) || r.view !== "detail") return await Qn({
				history: "replace",
				collapseBuilder: !1,
				refreshCount: !0
			}), !0;
			try {
				let t = await n.adapter.refreshRows(Pg(r, e)), i = Ig(P.value, t, gn.value);
				return Dt(i.response), gn.value = i.tombstones, t.tombstones.length === 0;
			} catch {
				return await Qn({
					history: "replace",
					collapseBuilder: !1,
					refreshCount: !0
				}), !0;
			}
		}
		async function dr(e) {
			let t = De.value, n = fn.value;
			if (t !== null && n !== null) {
				if (!e.authorized) {
					gn.value = new Map(gn.value).set(t, "unavailable"), P.value?.page?.totalRows !== void 0 && Dt({
						...P.value,
						page: {
							...P.value.page,
							totalRows: Math.max(0, P.value.page.totalRows - 1)
						}
					}), De.value = null;
					return;
				}
				e.changedFields.length !== 0 && (!await ur([n], e.changedFields) || e.closeDialog) && (De.value = null);
			}
		}
		function fr(e) {
			return `${typeof e}:${String(e)}`;
		}
		function pr(e) {
			if (Fe.value !== "detail" || cn.value === "") return;
			let t = ln.value;
			if (t?.type === "external_link") {
				let n = P.value?.rows[e], r = n && t.payload.urlTemplate ? Ag(kg(t.payload.urlTemplate, n, !0)) : null;
				r && jg(r, t.payload.target ?? "_self");
				return;
			}
			De.value = e;
		}
		async function mr(e) {
			Oe.value = !0, ke.value = null;
			try {
				let t = e.operation === "update" && e.view ? await vt(e.name, {
					operation: "update",
					id: e.view.id,
					revision: e.view.revision
				}) : await vt(e.name, e.operation ? {
					operation: e.operation,
					target: e.target
				} : {});
				ue.value = {
					id: t.id,
					name: t.name
				}, Rr(!1, dy(globalThis.history?.state)?.executed ?? !1);
			} catch (e) {
				ke.value = hr(e);
			} finally {
				Oe.value = !1;
			}
		}
		function hr(e) {
			let t = e instanceof Error ? e.message : String(e);
			return e?.code === "stale_saved_view" ? (_t(), `${t} Saved queries were reloaded; review the newer version before updating.`) : t;
		}
		async function gr(e) {
			Oe.value = !0, ke.value = null;
			try {
				await yt(e.id, e.revision), ue.value?.id === e.id && (ue.value = null);
			} catch (e) {
				ke.value = hr(e);
			} finally {
				Oe.value = !1;
			}
		}
		async function vr(e) {
			ke.value = null;
			try {
				bt(e), ue.value = {
					id: e.id,
					name: e.name
				}, ge.value = "view", await Qn();
			} catch (e) {
				ke.value = e instanceof Error ? e.message : String(e);
			}
		}
		async function yr(e) {
			let t = wt(), r = t && t.state.aggregateGrid && t.view === "aggregate" && Nt.value.has("grid_export") ? {
				...t,
				exportShape: "grid"
			} : t;
			if (!(!r || !n.adapter.export || Lt.value)) {
				Te.value = e, Ee.value = null;
				try {
					let t = await n.adapter.export(r, e), i = URL.createObjectURL(t.data), a = document.createElement("a");
					a.href = i, a.download = t.filename, a.hidden = !0, document.body.appendChild(a), a.click(), a.remove(), globalThis.setTimeout(() => URL.revokeObjectURL(i), 0);
				} catch (e) {
					Ee.value = e instanceof Error ? e.message : String(e);
				} finally {
					Te.value = null;
				}
			}
		}
		async function br(e) {
			ot(e), Ye("detail"), await Qn();
		}
		async function xr(e) {
			let t = Le.value, n = e.constraints.map((e, t) => ({
				id: `drilldown-${Date.now()}-${t}`,
				promoted: !0,
				field: e.field,
				operator: e.operator,
				...e.value === void 0 ? {} : { value: e.value },
				...e.groupConfig === void 0 ? {} : { groupConfig: e.groupConfig }
			})), r = t.items.length === 0 ? n : t.conjunction === "and" ? [...t.items, ...n] : [t, ...n];
			ot({
				conjunction: "and",
				items: r
			}), Ye("detail"), await Qn();
		}
		function Sr(e) {
			return `${e.slice(0, 14)}…${e.slice(-8)}`;
		}
		function Cr(e) {
			return e.replace(/([a-z])([A-Z])/gu, "$1 $2").replaceAll("_", " ").toLowerCase();
		}
		function wr(e) {
			return e.items.reduce((e, t) => e + (Tr(t) ? 1 : wr(t)), 0);
		}
		function Tr(e) {
			return "field" in e;
		}
		function Er(e) {
			return e.items.flatMap((e) => Tr(e) ? e.promoted ? [e] : [] : Er(e));
		}
		function Dr(e, t) {
			ot(Mr(Le.value, e, t));
		}
		function kr(e) {
			let t = P.value !== null;
			ot(Ar(Le.value, e)), t && Qn({ collapseBuilder: !1 });
		}
		function Ar(e, t) {
			return {
				...e,
				items: e.items.flatMap((e) => {
					if (Tr(e)) return e.id === t ? [] : [e];
					let n = Ar(e, t);
					return n.items.length > 0 ? [n] : [];
				})
			};
		}
		function Mr(e, t, n) {
			return {
				...e,
				items: e.items.map((e) => Tr(e) ? e.id === t ? n : e : Mr(e, t, n))
			};
		}
		function Nr() {
			if (p.value !== null || u.value !== null) return null;
			if (n.initialState) try {
				return Du(n.initialState);
			} catch (e) {
				return s.value = `Unresolved saved state: ${e instanceof Error ? e.message : String(e)}`, null;
			}
			if (globalThis.location === void 0) return null;
			if (n.urlState === "private") return dy(globalThis.history?.state)?.snapshot ?? null;
			if (n.urlState !== "shareable") return null;
			try {
				return Kl(new URLSearchParams(globalThis.location.search));
			} catch (e) {
				return s.value = `Unresolved saved state: ${e instanceof Error ? e.message : String(e)}`, null;
			}
		}
		async function Pr() {
			M.value && (s.value = null, await Je(M.value.id));
		}
		function Fr() {
			if (globalThis.location === void 0 || n.urlState === "disabled") return null;
			let e = dy(globalThis.history?.state);
			return e?.savedView ? e.savedView.id : n.urlState === "shareable" ? new URLSearchParams(globalThis.location.search).get(Bl) : null;
		}
		function Ir() {
			return n.urlState !== "disabled" && globalThis.location !== void 0 && globalThis.history !== void 0;
		}
		function Lr(e) {
			let t = new URL(globalThis.location.href);
			return t.searchParams.delete(zl), t.searchParams.delete(_b), t.searchParams.delete(Bl), n.urlState === "shareable" && (Gl(e.snapshot, t.searchParams), e.savedView && t.searchParams.set(Bl, e.savedView.id)), t;
		}
		function Rr(e, t) {
			if (m.value !== "basic") return null;
			let r = Tt();
			if (!r) return null;
			Kt.value = r;
			let i = e || !Ir() ? null : dy(globalThis.history.state), a = i && py(i.snapshot, r) ? {
				...i,
				snapshot: r,
				executed: t || i.executed,
				savedView: ue.value ?? i.savedView
			} : uy(r, t, ue.value);
			if (a.savedView || delete a.savedView, !Ir()) return fe = a.selectoKey, a;
			let o = Lr(a), s = fy(globalThis.history.state, a);
			try {
				e ? globalThis.history.pushState(s, "", o) : globalThis.history.replaceState(s, "", o);
			} catch {}
			return fe = a.selectoKey, E.value = n.urlState === "shareable" ? o.toString() : null, a;
		}
		async function zr(e) {
			if (e.state?.selectoNested === !0) {
				Ot(), m.value = "nested";
				let t = yb(e.state);
				u.value = t.raw, d.value = t.error, f.value = t.refusal ?? null, await Sn(), await g.value?.restoreState(t.raw, t.error, t.refusal ?? null);
				return;
			}
			if (e.state?.selectoRoot === !0 && typeof e.state.rootStateRaw == "string") {
				h.value ||= (Ot(), p.value = e.state.rootStateRaw, S.value = e.state.rootExecuted === !0, !0);
				return;
			}
			m.value !== "basic" && (m.value = "basic", p.value = null, u.value = null, S.value = !1);
			let t = dy(e.state) ?? Hr();
			if (t) {
				pe = !0;
				try {
					await Vr(t);
				} finally {
					pe = !1;
				}
			}
		}
		async function Vr(e) {
			if (fe = e.selectoKey, De.value = null, j.value = null, D.value = null, ce.value = null, !await Et(e.snapshot)) return;
			ue.value = e.savedView ?? null, Kt.value = e.snapshot, E.value = n.urlState === "shareable" ? globalThis.location.href : null;
			let t = de.get(e.selectoKey);
			if (t) Dt(t);
			else if (e.executed) {
				let t = await kt();
				t && fe === e.selectoKey && de.set(e.selectoKey, t);
			}
		}
		function Hr() {
			if (n.urlState !== "shareable") return null;
			try {
				let e = Kl(new URLSearchParams(globalThis.location.search));
				return e ? uy(e, !1) : null;
			} catch {
				return null;
			}
		}
		Hn(() => M.value?.id, (e) => {
			!e || pe || He.value || s.value || Lt.value || (Rr(me, !1), me = !1);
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
					Od(r.features, r);
				} catch (e) {
					throw e instanceof q ? Mu(e, "nested-unavailable") : e;
				}
				if (r.features.domain.id !== e) throw Mu(/* @__PURE__ */ Error("Nested discovery returned a different domain."), "nested-unavailable");
				t === x && (_.value = r);
			} catch (e) {
				t === x && (y.value = e instanceof Error ? e.message : String(e), b.value = ju(e));
			} finally {
				t === x && (v.value = !1);
			}
		});
		function Wr(e) {
			if (h.value && (T.value = !0), m.value === "nested" && (ne.value = !0), Ot(), m.value = e, S.value = !1, e === "basic") {
				if (Ir()) {
					let e = {
						...globalThis.history.state,
						selectoRoot: !1,
						selectoNested: !1
					};
					delete e.rootStateRaw, delete e.rootExecuted, delete e.nestedStateRaw, globalThis.history.replaceState(e, "");
				}
				Rr(!1, !1);
			}
		}
		return Hn(Ue, (e) => {
			if (!se || ue.value) return;
			let t = e.find((e) => e.id === se);
			t && (ue.value = {
				id: t.id,
				name: t.name
			}, Rr(!1, dy(globalThis.history?.state)?.executed ?? !1));
		}), Hn(Jt, (e) => r("titlechange", e), { immediate: !0 }), Hn(P, () => {
			Ae.value = {}, je.value = {}, j.value = null;
		}), Or(() => {
			let e = n.urlState !== "disabled" && Ir() ? dy(globalThis.history.state) : null;
			if (Ir() && globalThis.addEventListener("popstate", zr), globalThis.addEventListener?.("keydown", Gn), n.urlState === "private" && globalThis.location !== void 0) {
				let e = new URL(globalThis.location.href);
				(e.searchParams.has("selecto_state") || e.searchParams.has("selecto_saved_view") || e.searchParams.has("nested_state")) && (e.searchParams.delete(zl), e.searchParams.delete(_b), e.searchParams.delete(Bl), globalThis.history.replaceState(globalThis.history.state, "", e));
			}
			qe().then(async () => {
				if (!(m.value !== "basic" || He.value || s.value || Lt.value)) {
					if (e?.executed && oe && py(e.snapshot, oe) && e.snapshot.page?.number === oe.page?.number && e.snapshot.page?.size === oe.page?.size) {
						pe = !0;
						try {
							await Vr(e);
						} finally {
							pe = !1;
						}
						return;
					}
					n.autoRun && M.value && !P.value && await Qn({
						history: "replace",
						refreshCount: !0
					});
				}
			});
		}), jr(() => {
			globalThis.removeEventListener?.("popstate", zr), globalThis.removeEventListener?.("keydown", Gn);
		}), (t, n) => (z(), B("section", {
			class: "selecto-explorer selecto-theme-scope",
			"aria-label": "Selecto explorer",
			style: he(o.value.style),
			"data-selecto-color-scheme": o.value.scheme
		}, [
			H("header", mO, [H("div", hO, [
				H("span", gO, A(a("explorer.brand")), 1),
				H("h1", null, A(Jt.value), 1),
				n[58] ||= H("span", {
					class: "selecto-explorer__divider",
					"aria-hidden": "true"
				}, null, -1),
				H("p", {
					class: "selecto-eyebrow",
					title: I(M)?.description ?? a("explorer.defaultDescription")
				}, A(I(M)?.name ?? a("explorer.loadingDomains")), 9, _O),
				I(M) ? (z(), B("div", vO, [H("span", {
					class: "selecto-contract-badge",
					title: I(M).release ? I(M).release.fingerprint : void 0
				}, [U(I(rh), { "aria-hidden": "true" }), W(" " + A(I(M).release ? `${I(M).release.id} v${I(M).release.version}` : "Unreleased descriptor"), 1)], 8, yO), I(M).release ? (z(), B("code", {
					key: 0,
					title: I(M).release.fingerprint
				}, A(Sr(I(M).release.fingerprint)), 9, bO)) : G("", !0)])) : G("", !0),
				H("span", { class: k(["selecto-connection", { "selecto-connection--live": I(M) }]) }, A(I(M) ? a("explorer.connected") : a("explorer.connecting")), 3)
			]), H("div", xO, [
				H("label", SO, [H("span", null, A(a("explorer.domain")), 1), H("select", {
					value: I(M)?.id,
					disabled: I(Ve),
					onChange: Kn
				}, [(z(!0), B(R, null, L(I(Pe), (e) => (z(), B("option", {
					key: e.id,
					value: e.id
				}, A(e.name), 9, wO))), 128))], 40, CO)]),
				e.urlState === "private" ? (z(), B("span", TO, [U(I(rh), { "aria-hidden": "true" }), W(" " + A(a("explorer.privateUrl")), 1)])) : m.value === "basic" && e.urlState === "shareable" && E.value ? (z(), B("a", {
					key: 1,
					class: "selecto-button selecto-button--small",
					href: E.value
				}, A(a("explorer.permalink")), 9, EO)) : G("", !0),
				jn.value ? (z(), B("div", DO, [H("span", null, [U(I(Gm), { "aria-hidden": "true" }), W(" " + A(a("explorer.exportAll")), 1)]), (z(!0), B(R, null, L(It.value, (e) => (z(), B("button", {
					key: e.format,
					class: "selecto-button selecto-button--small",
					type: "button",
					"aria-label": `Export all matched rows as ${e.label}`,
					disabled: I(Ve) || Te.value !== null || Lt.value,
					onClick: (t) => yr(e.format)
				}, A(Te.value === e.format ? a("explorer.preparing") : e.label), 9, OO))), 128))])) : G("", !0),
				(z(!0), B(R, null, L(Vt.value, (e) => (z(), B("a", {
					key: `${e.href}:${e.label}`,
					class: "selecto-button selecto-button--small",
					href: e.href,
					"data-selecto-header-link": ""
				}, A(e.label), 9, kO))), 128)),
				Ut.value ? (z(), B("a", {
					key: 3,
					class: "selecto-button selecto-button--small",
					href: Ut.value,
					target: "_blank",
					rel: "noopener",
					"data-selecto-api-console": "",
					title: "Open the current Detail query in the API Console"
				}, "API", 8, AO)) : G("", !0)
			])]),
			Lt.value ? (z(), B("div", jO, "Saved views are unavailable for this canonical publication. Open a full shared query state instead.")) : G("", !0),
			Ee.value || I(He) || s.value ? (z(), B("div", MO, [W(A(s.value ?? Ee.value ?? I(He)) + " ", 1), I(M) && (s.value || I(He)?.includes("Unresolved saved state") || I(He)?.includes("Unknown selected field")) ? (z(), B("button", {
				key: 0,
				class: "selecto-button",
				type: "button",
				onClick: Pr
			}, "Reset query")) : G("", !0)])) : G("", !0),
			Pt.value.length > 0 ? (z(), B("details", NO, [H("summary", null, "Canonical API: " + A(Pt.value.length) + " explorer features are unavailable for this publication", 1), H("ul", null, [(z(!0), B(R, null, L(Pt.value, (e) => (z(), B("li", {
				key: e.id,
				"data-selecto-unsupported-feature": e.id
			}, [H("strong", null, A(e.label), 1), W(": " + A(e.reason), 1)], 8, PO))), 128))])])) : G("", !0),
			Me.value ? (z(), B("div", FO, A(Me.value), 1)) : G("", !0),
			ae.value ? (z(), B("div", IO, [
				H("label", null, [H("input", {
					type: "radio",
					name: I(c),
					checked: m.value === "basic",
					"aria-label": "Basic query",
					onChange: n[0] ||= (e) => Wr("basic")
				}, null, 40, LO), n[59] ||= W(" Basic ", -1)]),
				e.adapter.getRootPredicateContext || re.value ? (z(), B("label", RO, [H("input", {
					type: "radio",
					name: I(c),
					checked: h.value,
					disabled: !C.value,
					"aria-label": "Recursive predicates",
					onChange: n[1] ||= (e) => Wr("root")
				}, null, 40, zO), n[60] ||= W(" Root predicates ", -1)])) : G("", !0),
				e.adapter.getNestedDetailContext || ie.value ? (z(), B("label", BO, [H("input", {
					type: "radio",
					name: I(c),
					checked: m.value === "nested",
					disabled: !_.value,
					"aria-label": "Nested detail",
					onChange: n[2] ||= (e) => Wr("nested")
				}, null, 40, VO), n[61] ||= W(" Nested detail ", -1)])) : G("", !0),
				e.adapter.getRootPredicateContext ? (z(), B("span", HO, A(w.value ? "Checking recursive support…" : C.value ? "Recursive predicates available" : "Recursive predicates unavailable"), 1)) : G("", !0),
				e.adapter.getNestedDetailContext ? (z(), B("span", UO, A(v.value ? "Checking nested support…" : _.value ? "Nested detail available" : "Nested detail unavailable"), 1)) : G("", !0),
				re.value && !h.value ? (z(), B("button", {
					key: 4,
					type: "button",
					class: "selecto-button",
					onClick: n[3] ||= (e) => Wr("root")
				}, "Restore recursive state")) : G("", !0),
				ie.value && m.value !== "nested" ? (z(), B("button", {
					key: 5,
					type: "button",
					class: "selecto-button",
					onClick: n[4] ||= (e) => Wr("nested")
				}, "Restore nested state")) : G("", !0),
				m.value !== "basic" && !(h.value ? C.value : _.value) ? (z(), B("button", {
					key: 6,
					type: "button",
					class: "selecto-button",
					onClick: n[5] ||= (e) => Wr("basic")
				}, "Back to flat query")) : G("", !0),
				ee.value ? (z(), B("p", WO, A(ee.value), 1)) : G("", !0),
				y.value ? (z(), B("p", {
					key: 8,
					"data-selecto-refusal-reason": b.value?.reason,
					"data-selecto-refusal-family": b.value?.family
				}, A(y.value), 9, GO)) : G("", !0)
			])) : G("", !0),
			(z(), V(_r, null, [I(M) && h.value && !w.value ? (z(), V(Ox, {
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
			])) : I(M) && m.value === "nested" && !v.value ? (z(), V(MS, {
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
			I(M) && m.value === "basic" ? (z(), B("div", KO, [H("div", qO, [
				H("button", {
					class: k(["selecto-workbench-pill", { "is-active": !O.value }]),
					type: "button",
					"aria-label": O.value ? a("explorer.expandBuilder") : void 0,
					"aria-expanded": !O.value,
					onClick: n[6] ||= (e) => O.value = !O.value
				}, [U(I(ih), { "aria-hidden": "true" }), H("span", null, A(a("explorer.queryBuilder")), 1)], 10, JO),
				H("button", {
					class: k(["selecto-workbench-pill", { "is-active": !O.value && ge.value === "view" }]),
					type: "button",
					onClick: n[7] ||= (e) => Un("view")
				}, [(z(), V(Br(qn(I(Fe))), { "aria-hidden": "true" })), H("span", null, A(Bn.value), 1)], 2),
				H("button", {
					class: k(["selecto-workbench-pill", { "is-active": !O.value && ge.value === "filters" }]),
					type: "button",
					onClick: n[8] ||= (e) => Un("filters")
				}, [H("span", null, A(a("explorer.tabFilters")), 1), H("span", YO, A(Nn.value), 1)], 2),
				Yt.value ? (z(), B("button", {
					key: 0,
					class: k(["selecto-workbench-pill", { "is-active": !O.value && ge.value === "saved" }]),
					type: "button",
					onClick: n[9] ||= (e) => Un("saved")
				}, [H("span", null, A(a("explorer.tabSaved")), 1)], 2)) : G("", !0)
			]), O.value && In.value.length === 0 ? (z(), B("div", XO, [H("button", {
				class: "selecto-button selecto-button--small selecto-button--primary",
				type: "button",
				disabled: I(Ve) || !I(M) || s.value !== null || Lt.value,
				onClick: n[10] ||= (e) => Qn()
			}, [U(I(eh), { "aria-hidden": "true" }), H("span", null, A(I(Ve) ? a("explorer.running") : a("explorer.runQuery")), 1)], 8, ZO)])) : G("", !0)])) : G("", !0),
			I(M) && m.value === "basic" ? (z(), B("div", {
				key: 6,
				ref_key: "workspaceEl",
				ref: ve,
				class: k(["selecto-explorer__workspace", {
					"is-builder-collapsed": O.value,
					"is-builder-pinned": _e.value,
					"is-drawer-open": !O.value && !_e.value,
					"is-builder-resizing": be.value
				}]),
				style: he(xe.value)
			}, [
				!O.value && !_e.value ? (z(), B("div", {
					key: 0,
					class: "selecto-builder-backdrop",
					"aria-hidden": "true",
					onClick: n[11] ||= (e) => O.value = !0
				})) : G("", !0),
				H("aside", {
					class: k(["selecto-explorer__sidebar", {
						"is-builder-collapsed": O.value,
						"is-builder-pinned": _e.value
					}]),
					"aria-label": "Query controls"
				}, [
					H("div", QO, [H("span", $O, A(a("explorer.queryBuilder")), 1), H("div", ek, [H("button", {
						class: k(["selecto-builder-pin", { "is-pinned": _e.value }]),
						type: "button",
						"aria-pressed": _e.value,
						title: _e.value ? "Unpin builder to slide-over drawer" : "Pin builder beside results",
						onClick: n[12] ||= (e) => _e.value = !_e.value
					}, [_e.value ? (z(), V(I(Qm), {
						key: 0,
						"aria-hidden": "true"
					})) : (z(), V(I($m), {
						key: 1,
						"aria-hidden": "true"
					})), H("span", null, A(_e.value ? "Unpin" : "Pin"), 1)], 10, tk), H("button", {
						class: "selecto-builder-toggle",
						type: "button",
						"aria-label": a("explorer.collapseBuilder"),
						title: a("explorer.collapseBuilder"),
						onClick: Wn
					}, [U(I(oh), { "aria-hidden": "true" })], 8, nk)])]),
					Fn(H("nav", rk, [
						H("button", {
							id: "selecto-builder-view-tab",
							class: k(["selecto-builder-tab", { "selecto-builder-tab--active": ge.value === "view" }]),
							type: "button",
							role: "tab",
							"aria-controls": "selecto-builder-view-panel",
							"aria-selected": ge.value === "view",
							onClick: n[13] ||= (e) => ge.value = "view"
						}, A(a("explorer.tabView")), 11, ik),
						H("button", {
							id: "selecto-builder-filters-tab",
							class: k(["selecto-builder-tab", { "selecto-builder-tab--active": ge.value === "filters" }]),
							type: "button",
							role: "tab",
							"aria-controls": "selecto-builder-filters-panel",
							"aria-selected": ge.value === "filters",
							onClick: n[14] ||= (e) => ge.value = "filters"
						}, [W(A(a("explorer.tabFilters")) + " ", 1), H("span", null, A(Nn.value), 1)], 10, ak),
						Yt.value ? (z(), B("button", {
							key: 0,
							id: "selecto-builder-saved-tab",
							class: k(["selecto-builder-tab", { "selecto-builder-tab--active": ge.value === "saved" }]),
							type: "button",
							role: "tab",
							"aria-controls": "selecto-builder-saved-panel",
							"aria-selected": ge.value === "saved",
							onClick: n[15] ||= (e) => ge.value = "saved"
						}, A(a("explorer.tabSaved")), 11, ok)) : G("", !0)
					], 512), [[oo, !O.value]]),
					Fn(H("div", sk, [
						Fn(H("section", ck, [
							I(M).queryLibrary && I(N).queryLibrary ? (z(), V(JT, {
								key: 0,
								section: "view",
								library: I(M).queryLibrary,
								"model-value": I(N).queryLibrary,
								"onUpdate:modelValue": n[16] ||= (e) => I(lt)(e),
								onApplyView: n[17] ||= (e) => I(lt)(e, !0)
							}, null, 8, ["library", "model-value"])) : G("", !0),
							H("nav", lk, [(z(!0), B(R, null, L(I(M).views, (e) => (z(), B("button", {
								key: e.id,
								class: k(["selecto-tab", { "selecto-tab--active": I(Fe) === e.id }]),
								type: "button",
								onClick: (t) => I(Ye)(e.id)
							}, [(z(), V(Br(qn(e.kind)), { "aria-hidden": "true" })), H("span", null, A(e.label), 1)], 10, uk))), 128))]),
							I(Fe) === "detail" ? (z(), B(R, { key: 1 }, [
								U(zw, {
									"model-value": I(N).selected,
									occurrences: Bt.value,
									repeatable: Nt.value.has("column_occurrences"),
									fields: I(Ie),
									title: "Columns",
									"onUpdate:occurrences": I(Xe)
								}, null, 8, [
									"model-value",
									"occurrences",
									"repeatable",
									"fields",
									"onUpdate:occurrences"
								]),
								An.value && I(vf)(I(M), "detail.denormalization") ? (z(), B("label", dk, [Fn(H("input", {
									"onUpdate:modelValue": n[18] ||= (e) => an.value = e,
									type: "checkbox"
								}, null, 512), [[qo, an.value]]), n[62] ||= H("span", null, [H("strong", null, "Prevent Denormalization"), H("small", null, "Show related to-many data in nested tables so each source record stays on one row.")], -1)])) : G("", !0),
								H("section", fk, [
									n[65] ||= H("div", null, [H("h2", { id: "selecto-row-click-heading" }, "Row click"), H("p", null, "Open one result by itself or show a domain-configured page in a modal.")], -1),
									H("label", pk, [n[64] ||= H("span", null, "Action", -1), Fn(H("select", { "onUpdate:modelValue": n[19] ||= (e) => cn.value = e }, [n[63] ||= H("option", { value: "" }, "None", -1), (z(!0), B(R, null, L(sn.value, (e) => (z(), B("option", {
										key: e.id,
										value: e.id
									}, A(e.name), 9, mk))), 128))], 512), [[Xo, cn.value]])]),
									ln.value?.description ? (z(), B("p", hk, A(ln.value.description), 1)) : G("", !0)
								]),
								U(fO, {
									modelValue: Cn.value,
									"onUpdate:modelValue": n[20] ||= (e) => Cn.value = e,
									fields: On.value
								}, null, 8, ["modelValue", "fields"]),
								U(ID, {
									"model-value": I(Re).size,
									loading: I(Ve),
									"onUpdate:modelValue": I(gt)
								}, null, 8, [
									"model-value",
									"loading",
									"onUpdate:modelValue"
								])
							], 64)) : (z(), B(R, { key: 2 }, [
								U(zw, {
									modelValue: vn.value,
									"onUpdate:modelValue": n[21] ||= (e) => vn.value = e,
									kind: "group",
									configs: yn.value,
									fields: En.value,
									title: "Group by",
									"onUpdate:configs": I(et)
								}, null, 8, [
									"modelValue",
									"configs",
									"fields",
									"onUpdate:configs"
								]),
								U(BC, {
									"model-value": I(N).aggregates,
									fields: Dn.value,
									"allow-null-zero": I(vf)(I(M), "aggregate.nulls_zero"),
									features: I(M).protocolFeatures ?? [],
									"graph-measures": I(Fe) === "graph" && Nt.value.has("graph_series") ? I(N).graph?.measures ?? [] : void 0,
									"transform-catalog": I(M).graphTransformCatalog ?? [],
									title: "Measures",
									"onUpdate:modelValue": n[22] ||= (e, t) => I(at)(e, t),
									"onUpdate:graphMeasures": I(mt)
								}, null, 8, [
									"model-value",
									"fields",
									"allow-null-zero",
									"features",
									"graph-measures",
									"transform-catalog",
									"onUpdate:graphMeasures"
								]),
								I(Fe) === "aggregate" && I(M).capabilities.includes("aggregate_grid") ? (z(), B("fieldset", gk, [
									n[70] ||= H("legend", null, "Grid display", -1),
									H("label", null, [Fn(H("input", {
										"onUpdate:modelValue": n[23] ||= (e) => bn.value = e,
										type: "checkbox",
										disabled: I(N).groupBy.length !== 2 || I(N).aggregates.length !== 1
									}, null, 8, _k), [[qo, bn.value]]), n[66] ||= W("Aggregate grid (two groups, one measure)", -1)]),
									Nt.value.has("grid_colorize") ? (z(), B(R, { key: 0 }, [H("label", null, [H("input", {
										checked: I(N).aggregateGridColorize === !0,
										type: "checkbox",
										disabled: !I(N).aggregateGrid,
										onChange: n[24] ||= (e) => I(rt)(e.target.checked)
									}, null, 40, vk), n[67] ||= W("Heat map colors", -1)]), H("label", yk, [n[69] ||= H("span", null, "Color scale", -1), H("select", {
										value: I(N).aggregateGridColorScale ?? "linear",
										disabled: !I(N).aggregateGrid,
										"aria-label": "Color scale",
										onChange: n[25] ||= (e) => I(it)(e.target.value)
									}, [...n[68] ||= [H("option", { value: "linear" }, "Linear", -1), H("option", { value: "log" }, "Log", -1)]], 40, bk)])], 64)) : G("", !0)
								])) : G("", !0),
								I(Fe) === "aggregate" && I(vf)(I(M), "aggregate.rollup") ? (z(), B("label", xk, [Fn(H("input", {
									"onUpdate:modelValue": n[26] ||= (e) => xn.value = e,
									type: "checkbox"
								}, null, 512), [[qo, xn.value]]), n[71] ||= H("span", null, [H("strong", null, "Rollup"), H("small", null, "Include subtotals and a grand total. Group values open the matching Detail rows.")], -1)])) : G("", !0),
								I(Fe) === "graph" ? (z(), V(_T, {
									key: 2,
									"show-table": jt.value,
									"onUpdate:showTable": n[27] ||= (e) => jt.value = e,
									"model-value": I(N).graph?.chartType ?? "bar",
									groups: Mt.value,
									"series-group": I(N).graph?.seriesGroup,
									"value-scale": I(N).graph?.valueScale,
									"show-values": I(N).graph?.showValues,
									"relative-multiplier": I(N).graph?.relativeMultiplier ?? null,
									palettes: I(M).graphPalettes,
									palette: I(N).graph?.palette,
									"onUpdate:modelValue": I(ut),
									"onUpdate:seriesGroup": I(dt),
									"onUpdate:valueScale": n[28] ||= (e) => I(pt)("valueScale", e),
									"onUpdate:showValues": n[29] ||= (e) => I(pt)("showValues", e),
									"onUpdate:relativeMultiplier": n[30] ||= (e) => I(pt)("relativeMultiplier", e),
									"onUpdate:palette": n[31] ||= (e) => I(pt)("palette", e)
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
						], 512), [[oo, !O.value && ge.value === "view"]]),
						Yt.value ? Fn((z(), B("section", Sk, [U(lO, {
							"saved-views": I(Ue),
							loading: I(Ke),
							busy: Oe.value,
							error: ke.value ?? I(We),
							v2: Nt.value.has("saved_views_v2"),
							targets: I(Ge),
							loaded: Gt.value,
							dirty: qt.value,
							onSave: mr,
							onApply: vr,
							onDelete: gr,
							onRefresh: I(_t)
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
						])], 512)), [[oo, !O.value && ge.value === "saved"]]) : G("", !0),
						Fn(H("section", Ck, [I(M).queryLibrary && I(N).queryLibrary ? (z(), V(JT, {
							key: 0,
							section: "filters",
							library: I(M).queryLibrary,
							"model-value": I(N).queryLibrary,
							"onUpdate:modelValue": n[32] ||= (e) => I(lt)(e),
							onApplyView: n[33] ||= (e) => I(lt)(e, !0)
						}, null, 8, ["library", "model-value"])) : G("", !0), U(Zw, {
							modelValue: wn.value,
							"onUpdate:modelValue": n[34] ||= (e) => wn.value = e,
							fields: Tn.value,
							"allow-recursive": I(vf)(I(M), "filters.groups")
						}, null, 8, [
							"modelValue",
							"fields",
							"allow-recursive"
						])], 512), [[oo, !O.value && ge.value === "filters"]]),
						zn.value.length > 0 && !O.value ? (z(), B("nav", wk, [n[72] ||= H("h2", null, "Published artifacts", -1), (z(!0), B(R, null, L(zn.value, (e) => (z(), B("a", {
							key: e.name,
							href: e.href
						}, [H("span", null, A(e.label), 1), U(I(Km), { "aria-hidden": "true" })], 8, Tk))), 128))])) : G("", !0),
						Rt.value && !O.value ? (z(), B("p", Ek, "This host supports Detail queries. Aggregate, Graph and optional workflows are unavailable.")) : G("", !0),
						I(M).queryOptions?.length && !O.value ? (z(), B("fieldset", Dk, [n[73] ||= H("legend", null, "Query options", -1), (z(!0), B(R, null, L(I(M).queryOptions, (e) => (z(), B("div", {
							key: e.name,
							class: "selecto-query-option"
						}, [e.control === "checkbox" && e.choices.length === 2 ? (z(), B("label", Ok, [H("input", {
							type: "checkbox",
							checked: (I(N).queryOptions?.[e.name] ?? e.default) === e.choices[1].value,
							onChange: (t) => Ht(e.name, t.target.checked ? e.choices[1].value : e.choices[0].value)
						}, null, 40, kk), H("span", null, [H("strong", null, A(e.checkboxLabel || e.label), 1)])])) : (z(), B("label", Ak, [H("span", null, A(e.label), 1), H("select", {
							value: I(N).queryOptions?.[e.name] ?? e.default,
							onChange: (t) => Ht(e.name, t.target.value)
						}, [(z(!0), B(R, null, L(e.choices, (e) => (z(), B("option", {
							key: e.value,
							value: e.value
						}, A(e.label), 9, Mk))), 128))], 40, jk)])), e.helpLink ? (z(), B("a", {
							key: 2,
							class: "selecto-link",
							href: e.helpLink.href
						}, A(e.helpLink.label), 9, Nk)) : G("", !0)]))), 128))])) : G("", !0),
						I(M).asOf?.enabled && !O.value ? (z(), B("fieldset", Pk, [
							n[76] ||= H("legend", null, "As of", -1),
							H("label", Fk, [n[74] ||= H("span", null, "As of", -1), H("input", {
								"aria-label": "As of",
								type: "text",
								placeholder: "YYYY-MM-DD or ISO-8601",
								value: I(xt).asOf ?? "",
								onChange: n[35] ||= (e) => I(Ct)(e.target.value)
							}, null, 40, Ik)]),
							H("label", Lk, [n[75] ||= H("span", null, "Query timezone", -1), H("input", {
								"aria-label": "Query timezone",
								value: I(xt).timezone ?? "UTC",
								onChange: n[36] ||= (e) => I(St)(e.target.value)
							}, null, 40, Rk)])
						])) : I(M).metadata?.canonical && !O.value ? (z(), B("label", zk, [n[77] ||= H("span", null, "Query timezone", -1), H("input", {
							"aria-label": "Query timezone",
							value: I(xt).timezone ?? "UTC",
							disabled: Ft.value?.timezones === "utc",
							onChange: n[37] ||= (e) => I(St)(e.target.value)
						}, null, 40, Bk)])) : G("", !0)
					], 512), [[oo, !O.value]]),
					Fn(H("footer", Vk, [H("span", null, [H("strong", null, A(a("explorer.readyToQuery")), 1), H("small", null, A(a("explorer.applyTogether")), 1)]), H("button", {
						id: "selecto-builder-run-button",
						class: "selecto-button selecto-button--primary",
						type: "button",
						disabled: I(Ve) || !I(M) || s.value !== null || Lt.value,
						onClick: n[38] ||= (e) => Qn()
					}, [U(I(eh), { "aria-hidden": "true" }), H("span", null, A(I(Ve) ? a("explorer.running") : a("explorer.runQuery")), 1)], 8, Hk)], 512), [[oo, !O.value]]),
					Fn(H("div", {
						class: "selecto-builder-resize-edge",
						role: "separator",
						"aria-orientation": "vertical",
						"aria-label": "Resize query builder width",
						"aria-valuenow": ye.value ?? void 0,
						tabindex: "0",
						title: "Drag to resize query builder width (double-click to reset)",
						onPointerdown: Ce,
						onDblclick: n[39] ||= (e) => ye.value = null,
						onKeydown: we
					}, null, 40, Uk), [[oo, !O.value]])
				], 2),
				H("main", {
					class: "selecto-explorer__main",
					"aria-label": "Results",
					"aria-busy": I(Ve)
				}, [I(Ve) && D.value === null ? (z(), B("section", {
					key: 0,
					class: "selecto-results selecto-query-loading",
					role: "status",
					"aria-label": a("explorer.runningQuery"),
					"aria-live": "polite"
				}, [H("div", null, [
					U(I(Xm), {
						class: "selecto-query-loading__spinner",
						"aria-hidden": "true"
					}),
					H("strong", null, A(a("explorer.runningQuery")), 1),
					H("span", null, A(a("explorer.preparingResults")), 1)
				])], 8, Gk)) : (z(), B(R, { key: 1 }, [
					I(P)?.resultsNote ? (z(), B("div", Kk, A(I(P).resultsNote), 1)) : G("", !0),
					In.value.length > 0 ? (z(), V(NT, {
						key: 1,
						fields: Tn.value,
						rules: In.value,
						loading: I(Ve),
						"onUpdate:rule": Dr,
						"onRemove:rule": kr,
						onRun: n[40] ||= (e) => Qn()
					}, null, 8, [
						"fields",
						"rules",
						"loading"
					])) : G("", !0),
					H("div", qk, [
						nn.value && I(P) && I(Fe) === "detail" ? (z(), B("section", {
							key: 0,
							class: k(["selecto-bulk-action-bar", { "is-empty": Vn.value === 0 }]),
							"aria-label": "Actions for selected rows"
						}, [n[78] ||= H("div", null, [H("strong", null, "Selected-row actions"), H("span", null, "Each action keeps its own selection.")], -1), (z(!0), B(R, null, L($t.value, (e) => (z(), B("button", {
							key: e.id,
							class: k(["selecto-button selecto-button--small", { "selecto-button--danger": e.destructive }]),
							type: "button",
							disabled: tr(e).length < (e.selection.minSelected ?? 1),
							title: (e.selection.minSelected ?? 1) > 1 ? `Select at least ${e.selection.minSelected} rows` : void 0,
							onClick: (t) => ar(e)
						}, [W(A(e.label) + " ", 1), H("span", null, A(tr(e).length), 1)], 10, Jk))), 128))], 2)) : G("", !0),
						I(P)?.page && !I(N).aggregateGrid ? (z(), V(OT, {
							key: 1,
							position: "top",
							page: Wt.value,
							response: I(P).page,
							"can-previous": I(ze),
							"can-next": I(Be),
							loading: I(Ve),
							"pending-page": le.value === "top" ? D.value : null,
							"pending-control": ce.value,
							locked: D.value !== null,
							onPrevious: n[41] ||= (e) => Yn("top"),
							onNext: n[42] ||= (e) => Xn("top"),
							onPage: n[43] ||= (e) => Jn(e, "top")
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
						I(N).aggregateGrid && I(Fe) === "aggregate" && I(P) ? (z(), V(gE, {
							key: 2,
							response: I(P),
							filters: I(Le),
							colorize: I(N).aggregateGridColorize === !0,
							"color-scale": I(N).aggregateGridColorScale ?? "linear",
							onDrilldown: br
						}, null, 8, [
							"response",
							"filters",
							"colorize",
							"color-scale"
						])) : (z(), V(jv, {
							key: 3,
							response: I(P),
							"active-view": I(Fe),
							"chart-type": I(N).graph?.chartType ?? "bar",
							"column-configs": Ln.value,
							fields: I(Ie),
							loading: I(Ve) && D.value === null,
							"exact-scalars": zt.value,
							"row-click-enabled": I(Fe) === "detail" && cn.value !== "",
							"bulk-actions": nn.value ? $t.value : [],
							"action-selections": Ae.value,
							"action-group-assignments": je.value,
							"inline-actions": en.value,
							tombstones: gn.value,
							"record-id-field": _n.value,
							"group-by": I(N).groupBy,
							"series-group": I(N).graph?.seriesGroup,
							"show-graph-table": jt.value,
							onDrilldown: xr,
							onRowclick: pr,
							onToggleaction: $n,
							onAssignaction: er,
							onSelectpage: cr,
							onRowaction: or,
							onOpenlink: n[46] ||= (e) => hn.value = e,
							onRefreshresults: n[47] ||= (e) => Qn({
								history: "replace",
								collapseBuilder: !1,
								refreshCount: !0
							})
						}, Ur({ _: 2 }, [O.value && !I(Ve) ? {
							name: "empty-actions",
							fn: Pn(() => [H("div", Yk, [H("button", {
								class: "selecto-button",
								type: "button",
								onClick: n[44] ||= (e) => O.value = !1
							}, [U(I(ih), { "aria-hidden": "true" }), H("span", null, A(a("explorer.queryBuilder")), 1)]), H("button", {
								class: "selecto-button selecto-button--primary",
								type: "button",
								disabled: !I(M) || s.value !== null || Lt.value,
								onClick: n[45] ||= (e) => Qn()
							}, [U(I(eh), { "aria-hidden": "true" }), H("span", null, A(a("explorer.runQuery")), 1)], 8, Xk)])]),
							key: "0"
						} : void 0]), 1032, [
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
						I(P)?.page && !I(N).aggregateGrid ? (z(), V(OT, {
							key: 4,
							position: "bottom",
							page: Wt.value,
							response: I(P).page,
							"can-previous": I(ze),
							"can-next": I(Be),
							loading: I(Ve),
							"pending-page": le.value === "bottom" ? D.value : null,
							"pending-control": ce.value,
							locked: D.value !== null,
							onPrevious: n[48] ||= (e) => Yn("bottom"),
							onNext: n[49] ||= (e) => Xn("bottom"),
							onPage: n[50] ||= (e) => Jn(e, "bottom")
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
					])
				], 64))], 8, Wk)
			], 6)) : G("", !0),
			De.value !== null && I(P) && I(Fe) === "detail" && cn.value !== "" && !dn.value ? (z(), V(LE, {
				key: 7,
				response: I(P),
				"row-index": De.value,
				action: un.value,
				"column-configs": Ln.value,
				fields: I(Ie),
				"row-actions": tn.value,
				onClose: n[51] ||= (e) => De.value = null,
				onNavigate: n[52] ||= (e) => De.value = e,
				onAction: n[53] ||= (e, t) => or(e, t, De.value)
			}, null, 8, [
				"response",
				"row-index",
				"action",
				"column-configs",
				"fields",
				"row-actions"
			])) : G("", !0),
			De.value !== null && I(P) && dn.value && I(M) && fn.value !== null ? (z(), V(ED, {
				key: 8,
				ref_key: "recordEditor",
				ref: mn,
				adapter: e.adapter,
				"domain-id": I(M).id,
				"editor-id": dn.value.payload.editor,
				"record-id": fn.value,
				title: pn.value,
				size: dn.value.payload.size ?? "lg",
				navigation: dn.value.payload.navigationEnabled === !1 ? null : {
					index: De.value,
					total: I(P).rows.length
				},
				onClose: n[54] ||= (e) => De.value = null,
				onNavigate: n[55] ||= (e) => De.value = Math.max(0, Math.min(I(P).rows.length - 1, De.value + e)),
				onSaved: dr,
				onAction: n[56] ||= (e, t) => or(e, t, De.value)
			}, null, 8, [
				"adapter",
				"domain-id",
				"editor-id",
				"record-id",
				"title",
				"size",
				"navigation"
			])) : G("", !0),
			hn.value ? (z(), V(MD, {
				key: 9,
				href: hn.value.href,
				title: hn.value.title,
				onClose: n[57] ||= (e) => hn.value = null
			}, null, 8, ["href", "title"])) : G("", !0),
			j.value && I(M) ? (z(), V(uw, {
				key: 10,
				action: j.value,
				adapter: e.adapter,
				"domain-id": I(M).id,
				"selected-ids": rn.value ? [rn.value.id] : tr(j.value),
				groups: rn.value ? [] : nr(j.value),
				"selected-rows": rn.value ? [rn.value] : rr(j.value),
				onClose: sr,
				onApplied: ir
			}, null, 8, [
				"action",
				"adapter",
				"domain-id",
				"selected-ids",
				"groups",
				"selected-rows"
			])) : G("", !0)
		], 12, pO));
	}
});
//#endregion
//#region src/runtimeConfig.ts
function Qk(e) {
	return {
		baseUrl: e.VITE_SELECTO_API_BASE_URL || void 0,
		mode: e.VITE_SELECTO_API_MODE || "auto",
		canonicalBaseUrl: e.VITE_SELECTO_CANONICAL_BASE_URL || void 0,
		catalogPath: e.VITE_SELECTO_CATALOG_PATH || void 0,
		credentials: e.VITE_SELECTO_CREDENTIALS || "same-origin",
		bearerToken: e.VITE_SELECTO_BEARER_TOKEN || void 0
	};
}
function $k(e, t) {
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
async function eA(e = {}) {
	let t = await (e.fetch ?? globalThis.fetch)(new URL("config.json", e.pageUrl ?? document.baseURI), {
		cache: "no-store",
		credentials: "same-origin",
		redirect: "error"
	});
	if (!t.ok && t.status !== 404) throw Error(`Selecto config load failed: HTTP ${t.status}`);
	let n = t.status === 404 ? {} : $k(await t.json(), !1), r = $k(e.injected ?? {}, !0);
	return $k({
		...Qk(e.env ?? {}),
		...n,
		...r
	}, !0);
}
//#endregion
//#region src/elements.ts
var tA = ["\n:host {\n  display: block;\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-synthesis: none;\n  text-rendering: optimizeLegibility;\n}\n:host([hidden]) {\n  display: none;\n}\n.selecto-wc-root {\n  display: block;\n  min-width: 0;\n}\n", "[aria-label=Aggregate\\ grid] button[aria-pressed]{border:1px solid var(--selecto-line,#cbd5d8);min-width:2.5rem;min-height:2rem;color:inherit;cursor:pointer;background:0 0;border-radius:.35rem;padding:.35rem .6rem}[aria-label=Aggregate\\ grid] button[aria-pressed=true]{outline-offset:-2px;color:#174a2c;background:#eaf7ef;outline:2px solid #176b55;font-weight:700}[aria-label=Aggregate\\ grid] button:focus-visible{outline-offset:2px;outline:3px solid #2856a6}:root{color:var(--selecto-ink);background:var(--selecto-canvas);font-synthesis:none;text-rendering:optimizelegibility;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif}.selecto-action-notice{border:1px solid var(--selecto-success-border);background:var(--selecto-success-bg);color:var(--selecto-success);border-radius:8px;margin:0 0 12px;padding:10px 14px;font-size:.84rem;font-weight:600}.selecto-bulk-action-bar{border-bottom:1px solid var(--selecto-border);background:color-mix(in srgb, var(--selecto-brand) 10%, var(--selecto-panel));color:var(--selecto-ink);flex-wrap:wrap;align-items:center;gap:8px 10px;margin:0;padding:10px 16px;display:flex}.selecto-bulk-action-bar.is-empty{display:none}.selecto-bulk-action-bar>div{flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin-right:auto;font-size:.82rem;display:flex}.selecto-bulk-action-bar>div span{color:var(--selecto-muted);font-size:.78rem}.selecto-bulk-action-bar .selecto-button>span{background:var(--selecto-badge-bg);min-width:1.35rem;min-height:1.35rem;color:var(--selecto-ink);font-variant-numeric:tabular-nums;border-radius:999px;place-items:center;padding:0 4px;font-size:.72rem;display:inline-grid}.selecto-button--danger{border-color:var(--selecto-danger-border)!important;background:var(--selecto-danger-bg)!important;color:var(--selecto-danger)!important}.selecto-button--danger.selecto-button--primary{border-color:var(--selecto-danger)!important;background:var(--selecto-danger)!important;color:#fff!important}.selecto-table th.selecto-action-column,.selecto-table td.selecto-action-column{text-align:center;white-space:nowrap;width:1%;min-width:94px}.selecto-action-marker-choices{align-items:center;gap:4px;display:inline-flex}.selecto-action-marker{width:28px;height:28px;color:var(--selecto-marker-color,currentColor);opacity:.72;cursor:pointer;background:0 0;border:1px solid #0000;border-radius:7px;place-items:center;padding:0;font-size:.95rem;line-height:1;transition:opacity .12s,background-color .12s,border-color .12s;display:inline-grid}.selecto-action-marker:hover{opacity:1;border-color:color-mix(in srgb, var(--selecto-marker-color,currentColor) 36%, transparent);background:color-mix(in srgb, var(--selecto-marker-color,currentColor) 12%, transparent)}.selecto-action-marker:focus-visible{opacity:1;outline:2px solid var(--selecto-accent);outline-offset:1px}.selecto-action-marker--filled{opacity:1;border-color:color-mix(in srgb, var(--selecto-marker-color,currentColor) 48%, transparent);background:color-mix(in srgb, var(--selecto-marker-color,currentColor) 16%, transparent);color:var(--selecto-marker-color,currentColor)}.selecto-action-marker__svg{width:18px;height:18px;display:block}.selecto-action-marker__glyph{line-height:1;display:inline-block}.selecto-action-marker:not(.selecto-action-marker--filled) .selecto-action-marker__glyph{color:#0000;-webkit-text-stroke:1.2px var(--selecto-marker-color,currentColor)}.selecto-action-grouped-row{animation:.18s ease-out selecto-action-row-settle}.selecto-action-target-missing{color:#8a9698}.selecto-action-dialog-backdrop{z-index:1300}.selecto-action-dialog{border:1px solid var(--selecto-border);width:min(760px,100vw - 32px);max-height:min(860px,100vh - 32px);color:var(--selecto-ink);background:var(--selecto-panel);border-radius:12px;grid-template-rows:auto minmax(0,1fr) auto;display:grid;overflow:hidden;box-shadow:0 24px 64px #00000073}.selecto-action-dialog>header,.selecto-action-dialog>footer{border-bottom:1px solid var(--selecto-border);align-items:center;gap:12px;padding:16px 20px;display:flex}.selecto-action-dialog>header>div{gap:3px;margin-right:auto;display:grid}.selecto-action-dialog>header .selecto-eyebrow{color:var(--selecto-accent);letter-spacing:.08em;text-transform:uppercase;margin:0;font-size:.7rem;font-weight:700}.selecto-action-dialog>header h2,.selecto-action-dialog>header p{margin:0}.selecto-action-dialog>header h2{color:var(--selecto-ink);font-size:1.05rem}.selecto-action-dialog>header p:not(.selecto-eyebrow){color:var(--selecto-muted);font-size:.82rem}.selecto-action-dialog>footer{border-top:1px solid var(--selecto-border);background:var(--selecto-panel-2);border-bottom:0;justify-content:flex-end}.selecto-action-dialog__body{overscroll-behavior:contain;align-content:start;gap:14px;padding:18px 20px;display:grid;overflow:auto}.selecto-action-confirmation,.selecto-action-fields,.selecto-action-preview{border:1px solid var(--selecto-border);color:var(--selecto-ink);background:var(--selecto-subpanel);border-radius:10px;gap:12px;padding:14px;display:grid}.selecto-action-preview{border-color:var(--selecto-success-border);background:var(--selecto-success-bg)}.selecto-action-preview strong{color:var(--selecto-success)}.selecto-action-preview small{color:var(--selecto-muted)}.selecto-action-confirmation>div:first-child,.selecto-action-group-card>header{align-items:center;gap:10px;display:flex}.selecto-action-confirmation h3,.selecto-action-fields h3,.selecto-action-preview p{margin:0;font-size:.86rem}.selecto-action-confirmation>div:first-child>span,.selecto-action-group-card>header small{color:var(--selecto-muted);font-variant-numeric:tabular-nums;margin-left:auto;font-size:.78rem}.selecto-action-groups{gap:12px;display:grid}.selecto-action-group-card{border:1px solid var(--selecto-border);background:var(--selecto-panel);border-radius:8px;gap:12px;padding:12px;display:grid}.selecto-action-group-card>header{border-bottom:3px solid;padding-bottom:8px}.selecto-action-group-card ul,.selecto-action-selected-rows{gap:6px;margin:0;padding:0;list-style:none;display:grid}.selecto-action-group-card li,.selecto-action-selected-rows li{border:1px solid var(--selecto-border-subtle);color:var(--selecto-ink);background:var(--selecto-panel);border-radius:6px;flex-wrap:wrap;gap:6px 12px;padding:7px 10px;font-size:.82rem;display:flex}.selecto-action-group-card li span,.selecto-action-selected-rows li span{color:var(--selecto-muted)}.selecto-action-fields{grid-template-columns:repeat(auto-fit,minmax(210px,1fr));align-items:start}.selecto-action-fields h3{grid-column:1/-1}.selecto-action-field{align-content:start}.selecto-action-field span{color:var(--selecto-ink);justify-content:space-between;align-items:baseline;gap:12px;display:flex}.selecto-action-field em{color:var(--selecto-accent);text-transform:uppercase;font-size:.68rem;font-style:normal;font-weight:700}.selecto-action-field textarea{box-sizing:border-box;border:1px solid var(--selecto-border);width:100%;min-height:84px;color:var(--selecto-ink);background:var(--selecto-control-bg);resize:vertical;border-radius:6px;padding:8px 10px}@media (width<=700px){.selecto-bulk-action-bar{flex-direction:column;align-items:stretch}.selecto-action-dialog>footer{flex-direction:column-reverse;align-items:stretch}}body{min-width:320px;margin:0}button,input,select{font:inherit}.selecto-explorer{color:#1f2937;background:#f6f7f9;min-height:100vh}.selecto-explorer__topbar{background:var(--selecto-panel);border-bottom:1px solid #d7dce3;justify-content:space-between;align-items:center;gap:20px;padding:18px 22px;display:flex}.selecto-explorer__identity{align-items:center;gap:12px;min-width:0;display:flex}.selecto-explorer__identity h1,.selecto-results h2,.selecto-panel h2{letter-spacing:0;margin:0;line-height:1.2}.selecto-explorer__identity h1{font-size:1.15rem}.selecto-explorer__identity p,.selecto-results p{color:#64748b;margin:3px 0 0;font-size:.9rem}.selecto-contract-badge{color:#0f766e;background:#eef7f4;border:1px solid #b7ded5;border-radius:999px;align-items:center;gap:5px;padding:3px 8px;font-size:.72rem;font-weight:700;display:inline-flex}.selecto-contract-badge svg{width:13px;height:13px}.selecto-contract-line code{color:#64748b;font-size:.7rem}.selecto-explorer__icon{color:#0f766e;background:#eef7f4;border:1px solid #d7dce3;border-radius:8px;width:34px;height:34px;padding:7px}.selecto-explorer__actions{align-items:end;gap:12px;display:flex}.selecto-export-options{flex-wrap:wrap;align-self:end;align-items:center;gap:6px;display:flex}.selecto-export-options>span{color:#64748b;text-transform:uppercase;align-items:center;gap:5px;font-size:.72rem;font-weight:800;display:inline-flex}.selecto-export-options>span svg{width:14px;height:14px}.selecto-control{min-width:180px;color:var(--selecto-muted);align-content:start;gap:4px;font-size:.76rem;font-weight:600;display:grid}.selecto-control select,.selecto-control input,.selecto-filter-row select,.selecto-filter-row input,.selecto-compact-select{box-sizing:border-box;border:1px solid var(--selecto-border);height:34px;min-height:34px;color:var(--selecto-ink);background-color:var(--selecto-control-bg);border-radius:6px;padding:6px 10px;line-height:1.3}.selecto-control--wide{min-width:0}.selecto-control small,.selecto-help{color:#64748b;margin:0;font-size:.75rem;font-weight:400}.selecto-private-mode{color:#7c2d12;align-items:center;gap:6px;font-size:.78rem;font-weight:700;display:inline-flex}.selecto-private-mode svg{width:15px;height:15px}.selecto-button,.selecto-icon-button,.selecto-tab{color:#334155;cursor:pointer;background:#fff;border:1px solid #cbd5e1;border-radius:6px;justify-content:center;align-items:center;gap:8px;min-height:36px;display:inline-flex}.selecto-button{padding:0 14px;font-weight:700}a.selecto-button{text-decoration:none}.selecto-button--small{min-height:32px;padding:0 9px;font-size:.75rem}.selecto-button svg,.selecto-icon-button svg,.selecto-tab svg{width:16px;height:16px}.selecto-button--primary{color:#fff;background:#0f766e;border-color:#0f766e}.selecto-button:disabled{cursor:not-allowed;opacity:.6}.selecto-icon-button{width:34px;padding:0}.selecto-canonical-notice{border:1px solid var(--selecto-border,#d8dee8);border-radius:6px;margin:12px 22px 0;padding:8px 12px;font-size:.875rem}.selecto-canonical-notice summary{cursor:pointer}.selecto-canonical-notice ul{margin:8px 0 0;padding-left:20px}.selecto-alert{color:#8a1f1f;background:#fff3f3;border:1px solid #f1b6b6;border-radius:6px;margin:16px 22px 0;padding:10px 12px}.selecto-explorer__workspace{grid-template-columns:minmax(280px,360px) minmax(0,1fr);min-height:calc(100vh - 72px);display:grid}.selecto-explorer__workspace.is-builder-collapsed{grid-template-columns:58px minmax(0,1fr)}.selecto-explorer__sidebar{background:#fbfcfd;border-right:1px solid #d7dce3;align-content:start;gap:14px;padding:16px;display:grid}.selecto-explorer__sidebar.is-builder-collapsed{width:58px;min-height:54px;box-shadow:none;padding:8px;overflow:hidden}.selecto-builder-tray-header{align-items:center;min-height:36px;display:flex}.selecto-builder-tray-header>span{color:var(--selecto-muted);letter-spacing:.08em;text-transform:uppercase;font-size:.72rem;font-weight:900}.selecto-builder-toggle{border:1px solid var(--selecto-border);width:36px;height:36px;color:var(--selecto-ink);background:var(--selecto-control-bg);cursor:pointer;border-radius:9px;flex:0 0 36px;place-items:center;margin-right:10px;display:grid}.selecto-builder-toggle svg{width:18px}.selecto-explorer__sidebar.is-builder-collapsed .selecto-builder-toggle{margin-right:0}.selecto-builder-run{background:var(--selecto-panel);border:1px solid #d7dce3;border-radius:10px;justify-content:space-between;align-items:center;gap:14px;padding:12px;display:flex}.selecto-builder-run>span{gap:2px;display:grid}.selecto-builder-run strong{font-size:.82rem}.selecto-explorer__main{min-width:0;padding:16px}.selecto-tabs{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;display:grid}.selecto-tab{white-space:nowrap;padding:0 10px}.selecto-tab--active{color:#0f766e;background:#eef7f4;border-color:#0f766e}.selecto-panel,.selecto-results{background:var(--selecto-panel);border:1px solid #d7dce3;border-radius:8px}.selecto-panel__header,.selecto-results__header{border-bottom:1px solid #e2e8f0;justify-content:space-between;align-items:center;gap:12px;padding:12px;display:flex}.selecto-panel h2,.selecto-results h2{font-size:.95rem}.selecto-panel__header span,.selecto-results__header span{color:#64748b;font-size:.8rem}.selecto-panel__header-actions{align-items:center;gap:8px;display:inline-flex}.selecto-field-list,.selecto-filter-list,.selecto-aggregate-list,.selecto-sort-list{gap:4px;max-height:320px;padding:8px;display:grid;overflow:auto}.selecto-field-picker__search{padding:8px 8px 0}.selecto-field-picker__search input{box-sizing:border-box;border:1px solid #cbd5e1;border-radius:6px;width:100%;min-height:36px;padding:0 10px}.selecto-selected-fields{border-bottom:1px solid #e2e8f0;gap:4px;margin:8px;padding-bottom:8px;display:grid}.selecto-selected-field{grid-template-columns:minmax(0,1fr) 34px 34px;align-items:center;gap:5px;display:grid}.selecto-selected-field>span{min-width:0;padding:4px 6px;display:grid}.selecto-selected-field strong,.selecto-selected-field small{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.selecto-selected-field strong{font-size:.82rem}.selecto-selected-field small{color:#64748b;font-size:.7rem}.selecto-check-row{border-radius:6px;grid-template-columns:18px minmax(0,1fr);align-items:start;gap:8px;padding:8px;display:grid}.selecto-check-row span{gap:2px;min-width:0;display:grid}.selecto-check-row strong{text-overflow:ellipsis;white-space:nowrap;font-size:.88rem;font-weight:700;overflow:hidden}.selecto-check-row small{color:#64748b;text-overflow:ellipsis;white-space:nowrap;font-size:.75rem;overflow:hidden}.selecto-filter-row{grid-template-columns:repeat(2,minmax(0,1fr)) 34px;gap:6px;display:grid}.selecto-filter-group{gap:7px;padding:8px;display:grid}.selecto-filter-group--nested{background:#f8fbfa;border:1px solid #b7ded5;border-left:4px solid #0f766e;border-radius:6px;margin:0 4px}.selecto-filter-group__header{justify-content:space-between;align-items:center;gap:8px;display:flex}.selecto-query-library{gap:10px;padding:10px;display:grid}.selecto-query-library__segments{border:1px solid #e2e8f0;border-radius:6px;margin:0;padding:6px}.selecto-query-library__segments legend{color:#475569;padding:0 5px;font-size:.75rem;font-weight:700}.selecto-query-library__parameters{gap:8px;display:grid}.sr-only{clip:rect(0, 0, 0, 0);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.selecto-filter-row__field{grid-column:1}.selecto-filter-row__operator{grid-column:2}.selecto-filter-row__value,.selecto-filter-row__range,.selecto-filter-row__no-value{grid-column:1/3;min-width:0}.selecto-filter-row>.selecto-icon-button{grid-area:1/3/3}.selecto-filter-row__range{grid-template-columns:1fr 1fr;gap:4px;display:grid}.selecto-filter-row__no-value{color:#64748b;border:1px dashed #cbd5e1;border-radius:6px;place-items:center;min-height:36px;font-size:.78rem;display:grid}.selecto-inline-warning{border:1px solid var(--selecto-warning-border);color:var(--selecto-warning);background:var(--selecto-warning-bg);border-radius:6px;padding:8px 10px;font-size:.78rem}.selecto-aggregate-row{grid-template-columns:minmax(120px,1.2fr) 92px minmax(90px,.8fr) 34px;gap:6px;display:grid}.selecto-sort-row{grid-template-columns:minmax(0,1fr) 132px auto;gap:6px;display:grid}.selecto-sort-row__controls{gap:4px;display:flex}.selecto-aggregate-row select,.selecto-aggregate-row input,.selecto-sort-row select{color:#1f2937;background:var(--selecto-panel);border:1px solid #cbd5e1;border-radius:6px;min-width:0;min-height:36px;padding:0 10px}.selecto-artifact-links{border:1px solid var(--selecto-border);background:var(--selecto-subpanel);border-radius:8px;gap:4px;padding:10px 12px;display:grid}.selecto-saved-queries{gap:.75rem;padding-top:4px;display:grid}.selecto-saved-query-heading{justify-content:space-between;align-items:baseline;gap:1rem;display:flex}.selecto-saved-queries h2{margin:0;font-size:.9rem}.selecto-saved-query-refresh,.selecto-saved-query-delete{color:var(--selecto-muted,#5b6472);cursor:pointer;font:inherit;background:0 0;border:0;padding:2px;text-decoration:underline}.selecto-saved-query-form{gap:8px;display:grid}.selecto-saved-query-form>p,.selecto-note{color:var(--selecto-muted,#5b6472);margin:0;font-size:.82rem}.selecto-saved-query-list{gap:6px;margin:0;padding:0;list-style:none;display:grid}.selecto-saved-query-list li{justify-content:space-between;align-items:center;gap:8px;display:flex}.selecto-saved-query-list li>div{gap:.35rem;display:flex}.selecto-saved-query-open{color:inherit;cursor:pointer;font:inherit;overflow-wrap:anywhere;text-align:left;background:0 0;border:0;flex:auto;min-width:0;padding:2px 0;text-decoration:underline}.selecto-button--danger{color:#a1261d}.selecto-artifact-links h2{color:var(--selecto-muted);letter-spacing:.06em;text-transform:uppercase;margin:0 0 4px;font-size:.74rem;font-weight:700}.selecto-artifact-links a{color:var(--selecto-accent-2);border-radius:6px;justify-content:space-between;align-items:center;gap:8px;padding:6px 8px;font-size:.82rem;text-decoration:none;display:flex}.selecto-artifact-links a:hover{background:var(--selecto-control-hover-bg)}.selecto-artifact-links svg{width:14px;height:14px}.selecto-empty{color:#64748b;text-align:center;padding:12px}.selecto-empty--large{place-items:center;min-height:280px;display:grid}.selecto-table-wrap{overflow:auto}.selecto-table{border-collapse:collapse;width:100%;font-size:.9rem}.selecto-table th,.selecto-table td{text-align:left;vertical-align:top;border-bottom:1px solid #e2e8f0;padding:10px 12px}.selecto-table th{color:#475569;text-transform:uppercase;background:#f8fafc;font-size:.78rem;position:sticky;top:0}.selecto-graph-options{padding:0}.selecto-debug{border-top:1px solid #e2e8f0;padding:10px 12px}.selecto-debug pre{color:#dbeafe;tab-size:2;white-space:pre;background:#111827;border-radius:6px;margin:8px 0 0;padding:10px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:.78rem;line-height:1.55;overflow:auto}.selecto-sql-keyword{color:var(--selecto-sql-keyword);font-weight:700}.selecto-sql-identifier{color:var(--selecto-sql-identifier)}.selecto-sql-string{color:var(--selecto-sql-string)}.selecto-sql-number{color:var(--selecto-sql-number)}.selecto-sql-parameter{color:var(--selecto-sql-parameter);font-weight:700}.selecto-sql-comment{color:var(--selecto-sql-comment);font-style:italic}.selecto-pagination{background:var(--selecto-panel);border:1px solid #d7dce3;border-radius:8px;justify-content:space-between;align-items:center;gap:14px;margin-top:12px;padding:10px 12px;display:flex}.selecto-pagination__summary{gap:2px;font-size:.82rem;display:grid}.selecto-pagination__summary span{color:#64748b}.selecto-pagination__buttons{gap:7px;display:flex}@media (width<=840px){.selecto-control{min-width:0}.selecto-export-options{align-self:stretch}.selecto-filter-row,.selecto-aggregate-row,.selecto-sort-row{grid-template-columns:1fr}.selecto-filter-group__header{flex-direction:column;align-items:stretch}.selecto-filter-row__range{grid-template-columns:1fr}.selecto-filter-row__field,.selecto-filter-row__operator,.selecto-filter-row__value,.selecto-filter-row__range,.selecto-filter-row__no-value,.selecto-filter-row>.selecto-icon-button{grid-area:auto}.selecto-pagination{flex-direction:column;align-items:stretch}.selecto-icon-button{width:100%}}:root,:host,.selecto-theme-scope{--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;--selecto-ink:#f1f3f5;--selecto-muted:#949dab;--selecto-canvas:#0f1115;--selecto-panel:#16191f;--selecto-panel-2:#1c2028;--selecto-border:#2a303b;--selecto-border-subtle:#20252e;--selecto-brand:#10b981;--selecto-on-brand:#041d15;--selecto-accent-2:#34d399;--selecto-danger:#f87171;--selecto-danger-bg:#f871711f;--selecto-danger-border:#f871715c;--selecto-success:#34d399;--selecto-success-bg:#10b9811f;--selecto-success-border:#10b9815c;--selecto-warning:#fbbf24;--selecto-warning-bg:#fbbf241f;--selecto-warning-border:#fbbf245c;--selecto-control-bg:#111419;--selecto-subpanel:#12151b;--selecto-chip-bg:#1d222b;--selecto-badge-bg:#242a35;--selecto-item-bg:#181c23;--selecto-control-button-bg:#20252f;--selecto-control-hover-bg:#252b36;--selecto-hint:#7c8696;--selecto-hover-border:#485263;--selecto-table-line:#222731;--selecto-table-fixed-bg:#13161c;--selecto-table-hover-bg:#1b2029;--selecto-nested-border:#2c3340;--selecto-debug-start:#14171d;--selecto-debug-end:#101318;--selecto-sql-keyword:#7dd3fc;--selecto-sql-identifier:#d8b4fe;--selecto-sql-string:#86efac;--selecto-sql-number:#fcd34d;--selecto-sql-parameter:#fda4af;--selecto-sql-comment:#6e7b8b}:root{color:var(--selecto-ink);background:var(--selecto-canvas)}:root,.selecto-explorer,.selecto-theme-scope{--selecto-accent:var(--selecto-brand)}:root[data-selecto-color-scheme=light],.selecto-explorer[data-selecto-color-scheme=light],.selecto-theme-scope[data-selecto-color-scheme=light]{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light;--selecto-ink:#111827;--selecto-muted:#586374;--selecto-canvas:#f6f7f9;--selecto-panel:#fff;--selecto-panel-2:#f7f8fa;--selecto-border:#dce1e8;--selecto-border-subtle:#eaeef3;--selecto-brand:#0f766e;--selecto-on-brand:#fff;--selecto-accent-2:#0f766e;--selecto-danger:#b91c1c;--selecto-danger-bg:#fef2f2;--selecto-danger-border:#f3c4c4;--selecto-success:#0f766e;--selecto-success-bg:#ecfdf5;--selecto-success-border:#a7f3d0;--selecto-warning:#92400e;--selecto-warning-bg:#fffbeb;--selecto-warning-border:#fde68a;--selecto-control-bg:#fff;--selecto-subpanel:#f3f5f8;--selecto-chip-bg:#eef1f5;--selecto-badge-bg:#e5e9f0;--selecto-item-bg:#fff;--selecto-control-button-bg:#eef1f5;--selecto-control-hover-bg:color-mix(in srgb, var(--selecto-brand) 7%, #fff);--selecto-hint:#6b7687;--selecto-hover-border:#9aa5b5;--selecto-table-line:#e7ebf0;--selecto-table-fixed-bg:#f6f8fa;--selecto-table-hover-bg:color-mix(in srgb, var(--selecto-brand) 5%, #fff);--selecto-nested-border:#d5dce4;--selecto-debug-start:#fff;--selecto-debug-end:#f6f8fa;--selecto-sql-keyword:#0369a1;--selecto-sql-identifier:#6d28d9;--selecto-sql-string:#15803d;--selecto-sql-number:#b45309;--selecto-sql-parameter:#be123c;--selecto-sql-comment:#64748b}.selecto-explorer[data-selecto-color-scheme=light]{color:var(--selecto-ink)}body:has(.selecto-explorer[data-selecto-color-scheme=light]){--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light;background:var(--selecto-canvas)}body{background:var(--selecto-canvas)}.selecto-explorer{box-sizing:border-box;width:100%;max-width:1560px;min-height:auto;color:var(--selecto-ink);background:0 0;margin:0 auto;padding:12px 16px 32px}.selecto-brand{border:1px solid var(--selecto-border);background:var(--selecto-panel-2);color:var(--selecto-accent);letter-spacing:.1em;text-transform:uppercase;border-radius:5px;align-items:center;padding:2px 7px;font-size:.68rem;font-weight:800;display:inline-flex}.selecto-connection{border:1px solid var(--selecto-border);color:var(--selecto-muted);white-space:nowrap;border-radius:999px;align-items:center;gap:6px;padding:2px 9px;font-size:.72rem;font-weight:600;display:inline-flex}.selecto-connection:before{background:var(--selecto-muted);content:\"\";border-radius:999px;width:6px;height:6px}.selecto-connection--live{border-color:var(--selecto-success-border);color:var(--selecto-success)}.selecto-connection--live:before{background:var(--selecto-success)}.selecto-explorer__topbar{border:1px solid var(--selecto-border);background:var(--selecto-panel);border-radius:10px;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px 16px;min-height:48px;margin-bottom:10px;padding:8px 14px;display:flex}.selecto-explorer__identity{flex-wrap:wrap;align-items:center;gap:8px 10px;min-width:0;display:flex}.selecto-explorer__identity h1{color:var(--selecto-ink);letter-spacing:-.01em;margin:0;font-size:.98rem;font-weight:700;line-height:1.25}.selecto-explorer__identity .selecto-eyebrow{color:var(--selecto-muted);letter-spacing:0;text-transform:none;margin:0;font-size:.78rem;font-weight:500}.selecto-explorer__divider{background:var(--selecto-border);flex:0 0 1px;width:1px;height:16px}.selecto-contract-line{flex-wrap:wrap;align-items:center;gap:6px;margin-top:0;display:inline-flex}.selecto-contract-badge{border-color:var(--selecto-border);color:var(--selecto-muted);background:var(--selecto-panel-2);padding:2px 7px;font-size:.7rem;font-weight:600}.selecto-contract-line code{display:none}.selecto-explorer__actions{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.selecto-explorer__domain-control{min-width:0;color:var(--selecto-muted);align-items:center;gap:6px;font-size:.74rem;font-weight:600;display:inline-flex}.selecto-explorer__domain-control select{box-sizing:border-box;border:1px solid var(--selecto-border);max-width:240px;height:32px;min-height:32px;color:var(--selecto-ink);background-color:var(--selecto-control-bg);border-radius:6px;padding:5px 28px 5px 10px;font-size:.8rem;font-weight:600;line-height:1.3}.selecto-workbench-bar{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 12px;margin-bottom:10px;display:flex}.selecto-workbench-bar__left,.selecto-workbench-bar__right{flex-wrap:wrap;align-items:center;gap:6px;display:flex}.selecto-workbench-pill{border:1px solid var(--selecto-border);background:var(--selecto-panel);height:32px;color:var(--selecto-ink);cursor:pointer;border-radius:7px;align-items:center;gap:6px;padding:0 10px;font-size:.78rem;font-weight:600;display:inline-flex}.selecto-workbench-pill:hover{border-color:var(--selecto-hover-border);background:var(--selecto-control-hover-bg)}.selecto-workbench-pill.is-active{border-color:var(--selecto-brand);color:var(--selecto-accent);background:color-mix(in srgb, var(--selecto-brand) 10%, var(--selecto-panel))}.selecto-workbench-pill svg{width:14px;height:14px}.selecto-workbench-pill__badge{background:var(--selecto-badge-bg);min-width:18px;height:18px;color:var(--selecto-ink);font-variant-numeric:tabular-nums;border-radius:999px;place-items:center;padding:0 5px;font-size:.68rem;font-weight:700;display:inline-grid}.selecto-workbench-pill.is-active .selecto-workbench-pill__badge{background:var(--selecto-brand);color:var(--selecto-on-brand)}.selecto-explorer__workspace{width:100%;min-height:360px;margin-left:0;display:block;position:relative}.selecto-explorer__workspace.is-drawer-open{min-height:clamp(560px,76dvh,820px)}.selecto-explorer__workspace.is-builder-collapsed{display:block}.selecto-builder-backdrop{z-index:20;-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);background:#06080c73;border-radius:10px;position:absolute;inset:0}.selecto-explorer__sidebar,.selecto-results,.selecto-pagination{border-color:var(--selecto-border);color:var(--selecto-ink);background:var(--selecto-panel)}.selecto-explorer__sidebar{z-index:25;width:min(var(--selecto-builder-width,600px), 100%);border:1px solid var(--selecto-border);box-sizing:border-box;background:var(--selecto-panel);border-radius:10px;flex-direction:column;gap:0;max-width:100%;height:100%;max-height:100%;padding:0;display:flex;position:absolute;inset:0 auto 0 0;overflow:hidden;box-shadow:16px 0 44px #00000061}.selecto-explorer__workspace.is-builder-resizing{-webkit-user-select:none;user-select:none;cursor:col-resize}.selecto-builder-resize-edge{z-index:6;cursor:col-resize;touch-action:none;width:8px;position:absolute;top:0;bottom:0;right:0}.selecto-builder-resize-edge:after{content:\"\";background:0 0;border-radius:999px;width:3px;height:36px;transition:background-color .12s;position:absolute;top:50%;right:2px;transform:translateY(-50%)}.selecto-builder-resize-edge:hover:after,.selecto-builder-resize-edge:focus-visible:after,.selecto-explorer__workspace.is-builder-resizing .selecto-builder-resize-edge:after{background:var(--selecto-accent)}.selecto-builder-resize-edge:focus-visible{outline:none}.selecto-explorer__sidebar.is-builder-collapsed{border:0;width:0;min-height:0;padding:0;display:none}@media (width>=1100px){.selecto-explorer__workspace.is-builder-pinned:not(.is-builder-collapsed){grid-template-columns:var(--selecto-builder-width,clamp(540px, 44%, 600px)) minmax(0, 1fr);align-items:start;gap:14px;display:grid}.selecto-explorer__sidebar.is-builder-pinned:not(.is-builder-collapsed){top:12px;z-index:2;border:1px solid var(--selecto-border);width:100%;height:auto;max-height:calc(100dvh - 24px);box-shadow:none;border-radius:10px;position:sticky;inset:auto}}.selecto-builder-tray-header{border-bottom:1px solid var(--selecto-border-subtle);flex:none;justify-content:space-between;align-items:center;gap:10px;min-height:46px;padding:10px 16px;display:flex}.selecto-builder-tray-header__title{color:var(--selecto-muted);letter-spacing:.08em;text-transform:uppercase;font-size:.72rem;font-weight:800}.selecto-builder-tray-header__actions{align-items:center;gap:6px;display:inline-flex}.selecto-builder-pin{border:1px solid var(--selecto-border);height:30px;color:var(--selecto-muted);background:var(--selecto-control-bg);cursor:pointer;border-radius:7px;align-items:center;gap:5px;padding:0 9px;font-size:.74rem;font-weight:600;display:none}@media (width>=1100px){.selecto-builder-pin{display:inline-flex}}.selecto-builder-pin:hover,.selecto-builder-pin:focus-visible{border-color:var(--selecto-hover-border);color:var(--selecto-ink)}.selecto-builder-pin.is-pinned{border-color:var(--selecto-brand);color:var(--selecto-accent);background:color-mix(in srgb, var(--selecto-brand) 10%, var(--selecto-control-bg))}.selecto-builder-pin svg{width:14px;height:14px}.selecto-builder-toggle{border:1px solid var(--selecto-border);width:30px;height:30px;color:var(--selecto-ink);background:var(--selecto-control-bg);cursor:pointer;border-radius:7px;flex:0 0 30px;justify-content:center;align-items:center;margin-right:0;display:inline-flex}.selecto-builder-toggle:hover,.selecto-builder-toggle:focus-visible{border-color:var(--selecto-accent);color:var(--selecto-accent)}.selecto-builder-toggle svg{width:16px;height:16px}.selecto-builder-tabs{border:1px solid var(--selecto-border);background:var(--selecto-control-bg);border-radius:8px;flex:none;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column;margin:12px 16px 0;padding:3px;display:grid}.selecto-builder-tab{min-height:34px;color:var(--selecto-muted);cursor:pointer;background:0 0;border:0;border-radius:6px;justify-content:center;align-items:center;gap:6px;font-size:.8rem;font-weight:700;display:flex}.selecto-builder-tab>span{min-width:20px;color:var(--selecto-ink);background:var(--selecto-badge-bg);text-align:center;border-radius:999px;padding:1px 6px;font-size:.68rem}.selecto-builder-tab--active{color:var(--selecto-on-brand);background:var(--selecto-brand)}.selecto-builder-tab--active>span{color:var(--selecto-brand);background:var(--selecto-on-brand)}.selecto-builder-scroll{overscroll-behavior:contain;flex:auto;align-content:start;gap:16px;min-height:0;padding:14px 16px 18px;display:grid;overflow:hidden auto}.selecto-builder-panel{gap:16px;min-width:0;display:grid}.selecto-builder-panel[style*=\"display: none\"]{display:none!important}.selecto-builder-run{border:0;border-top:1px solid var(--selecto-border);background:var(--selecto-panel-2);box-shadow:none;border-radius:0;flex:none;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;display:flex;position:static}.selecto-builder-run strong{color:var(--selecto-ink);font-size:.82rem}.selecto-builder-run small{color:var(--selecto-muted);font-size:.72rem}.selecto-builder-run .selecto-button{justify-content:center;min-width:124px}.selecto-explorer__main{z-index:1;min-width:0;padding:0;position:relative}.selecto-workbench-card{border:1px solid var(--selecto-border);background:var(--selecto-panel);border-radius:10px;overflow:hidden}.selecto-workbench-card>.selecto-results{background:0 0;border:0;border-radius:0;min-height:0;margin:0}.selecto-workbench-card .selecto-query-loading{min-height:320px}.selecto-workbench-card>.selecto-pagination{background:var(--selecto-panel-2);border:0;border-radius:0;margin:0;padding:8px 16px}.selecto-workbench-card>.selecto-pagination[aria-label$=top]{border-bottom:1px solid var(--selecto-border-subtle)}.selecto-workbench-card>.selecto-pagination[aria-label$=bottom]{border-top:1px solid var(--selecto-border-subtle)}.selecto-workbench-card .selecto-pagination__summary{flex-wrap:wrap;align-items:baseline;gap:4px 10px;font-size:.78rem;display:flex}.selecto-workbench-card .selecto-pagination .selecto-button{min-height:28px;padding:0 9px;font-size:.75rem}.selecto-workbench-card .selecto-results__header{border-bottom:1px solid var(--selecto-border-subtle);padding:12px 16px}.selecto-workbench-card .selecto-debug{border:0;border-top:1px solid var(--selecto-border-subtle);background:var(--selecto-panel-2);border-radius:0;margin:0}.selecto-workbench-card .selecto-debug>:not(summary){margin-left:16px;margin-right:16px}.selecto-workbench-card .selecto-debug>:last-child{margin-bottom:14px}.selecto-workbench-card .selecto-debug h3,.selecto-workbench-card .selecto-debug h4{color:var(--selecto-muted);text-transform:uppercase;letter-spacing:.06em;margin-top:12px;margin-bottom:6px;font-size:.78rem}.selecto-workbench-card .selecto-debug pre{border:1px solid var(--selecto-border);border-radius:8px}.selecto-tabs{border:1px solid var(--selecto-border);background:var(--selecto-control-bg);border-radius:8px;padding:3px}.selecto-tab,.selecto-button,.selecto-icon-button{border-color:var(--selecto-border);min-height:32px;color:var(--selecto-ink);background:var(--selecto-panel-2);font-size:.8rem}.selecto-tab{background:0 0;border-color:#0000;font-weight:600}.selecto-tab--active,.selecto-button--primary{border-color:var(--selecto-brand);color:var(--selecto-on-brand);background:var(--selecto-brand)}.selecto-icon-button:hover:not(:disabled),.selecto-button:not(.selecto-button--primary):hover{border-color:var(--selecto-hover-border);background:var(--selecto-control-hover-bg);color:var(--selecto-ink)}.selecto-panel{color:var(--selecto-ink);background:0 0;border:0}.selecto-panel__header{border:0;padding:0 0 8px}.selecto-panel__header h2{color:var(--selecto-muted);letter-spacing:.08em;text-transform:uppercase;font-size:.74rem;font-weight:700}.selecto-panel__header>span,.selecto-picker-heading span:last-child{min-width:22px;color:var(--selecto-ink);background:var(--selecto-badge-bg);text-align:center;border-radius:999px;padding:2px 6px}.selecto-rows-control>label{border:1px solid var(--selecto-border);color:var(--selecto-ink);background:var(--selecto-panel-2);border-radius:10px;grid-template-columns:minmax(0,1fr) 8rem;align-items:center;gap:12px;padding:12px;font-size:.8rem;font-weight:700;display:grid}.selecto-rows-control select{border:1px solid var(--selecto-border);min-height:36px;color:var(--selecto-ink);background:var(--selecto-control-bg);border-radius:8px;padding:0 9px}.selecto-rows-control p{color:var(--selecto-muted);margin-top:7px;font-size:.72rem}.selecto-list-picker{grid-template-columns:var(--selecto-picker-available-width,minmax(10rem, 13rem)) 10px minmax(0, 1fr);gap:0;min-width:0;max-width:100%;display:grid}.selecto-list-picker.is-resizing{-webkit-user-select:none;user-select:none}.selecto-picker-splitter{cursor:col-resize;touch-action:none;place-items:center;display:grid;position:relative}.selecto-picker-splitter:before{background:var(--selecto-border);content:\"\";border-radius:999px;width:3px;height:32px;transition:background-color .12s,height .12s}.selecto-picker-splitter:hover:before,.selecto-picker-splitter:focus-visible:before{background:var(--selecto-accent);height:48px}.selecto-picker-splitter:focus-visible{outline:none}.selecto-picker-height-handle{cursor:row-resize;touch-action:none;grid-column:1/-1;place-items:center;height:12px;margin-top:2px;display:grid;position:relative}.selecto-picker-height-handle:before{background:var(--selecto-border);content:\"\";border-radius:999px;width:44px;height:3px;transition:background-color .12s,width .12s}.selecto-picker-height-handle:hover:before,.selecto-picker-height-handle:focus-visible:before{background:var(--selecto-accent);width:68px}.selecto-picker-height-handle:focus-visible{outline:none}.selecto-list-picker.is-height-resized .selecto-picker-list{height:var(--selecto-picker-list-height);min-height:140px;max-height:var(--selecto-picker-list-height)}.selecto-list-picker.is-height-resized .selecto-filter-group{min-height:var(--selecto-picker-list-height);max-height:var(--selecto-picker-list-height);overflow-y:auto}.selecto-picker-pane,.selecto-query-library,.selecto-filter-group--nested{border:1px solid var(--selecto-border);color:var(--selecto-ink);background:var(--selecto-subpanel)}.selecto-picker-pane{border-radius:10px;min-width:0;padding:8px}.selecto-picker-set-pane{background:var(--selecto-panel-2)}.selecto-picker-heading{color:var(--selecto-muted);letter-spacing:.11em;text-transform:uppercase;justify-content:space-between;align-items:center;margin-bottom:7px;font-size:.68rem;font-weight:800;display:flex}.selecto-picker-filter,.selecto-control select,.selecto-control input,.selecto-filter-row select,.selecto-filter-row input,.selecto-aggregate-row select,.selecto-aggregate-row input,.selecto-sort-row select,.selecto-compact-select{border-color:var(--selecto-border);color:var(--selecto-ink);background:var(--selecto-control-bg)}.selecto-picker-filter{border:1px solid var(--selecto-border);border-radius:8px;width:100%;min-height:34px;margin-bottom:7px;padding:7px 9px}.selecto-picker-list{gap:5px;min-height:180px;max-height:265px;display:grid;overflow-y:auto}.selecto-picker-choice,.selecto-picker-set-item{border:1px solid var(--selecto-border);min-width:0;color:var(--selecto-ink);background:var(--selecto-panel);border-radius:8px}.selecto-picker-choice{cursor:pointer;text-align:left;justify-content:space-between;align-items:center;gap:8px;padding:7px 8px;display:flex}.selecto-picker-choice>span{min-width:0;display:grid}.selecto-picker-choice:hover{border-color:var(--selecto-hover-border);background:var(--selecto-control-hover-bg)}.selecto-picker-choice svg{width:15px}.selecto-picker-set-item{background:var(--selecto-item-bg);flex-wrap:wrap;align-items:center;gap:7px;padding:7px;display:flex}.selecto-picker-grip{width:16px;color:var(--selecto-muted);flex:0 0 16px}.selecto-picker-set-label{flex:1;min-width:0;display:grid}.selecto-picker-choice strong,.selecto-picker-set-label strong{text-overflow:ellipsis;white-space:nowrap;font-size:.76rem;overflow:hidden}.selecto-picker-choice small,.selecto-picker-set-label small,.selecto-picker-empty,.selecto-help{color:var(--selecto-hint);font-size:.67rem}.selecto-picker-relationship{border:1px solid color-mix(in srgb, var(--selecto-accent-2) 45%, transparent);width:fit-content;color:var(--selecto-accent-2);letter-spacing:.025em;border-radius:999px;margin-top:4px;padding:2px 6px;font-size:.61rem;font-style:normal;font-weight:750}.selecto-picker-controls{gap:3px;display:flex}.selecto-picker-controls button{border:1px solid var(--selecto-border);width:26px;height:26px;color:var(--selecto-ink);background:var(--selecto-control-button-bg);cursor:pointer;border-radius:6px;place-items:center;display:grid}.selecto-picker-controls button:disabled{opacity:.25}.selecto-picker-controls svg{width:13px}.selecto-picker-hint{color:var(--selecto-hint);margin:-1px 0 7px;font-size:.67rem}.selecto-rollup-control{border:1px solid var(--selecto-border);color:var(--selecto-ink);background:var(--selecto-item-bg);cursor:pointer;border-radius:10px;align-items:flex-start;gap:10px;padding:10px 12px;display:flex}.selecto-rollup-control input{width:16px;height:16px;accent-color:var(--selecto-accent);margin-top:2px}.selecto-rollup-control span{gap:2px;display:grid}.selecto-rollup-control strong{font-size:.78rem}.selecto-row-click-control{border:1px solid var(--selecto-border,var(--selecto-nested-border));color:var(--selecto-ink,#eef6f7);background:var(--selecto-item-bg);border-radius:10px;grid-template-columns:minmax(0,1fr) minmax(220px,300px);align-items:end;gap:10px 16px;padding:12px;display:grid}.selecto-row-click-control h2,.selecto-row-detail-nested h3{margin:0;font-size:.82rem}.selecto-row-click-control p{color:var(--selecto-muted,var(--selecto-hint));margin:3px 0 0;font-size:.7rem}.selecto-row-click-control .selecto-control{min-width:0}.selecto-row-click-control__description{grid-column:1/-1}.selecto-table>tbody>tr.selecto-row-clickable{cursor:pointer}.selecto-table>tbody>tr.selecto-row-clickable:hover>td{background:var(--selecto-table-hover-bg)}.selecto-table>tbody>tr.selecto-row-clickable:focus{outline:none}.selecto-table>tbody>tr.selecto-row-clickable:focus>td{box-shadow:inset 0 2px 0 var(--selecto-accent-2,#55d6be), inset 0 -2px 0 var(--selecto-accent-2,#55d6be)}body.selecto-modal-open{overflow:hidden}.selecto-modal-backdrop{z-index:10000;-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);background:#03080ac2;place-items:center;padding:24px;display:grid;position:fixed;inset:0}.selecto-row-modal{border:1px solid var(--selecto-border);width:min(920px,100vw - 48px);max-height:calc(100vh - 48px);color:var(--selecto-ink,#eef6f7);background:linear-gradient(150deg, var(--selecto-panel-2), var(--selecto-subpanel));border-radius:16px;grid-template-rows:auto auto minmax(0,1fr) auto;display:grid;overflow:hidden;box-shadow:0 28px 80px #00000085}.selecto-row-modal--sm{width:min(480px,100vw - 48px)}.selecto-row-modal--md{width:min(680px,100vw - 48px)}.selecto-row-modal--lg{width:min(920px,100vw - 48px)}.selecto-row-modal--xl{width:min(1180px,100vw - 48px)}.selecto-row-modal--third{width:min(33vw,100vw - 48px)}.selecto-row-modal--full{width:calc(100vw - 48px)}.selecto-row-modal--fullscreen{width:calc(100vw - 24px);max-height:calc(100vh - 24px)}.selecto-row-modal__header,.selecto-row-modal__navigation,.selecto-row-modal__footer,.selecto-iframe-toolbar{justify-content:space-between;align-items:center;gap:16px;display:flex}.selecto-row-modal__header{border-bottom:1px solid var(--selecto-nested-border);padding:18px 20px}.selecto-row-modal__header>div{min-width:0}.selecto-row-modal__header span{color:var(--selecto-accent,#f2b84b);letter-spacing:.1em;text-transform:uppercase;font-size:.67rem;font-weight:850}.selecto-row-modal__header h2{margin:4px 0 0;font-size:1.25rem}.selecto-row-modal__header p,.selecto-iframe-toolbar p{color:var(--selecto-muted,var(--selecto-hint));margin:4px 0 0;font-size:.76rem}.selecto-modal-close,.selecto-row-modal__navigation button{border:1px solid var(--selecto-border);color:var(--selecto-ink,#eef6f7);background:var(--selecto-panel-2);cursor:pointer;border-radius:8px;justify-content:center;align-items:center;gap:5px;display:inline-flex}.selecto-modal-close{flex:0 0 36px;width:36px;height:36px}.selecto-modal-close svg,.selecto-row-modal__navigation svg,.selecto-iframe-toolbar svg{width:15px;height:15px}.selecto-row-modal__navigation{border-bottom:1px solid var(--selecto-border);color:var(--selecto-muted,var(--selecto-hint));padding:10px 20px;font-size:.74rem}.selecto-row-modal__navigation button{min-height:32px;padding:0 10px}.selecto-row-modal__navigation button:disabled{opacity:.3;cursor:not-allowed}.selecto-row-modal__body{min-height:0;padding:18px 20px;overflow:auto}.selecto-row-detail-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;display:grid}.selecto-row-detail-field{border:1px solid var(--selecto-border);background:var(--selecto-subpanel);border-radius:10px;min-width:0;padding:11px 12px}.selecto-row-detail-field dt{color:var(--selecto-muted,var(--selecto-hint));letter-spacing:.05em;text-transform:uppercase;font-size:.65rem;font-weight:800}.selecto-row-detail-field dd{overflow-wrap:anywhere;margin:5px 0 0;font-size:.86rem}.selecto-row-detail-nested{grid-column:1/-1;min-width:0;padding-top:8px}.selecto-row-detail-nested h3{color:var(--selecto-accent-2,#55d6be);margin-bottom:7px}.selecto-iframe-toolbar{margin-bottom:10px}.selecto-iframe-toolbar a{color:var(--selecto-accent-2,#55d6be);align-items:center;gap:5px;font-size:.76rem;font-weight:750;display:inline-flex}.selecto-row-modal__iframe{border:1px solid var(--selecto-nested-border);background:var(--selecto-panel);border-radius:10px;width:100%;height:min(70vh,760px)}.selecto-row-modal__footer{border-top:1px solid var(--selecto-nested-border);justify-content:flex-end;padding:12px 20px}.selecto-rollup-control small{color:var(--selecto-muted);font-size:.68rem}.selecto-selection-config{color:var(--selecto-muted);flex-basis:100%;margin-left:23px;font-size:.7rem}details.selecto-selection-config>summary{color:var(--selecto-accent-2);cursor:pointer;font-weight:700}.selecto-selection-config__grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;padding-top:7px;display:grid}.selecto-selection-config label,label.selecto-selection-config{gap:4px;min-width:0;display:grid}.selecto-selection-config input,.selecto-selection-config select{box-sizing:border-box;border:1px solid var(--selecto-border);width:100%;min-width:0;max-width:100%;min-height:34px;color:var(--selecto-ink);background:var(--selecto-control-bg);border-radius:8px;padding:7px 9px}.selecto-selection-config__wide{grid-column:1/-1}.selecto-selection-config label.selecto-selection-config__checkbox{align-items:center;display:flex}.selecto-selection-config input[type=checkbox]{flex:0 0 16px;width:16px;min-height:16px;padding:0}.selecto-order-direction{grid-template-columns:1fr}.selecto-filter-picker .selecto-picker-list{max-height:360px}.selecto-filter-picker .selecto-picker-set-pane{align-content:start}.selecto-filter-picker .selecto-filter-group{min-height:180px}.selecto-filter-group__header{align-items:start}.selecto-filter-group__header .selecto-panel__header-actions{margin-left:auto}.selecto-filter-conjunction,.selecto-filter-group__title{gap:4px;min-width:min(100%,320px);display:grid}.selecto-filter-conjunction label{color:var(--selecto-muted);gap:5px;font-size:.72rem;font-weight:800;display:grid}.selecto-filter-conjunction small,.selecto-filter-group__title small{color:var(--selecto-muted);font-size:.68rem}.selecto-filter-group__title strong{font-size:.78rem}.selecto-filter-group__items{gap:12px;display:grid}.selecto-filter-card{border:1px solid var(--selecto-border);border-left:4px solid var(--selecto-accent-2);background:var(--selecto-subpanel);border-radius:10px;gap:11px;min-width:0;padding:11px;display:grid;box-shadow:0 5px 14px #0000002e}.selecto-filter-card__header{border-bottom:1px solid var(--selecto-border);justify-content:space-between;align-items:start;gap:10px;padding-bottom:8px;display:flex}.selecto-filter-card__header>span{min-width:0;display:grid}.selecto-filter-card__header strong{text-overflow:ellipsis;white-space:nowrap;font-size:.8rem;overflow:hidden}.selecto-filter-card__header small{color:var(--selecto-muted);text-overflow:ellipsis;white-space:nowrap;font-size:.66rem;overflow:hidden}.selecto-filter-card__controls{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;display:grid}.selecto-filter-card__controls>label,.selecto-filter-card__range label{min-width:0;color:var(--selecto-muted);gap:4px;font-size:.7rem;font-weight:700;display:grid}.selecto-filter-card__controls input:not([type=checkbox]),.selecto-filter-card__controls select{box-sizing:border-box;border:1px solid var(--selecto-border);width:100%;min-width:0;min-height:36px;color:var(--selecto-ink);background:var(--selecto-control-bg);border-radius:8px;padding:7px 9px}.selecto-filter-card__range{grid-column:1/-1;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;display:grid}.selecto-filter-card__no-value{border:1px dashed var(--selecto-border);min-height:36px;color:var(--selecto-muted);border-radius:8px;place-items:center;font-size:.72rem;display:grid}.selecto-filter-card__promotion{cursor:pointer;grid-column:1/-1;grid-template-columns:18px minmax(0,1fr);align-items:start;padding-top:2px;color:var(--selecto-accent-2)!important;gap:8px!important;display:grid!important}.selecto-filter-card__promotion input{width:15px;height:15px;accent-color:var(--selecto-accent-2);margin:2px 0 0}.selecto-filter-card__promotion>span{gap:2px;display:grid}.selecto-filter-card__promotion strong{font-size:.72rem}.selecto-filter-card__promotion small{color:var(--selecto-muted);font-size:.66rem;font-weight:500}.selecto-promoted-filters{border:1px solid var(--selecto-border);color:var(--selecto-ink);background:var(--selecto-panel);border-radius:14px;gap:12px;margin-bottom:12px;padding:15px 18px;display:grid}.selecto-promoted-filters__heading{justify-content:space-between;align-items:center;gap:12px;display:flex}.selecto-promoted-filters__heading>div{gap:2px;display:grid}.selecto-promoted-filters__heading small{color:var(--selecto-muted);letter-spacing:.12em;text-transform:uppercase;font-size:.65rem;font-weight:800}.selecto-promoted-filters__heading strong{font-size:.9rem}.selecto-promoted-filters__grid{grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),280px));gap:10px;display:grid}.selecto-filter-card--promoted{box-shadow:none;border-left-width:1px;padding:10px}.selecto-filter-card__dismiss{width:26px;height:26px;min-height:26px;color:var(--selecto-muted);background:0 0;border-radius:6px;flex:0 0 26px}.selecto-filter-card__dismiss:hover{color:var(--selecto-ink)}.selecto-filter-card__dismiss svg{width:14px;height:14px}.selecto-filter-card--promoted .selecto-filter-card__controls,.selecto-filter-card--promoted .selecto-filter-card__range{grid-template-columns:1fr}.selecto-query-library{border-radius:10px}.selecto-query-library__segments,.selecto-filter-group--nested{border-color:var(--selecto-border)}.selecto-check-row:hover{background:var(--selecto-panel-2)}.selecto-results{border-radius:14px;min-height:540px}.selecto-query-loading{place-items:center;display:grid}.selecto-query-loading>div{color:var(--selecto-ink);text-align:center;justify-items:center;gap:10px;display:grid}.selecto-query-loading span{color:var(--selecto-muted);font-size:.82rem}.selecto-query-loading__spinner{width:38px;height:38px;color:var(--selecto-accent);animation:.8s linear infinite selecto-query-spin}@keyframes selecto-query-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.selecto-query-loading__spinner{animation-duration:1.8s}.selecto-action-grouped-row{animation:none}}@keyframes selecto-action-row-settle{0%{opacity:.58;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}.selecto-results__header,.selecto-pagination{border-color:var(--selecto-border)}.selecto-results__header{padding:18px 20px}.selecto-results h2{color:var(--selecto-ink)}.selecto-results p,.selecto-results__header span,.selecto-empty,.selecto-pagination__summary span{color:var(--selecto-muted)}.selecto-table th,.selecto-table td{border-color:var(--selecto-table-line)}.selecto-table th{color:var(--selecto-muted);background:var(--selecto-table-fixed-bg)}.selecto-nested-result{border:1px solid var(--selecto-nested-border);background:var(--selecto-subpanel);border-radius:8px;min-width:300px;max-width:720px;overflow:auto}.selecto-nested-table{border-collapse:collapse;table-layout:fixed;width:100%;font-size:.78rem}.selecto-nested-table th,.selecto-nested-table td{border-right:1px solid var(--selecto-table-line);border-bottom:1px solid var(--selecto-table-line);white-space:nowrap;background:0 0;padding:6px 8px;position:static}.selecto-nested-table th{color:var(--selecto-muted);background:var(--selecto-chip-bg);font-size:.67rem}.selecto-table th.selecto-numeric,.selecto-table td.selecto-numeric,.selecto-nested-table th.selecto-numeric,.selecto-nested-table td.selecto-numeric{text-align:right;font-variant-numeric:lining-nums tabular-nums}.selecto-table td.selecto-numeric .selecto-drilldown-link{text-align:right;width:100%}.selecto-nested-table tr:last-child td{border-bottom:0}.selecto-nested-empty{color:var(--selecto-muted);padding:10px;font-size:.76rem;font-style:italic}.selecto-nested-result>.selecto-nested-empty{display:block}.selecto-table th:first-child,.selecto-table td:first-child{background:var(--selecto-table-fixed-bg);position:sticky;left:0}.selecto-table tbody tr:hover td,.selecto-table tbody tr:hover td:first-child{background:var(--selecto-table-hover-bg)}.selecto-table .selecto-rollup-row--subtotal{--selecto-rollup-tint:var(--selecto-accent);--selecto-rollup-bg:color-mix(in srgb, var(--selecto-rollup-tint) 11%, var(--selecto-table-fixed-bg));--selecto-rollup-hover-bg:color-mix(in srgb, var(--selecto-rollup-tint) 16%, var(--selecto-table-fixed-bg))}.selecto-table .selecto-rollup-row--subtotal[data-rollup-level=\"1\"]{--selecto-rollup-tint:var(--selecto-accent)}.selecto-table .selecto-rollup-row--subtotal[data-rollup-level=\"2\"]{--selecto-rollup-tint:#3b82f6}.selecto-table .selecto-rollup-row--subtotal[data-rollup-level=\"3\"]{--selecto-rollup-tint:#a855f7}.selecto-table .selecto-rollup-row--subtotal[data-rollup-level=\"4\"]{--selecto-rollup-tint:#f59e0b}.selecto-table .selecto-rollup-row--subtotal[data-rollup-level=\"5\"]{--selecto-rollup-tint:#ec4899}.selecto-table .selecto-rollup-row--subtotal td,.selecto-table .selecto-rollup-row--subtotal td:first-child{border-top:1px solid color-mix(in srgb, var(--selecto-rollup-tint) 28%, var(--selecto-border-strong));background:var(--selecto-rollup-bg);font-weight:650}.selecto-table .selecto-rollup-row--subtotal:hover td,.selecto-table .selecto-rollup-row--subtotal:hover td:first-child{background:var(--selecto-rollup-hover-bg)}.selecto-table .selecto-rollup-row--total td,.selecto-table .selecto-rollup-row--total td:first-child{border-top:2px solid var(--selecto-accent);background:color-mix(in srgb, var(--selecto-accent) 18%, var(--selecto-table-fixed-bg));font-weight:700}.selecto-table .selecto-rollup-row--total:hover td,.selecto-table .selecto-rollup-row--total:hover td:first-child{background:color-mix(in srgb, var(--selecto-accent) 22%, var(--selecto-table-fixed-bg))}.selecto-rollup-total-label{color:var(--selecto-muted);font-style:italic}.selecto-rollup-repeat .selecto-drilldown-link,.selecto-rollup-repeat{opacity:.62;transition:opacity .14s}.selecto-table tbody tr:hover .selecto-rollup-repeat,.selecto-table tbody tr:hover .selecto-rollup-repeat .selecto-drilldown-link,.selecto-rollup-repeat .selecto-drilldown-link:focus-visible{opacity:1}.selecto-drilldown-link{appearance:none;padding:0 0 0 calc((var(--selecto-rollup-level,1) - 1) * 16px);color:var(--selecto-accent-2);font:inherit;font-weight:inherit;cursor:pointer;text-align:left;text-underline-offset:3px;white-space:nowrap;background:0 0;border:0;margin:0;-webkit-text-decoration:underline #0000;text-decoration:underline #0000}.selecto-drilldown-link:hover,.selecto-drilldown-link:focus-visible{text-decoration-color:currentColor}.selecto-rollup-value{padding-left:calc((var(--selecto-rollup-level,1) - 1) * 16px);display:inline-block}.selecto-drilldown-link--null,.selecto-null-token{margin-left:calc((var(--selecto-rollup-level,1) - 1) * 16px);border:1px dashed color-mix(in srgb, var(--selecto-accent) 42%, var(--selecto-border-strong));background:color-mix(in srgb, var(--selecto-accent) 8%, transparent);color:var(--selecto-accent-2);border-radius:5px;align-items:center;padding:1px 6px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:.76rem;line-height:1.35;text-decoration:none;display:inline-flex}.selecto-null-token{border-color:var(--selecto-border-strong);color:var(--selecto-muted);background:0 0}.selecto-drilldown-link--null:hover,.selecto-drilldown-link--null:focus-visible{border-style:solid;border-color:var(--selecto-accent);background:color-mix(in srgb, var(--selecto-accent) 16%, transparent);text-decoration:none}.selecto-nested-result .selecto-nested-table th:first-child,.selecto-nested-result .selecto-nested-table td:first-child{background:inherit;position:static}.selecto-nested-result{border-color:var(--selecto-nested-border);background:var(--selecto-subpanel)}.selecto-nested-table th,.selecto-nested-table td{border-color:var(--selecto-table-line)}.selecto-nested-table th{color:var(--selecto-muted);background:var(--selecto-chip-bg)}.selecto-nested-table tbody tr:hover td{background:var(--selecto-table-hover-bg)}.selecto-nested-empty{color:var(--selecto-muted)}.selecto-debug{border:1px solid var(--selecto-nested-border);background:linear-gradient(145deg, var(--selecto-debug-start), var(--selecto-debug-end));border-radius:12px;margin:6px 18px 18px;padding:0;overflow:hidden}.selecto-debug summary{color:var(--selecto-accent);letter-spacing:.08em;text-transform:uppercase;cursor:pointer;padding:13px 16px;font-size:.78rem;font-weight:800}.selecto-debug pre{max-width:100%;max-height:360px;color:var(--selecto-ink);background:var(--selecto-control-bg);border-radius:0;margin:0;padding:14px}.selecto-pagination{border-radius:14px;margin-top:12px}.selecto-alert{border-color:var(--selecto-danger-border);color:var(--selecto-danger);background:var(--selecto-danger-bg)}.selecto-private-mode{border:1px solid var(--selecto-success-border);color:var(--selecto-accent-2);border-radius:999px;padding:8px 12px}@media (width<=880px){.selecto-explorer{padding:8px 10px 24px}.selecto-explorer__topbar{align-items:flex-start;padding:10px 12px}.selecto-explorer__sidebar:not(.is-builder-collapsed){border-radius:10px;width:100%}}.selecto-object-link{color:var(--selecto-accent);text-underline-offset:.18em;text-decoration-thickness:1px}.selecto-vin-suffix{font-variant-numeric:tabular-nums;margin-left:.08em}@media (width<=620px){.selecto-row-click-control,.selecto-row-detail-grid{grid-template-columns:1fr}.selecto-modal-backdrop{padding:8px}.selecto-row-modal,.selecto-row-modal--third,.selecto-row-modal--full,.selecto-row-modal--fullscreen{width:calc(100vw - 16px);max-height:calc(100vh - 16px)}.selecto-row-modal__navigation{flex-wrap:wrap}.selecto-list-picker,.selecto-selection-config__grid{grid-template-columns:1fr}}.selecto-pagination.is-loading{background:color-mix(in srgb, var(--selecto-accent) 6%, var(--selecto-panel))}.selecto-pagination__summary .selecto-pagination__status{color:var(--selecto-accent);white-space:nowrap;font-size:.75rem;font-weight:800}.selecto-pagination__status:empty{display:none}.selecto-pagination button[aria-disabled=true]{cursor:progress}.selecto-pagination button.is-loading{border-color:var(--selecto-accent)}.selecto-pagination button.is-loading:before{border:2px solid color-mix(in srgb, var(--selecto-accent) 25%, var(--selecto-border));border-top-color:var(--selecto-accent);content:\"\";vertical-align:-1px;border-radius:50%;width:10px;height:10px;margin-right:6px;animation:.7s linear infinite selecto-page-spin;display:inline-block}@keyframes selecto-page-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.selecto-pagination button.is-loading:before{animation:none}}.selecto-picker-list{grid-auto-rows:max-content;align-content:start}.selecto-picker-group{border:1px solid var(--selecto-border);border-radius:8px;min-width:0;overflow:hidden}.selecto-picker-group>summary{color:var(--selecto-ink);background:color-mix(in srgb, var(--selecto-panel-2) 80%, var(--selecto-border));cursor:pointer;align-items:center;gap:6px;padding:7px 8px;font-size:.74rem;font-weight:700;list-style:none;display:flex}.selecto-picker-group>summary::-webkit-details-marker{display:none}.selecto-picker-group>summary:before{content:\"▸\";transition:transform .12s;display:inline-block}.selecto-picker-group[open]>summary:before{transform:rotate(90deg)}.selecto-picker-group>summary small{color:var(--selecto-muted);margin-left:auto;font-size:.65rem}.selecto-picker-group>summary:focus-visible{outline:2px solid var(--selecto-accent-2);outline-offset:-2px}.selecto-picker-group-items{gap:5px;padding:5px;display:grid}.selecto-pick-tone-0{--selecto-pick-accent:#4c9acc}.selecto-pick-tone-1{--selecto-pick-accent:#d89149}.selecto-pick-tone-2{--selecto-pick-accent:#809c46}.selecto-pick-tone-3{--selecto-pick-accent:#a980c5}.selecto-pick-tone-4{--selecto-pick-accent:#d36d86}.selecto-pick-tone-5{--selecto-pick-accent:#47a99f}.selecto-pick-tone-6{--selecto-pick-accent:#c29042}.selecto-pick-tone-7{--selecto-pick-accent:#6990cb}.selecto-picker-choice.selecto-is-picked,.selecto-picker-set-item.selecto-is-picked,.selecto-filter-card.selecto-is-picked{background:color-mix(in srgb, var(--selecto-panel) 82%, var(--selecto-pick-accent));box-shadow:inset 3px 0 var(--selecto-pick-accent)}.selecto-picker-choice.selecto-is-picked:hover{background:color-mix(in srgb, var(--selecto-panel) 72%, var(--selecto-pick-accent))}.selecto-picker-set-item[draggable=true] .selecto-picker-grip{cursor:grab}.selecto-picker-set-item.is-dragging{border-color:var(--selecto-accent);opacity:.55}.selecto-picker-available-toggle,.selecto-picker-available-close{border:1px solid var(--selecto-border);color:var(--selecto-ink);background:var(--selecto-panel);cursor:pointer;letter-spacing:0;text-transform:none;border-radius:6px;padding:5px 8px;font-size:.68rem;font-weight:800;display:none}.selecto-picker-available-toggle:hover,.selecto-picker-available-close:hover{border-color:var(--selecto-accent)}.selecto-picker-available-toggle:focus-visible,.selecto-picker-available-close:focus-visible{outline:2px solid var(--selecto-accent-2);outline-offset:2px}@media (width<=620px){.selecto-list-picker{display:block}.selecto-list-picker>.selecto-picker-available-pane,.selecto-list-picker>.selecto-picker-splitter,.selecto-list-picker>.selecto-picker-height-handle{display:none}.selecto-list-picker>.selecto-picker-set-pane .selecto-picker-set{min-height:0;max-height:none;overflow:visible}.selecto-picker-available-toggle,.selecto-picker-available-close{display:inline-flex}.selecto-list-picker.is-available-open>.selecto-picker-available-pane{z-index:60;box-sizing:border-box;height:100dvh;padding:max(12px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));background:var(--selecto-panel);border:0;border-radius:0;flex-direction:column;margin:0;display:flex;position:fixed;inset:0;overflow:hidden}.selecto-list-picker.is-available-open>.selecto-picker-available-pane .selecto-picker-list{overscroll-behavior:contain;flex:1;min-height:0;max-height:none;overflow-y:auto}body:has(.selecto-picker-available-pane[role=dialog]){overflow:hidden}}.selecto-chart{gap:10px;padding:18px;display:grid;position:relative}.selecto-chart__canvas{position:relative}.selecto-chart__svg{width:100%;height:auto;display:block;overflow:visible}.selecto-chart-legend{color:var(--selecto-ink);flex-wrap:wrap;gap:6px 16px;margin:0;padding:0;font-size:.78rem;list-style:none;display:flex}.selecto-chart-legend li{align-items:center;gap:6px;display:inline-flex}.selecto-chart-legend__swatch{border-radius:3px;width:12px;height:12px}.selecto-chart-legend__swatch--dot{border-radius:999px;width:10px;height:10px}.selecto-chart-legend__swatch--ring{box-sizing:border-box;background:0 0;border:2.2px solid;border-radius:999px;width:11px;height:11px}.selecto-chart-axis text{fill:var(--selecto-muted);font-size:11px}.selecto-chart-axis--category text.is-drillable{cursor:pointer;-webkit-text-decoration:underline #0000;text-decoration:underline #0000}.selecto-chart-axis--category text.is-drillable:hover,.selecto-chart-axis--category text.is-drillable:focus-visible{fill:var(--selecto-accent);outline:none;text-decoration-color:currentColor}.selecto-chart-grid{stroke:var(--selecto-table-line);stroke-width:1px}.selecto-chart-baseline{stroke:var(--selecto-hover-border);stroke-width:1px}.selecto-chart-line{fill:none;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round}.selecto-chart-area{opacity:.12}.selecto-chart-mark{stroke:var(--selecto-panel);stroke-width:2px;paint-order:stroke}.selecto-chart--bar .selecto-chart-mark,.selecto-chart--horizontal_bar .selecto-chart-mark,.selecto-chart--stacked_bar .selecto-chart-mark,.selecto-chart--dumbbell .selecto-chart-mark--start{stroke-width:0}.selecto-chart--dumbbell .selecto-chart-mark--end{fill:var(--selecto-panel);stroke-width:2.2px;paint-order:fill}.selecto-chart-mark.is-drillable{cursor:pointer}.selecto-chart-mark:hover,.selecto-chart-mark:focus-visible{filter:brightness(1.15);stroke:var(--selecto-ink);stroke-width:2px;outline:none}.selecto-chart-tooltip{z-index:3;border:1px solid var(--selecto-border);min-width:120px;max-width:260px;color:var(--selecto-ink);background:var(--selecto-panel-2);pointer-events:none;border-radius:8px;gap:2px;padding:7px 9px;font-size:.75rem;display:grid;position:absolute;transform:translate(-50%,calc(-100% - 10px));box-shadow:0 8px 20px #00000040}.selecto-chart-tooltip span{align-items:center;gap:6px;display:inline-flex}.selecto-chart-tooltip i{border-radius:2px;width:10px;height:10px}.selecto-chart-hint{color:var(--selecto-muted);margin:0;font-size:.72rem}.selecto-graph-table{margin:0 18px 18px}.selecto-picker-grip{cursor:grab;background:0 0;border:0;border-radius:4px;place-items:center;padding:2px;display:inline-grid}.selecto-picker-grip:focus-visible{outline:2px solid var(--selecto-accent-2);outline-offset:1px}.selecto-picker-grip svg{width:14px;height:14px}.selecto-selection-picker,.selecto-filter-picker{container-type:inline-size}@media (width>=621px){@container (width<=500px){.selecto-list-picker{min-height:350px;display:block;position:relative}.selecto-list-picker>.selecto-picker-set-pane{min-height:350px}.selecto-list-picker>.selecto-picker-available-pane,.selecto-list-picker>.selecto-picker-splitter,.selecto-list-picker>.selecto-picker-height-handle{display:none}.selecto-list-picker.is-available-open>.selecto-picker-available-pane{z-index:2;flex-direction:column;display:flex;position:absolute;inset:0}.selecto-list-picker.is-available-open>.selecto-picker-available-pane .selecto-picker-list{flex:1;min-height:0;max-height:none}.selecto-picker-available-toggle,.selecto-picker-available-close{display:inline-flex}}}.selecto-chart-legend__item{color:inherit;cursor:pointer;font:inherit;background:0 0;border:0;border-radius:6px;align-items:center;gap:6px;padding:2px 6px;display:inline-flex}.selecto-chart-legend__item:hover{background:var(--selecto-control-hover-bg)}.selecto-chart-legend__item:focus-visible{outline:2px solid var(--selecto-accent-2);outline-offset:1px}.selecto-chart-legend__item.is-hidden{color:var(--selecto-muted);text-decoration:line-through}.selecto-chart-legend__item.is-hidden .selecto-chart-legend__swatch{opacity:.3}.selecto-chart-axis__title{font-weight:700}.selecto-series-color{gap:4px;font-size:.72rem;display:grid}.selecto-series-color input[type=color]{border:1px solid var(--selecto-border);background:0 0;width:44px;height:28px;padding:0}.selecto-grid-options{border:1px solid var(--selecto-border);border-radius:10px;gap:8px;margin:0;padding:10px 12px;display:grid}.selecto-grid-options legend{color:var(--selecto-muted);letter-spacing:.08em;text-transform:uppercase;padding:0 4px;font-size:.72rem;font-weight:800}.selecto-saved-query-folder{color:var(--selecto-muted);align-self:center;font-size:.7rem}.selecto-saved-query-scope{align-self:center;font-size:.82rem}.selecto-saved-query-list li.is-loaded{box-shadow:inset 3px 0 var(--selecto-accent)}.selecto-saved-query-confirm{align-items:center;gap:8px;font-size:.78rem;display:flex}.selecto-record-editor__form{gap:14px;display:grid}.selecto-record-editor__section h3,.selecto-record-editor__collection h3,.selecto-record-editor__actions h3{color:var(--selecto-muted);letter-spacing:.08em;text-transform:uppercase;margin:0 0 8px;font-size:.74rem;font-weight:800}.selecto-record-editor__fields{grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;display:grid}.selecto-record-editor__field{gap:4px;font-size:.8rem;display:grid}.selecto-record-editor__field input:not([type=checkbox]),.selecto-record-editor__field select,.selecto-record-editor__field textarea{border:1px solid var(--selecto-border);min-height:34px;color:var(--selecto-ink);background:var(--selecto-control-bg);font:inherit;border-radius:8px;padding:6px 9px}.selecto-record-editor__field.is-readonly output{color:var(--selecto-muted)}.selecto-record-editor__help{color:var(--selecto-hint)}.selecto-record-editor__error{color:var(--selecto-danger);font-weight:700}.selecto-record-editor__result{border-radius:8px;flex-wrap:wrap;align-items:center;gap:10px;padding:8px 12px;display:flex}.selecto-record-editor__result.is-success{border:1px solid var(--selecto-success-border)}.selecto-record-editor__result.is-error{border:1px solid var(--selecto-danger-border);background:var(--selecto-danger-bg)}.selecto-record-editor__footer,.selecto-record-editor__actions>div,.selecto-row-modal__actions{flex-wrap:wrap;gap:8px;display:flex}.selecto-record-editor__footer{justify-content:flex-end}.selecto-row-modal__actions{padding:0 20px 10px}.selecto-record-editor__actions{border-top:1px solid var(--selecto-border);margin-top:16px;padding-top:12px}.selecto-row-retired td{opacity:.55}.selecto-row-retired-notice td,.selecto-row-retired td[colspan]{opacity:1}.selecto-row-retired-badge{border:1px solid var(--selecto-accent);color:var(--selecto-accent);border-radius:999px;margin-right:10px;padding:2px 8px;font-size:.72rem;font-weight:800;display:inline-block}.selecto-row-retired-identity{margin-right:10px;font-weight:700}.selecto-action-select-all{align-items:center;gap:6px;display:inline-flex}.selecto-action-lookup{gap:4px;display:grid;position:relative}.selecto-action-lookup__results{z-index:5;border:1px solid var(--selecto-border);background:var(--selecto-panel);border-radius:8px;max-height:220px;margin:0;padding:4px;list-style:none;position:absolute;top:38px;left:0;right:0;overflow-y:auto}.selecto-action-lookup__results li{cursor:pointer;border-radius:6px;padding:6px 8px;display:grid}.selecto-action-lookup__results li.is-active,.selecto-action-lookup__results li:hover{background:var(--selecto-control-hover-bg)}.selecto-action-lookup__results small,.selecto-action-lookup__hint{color:var(--selecto-hint);font-size:.7rem}.selecto-debug-stats{grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;margin:10px 0;display:grid}.selecto-debug-stat{border:1px solid var(--selecto-border);border-radius:8px;gap:2px;padding:8px;font-size:.72rem;display:grid}.selecto-debug-stat span{color:var(--selecto-muted)}.selecto-debug-params{gap:4px;margin:0;padding-left:0;font-size:.75rem;list-style:none;display:grid}.selecto-debug-params li{gap:8px;display:flex}.selecto-debug-params span,.selecto-debug-no-params{color:var(--selecto-muted)}.selecto-canned-page{width:min(1500px,100% - 32px);color:var(--selecto-ink);background:var(--selecto-canvas);margin:0 auto;padding-bottom:32px}.selecto-canned-header{border-bottom:1px solid var(--selecto-border);padding:28px 0 20px}.selecto-canned-header h1{margin:0;font-size:1.8rem}.selecto-canned-description{color:var(--selecto-muted);margin:6px 0 0}.selecto-canned-workspace{grid-template-columns:clamp(260px,29vw,360px) minmax(0,1fr);align-items:start;gap:20px;margin-top:20px;display:grid}.selecto-canned-controls{border:1px solid var(--selecto-border);background:var(--selecto-panel);border-radius:12px;padding:18px}.selecto-canned-form{gap:16px;display:grid}.selecto-canned-eyebrow{color:var(--selecto-accent);letter-spacing:.1em;text-transform:uppercase;margin:0;font-size:.7rem;font-weight:850}.selecto-canned-field{gap:6px;display:grid}.selecto-canned-field label,.selecto-canned-controls legend{color:var(--selecto-ink);font-size:.85rem;font-weight:700}.selecto-canned-controls fieldset{border:0;border-top:1px solid var(--selecto-border);margin:0;padding:14px 0 0}.selecto-canned-controls input[type=search],.selecto-canned-controls input[type=text],.selecto-canned-controls input[type=number],.selecto-canned-controls input[type=date],.selecto-canned-controls input[type=datetime-local],.selecto-canned-controls select{border:1px solid var(--selecto-border);width:100%;min-height:34px;color:var(--selecto-ink);background:var(--selecto-control-bg);font:inherit;box-sizing:border-box;border-radius:7px;padding:6px 9px}.selecto-canned-facet-search,.selecto-canned-range label{color:var(--selecto-muted);gap:4px;margin:8px 0;font-size:.8rem;display:grid}.selecto-canned-range{grid-template-columns:1fr 1fr;column-gap:10px;display:grid}.selecto-canned-range legend{grid-column:1/-1}.selecto-canned-option{color:var(--selecto-ink);cursor:pointer;align-items:center;gap:8px;margin:8px 0;font-size:.88rem;font-weight:500;display:flex}.selecto-canned-option input[type=checkbox]{width:16px;height:16px;accent-color:var(--selecto-accent)}.selecto-canned-option__count{color:var(--selecto-muted);font-variant-numeric:tabular-nums;margin-left:auto}.selecto-canned-option.is-empty .selecto-canned-option__label{color:var(--selecto-muted)}.selecto-canned-note{color:var(--selecto-hint);margin:6px 0 0;font-size:.8rem}.selecto-canned-note--error{color:var(--selecto-danger)}.selecto-canned-actions{flex-wrap:wrap;gap:8px;display:flex}.selecto-canned-results{border:1px solid var(--selecto-border);background:var(--selecto-panel);border-radius:12px;min-width:0;padding:18px}.selecto-canned-results__meta{flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px 16px;display:flex}.selecto-canned-results__meta h2{margin:0;font-size:1.1rem}.selecto-canned-status{color:var(--selecto-muted);margin:0}.selecto-canned-status strong{color:var(--selecto-ink)}.selecto-canned-chip{border:1px solid var(--selecto-accent);background:var(--selecto-chip-bg);border-radius:999px;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 12px;margin-top:12px;padding:8px 12px;display:flex}.selecto-canned-chip__detail{color:var(--selecto-muted)}.selecto-canned-alert{border-color:var(--selecto-danger-border);color:var(--selecto-danger);background:var(--selecto-danger-bg);margin:12px 0 0}.selecto-canned-alert p,.selecto-canned-alert ul{margin:0}.selecto-canned-pagination{color:var(--selecto-muted);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin:12px 0;display:flex}.selecto-canned-pagination__buttons{flex-wrap:wrap;gap:6px;display:flex}.selecto-canned-pagination button[aria-current=page]{border-color:var(--selecto-brand);color:var(--selecto-on-brand);background:var(--selecto-brand)}.selecto-canned-table-wrap{transition:opacity .12s;overflow-x:auto}.selecto-canned-table-wrap.is-loading{opacity:.6}.selecto-canned-empty{color:var(--selecto-muted);margin:16px 0}.selecto-canned-nested{min-width:240px}.selecto-canned-drilldown{text-align:left}.selecto-canned-record-dialog{border:1px solid var(--selecto-border);width:min(660px,100vw - 24px);height:min(540px,100dvh - 24px);color:var(--selecto-ink);background:var(--selecto-panel);border-radius:14px;flex-direction:column;display:flex;overflow:hidden;box-shadow:0 24px 64px #0006}.selecto-canned-record-dialog__header{border-bottom:1px solid var(--selecto-border);justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;display:flex}.selecto-canned-record-dialog__header h2{margin:0;font-size:1.15rem}.selecto-canned-record-dialog__toolbar{padding:6px 16px;font-size:.82rem}.selecto-canned-record-dialog__toolbar a{color:var(--selecto-accent)}.selecto-canned-record-dialog__frame{background:var(--selecto-panel);border:0;flex:1;width:100%}@media (width<=850px){.selecto-canned-workspace{grid-template-columns:1fr}}.selecto-canned-focus-sentinel{clip:rect(0, 0, 0, 0);width:1px;height:1px;position:absolute;overflow:hidden}.selecto-dashboard{width:min(1500px,100% - 32px);color:var(--selecto-ink);background:var(--selecto-canvas);gap:16px;margin:0 auto;padding:20px 0 32px;display:grid}.selecto-dashboard-header h1{margin:2px 0 0;font-size:1.5rem}.selecto-dashboard-filters{border:1px solid var(--selecto-border);background:var(--selecto-panel);border-radius:14px;gap:12px;padding:15px 18px;display:grid}.selecto-dashboard-filters__heading{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;display:flex}.selecto-dashboard-filters__heading small{color:var(--selecto-muted);letter-spacing:.12em;text-transform:uppercase;font-size:.65rem;font-weight:800}.selecto-dashboard-filters__heading h2{margin:0;font-size:.95rem}.selecto-dashboard-filters__actions{gap:8px;display:flex}.selecto-dashboard-filters__grid{grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),280px));gap:10px;display:grid}.selecto-dashboard-filter{align-content:start;gap:6px;display:grid}.selecto-dashboard-filter__summary{flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:6px;margin:0;font-size:.8rem;display:flex}.selecto-dashboard-filter__value{color:var(--selecto-ink);background:var(--selecto-chip-bg);border-radius:999px;padding:2px 8px;font-weight:700}.selecto-dashboard-filter__summary small{color:var(--selecto-muted)}.selecto-dashboard-tiles{grid-template-columns:repeat(auto-fill, minmax(min(100%, var(--selecto-dashboard-tile-min,420px)), 1fr));gap:14px;display:grid}.selecto-dashboard-tile{border:1px solid var(--selecto-border);background:var(--selecto-panel);border-radius:14px;grid-template-rows:auto 1fr auto;gap:10px;min-width:0;padding:14px 16px;display:grid}.selecto-dashboard-tile__header h2{margin:0;font-size:1rem}.selecto-dashboard-tile__meta{color:var(--selecto-muted);flex-wrap:wrap;align-items:center;gap:6px;margin-top:4px;font-size:.75rem;display:flex}.selecto-dashboard-badge{border:1px solid var(--selecto-accent);color:var(--selecto-accent);background:var(--selecto-badge-bg);border-radius:999px;padding:1px 8px;font-weight:700}.selecto-dashboard-badge__scope{font-weight:500}.selecto-dashboard-tile__body{align-content:start;gap:8px;min-width:0;display:grid}.selecto-dashboard-tile__status{color:var(--selecto-muted);font-variant-numeric:tabular-nums;margin:0;font-size:.8rem}.selecto-dashboard-tile__status:empty{display:none}.selecto-dashboard-tile__error ul{margin:0;padding-left:1.1rem}.selecto-dashboard-tile .selecto-results__header,.selecto-dashboard-tile .selecto-debug{display:none}.selecto-dashboard-tile .selecto-results{box-shadow:none;background:0 0;border:0;margin:0;padding:0}.selecto-dashboard-tile__footer{justify-content:flex-end;display:flex}.selecto-dashboard-tile__link{color:var(--selecto-accent);font-weight:700}.selecto-dashboard-tile__link:focus-visible{outline:2px solid var(--selecto-accent-2);outline-offset:2px}.selecto-builder-scroll,.selecto-builder-panel,.selecto-explorer__sidebar .selecto-panel,.selecto-explorer__sidebar .selecto-control{grid-template-columns:minmax(0,1fr)}.selecto-builder-panel>*,.selecto-explorer__sidebar .selecto-control{min-width:0}.selecto-explorer__sidebar :where(input,select,textarea){box-sizing:border-box;max-width:100%}.selecto-picker-choice small,.selecto-picker-set-label small{text-overflow:ellipsis;white-space:nowrap;display:block;overflow:hidden}.selecto-picker-choice>:first-child{flex:auto;min-width:0}.selecto-picker-choice>:not(:first-child),.selecto-picker-set-item>.selecto-picker-controls{flex:none}.selecto-filter-group,.selecto-filter-group__items{grid-template-columns:minmax(0,1fr);min-width:0}.selecto-filter-group__header{flex-wrap:wrap;min-width:0}.selecto-filter-conjunction,.selecto-filter-group__title{flex:14rem;min-width:0}.selecto-filter-conjunction .selecto-compact-select{width:100%;min-width:0}.selecto-grid-options{background:var(--selecto-subpanel)}.selecto-grid-options>label:not(.selecto-control){color:var(--selecto-ink);cursor:pointer;align-items:center;gap:8px;font-size:.78rem;font-weight:700;display:flex}.selecto-grid-options>label:not(.selecto-control) input{width:16px;height:16px;accent-color:var(--selecto-accent);margin:0}.selecto-picker-choice[aria-disabled=true]{cursor:not-allowed}.selecto-builder-content{display:contents}.selecto-builder-content[hidden],.selecto-builder-panel[hidden]{display:none!important}.selecto-root-mode,.selecto-root-workspace__actions,.selecto-root-run,.selecto-root-pagination,.selecto-root-node__actions{flex-wrap:wrap;align-items:center;gap:.65rem;margin-block:.8rem;display:flex}.selecto-root-workspace__body{grid-template-columns:minmax(19rem,30rem) minmax(0,1fr);gap:1.25rem;display:grid}.selecto-root-workspace fieldset{border:1px solid var(--selecto-border);border-radius:.6rem;margin-block:.8rem;padding:.75rem}.selecto-root-workspace__body main{min-width:0}.selecto-root-node .selecto-root-node{margin-inline-start:.75rem}.selecto-root-selection>label{margin-block:.3rem;display:block}.selecto-root-state textarea{resize:vertical;width:100%;min-height:12rem;color:var(--selecto-ink);background:var(--selecto-control-bg);border:1px solid var(--selecto-border);border-radius:.5rem;padding:.75rem;font-family:ui-monospace,monospace}@media (width<=900px){.selecto-root-workspace__body{grid-template-columns:minmax(0,1fr)}}.selecto-empty__content{justify-items:center;gap:12px;display:grid}.selecto-empty__content p{margin:0}.selecto-empty__actions{flex-wrap:wrap;justify-content:center;gap:8px;display:flex}:is(.selecto-explorer,.selecto-action-dialog,.selecto-row-modal,.selecto-canned-page,.selecto-dashboard) select:not([multiple]){box-sizing:border-box;background-color:var(--selecto-control-bg);height:34px;min-height:34px;padding:5px 10px;line-height:1.3}.selecto-explorer__domain-control select:not([multiple]){height:32px;min-height:32px;padding:4px 10px}"];
function nA() {
	if (typeof document > "u") return {};
	let e = document.querySelector("meta[name=\"csrf-token\"]")?.content;
	return e ? { "X-CSRF-Token": e } : {};
}
function rA(e) {
	if (e == null || e === "") return;
	let t = typeof e == "number" ? e : Number(e);
	return Number.isInteger(t) && t > 0 ? t : void 0;
}
function iA(e) {
	if (e == null || e === "") return;
	if (Array.isArray(e)) return e.filter((e) => typeof e == "string" && e.length > 0);
	let t = e.split(",").map((e) => e.trim()).filter(Boolean);
	return t.length > 0 ? t : void 0;
}
function aA(e, t, n, r) {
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
function oA(e, t, n) {
	e && e.dispatchEvent(new CustomEvent(t, {
		detail: n,
		bubbles: !0,
		composed: !0
	}));
}
function sA(e, t) {
	let n = Bo(), r = /* @__PURE__ */ F(e.adapter ?? null), i = /* @__PURE__ */ F(null), a = /* @__PURE__ */ F(!e.adapter), o = 0;
	async function s() {
		let s = ++o;
		if (e.adapter) {
			r.value = e.adapter, i.value = null, a.value = !1, oA(n, "selecto-ready", { mode: "adapter" });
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
			} : await eA({ injected: i });
			if (s !== o) return;
			if (!c.baseUrl && !c.canonicalBaseUrl) throw Error("Missing 'base-url' attribute or SELECTO_SPA_CONFIG.");
			let l = () => typeof e.headers == "function" ? e.headers() : e.headers && typeof e.headers == "object" ? e.headers : nA(), u = await pb({
				...c,
				baseUrl: c.baseUrl ?? c.canonicalBaseUrl,
				headers: l,
				supersede: t.supersede,
				locale: e.locale || void 0,
				...e.wsUrl ? { wsUrl: e.wsUrl } : {}
			});
			if (s !== o) return;
			r.value = u, a.value = !1, oA(n, "selecto-ready", { baseUrl: c.baseUrl ?? c.canonicalBaseUrl });
		} catch (e) {
			if (s !== o) return;
			let t = e instanceof Error ? e.message : String(e);
			i.value = t, r.value = null, a.value = !1, oA(n, "selecto-error", {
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
var cA = {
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
function lA(e, t) {
	if (e != null && e !== "") {
		if (typeof e == "string") try {
			return JSON.parse(e);
		} catch {
			throw TypeError(`Invalid Selecto ${t} JSON.`);
		}
		return e;
	}
}
var uA = /* @__PURE__ */ Lo({
	styles: tA,
	props: {
		...cA,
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
		},
		builder: {
			type: String,
			default: "collapsed"
		},
		autoRun: {
			type: [Boolean, String],
			default: !1
		}
	},
	setup(e) {
		let t = /* @__PURE__ */ F(null);
		mc(K(() => t.value ?? "body"));
		let { host: n, resolvedAdapter: r, connectionError: i, connecting: a } = sA(e, { supersede: "domain" }), o = K(() => aA(e.theme, e.primary, e.secondary, e.onPrimary)), s = K(() => rA(e.pageSize)), c = K(() => lA(e.initialState, "initial-state")), l = K(() => lA(e.headerLinks, "header-links")), u = K(() => e.builder === "drawer" || e.builder === "pinned" || e.builder === "collapsed" ? e.builder : "collapsed"), d = K(() => e.autoRun === !0 || e.autoRun === "" || e.autoRun === "true");
		return () => Ka("div", {
			class: "selecto-wc-root",
			part: "root"
		}, [
			Ka("slot", { name: "header" }),
			i.value ? Ka("div", {
				class: "selecto-alert",
				role: "alert"
			}, `Selecto host unavailable: ${i.value}`) : a.value || !r.value ? Ka("p", {
				class: "selecto-note",
				role: "status"
			}, "Connecting to Selecto…") : Ka(Zk, {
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
				initialBuilder: u.value,
				autoRun: d.value,
				onTitlechange: (e) => oA(n, "selecto-title-change", { title: e })
			}),
			Ka("slot"),
			Ka("div", {
				ref: t,
				class: "selecto-modal-host"
			})
		]);
	}
}), dA = /* @__PURE__ */ Lo({
	styles: tA,
	props: {
		...cA,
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
		mc(K(() => t.value ?? "body"));
		let { resolvedAdapter: n, connectionError: r, connecting: i } = sA(e, { supersede: !1 }), a = K(() => aA(e.theme, e.primary, e.secondary, e.onPrimary)), o = K(() => rA(e.rowLimit)), s = K(() => rA(e.graphLimit)), c = K(() => iA(e.savedViewIds));
		return () => Ka("div", {
			class: "selecto-wc-root",
			part: "root"
		}, [
			Ka("slot", { name: "header" }),
			r.value ? Ka("div", {
				class: "selecto-alert",
				role: "alert"
			}, `Selecto host unavailable: ${r.value}`) : e.domain ? i.value || !n.value ? Ka("p", {
				class: "selecto-note",
				role: "status"
			}, "Connecting to Selecto…") : Ka(cy, {
				adapter: n.value,
				domainId: e.domain,
				savedViewIds: c.value,
				explorerHref: e.explorerHref,
				theme: a.value,
				title: e.heading || "Dashboard",
				rowLimit: o.value,
				graphLimit: s.value
			}) : Ka("div", {
				class: "selecto-alert",
				role: "alert"
			}, "Missing 'domain' attribute on <selecto-dashboard>."),
			Ka("slot"),
			Ka("div", {
				ref: t,
				class: "selecto-modal-host"
			})
		]);
	}
}), fA = /* @__PURE__ */ Lo({
	styles: tA,
	props: {
		...cA,
		pageId: {
			type: String,
			default: ""
		}
	},
	setup(e) {
		let t = /* @__PURE__ */ F(null);
		mc(K(() => t.value ?? "body"));
		let { resolvedAdapter: n, connectionError: r, connecting: i } = sA(e, { supersede: "domain" }), a = K(() => aA(e.theme, e.primary, e.secondary, e.onPrimary));
		return () => Ka("div", {
			class: "selecto-wc-root",
			part: "root"
		}, [
			Ka("slot", { name: "header" }),
			r.value ? Ka("div", {
				class: "selecto-alert",
				role: "alert"
			}, `Selecto host unavailable: ${r.value}`) : e.pageId ? i.value || !n.value ? Ka("p", {
				class: "selecto-note",
				role: "status"
			}, "Connecting to Selecto…") : Ka(Sl, {
				adapter: n.value,
				pageId: e.pageId,
				theme: a.value,
				title: e.heading
			}) : Ka("div", {
				class: "selecto-alert",
				role: "alert"
			}, "Missing 'page-id' attribute on <selecto-canned-page>."),
			Ka("slot"),
			Ka("div", {
				ref: t,
				class: "selecto-modal-host"
			})
		]);
	}
});
function pA(e = {}) {
	if (typeof customElements > "u") return;
	let t = e.prefix ?? "selecto", n = [
		[`${t}-explorer`, uA],
		[`${t}-dashboard`, dA],
		[`${t}-canned-page`, fA]
	];
	for (let [e, t] of n) customElements.get(e) || customElements.define(e, t);
}
//#endregion
//#region src/elements-standalone.ts
pA();
var mA = {
	registerElements: pA,
	registerCell: dh,
	unregisterCell: fh,
	registerFilter: ph,
	unregisterFilter: mh,
	clearRenderers: _h,
	SelectoExplorerElement: uA,
	SelectoDashboardElement: dA,
	SelectoCannedPageElement: fA
};
typeof window < "u" && (window.SelectoElements = mA);
//#endregion
export { fA as SelectoCannedPageElement, dA as SelectoDashboardElement, uA as SelectoExplorerElement, jy as assertSelectoDomainDescriptor, My as assertSelectoQueryResponse, _h as clearSelectoCustomRenderers, mA as default, dh as registerSelectoCellRenderer, pA as registerSelectoElements, ph as registerSelectoFilterRenderer, fh as unregisterSelectoCellRenderer, mh as unregisterSelectoFilterRenderer };
