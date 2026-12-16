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
}, ie = /-\w/g, E = re((e) => e.replace(ie, (e) => e.slice(1).toUpperCase())), ae = /\B([A-Z])/g, D = re((e) => e.replace(ae, "-$1").toLowerCase()), O = re((e) => e.charAt(0).toUpperCase() + e.slice(1)), k = re((e) => e ? `on${O(e)}` : ""), oe = (e, t) => !Object.is(e, t), A = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, se = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ce = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, le = (e) => {
	let t = y(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, ue, de = () => ue ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function fe(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = y(r) ? ge(r) : fe(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (y(e) || x(e)) return e;
}
var pe = /;(?![^(]*\))/g, me = /:([^]+)/, he = /\/\*[^]*?\*\//g;
function ge(e) {
	let t = {};
	return e.replace(he, "").split(pe).forEach((e) => {
		if (e) {
			let n = e.split(me);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function j(e) {
	let t = "";
	if (y(e)) t = e;
	else if (p(e)) for (let n = 0; n < e.length; n++) {
		let r = j(e[n]);
		r && (t += r + " ");
	}
	else if (x(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var _e = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", ve = /* @__PURE__ */ n(_e);
_e + "";
function ye(e) {
	return !!e || e === "";
}
function be(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = xe(e[r], t[r]);
	return n;
}
function xe(e, t) {
	if (e === t) return !0;
	let n = g(e), r = g(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = b(e), r = b(t), n || r) return e === t;
	if (n = p(e), r = p(t), n || r) return n && r ? be(e, t) : !1;
	if (n = x(e), r = x(t), n || r) {
		if (!n || !r || Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !xe(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
function Se(e, t) {
	return e.findIndex((e) => xe(e, t));
}
var Ce = (e) => !!(e && e.__v_isRef === !0), M = (e) => y(e) ? e : e == null ? "" : p(e) || x(e) && (e.toString === C || !v(e.toString)) ? Ce(e) ? M(e.value) : JSON.stringify(e, we, 2) : String(e), we = (e, t) => Ce(t) ? we(e, t.value) : m(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Te(t, r) + " =>"] = n, e), {}) } : h(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Te(e)) } : b(t) ? Te(t) : x(t) && !p(t) && !te(t) ? String(t) : t, Te = (e, t = "") => b(e) ? `Symbol(${e.description ?? t})` : e, N, Ee = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.__v_skip = !0, this.parent = N, !e && N && (this.index = (N.scopes || (N.scopes = [])).push(this) - 1);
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
			let t = N;
			try {
				return N = this, e();
			} finally {
				N = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = N, N = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (N === this) N = this.prevScope;
			else {
				let e = N;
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
function P() {
	return N;
}
function De(e, t = !1) {
	N && N.cleanups.push(e);
}
var Oe, ke = /* @__PURE__ */ new WeakSet(), Ae = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, N && N.active && N.effects.push(this);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, ke.has(this) && (ke.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ne(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Ke(this), Ie(this);
		let e = Oe, t = He;
		Oe = this, He = !0;
		try {
			return this.fn();
		} finally {
			Le(this), Oe = e, He = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Be(e);
			this.deps = this.depsTail = void 0, Ke(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? ke.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Re(this) && this.run();
	}
	get dirty() {
		return Re(this);
	}
}, je = 0, F, Me;
function Ne(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = Me, Me = e;
		return;
	}
	e.next = F, F = e;
}
function Pe() {
	je++;
}
function Fe() {
	if (--je > 0) return;
	if (Me) {
		let e = Me;
		for (Me = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; F;) {
		let t = F;
		for (F = void 0; t;) {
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
function Ie(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Le(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Be(r), Ve(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Re(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (ze(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function ze(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === qe) || (e.globalVersion = qe, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Re(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = Oe, r = He;
	Oe = e, He = !0;
	try {
		Ie(e);
		let n = e.fn(e._value);
		(t.version === 0 || oe(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		Oe = n, He = r, Le(e), e.flags &= -3;
	}
}
function Be(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Be(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ve(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var He = !0, Ue = [];
function We() {
	Ue.push(He), He = !1;
}
function Ge() {
	let e = Ue.pop();
	He = e === void 0 || e;
}
function Ke(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = Oe;
		Oe = void 0;
		try {
			t();
		} finally {
			Oe = e;
		}
	}
}
var qe = 0, Je = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Ye = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!Oe || !He || Oe === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== Oe) t = this.activeLink = new Je(Oe, this), Oe.deps ? (t.prevDep = Oe.depsTail, Oe.depsTail.nextDep = t, Oe.depsTail = t) : Oe.deps = Oe.depsTail = t, Xe(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = Oe.depsTail, t.nextDep = void 0, Oe.depsTail.nextDep = t, Oe.depsTail = t, Oe.deps === t && (Oe.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, qe++, this.notify(e);
	}
	notify(e) {
		Pe();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Fe();
		}
	}
};
function Xe(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Xe(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Ze = /* @__PURE__ */ new WeakMap(), Qe = /* @__PURE__ */ Symbol(""), $e = /* @__PURE__ */ Symbol(""), et = /* @__PURE__ */ Symbol("");
function tt(e, t, n) {
	if (He && Oe) {
		let t = Ze.get(e);
		t || Ze.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Ye()), r.map = t, r.key = n), r.track();
	}
}
function nt(e, t, n, r, i, a) {
	let o = Ze.get(e);
	if (!o) {
		qe++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Pe(), t === "clear") o.forEach(s);
	else {
		let i = p(e), a = i && T(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === et || !b(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(et)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Qe)), m(e) && s(o.get($e)));
				break;
			case "delete":
				i || (s(o.get(Qe)), m(e) && s(o.get($e)));
				break;
			case "set": m(e) && s(o.get(Qe));
		}
	}
	Fe();
}
function rt(e) {
	let t = /* @__PURE__ */ Gt(e);
	return t === e ? t : (tt(t, "iterate", et), /* @__PURE__ */ Ut(e) ? t : t.map(qt));
}
function it(e) {
	return tt(e = /* @__PURE__ */ Gt(e), "iterate", et), e;
}
function at(e, t) {
	return /* @__PURE__ */ Ht(e) ? Jt(/* @__PURE__ */ Vt(e) ? qt(t) : t) : qt(t);
}
var ot = {
	__proto__: null,
	[Symbol.iterator]() {
		return st(this, Symbol.iterator, (e) => at(this, e));
	},
	concat(...e) {
		return rt(this).concat(...e.map((e) => p(e) ? rt(e) : e));
	},
	entries() {
		return st(this, "entries", (e) => (e[1] = at(this, e[1]), e));
	},
	every(e, t) {
		return lt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return lt(this, "filter", e, t, (e) => e.map((e) => at(this, e)), arguments);
	},
	find(e, t) {
		return lt(this, "find", e, t, (e) => at(this, e), arguments);
	},
	findIndex(e, t) {
		return lt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return lt(this, "findLast", e, t, (e) => at(this, e), arguments);
	},
	findLastIndex(e, t) {
		return lt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return lt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return dt(this, "includes", e);
	},
	indexOf(...e) {
		return dt(this, "indexOf", e);
	},
	join(e) {
		return rt(this).join(e);
	},
	lastIndexOf(...e) {
		return dt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return lt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return ft(this, "pop");
	},
	push(...e) {
		return ft(this, "push", e);
	},
	reduce(e, ...t) {
		return ut(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return ut(this, "reduceRight", e, t);
	},
	shift() {
		return ft(this, "shift");
	},
	some(e, t) {
		return lt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return ft(this, "splice", e);
	},
	toReversed() {
		return rt(this).toReversed();
	},
	toSorted(e) {
		return rt(this).toSorted(e);
	},
	toSpliced(...e) {
		return rt(this).toSpliced(...e);
	},
	unshift(...e) {
		return ft(this, "unshift", e);
	},
	values() {
		return st(this, "values", (e) => at(this, e));
	}
};
function st(e, t, n) {
	let r = it(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ Ut(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var ct = Array.prototype;
function lt(e, t, n, r, i, a) {
	let o = it(e), s = o !== e && !/* @__PURE__ */ Ut(e), c = o[t];
	if (c !== ct[t]) {
		let t = c.apply(e, a);
		return s ? qt(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, at(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function ut(e, t, n, r) {
	let i = it(e), a = i !== e && !/* @__PURE__ */ Ut(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = at(e, t)), n.call(this, t, at(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? at(e, c) : c;
}
function dt(e, t, n) {
	let r = /* @__PURE__ */ Gt(e);
	tt(r, "iterate", et);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Wt(n[0]) ? (n[0] = /* @__PURE__ */ Gt(n[0]), r[t](...n)) : i;
}
function ft(e, t, n = []) {
	We(), Pe();
	let r = (/* @__PURE__ */ Gt(e))[t].apply(e, n);
	return Fe(), Ge(), r;
}
var pt = /* @__PURE__ */ n("__proto__,__v_isRef,__isVue"), mt = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(b));
function ht(e) {
	b(e) || (e = String(e));
	let t = /* @__PURE__ */ Gt(this);
	return tt(t, "has", e), t.hasOwnProperty(e);
}
var gt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Pt : Nt : i ? Mt : jt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = p(e);
		if (!r) {
			let e;
			if (a && (e = ot[t])) return e;
			if (t === "hasOwnProperty") return ht;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ Yt(e) ? e : n);
		if ((b(t) ? mt.has(t) : pt(t)) || (r || tt(e, "get", t), i)) return o;
		if (/* @__PURE__ */ Yt(o)) {
			let e = a && T(t) ? o : o.value;
			return r && x(e) ? /* @__PURE__ */ zt(e) : e;
		}
		return x(o) ? r ? /* @__PURE__ */ zt(o) : /* @__PURE__ */ Lt(o) : o;
	}
}, _t = class extends gt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = p(e) && T(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Ht(i);
			if (!/* @__PURE__ */ Ut(n) && !/* @__PURE__ */ Ht(n) && (i = /* @__PURE__ */ Gt(i), n = /* @__PURE__ */ Gt(n)), !a && /* @__PURE__ */ Yt(i) && !/* @__PURE__ */ Yt(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : f(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ Yt(e) ? e : r);
		return e === /* @__PURE__ */ Gt(r) && (o ? oe(n, i) && nt(e, "set", t, n, i) : nt(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = f(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && nt(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!b(t) || !mt.has(t)) && tt(e, "has", t), n;
	}
	ownKeys(e) {
		return tt(e, "iterate", p(e) ? "length" : Qe), Reflect.ownKeys(e);
	}
}, vt = class extends gt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, yt = /* @__PURE__ */ new _t(), bt = /* @__PURE__ */ new vt(), xt = /* @__PURE__ */ new _t(!0), St = (e) => e, Ct = (e) => Reflect.getPrototypeOf(e);
function wt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ Gt(i), o = m(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, u = i[e](...r), d = n ? St : t ? Jt : qt;
		return !t && tt(a, "iterate", c ? $e : Qe), l(Object.create(u), { next() {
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
function Tt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Et(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ Gt(r), a = /* @__PURE__ */ Gt(n);
			e || (oe(n, a) && tt(i, "get", n), tt(i, "get", a));
			let { has: o } = Ct(i), s = t ? St : e ? Jt : qt;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && tt(/* @__PURE__ */ Gt(t), "iterate", Qe), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ Gt(n), i = /* @__PURE__ */ Gt(t);
			return e || (oe(t, i) && tt(r, "has", t), tt(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ Gt(a), s = t ? St : e ? Jt : qt;
			return !e && tt(o, "iterate", Qe), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return l(n, e ? {
		add: Tt("add"),
		set: Tt("set"),
		delete: Tt("delete"),
		clear: Tt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ Gt(this), r = Ct(n), i = /* @__PURE__ */ Gt(e), a = !t && !/* @__PURE__ */ Ut(e) && !/* @__PURE__ */ Ht(e) ? i : e;
			return r.has.call(n, a) || oe(e, a) && r.has.call(n, e) || oe(i, a) && r.has.call(n, i) || (n.add(a), nt(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ Ut(n) && !/* @__PURE__ */ Ht(n) && (n = /* @__PURE__ */ Gt(n));
			let r = /* @__PURE__ */ Gt(this), { has: i, get: a } = Ct(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ Gt(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? oe(n, s) && nt(r, "set", e, n, s) : nt(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ Gt(this), { has: n, get: r } = Ct(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ Gt(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && nt(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ Gt(this), t = e.size !== 0, n = e.clear();
			return t && nt(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = wt(r, e, t);
	}), n;
}
function Dt(e, t) {
	let n = Et(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(f(n, r) && r in t ? n : t, r, i);
}
var Ot = { get: /* @__PURE__ */ Dt(!1, !1) }, kt = { get: /* @__PURE__ */ Dt(!1, !0) }, At = { get: /* @__PURE__ */ Dt(!0, !1) }, jt = /* @__PURE__ */ new WeakMap(), Mt = /* @__PURE__ */ new WeakMap(), Nt = /* @__PURE__ */ new WeakMap(), Pt = /* @__PURE__ */ new WeakMap();
function Ft(e) {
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
function It(e) {
	return e.__v_skip || !Object.isExtensible(e) ? 0 : Ft(ee(e));
}
// @__NO_SIDE_EFFECTS__
function Lt(e) {
	return /* @__PURE__ */ Ht(e) ? e : Bt(e, !1, yt, Ot, jt);
}
// @__NO_SIDE_EFFECTS__
function Rt(e) {
	return Bt(e, !1, xt, kt, Mt);
}
// @__NO_SIDE_EFFECTS__
function zt(e) {
	return Bt(e, !0, bt, At, Nt);
}
function Bt(e, t, n, r, i) {
	if (!x(e) || e.__v_raw && !(t && e.__v_isReactive)) return e;
	let a = It(e);
	if (a === 0) return e;
	let o = i.get(e);
	if (o) return o;
	let s = new Proxy(e, a === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Vt(e) {
	return /* @__PURE__ */ Ht(e) ? /* @__PURE__ */ Vt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Ut(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Wt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ Gt(t) : e;
}
function Kt(e) {
	return !f(e, "__v_skip") && Object.isExtensible(e) && se(e, "__v_skip", !0), e;
}
var qt = (e) => x(e) ? /* @__PURE__ */ Lt(e) : e, Jt = (e) => x(e) ? /* @__PURE__ */ zt(e) : e;
// @__NO_SIDE_EFFECTS__
function Yt(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function I(e) {
	return Zt(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Xt(e) {
	return Zt(e, !0);
}
function Zt(e, t) {
	return /* @__PURE__ */ Yt(e) ? e : new Qt(e, t);
}
var Qt = class {
	constructor(e, t) {
		this.dep = new Ye(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ Gt(e), this._value = t ? e : qt(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Ut(e) || /* @__PURE__ */ Ht(e);
		e = n ? e : /* @__PURE__ */ Gt(e), oe(e, t) && (this._rawValue = e, this._value = n ? e : qt(e), this.dep.trigger());
	}
};
function L(e) {
	return /* @__PURE__ */ Yt(e) ? e.value : e;
}
var $t = {
	get: (e, t, n) => t === "__v_raw" ? e : L(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ Yt(i) && !/* @__PURE__ */ Yt(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function en(e) {
	return /* @__PURE__ */ Vt(e) ? e : new Proxy(e, $t);
}
var tn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Ye(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = qe - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && Oe !== this) return Ne(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return ze(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function nn(e, t, n = !1) {
	let r, i;
	return v(e) ? r = e : (r = e.get, i = e.set), new tn(r, i, n);
}
var rn = {}, an = /* @__PURE__ */ new WeakMap(), on = void 0;
function sn(e, t = !1, n = on) {
	if (n) {
		let t = an.get(n);
		t || an.set(n, t = []), t.push(e);
	}
}
function cn(e, t, n = r) {
	let { immediate: i, deep: o, once: s, scheduler: c, augmentJob: l, call: d } = n, f = (e) => o ? e : /* @__PURE__ */ Ut(e) || o === !1 || o === 0 ? ln(e, 1) : ln(e), m, h, g, _, y = !1, b = !1;
	if (/* @__PURE__ */ Yt(e) ? (h = () => e.value, y = /* @__PURE__ */ Ut(e)) : /* @__PURE__ */ Vt(e) ? (h = () => f(e), y = !0) : p(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Vt(e) || /* @__PURE__ */ Ut(e)), h = () => e.map((e) => {
		if (/* @__PURE__ */ Yt(e)) return e.value;
		if (/* @__PURE__ */ Vt(e)) return f(e);
		if (v(e)) return d ? d(e, 2) : e();
	})) : h = v(e) ? t ? d ? () => d(e, 2) : e : () => {
		if (g) {
			We();
			try {
				g();
			} finally {
				Ge();
			}
		}
		let t = on;
		on = m;
		try {
			return d ? d(e, 3, [_]) : e(_);
		} finally {
			on = t;
		}
	} : a, t && o) {
		let e = h, t = o === !0 ? Infinity : o;
		h = () => ln(e(), t);
	}
	let x = P(), S = () => {
		m.stop(), x && x.active && u(x.effects, m);
	};
	if (s && t) {
		let e = t;
		t = (...t) => {
			e(...t), S();
		};
	}
	let C = b ? Array(e.length).fill(rn) : rn, w = (e) => {
		if (!(!(m.flags & 1) || !m.dirty && !e)) {
			if (t) {
				let e = m.run();
				if (o || y || (b ? e.some((e, t) => oe(e, C[t])) : oe(e, C))) {
					g && g();
					let n = on;
					on = m;
					try {
						let n = [
							e,
							C === rn ? void 0 : b && C[0] === rn ? [] : C,
							_
						];
						C = e, d ? d(t, 3, n) : t(...n);
					} finally {
						on = n;
					}
				}
			} else m.run();
		}
	};
	return l && l(w), m = new Ae(h), m.scheduler = c ? () => c(w, !1) : w, _ = (e) => sn(e, !1, m), g = m.onStop = () => {
		let e = an.get(m);
		if (e) {
			if (d) d(e, 4);
			else for (let t of e) t();
			an.delete(m);
		}
	}, t ? i ? w(!0) : C = m.run() : c ? c(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function ln(e, t = Infinity, n) {
	if (t <= 0 || !x(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ Yt(e)) ln(e.value, t, n);
	else if (p(e)) for (let r = 0; r < e.length; r++) ln(e[r], t, n);
	else if (h(e) || m(e)) e.forEach((e) => {
		ln(e, t, n);
	});
	else if (te(e)) {
		for (let r in e) ln(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && ln(e[r], t, n);
	}
	return e;
}
//#endregion
//#region node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function un(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		fn(e, t, n);
	}
}
function dn(e, t, n, r) {
	if (v(e)) {
		let i = un(e, t, n, r);
		return i && S(i) && i.catch((e) => {
			fn(e, t, n);
		}), i;
	}
	if (p(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(dn(e[a], t, n, r));
		return i;
	}
}
function fn(e, t, n, i = !0) {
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
			We(), un(o, null, 10, [
				e,
				i,
				a
			]), Ge();
			return;
		}
	}
	pn(e, n, a, i, s);
}
function pn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var mn = [], hn = -1, gn = [], _n = null, vn = 0, yn = /* @__PURE__ */ Promise.resolve(), bn = null;
function xn(e) {
	let t = bn || yn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Sn(e) {
	let t = hn + 1, n = mn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = mn[r], a = On(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Cn(e) {
	if (!(e.flags & 1)) {
		let t = On(e), n = mn[mn.length - 1];
		!n || !(e.flags & 2) && t >= On(n) ? mn.push(e) : mn.splice(Sn(t), 0, e), e.flags |= 1, wn();
	}
}
function wn() {
	bn ||= yn.then(kn);
}
function Tn(e) {
	p(e) ? gn.push(...e) : _n && e.id === -1 ? _n.splice(vn + 1, 0, e) : e.flags & 1 || (gn.push(e), e.flags |= 1), wn();
}
function En(e, t, n = hn + 1) {
	for (; n < mn.length; n++) {
		let t = mn[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			mn.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function Dn(e) {
	if (gn.length) {
		let e = [...new Set(gn)].sort((e, t) => On(e) - On(t));
		if (gn.length = 0, _n) {
			_n.push(...e);
			return;
		}
		for (_n = e, vn = 0; vn < _n.length; vn++) {
			let e = _n[vn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		_n = null, vn = 0;
	}
}
var On = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function kn(e) {
	try {
		for (hn = 0; hn < mn.length; hn++) {
			let e = mn[hn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), un(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; hn < mn.length; hn++) {
			let e = mn[hn];
			e && (e.flags &= -2);
		}
		hn = -1, mn.length = 0, Dn(e), bn = null, (mn.length || gn.length) && kn(e);
	}
}
var An = null, jn = null;
function Mn(e) {
	let t = An;
	return An = e, jn = e && e.type.__scopeId || null, t;
}
function Nn(e, t = An, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && ua(-1);
		let i = Mn(t), a;
		try {
			a = e(...n);
		} finally {
			Mn(i), r._d && ua(1);
		}
		return a;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Pn(e, t) {
	if (An === null) return e;
	let n = Va(An), i = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [a, o, s, c = r] = t[e];
		a && (v(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && ln(o), i.push({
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
function Fn(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (We(), dn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Ge());
	}
}
function In(e, t) {
	if (Da) {
		let n = Da.provides, r = Da.parent && Da.parent.provides;
		r === n && (n = Da.provides = Object.create(r)), n[e] = t;
	}
}
function Ln(e, t, n = !1) {
	let r = Oa();
	if (r || pi) {
		let i = pi ? pi._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && v(t) ? t.call(r && r.proxy) : t;
	}
}
var Rn = /* @__PURE__ */ Symbol.for("v-scx"), zn = () => Ln(Rn);
function Bn(e, t) {
	return Hn(e, null, t);
}
function Vn(e, t, n) {
	return Hn(e, t, n);
}
function Hn(e, t, n = r) {
	let { immediate: i, deep: o, flush: s, once: c } = n, u = l({}, n), d = t && i || !t && s !== "post", f;
	if (Pa) {
		if (s === "sync") {
			let e = zn();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = a, e.resume = a, e.pause = a, e;
		}
	}
	let p = Da;
	u.call = (e, t, n) => dn(e, p, t, n);
	let m = !1;
	s === "post" ? u.scheduler = (e) => {
		Wi(e, p && p.suspense);
	} : s !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : Cn(e);
	}), u.augmentJob = (e) => {
		t && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = cn(e, t, u);
	return Pa && (f ? f.push(h) : d && h()), h;
}
function Un(e, t, n) {
	let r = this.proxy, i = y(e) ? e.includes(".") ? Wn(r, e) : () => r[e] : e.bind(r, r), a;
	v(t) ? a = t : (a = t.handler, n = t);
	let o = ja(this), s = Hn(i, a.bind(r), n);
	return o(), s;
}
function Wn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Gn = /* @__PURE__ */ new WeakMap(), Kn = /* @__PURE__ */ Symbol("_vte"), qn = (e) => e.__isTeleport, Jn = (e) => e && (e.disabled || e.disabled === ""), Yn = (e) => e && (e.defer || e.defer === ""), Xn = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Zn = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Qn = (e, t) => {
	let n = e && e.to;
	return y(n) ? t ? t(n) : null : n;
}, $n = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g, parentNode: _ } } = l, v = Jn(t.props), { dynamicChildren: y } = t, b = (e, t, n) => {
			e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
		}, x = (e = t) => {
			let n = Jn(e.props), r = e.target = Qn(e.props, m), a = ir(r, e, h, p);
			r && (o !== "svg" && Xn(r) ? o = "svg" : o !== "mathml" && Zn(r) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r), n || (b(e, r, a), rr(e, !1)));
		}, S = (e) => {
			let t = () => {
				if (Gn.get(e) === t) {
					if (Gn.delete(e), Jn(e.props)) {
						let t = _(e.el) || n;
						b(e, t, e.anchor), rr(e, !0);
					}
					x(e);
				}
			};
			Gn.set(e, t), Wi(t, a);
		};
		if (e == null) {
			let e = t.el = h(""), i = t.anchor = h("");
			if (p(e, n, r), p(i, n, r), Yn(t.props) || a && a.pendingBranch) {
				S(t);
				return;
			}
			v && (b(t, n, i), rr(t, !0)), x();
		} else {
			t.el = e.el;
			let r = t.anchor = e.anchor, u = Gn.get(e);
			if (u) {
				u.flags |= 8, Gn.delete(e), S(t);
				return;
			}
			t.targetStart = e.targetStart;
			let p = t.target = e.target, h = t.targetAnchor = e.targetAnchor, g = Jn(e.props), _ = g ? n : p, b = g ? r : h;
			if (o === "svg" || Xn(p) ? o = "svg" : (o === "mathml" || Zn(p)) && (o = "mathml"), y ? (f(e.dynamicChildren, y, _, i, a, o, s), Xi(e, t, !0)) : c || d(e, t, _, b, i, a, o, s, !1), v) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : er(t, n, r, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = t.target = Qn(t.props, m);
				e && er(t, e, null, l, 0);
			} else g && er(t, p, h, l, 1);
			rr(t, v);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e, p = a || !Jn(f), m = Gn.get(e);
		if (m && (m.flags |= 8, Gn.delete(e), p = !1), d && (i(l), i(u)), a && i(c), o & 16) for (let e = 0; e < s.length; e++) {
			let i = s[e];
			r(i, t, n, p, !!i.dynamicChildren);
		}
	},
	move: er,
	hydrate: tr
};
function er(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && r(e.targetAnchor, t, n);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), !Gn.has(e) && (!d || Jn(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function tr(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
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
	let m = t.target = Qn(t.props, c), h = Jn(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (p(e, t), f(m, c), t.targetAnchor || ir(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || ir(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), rr(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var nr = $n;
function rr(e, t) {
	let n = e.ctx;
	if (n && n.ut) {
		let r, i;
		for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i;) r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
		n.ut();
	}
}
function ir(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[Kn] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var ar = /* @__PURE__ */ Symbol("_leaveCb");
function or(e, t) {
	e.shapeFlag & 6 && e.component ? (e.transition = t, or(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function sr(e, t) {
	return v(e) ? /* @__PURE__ */ l({ name: e.name }, t, { setup: e }) : e;
}
function cr() {
	let e = Oa();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function lr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function ur(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var dr = /* @__PURE__ */ new WeakMap();
function fr(e, t, n, i, a = !1) {
	if (p(e)) {
		e.forEach((e, r) => fr(e, t && (p(t) ? t[r] : t), n, i, a));
		return;
	}
	if (mr(i) && !a) {
		i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && fr(e, t, n, i.component.subTree);
		return;
	}
	let s = i.shapeFlag & 4 ? Va(i.component) : i.el, c = a ? null : s, { i: l, r: d } = e, m = t && t.r, h = l.refs === r ? l.refs = {} : l.refs, g = l.setupState, _ = /* @__PURE__ */ Gt(g), b = g === r ? o : (e) => !ur(h, e) && f(_, e), x = (e, t) => !(t && ur(h, t));
	if (m != null && m !== d) {
		if (pr(t), y(m)) h[m] = null, b(m) && (g[m] = null);
		else if (/* @__PURE__ */ Yt(m)) {
			let e = t;
			x(m, e.k) && (m.value = null), e.k && (h[e.k] = null);
		}
	}
	if (v(d)) un(d, l, 12, [c, h]);
	else {
		let t = y(d), r = /* @__PURE__ */ Yt(d);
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
					i(), dr.delete(e);
				};
				t.id = -1, dr.set(e, t), Wi(t, n);
			} else pr(e), i();
		}
	}
}
function pr(e) {
	let t = dr.get(e);
	t && (t.flags |= 8, dr.delete(e));
}
de().requestIdleCallback, de().cancelIdleCallback;
var mr = (e) => !!e.type.__asyncLoader, hr = (e) => e.type.__isKeepAlive, gr = {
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
		let n = Oa(), r = n.ctx;
		if (!r.renderer) return () => {
			let e = t.default && t.default();
			return e && e.length === 1 ? e[0] : e;
		};
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = null, s = n.suspense, { renderer: { p: c, m: l, um: u, o: { createElement: d } } } = r, f = d("div");
		r.activate = (e, t, n, r, i) => {
			let a = e.component;
			l(e, t, n, 0, s), c(a.vnode, e, t, n, a, s, r, e.slotScopeIds, i), Wi(() => {
				a.isDeactivated = !1, a.a && A(a.a);
				let t = e.props && e.props.onVnodeMounted;
				t && Ca(t, a.parent, e);
			}, s);
		}, r.deactivate = (e) => {
			let t = e.component;
			$i(t.m), $i(t.a), l(e, f, null, 1, s), Wi(() => {
				t.da && A(t.da);
				let n = e.props && e.props.onVnodeUnmounted;
				n && Ca(n, t.parent, e), t.isDeactivated = !0;
			}, s);
		};
		function p(e) {
			Sr(e), u(e, n, s, !0);
		}
		function m(e) {
			i.forEach((t, n) => {
				let r = Ha(mr(t) ? t.type.__asyncResolved || {} : t.type);
				r && !e(r) && h(n);
			});
		}
		function h(e) {
			let t = i.get(e);
			t && (!o || !pa(t, o)) ? p(t) : o && Sr(o), i.delete(e), a.delete(e);
		}
		Vn(() => [e.include, e.exclude], ([e, t]) => {
			e && m((t) => _r(e, t)), t && m((e) => !_r(t, e));
		}, {
			flush: "post",
			deep: !0
		});
		let g = null, _ = () => {
			g != null && (ta(n.subTree.type) ? Wi(() => {
				i.set(g, Cr(n.subTree));
			}, n.subTree.suspense) : i.set(g, Cr(n.subTree)));
		};
		return Dr(_), kr(_), Ar(() => {
			i.forEach((e) => {
				let { subTree: t, suspense: r } = n, i = Cr(t);
				if (e.type === i.type && e.key === i.key) {
					Sr(i);
					let e = i.component.da;
					e && Wi(e, r);
					return;
				}
				p(e);
			});
		}), () => {
			if (g = null, !t.default) return o = null;
			let n = t.default(), r = n[0];
			if (n.length > 1) return o = null, n;
			if (!fa(r) || !(r.shapeFlag & 4) && !(r.shapeFlag & 128)) return o = null, r;
			let s = Cr(r);
			if (s.type === ia) return o = null, s;
			let c = s.type, l = Ha(mr(s) ? s.type.__asyncResolved || {} : c), { include: u, exclude: d, max: f } = e;
			if (u && (!l || !_r(u, l)) || d && l && _r(d, l)) return s.shapeFlag &= -257, o = s, r;
			let p = s.key == null ? c : s.key, m = i.get(p);
			return s.el && (s = va(s), r.shapeFlag & 128 && (r.ssContent = s)), g = p, m ? (s.el = m.el, s.component = m.component, s.transition && or(s, s.transition), s.shapeFlag |= 512, a.delete(p), a.add(p)) : (a.add(p), f && a.size > parseInt(f, 10) && h(a.values().next().value)), s.shapeFlag |= 256, o = s, ta(r.type) ? r : s;
		};
	}
};
function _r(e, t) {
	return p(e) ? e.some((e) => _r(e, t)) : y(e) ? e.split(",").includes(t) : _(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function vr(e, t) {
	br(e, "a", t);
}
function yr(e, t) {
	br(e, "da", t);
}
function br(e, t, n = Da) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (wr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) hr(e.parent.vnode) && xr(r, t, n, e), e = e.parent;
	}
}
function xr(e, t, n, r) {
	let i = wr(t, e, r, !0);
	jr(() => {
		u(r[t], i);
	}, n);
}
function Sr(e) {
	e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function Cr(e) {
	return e.shapeFlag & 128 ? e.ssContent : e;
}
function wr(e, t, n = Da, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			We();
			let i = ja(n), a = dn(t, n, e, r);
			return i(), Ge(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Tr = (e) => (t, n = Da) => {
	(!Pa || e === "sp") && wr(e, (...e) => t(...e), n);
}, Er = Tr("bm"), Dr = Tr("m"), Or = Tr("bu"), kr = Tr("u"), Ar = Tr("bum"), jr = Tr("um"), Mr = Tr("sp"), Nr = Tr("rtg"), Pr = Tr("rtc");
function Fr(e, t = Da) {
	wr("ec", e, t);
}
var Ir = "components";
function Lr(e, t) {
	return Br(Ir, e, !0, t) || e;
}
var Rr = /* @__PURE__ */ Symbol.for("v-ndc");
function zr(e) {
	return y(e) ? Br(Ir, e, !1) || e : e || Rr;
}
function Br(e, t, n = !0, r = !1) {
	let i = An || Da;
	if (i) {
		let n = i.type;
		if (e === Ir) {
			let e = Ha(n, !1);
			if (e && (e === t || e === E(t) || e === O(E(t)))) return n;
		}
		let a = Vr(i[e] || n[e], t) || Vr(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function Vr(e, t) {
	return e && (e[t] || e[E(t)] || e[O(E(t))]);
}
function R(e, t, n, r) {
	let i, a = n && n[r], o = p(e);
	if (o || y(e)) {
		let n = o && /* @__PURE__ */ Vt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Ut(e), s = /* @__PURE__ */ Ht(e), e = it(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Jt(qt(e[n])) : qt(e[n]) : e[n], n, void 0, a && a[n]);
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
function Hr(e, t, n = {}, r, i) {
	if (An.ce || An.parent && mr(An.parent) && An.parent.ce) {
		let e = Object.keys(n).length > 0;
		return t !== "default" && (n.name = t), B(), H(z, null, [W("slot", n, r && r())], e ? -2 : 64);
	}
	let a = e[t];
	a && a._c && (a._d = !1), B();
	let o = a && Ur(a(n)), s = n.key || o && o.key, c = H(z, { key: (s && !b(s) ? s : `_${t}`) + (!o && r ? "_fb" : "") }, o || (r ? r() : []), o && e._ === 1 ? 64 : -2);
	return !i && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), a && a._c && (a._d = !0), c;
}
function Ur(e) {
	return e.some((e) => !fa(e) || !(e.type === ia || e.type === z && !Ur(e.children))) ? e : null;
}
var Wr = (e) => e ? Na(e) ? Va(e) : Wr(e.parent) : null, Gr = /* @__PURE__ */ l(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Wr(e.parent),
	$root: (e) => Wr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => ei(e),
	$forceUpdate: (e) => e.f ||= () => {
		Cn(e.update);
	},
	$nextTick: (e) => e.n ||= xn.bind(e.proxy),
	$watch: (e) => Un.bind(e)
}), Kr = (e, t) => e !== r && !e.__isScriptSetup && f(e, t), qr = {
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
			else if (Kr(i, t)) return s[t] = 1, i[t];
			else if (a !== r && f(a, t)) return s[t] = 2, a[t];
			else if (f(o, t)) return s[t] = 3, o[t];
			else if (n !== r && f(n, t)) return s[t] = 4, n[t];
			else Yr && (s[t] = 0);
		}
		let u = Gr[t], d, p;
		if (u) return t === "$attrs" && tt(e.attrs, "get", ""), u(e);
		if ((d = c.__cssModules) && (d = d[t])) return d;
		if (n !== r && f(n, t)) return s[t] = 4, n[t];
		if (p = l.config.globalProperties, f(p, t)) return p[t];
	},
	set({ _: e }, t, n) {
		let { data: i, setupState: a, ctx: o } = e;
		return Kr(a, t) ? (a[t] = n, !0) : i !== r && f(i, t) ? (i[t] = n, !0) : f(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(n[c] || e !== r && c[0] !== "$" && f(e, c) || Kr(t, c) || f(o, c) || f(i, c) || f(Gr, c) || f(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? f(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Jr(e) {
	return p(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Yr = !0;
function Xr(e) {
	let t = ei(e), n = e.proxy, r = e.ctx;
	Yr = !1, t.beforeCreate && Qr(t.beforeCreate, e, "bc");
	let { data: i, computed: o, methods: s, watch: c, provide: l, inject: u, created: d, beforeMount: f, mounted: m, beforeUpdate: h, updated: g, activated: _, deactivated: y, beforeDestroy: b, beforeUnmount: S, destroyed: C, unmounted: w, render: ee, renderTracked: te, renderTriggered: T, errorCaptured: ne, serverPrefetch: re, expose: ie, inheritAttrs: E, components: ae, directives: D, filters: O } = t;
	if (u && Zr(u, r, null), s) for (let e in s) {
		let t = s[e];
		v(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		x(t) && (e.data = /* @__PURE__ */ Lt(t));
	}
	if (Yr = !0, o) for (let e in o) {
		let t = o[e], i = q({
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
	if (c) for (let e in c) $r(c[e], r, n, e);
	if (l) {
		let e = v(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			In(t, e[t]);
		});
	}
	d && Qr(d, e, "c");
	function k(e, t) {
		p(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (k(Er, f), k(Dr, m), k(Or, h), k(kr, g), k(vr, _), k(yr, y), k(Fr, ne), k(Pr, te), k(Nr, T), k(Ar, S), k(jr, w), k(Mr, re), p(ie)) {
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
	ee && e.render === a && (e.render = ee), E != null && (e.inheritAttrs = E), ae && (e.components = ae), D && (e.directives = D), re && lr(e);
}
function Zr(e, t, n = a) {
	p(e) && (e = ai(e));
	for (let n in e) {
		let r = e[n], i;
		i = x(r) ? "default" in r ? Ln(r.from || n, r.default, !0) : Ln(r.from || n) : Ln(r), /* @__PURE__ */ Yt(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Qr(e, t, n) {
	dn(p(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function $r(e, t, n, r) {
	let i = r.includes(".") ? Wn(n, r) : () => n[r];
	if (y(e)) {
		let n = t[e];
		v(n) && Vn(i, n);
	} else if (v(e)) Vn(i, e.bind(n));
	else if (x(e)) {
		if (p(e)) e.forEach((e) => $r(e, t, n, r));
		else {
			let r = v(e.handler) ? e.handler.bind(n) : t[e.handler];
			v(r) && Vn(i, r, e);
		}
	}
}
function ei(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => ti(c, e, o, !0)), ti(c, t, o)), x(t) && a.set(t, c), c;
}
function ti(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && ti(e, a, n, !0), i && i.forEach((t) => ti(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = ni[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var ni = {
	data: ri,
	props: ci,
	emits: ci,
	methods: si,
	computed: si,
	beforeCreate: oi,
	created: oi,
	beforeMount: oi,
	mounted: oi,
	beforeUpdate: oi,
	updated: oi,
	beforeDestroy: oi,
	beforeUnmount: oi,
	destroyed: oi,
	unmounted: oi,
	activated: oi,
	deactivated: oi,
	errorCaptured: oi,
	serverPrefetch: oi,
	components: si,
	directives: si,
	watch: li,
	provide: ri,
	inject: ii
};
function ri(e, t) {
	return t ? e ? function() {
		return l(v(e) ? e.call(this, this) : e, v(t) ? t.call(this, this) : t);
	} : t : e;
}
function ii(e, t) {
	return si(ai(e), ai(t));
}
function ai(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function oi(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function si(e, t) {
	return e ? l(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ci(e, t) {
	return e ? p(e) && p(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : l(/* @__PURE__ */ Object.create(null), Jr(e), Jr(t ?? {})) : t;
}
function li(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = l(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = oi(e[r], t[r]);
	return n;
}
function ui() {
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
var di = 0;
function fi(e, t) {
	return function(n, r = null) {
		v(n) || (n = l({}, n)), r != null && !x(r) && (r = null);
		let i = ui(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: di++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Ga,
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
					let u = c._ceVNode || W(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Va(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (dn(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = pi;
				pi = c;
				try {
					return e();
				} finally {
					pi = t;
				}
			}
		};
		return c;
	};
}
var pi = null, mi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${E(t)}Modifiers`] || e[`${D(t)}Modifiers`];
function hi(e, t, ...n) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || r, a = n, o = t.startsWith("update:"), s = o && mi(i, t.slice(7));
	s && (s.trim && (a = n.map((e) => y(e) ? e.trim() : e)), s.number && (a = n.map(ce)));
	let c, l = i[c = k(t)] || i[c = k(E(t))];
	!l && o && (l = i[c = k(D(t))]), l && dn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, dn(u, e, 6, a);
	}
}
var gi = /* @__PURE__ */ new WeakMap();
function _i(e, t, n = !1) {
	let r = n ? gi : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!v(e)) {
		let r = (e) => {
			let n = _i(e, t, !0);
			n && (s = !0, l(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (x(e) && r.set(e, null), null) : (p(a) ? a.forEach((e) => o[e] = null) : l(o, a), x(e) && r.set(e, o), o);
}
function vi(e, t) {
	return !e || !s(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), f(e, t[0].toLowerCase() + t.slice(1)) || f(e, D(t)) || f(e, t));
}
function yi(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = Mn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = ya(u.call(t, e, d, f, m, p, h)), y = s;
		} else {
			let e = t;
			v = ya(e.length > 1 ? e(f, {
				attrs: s,
				slots: o,
				emit: l
			}) : e(f, null)), y = t.props ? s : bi(s);
		}
	} catch (t) {
		oa.length = 0, fn(t, e, 1), v = W(ia);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(c) && (y = xi(y, a)), b = va(b, y, !1, !0));
	}
	return n.dirs && (b = va(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && or(b, n.transition), v = b, Mn(_), v;
}
var bi = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || s(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, xi = (e, t) => {
	let n = {};
	for (let r in e) (!c(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function Si(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Ci(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (wi(o, r, n) && !vi(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Ci(r, o, l) : !!o;
	return !1;
}
function Ci(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (wi(t, e, a) && !vi(n, a)) return !0;
	}
	return !1;
}
function wi(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && x(r) && x(i) ? !xe(r, i) : r !== i;
}
function Ti({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Ei = {}, Di = () => Object.create(Ei), Oi = (e) => Object.getPrototypeOf(e) === Ei;
function ki(e, t, n, r = !1) {
	let i = {}, a = Di();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), ji(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Rt(i) : e.type.props ? i : a, e.attrs = a;
}
function Ai(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ Gt(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (vi(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (f(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = E(o);
						i[t] = Mi(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		ji(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !f(t, a) && ((r = D(a)) === a || !f(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Mi(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !f(t, e)) && (delete a[e], l = !0);
	}
	l && nt(e.attrs, "set", "");
}
function ji(e, t, n, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (t) for (let r in t) {
		if (ne(r)) continue;
		let l = t[r], u;
		a && f(a, u = E(r)) ? !o || !o.includes(u) ? n[u] = l : (c ||= {})[u] = l : vi(e.emitsOptions, r) || (!(r in i) || l !== i[r]) && (i[r] = l, s = !0);
	}
	if (o) {
		let t = /* @__PURE__ */ Gt(n), i = c || r;
		for (let r = 0; r < o.length; r++) {
			let s = o[r];
			n[s] = Mi(a, t, s, i[s], e, !f(i, s));
		}
	}
	return s;
}
function Mi(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = f(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && v(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = ja(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === D(n)) && (r = !0));
	}
	return r;
}
var Ni = /* @__PURE__ */ new WeakMap();
function Pi(e, t, n = !1) {
	let a = n ? Ni : t.propsCache, o = a.get(e);
	if (o) return o;
	let s = e.props, c = {}, u = [], d = !1;
	if (!v(e)) {
		let r = (e) => {
			d = !0;
			let [n, r] = Pi(e, t, !0);
			l(c, n), r && u.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!s && !d) return x(e) && a.set(e, i), i;
	if (p(s)) for (let e = 0; e < s.length; e++) {
		let t = E(s[e]);
		Fi(t) && (c[t] = r);
	}
	else if (s) for (let e in s) {
		let t = E(e);
		if (Fi(t)) {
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
function Fi(e) {
	return e[0] !== "$" && !ne(e);
}
var Ii = (e) => e === "_" || e === "_ctx" || e === "$stable", Li = (e) => p(e) ? e.map(ya) : [ya(e)], Ri = (e, t, n) => {
	if (t._n) return t;
	let r = Nn((...e) => Li(t(...e)), n);
	return r._c = !1, r;
}, zi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Ii(n)) continue;
		let i = e[n];
		if (v(i)) t[n] = Ri(n, i, r);
		else if (i != null) {
			let e = Li(i);
			t[n] = () => e;
		}
	}
}, Bi = (e, t) => {
	let n = Li(t);
	e.slots.default = () => n;
}, Vi = (e, t, n) => {
	for (let r in t) (n || !Ii(r)) && (e[r] = t[r]);
}, Hi = (e, t, n) => {
	let r = e.slots = Di();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Vi(r, t, n), n && se(r, "_", e, !0)) : zi(t, r);
	} else t && Bi(e, t);
}, Ui = (e, t, n) => {
	let { vnode: i, slots: a } = e, o = !0, s = r;
	if (i.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? o = !1 : Vi(a, t, n) : (o = !t.$stable, zi(t, a)), s = t;
	} else t && (Bi(e, t), s = { default: 1 });
	if (o) for (let e in a) !Ii(e) && s[e] == null && delete a[e];
}, Wi = na;
function Gi(e) {
	return Ki(e);
}
function Ki(e, t) {
	let n = de();
	n.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = a, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !pa(e, t) && (r = _e(e), pe(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case ra:
				y(e, t, n, r);
				break;
			case ia:
				b(e, t, n, r);
				break;
			case aa:
				e ?? x(t, n, r, o);
				break;
			case z:
				ae(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? D(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, be);
		}
		u != null && i ? fr(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && fr(e.ref, null, a, e, !0);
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
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && T(e.children, d, null, r, i, qi(e, a), s, u), _ && Fn(e, null, r, "created"), te(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !ne(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Ca(f, r, e);
		}
		_ && Fn(e, null, r, "beforeMount");
		let v = Yi(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && Wi(() => {
			try {
				f && Ca(f, r, e), v && g.enter(d), _ && Fn(e, null, r, "mounted");
			} finally {}
		}, i);
	}, te = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || ta(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				te(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, T = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? ba(e[l]) : ya(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, re = (e, t, n, i, a, o, s) => {
		let l = t.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = t;
		u |= e.patchFlag & 16;
		let m = e.props || r, h = t.props || r, g;
		if (n && Ji(n, !1), (g = h.onVnodeBeforeUpdate) && Ca(g, n, t, e), f && Fn(t, e, n, "beforeUpdate"), n && Ji(n, !0), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? ie(e.dynamicChildren, d, l, n, i, qi(t, a), o) : s || ce(e, t, l, null, n, i, qi(t, a), o, !1), u > 0) {
			if (u & 16) E(l, m, h, n, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], i = m[r], o = h[r];
					(o !== i || r === "value") && c(l, r, i, o, a, n);
				}
			}
			u & 1 && e.children !== t.children && p(l, t.children);
		} else !s && d == null && E(l, m, h, n, a);
		((g = h.onVnodeUpdated) || f) && Wi(() => {
			g && Ca(g, n, t, e), f && Fn(t, e, n, "updated");
		}, i);
	}, ie = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el && (c.type === z || !pa(c, l) || c.shapeFlag & 198) ? m(c.el) : n;
			v(c, l, u, null, r, i, a, o, !0);
		}
	}, E = (e, t, n, i, a) => {
		if (t !== n) {
			if (t !== r) for (let r in t) !ne(r) && !(r in n) && c(e, r, t[r], null, a, i);
			for (let r in n) {
				if (ne(r)) continue;
				let o = n[r], s = t[r];
				o !== s && r !== "value" && c(e, r, s, o, a, i);
			}
			"value" in n && c(e, "value", t.value, n.value, a);
		}
	}, ae = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), T(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (ie(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Xi(e, t, !0)) : ce(e, t, n, f, i, a, s, c, l);
	}, D = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : O(t, n, r, i, a, o, c) : k(e, t, c);
	}, O = (e, t, n, r, i, a, o) => {
		let s = e.component = Ea(e, r, i);
		if (hr(e) && (s.ctx.renderer = be), Fa(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, oe, o), !e.el) {
				let r = s.subTree = W(ia);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else oe(s, e, t, n, i, a, o);
	}, k = (e, t, n) => {
		let r = t.component = e.component;
		if (Si(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				se(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, r.vnode = t;
	}, oe = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Qi(e);
					if (n) {
						t && (t.el = c.el, se(e, t, o)), n.asyncDep.then(() => {
							Wi(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				Ji(e, !1), t ? (t.el = c.el, se(e, t, o)) : t = c, n && A(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Ca(d, s, t, c), Ji(e, !0);
				let f = yi(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), _e(p), e, i, a), t.el = f.el, u === null && Ti(e, f.el), r && Wi(r, i), (d = t.props && t.props.onVnodeUpdated) && Wi(() => Ca(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = mr(t);
				if (Ji(e, !1), l && A(l), !m && (o = c && c.onVnodeBeforeMount) && Ca(o, d, t), Ji(e, !0), s && Se) {
					let t = () => {
						e.subTree = yi(e), Se(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = yi(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && Wi(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					Wi(() => Ca(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && mr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && Wi(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Ae(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Cn(u), Ji(e, !0), l();
	}, se = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Ai(e, t.props, r, n), Ui(e, t.children, n), We(), En(e), Ge();
	}, ce = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				ue(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				le(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && j(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? ue(l, d, n, r, i, a, o, s, c) : j(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && T(d, n, r, i, a, o, s, c));
	}, le = (e, t, n, r, a, o, s, c, l) => {
		e ||= i, t ||= i;
		let u = e.length, d = t.length, f = Math.min(u, d), p;
		for (p = 0; p < f; p++) {
			let r = t[p] = l ? ba(t[p]) : ya(t[p]);
			v(e[p], r, n, null, a, o, s, c, l);
		}
		u > d ? j(e, a, o, !0, !1, f) : T(t, n, r, a, o, s, c, l, f);
	}, ue = (e, t, n, r, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let r = e[u], i = t[u] = l ? ba(t[u]) : ya(t[u]);
			if (pa(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let r = e[f], i = t[p] = l ? ba(t[p]) : ya(t[p]);
			if (pa(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, i = e < d ? t[e].el : r;
				for (; u <= p;) v(null, t[u] = l ? ba(t[u]) : ya(t[u]), n, i, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) pe(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? ba(t[u]) : ya(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let r = e[u];
				if (y >= b) {
					pe(r, a, o, !0);
					continue;
				}
				let i;
				if (r.key != null) i = g.get(r.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && pa(r, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? pe(r, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(r, t[i], n, null, a, o, s, c, l), y++);
			}
			let w = x ? Zi(C) : i;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, i = t[e], f = t[e + 1], p = e + 1 < d ? f.el || ea(f) : r;
				C[u] === 0 ? v(null, i, n, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? fe(i, n, p, 2) : _--);
			}
		}
	}, fe = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			fe(e.component.subTree, t, n, r);
			return;
		}
		if (d & 128) {
			e.suspense.move(t, n, r);
			return;
		}
		if (d & 64) {
			c.move(e, t, n, be);
			return;
		}
		if (c === z) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) fe(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === aa) {
			S(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) {
			if (r === 0) l.beforeEnter(a), o(a, t, n), Wi(() => l.enter(a), i);
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					a._isLeaving && a[ar](!0), r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, pe = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (We(), fr(s, null, n, e, !0), Ge()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !mr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Ca(_, t, e), u & 6) ge(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Fn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, be, r) : l && !l.hasOnce && (a !== z || d > 0 && d & 64) ? j(l, t, n, !1, !0) : (a === z && d & 384 || !i && u & 16) && j(c, t, n), r && me(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && Wi(() => {
			_ && Ca(_, t, e), h && Fn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, me = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === z) {
			he(n, r);
			return;
		}
		if (t === aa) {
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
	}, he = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ge = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		$i(c), $i(l), r && A(r), i.stop(), a && (a.flags |= 8, pe(o, e, t, n)), s && Wi(s, t), Wi(() => {
			e.isUnmounted = !0;
		}, t);
	}, j = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) pe(e[o], t, n, r, i);
	}, _e = (e) => {
		if (e.shapeFlag & 6) return _e(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Kn];
		return n ? h(n) : t;
	}, ve = !1, ye = (e, t, n) => {
		let r;
		e == null ? t._vnode && (pe(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, ve ||= (ve = !0, En(r), Dn(), !1);
	}, be = {
		p: v,
		um: pe,
		m: fe,
		r: me,
		mt: O,
		mc: T,
		pc: ce,
		pbc: ie,
		n: _e,
		o: e
	}, xe, Se;
	return t && ([xe, Se] = t(be)), {
		render: ye,
		hydrate: xe,
		createApp: fi(ye, xe)
	};
}
function qi({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ji({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Yi(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Xi(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (p(r) && p(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ba(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Xi(t, a)), a.type === ra && (a.patchFlag === -1 && (a = i[e] = ba(a)), a.el = t.el), a.type === ia && !a.el && (a.el = t.el);
	}
}
function Zi(e) {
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
function Qi(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Qi(t);
}
function $i(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function ea(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? ea(t.subTree) : null;
}
var ta = (e) => e.__isSuspense;
function na(e, t) {
	t && t.pendingBranch ? p(e) ? t.effects.push(...e) : t.effects.push(e) : Tn(e);
}
var z = /* @__PURE__ */ Symbol.for("v-fgt"), ra = /* @__PURE__ */ Symbol.for("v-txt"), ia = /* @__PURE__ */ Symbol.for("v-cmt"), aa = /* @__PURE__ */ Symbol.for("v-stc"), oa = [], sa = null;
function B(e = !1) {
	oa.push(sa = e ? null : []);
}
function ca() {
	oa.pop(), sa = oa[oa.length - 1] || null;
}
var la = 1;
function ua(e, t = !1) {
	la += e, e < 0 && sa && t && (sa.hasOnce = !0);
}
function da(e) {
	return e.dynamicChildren = la > 0 ? sa || i : null, ca(), la > 0 && sa && sa.push(e), e;
}
function V(e, t, n, r, i, a) {
	return da(U(e, t, n, r, i, a, !0));
}
function H(e, t, n, r, i) {
	return da(W(e, t, n, r, i, !0));
}
function fa(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function pa(e, t) {
	return e.type === t.type && e.key === t.key;
}
var ma = ({ key: e }) => e ?? null, ha = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : y(e) || /* @__PURE__ */ Yt(e) || v(e) ? {
	i: An,
	r: e,
	k: t,
	f: !!n
} : e);
function U(e, t = null, n = null, r = 0, i = null, a = e === z ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && ma(t),
		ref: t && ha(t),
		scopeId: jn,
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
		ctx: An
	};
	return s ? (xa(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= y(n) ? 8 : 16), la > 0 && !o && sa && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && sa.push(c), c;
}
var W = ga;
function ga(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === Rr) && (e = ia), fa(e)) {
		let r = va(e, t, !0);
		return n && xa(r, n), la > 0 && !a && sa && (r.shapeFlag & 6 ? sa[sa.indexOf(e)] = r : sa.push(r)), r.patchFlag = -2, r;
	}
	if (Ua(e) && (e = e.__vccOpts), t) {
		t = _a(t);
		let { class: e, style: n } = t;
		e && !y(e) && (t.class = j(e)), x(n) && (/* @__PURE__ */ Wt(n) && !p(n) && (n = l({}, n)), t.style = fe(n));
	}
	let o = y(e) ? 1 : ta(e) ? 128 : qn(e) ? 64 : x(e) ? 4 : v(e) ? 2 : 0;
	return U(e, t, n, r, i, o, a, !0);
}
function _a(e) {
	return e ? /* @__PURE__ */ Wt(e) || Oi(e) ? l({}, e) : e : null;
}
function va(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Sa(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && ma(l),
		ref: t && t.ref ? n && a ? p(a) ? a.concat(ha(t)) : [a, ha(t)] : ha(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== z ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && va(e.ssContent),
		ssFallback: e.ssFallback && va(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && or(u, c.clone(u)), u;
}
function G(e = " ", t = 0) {
	return W(ra, null, e, t);
}
function K(e = "", t = !1) {
	return t ? (B(), H(ia, null, e)) : W(ia, null, e);
}
function ya(e) {
	return e == null || typeof e == "boolean" ? W(ia) : p(e) ? W(z, null, e.slice()) : fa(e) ? ba(e) : W(ra, null, String(e));
}
function ba(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : va(e);
}
function xa(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (p(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), xa(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Oi(t) ? t._ctx = An : r === 3 && An && (An.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else v(t) ? (t = {
		default: t,
		_ctx: An
	}, n = 32) : (t = String(t), r & 64 ? (n = 16, t = [G(t)]) : n = 8);
	e.children = t, e.shapeFlag |= n;
}
function Sa(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = j([t.class, r.class]));
		else if (e === "style") t.style = fe([t.style, r.style]);
		else if (s(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(p(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !c(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Ca(e, t, n, r = null) {
	dn(e, t, 7, [n, r]);
}
var wa = ui(), Ta = 0;
function Ea(e, t, n) {
	let i = e.type, a = (t ? t.appContext : e.appContext) || wa, o = {
		uid: Ta++,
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
		scope: new Ee(!0),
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
		propsOptions: Pi(i, a),
		emitsOptions: _i(i, a),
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
	return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = hi.bind(null, o), e.ce && e.ce(o), o;
}
var Da = null, Oa = () => Da || An, ka, Aa;
{
	let e = de(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	ka = t("__VUE_INSTANCE_SETTERS__", (e) => Da = e), Aa = t("__VUE_SSR_SETTERS__", (e) => Pa = e);
}
var ja = (e) => {
	let t = Da;
	return ka(e), e.scope.on(), () => {
		e.scope.off(), ka(t);
	};
}, Ma = () => {
	Da && Da.scope.off(), ka(null);
};
function Na(e) {
	return e.vnode.shapeFlag & 4;
}
var Pa = !1;
function Fa(e, t = !1, n = !1) {
	t && Aa(t);
	let { props: r, children: i } = e.vnode, a = Na(e);
	ki(e, r, a, t), Hi(e, i, n || t);
	let o = a ? Ia(e, t) : void 0;
	return t && Aa(!1), o;
}
function Ia(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, qr);
	let { setup: r } = n;
	if (r) {
		We();
		let n = e.setupContext = r.length > 1 ? Ba(e) : null, i = ja(e), a = un(r, e, 0, [e.props, n]), o = S(a);
		if (Ge(), i(), (o || e.sp) && !mr(e) && lr(e), o) {
			if (a.then(Ma, Ma), t) return a.then((n) => {
				La(e, n, t);
			}).catch((t) => {
				fn(t, e, 0);
			});
			e.asyncDep = a;
		} else La(e, a, t);
	} else Ra(e, t);
}
function La(e, t, n) {
	v(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : x(t) && (e.setupState = en(t)), Ra(e, n);
}
function Ra(e, t, n) {
	let r = e.type;
	e.render ||= r.render || a;
	{
		let t = ja(e);
		We();
		try {
			Xr(e);
		} finally {
			Ge(), t();
		}
	}
}
var za = { get(e, t) {
	return tt(e, "get", ""), e[t];
} };
function Ba(e) {
	return {
		attrs: new Proxy(e.attrs, za),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Va(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(en(Kt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Gr) return Gr[n](e);
		},
		has(e, t) {
			return t in e || t in Gr;
		}
	}) : e.proxy;
}
function Ha(e, t = !0) {
	return v(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Ua(e) {
	return v(e) && "__vccOpts" in e;
}
var q = (e, t) => /* @__PURE__ */ nn(e, t, Pa);
function Wa(e, t, n) {
	try {
		ua(-1);
		let r = arguments.length;
		return r === 2 ? x(t) && !p(t) ? fa(t) ? W(e, null, [t]) : W(e, t) : W(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && fa(n) && (n = [n]), W(e, t, n));
	} finally {
		ua(1);
	}
}
var Ga = "3.5.33", Ka = void 0, qa = typeof window < "u" && window.trustedTypes;
if (qa) try {
	Ka = /* @__PURE__ */ qa.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Ja = Ka ? (e) => Ka.createHTML(e) : (e) => e, Ya = "http://www.w3.org/2000/svg", Xa = "http://www.w3.org/1998/Math/MathML", Za = typeof document < "u" ? document : null, Qa = Za && /* @__PURE__ */ Za.createElement("template"), $a = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? Za.createElementNS(Ya, e) : t === "mathml" ? Za.createElementNS(Xa, e) : n ? Za.createElement(e, { is: n }) : Za.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => Za.createTextNode(e),
	createComment: (e) => Za.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => Za.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), !(i === a || !(i = i.nextSibling)););
		else {
			Qa.innerHTML = Ja(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Qa.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, eo = /* @__PURE__ */ Symbol("_vtc");
function to(e, t, n) {
	let r = e[eo];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var no = /* @__PURE__ */ Symbol("_vod"), ro = /* @__PURE__ */ Symbol("_vsh"), io = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[no] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : ao(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), ao(e, !0), r.enter(e)) : r.leave(e, () => {
			ao(e, !1);
		}) : ao(e, t));
	},
	beforeUnmount(e, { value: t }) {
		ao(e, t);
	}
};
function ao(e, t) {
	e.style.display = t ? e[no] : "none", e[ro] = !t;
}
var oo = /* @__PURE__ */ Symbol(""), so = /(?:^|;)\s*display\s*:/;
function co(e, t, n) {
	let r = e.style, i = y(n), a = !1;
	if (n && !i) {
		if (t) {
			if (y(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? uo(r, t, "");
			}
			else for (let e in t) n[e] ?? uo(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? uo(r, i, "") : ho(e, i, !y(t) && t ? t[i] : void 0, o) || uo(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[oo];
			e && (n += ";" + e), r.cssText = n, a = so.test(n);
		}
	} else t && e.removeAttribute("style");
	no in e && (e[no] = a ? r.display : "", e[ro] && (r.display = "none"));
}
var lo = /\s*!important$/;
function uo(e, t, n) {
	if (p(n)) n.forEach((n) => uo(e, t, n));
	else if (n ??= "", t.startsWith("--")) e.setProperty(t, n);
	else {
		let r = mo(e, t);
		lo.test(n) ? e.setProperty(D(r), n.replace(lo, ""), "important") : e[r] = n;
	}
}
var fo = [
	"Webkit",
	"Moz",
	"ms"
], po = {};
function mo(e, t) {
	let n = po[t];
	if (n) return n;
	let r = E(t);
	if (r !== "filter" && r in e) return po[t] = r;
	r = O(r);
	for (let n = 0; n < fo.length; n++) {
		let i = fo[n] + r;
		if (i in e) return po[t] = i;
	}
	return t;
}
function ho(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && y(r) && n === r;
}
var go = "http://www.w3.org/1999/xlink";
function _o(e, t, n, r, i, a = ve(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(go, t.slice(6, t.length)) : e.setAttributeNS(go, t, n) : n == null || a && !ye(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : b(n) ? String(n) : n);
}
function vo(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Ja(n) : n);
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
		r === "boolean" ? n = ye(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function yo(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function bo(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var xo = /* @__PURE__ */ Symbol("_vei");
function So(e, t, n, r, i = null) {
	let a = e[xo] || (e[xo] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = wo(t);
		r ? yo(e, n, a[t] = Oo(r, i), s) : o && (bo(e, n, o, s), a[t] = void 0);
	}
}
var Co = /(?:Once|Passive|Capture)$/;
function wo(e) {
	let t;
	if (Co.test(e)) {
		t = {};
		let n;
		for (; n = e.match(Co);) e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
	}
	return [e[2] === ":" ? e.slice(3) : D(e.slice(2)), t];
}
var To = 0, Eo = /* @__PURE__ */ Promise.resolve(), Do = () => To ||= (Eo.then(() => To = 0), Date.now());
function Oo(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		dn(ko(e, n.value), t, 5, [e]);
	};
	return n.value = e, n.attached = Do(), n;
}
function ko(e, t) {
	if (p(t)) {
		let n = e.stopImmediatePropagation;
		return e.stopImmediatePropagation = () => {
			n.call(e), e._stopped = !0;
		}, t.map((e) => (t) => !t._stopped && e && e(t));
	}
	return t;
}
var Ao = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, jo = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? to(e, r, o) : t === "style" ? co(e, n, r) : s(t) ? c(t) || So(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Mo(e, t, r, o)) ? (vo(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && _o(e, t, r, o, a, t !== "value")) : e._isVueCE && (No(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !y(r))) ? vo(e, E(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), _o(e, t, r, o));
};
function Mo(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Ao(t) && v(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Ao(t) && y(n) ? !1 : t in e;
}
function No(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = E(t);
	return Array.isArray(n) ? n.some((e) => E(e) === r) : Object.keys(n).some((e) => E(e) === r);
}
var Po = {};
// @__NO_SIDE_EFFECTS__
function Fo(e, t, n) {
	let r = /* @__PURE__ */ sr(e, t);
	te(r) && (r = l({}, r, t));
	class i extends Lo {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var Io = typeof HTMLElement < "u" ? HTMLElement : class {}, Lo = class e extends Io {
	constructor(e, t = {}, n = us) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== us ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(l({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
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
		this._connected = !1, xn(() => {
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
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = le(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[E(e)] = !0);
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
		if (t) for (let e in t) f(this, e) || Object.defineProperty(this, e, { get: () => L(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = p(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(E)) Object.defineProperty(this, e, {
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
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : Po, r = E(e);
		t && this._numberProps && this._numberProps[r] && (n = le(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === Po ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(D(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(D(e), t + "") : t || this.removeAttribute(D(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), ls(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = W(this._def, l(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0;
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, te(t[0]) ? l({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), D(e) !== e && t(D(e), n);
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
function Ro(e) {
	let t = Oa();
	return t && t.ce || null;
}
var zo = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return p(t) ? (e) => A(t, e) : t;
};
function Bo(e) {
	e.target.composing = !0;
}
function Vo(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Ho = /* @__PURE__ */ Symbol("_assign");
function Uo(e, t, n) {
	return t && (e = e.trim()), n && (e = ce(e)), e;
}
var Wo = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e[Ho] = zo(i);
		let a = r || i.props && i.props.type === "number";
		yo(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Ho](Uo(e.value, n, a));
		}), (n || a) && yo(e, "change", () => {
			e.value = Uo(e.value, n, a);
		}), t || (yo(e, "compositionstart", Bo), yo(e, "compositionend", Vo), yo(e, "change", Vo));
	},
	mounted(e, { value: t }) {
		e.value = t ?? "";
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Ho] = zo(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? ce(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, Go = {
	deep: !0,
	created(e, t, n) {
		e[Ho] = zo(n), yo(e, "change", () => {
			let t = e._modelValue, n = Xo(e), r = e.checked, i = e[Ho];
			if (p(t)) {
				let e = Se(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (h(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(Zo(e, r));
		});
	},
	mounted: Ko,
	beforeUpdate(e, t, n) {
		e[Ho] = zo(n), Ko(e, t, n);
	}
};
function Ko(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (p(t)) i = Se(t, r.props.value) > -1;
	else if (h(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = xe(t, Zo(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var qo = {
	created(e, { value: t }, n) {
		e.checked = xe(t, n.props.value), e[Ho] = zo(n), yo(e, "change", () => {
			e[Ho](Xo(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[Ho] = zo(r), t !== n && (e.checked = xe(t, r.props.value));
	}
}, Jo = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		let i = h(t);
		yo(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? ce(Xo(e)) : Xo(e));
			e[Ho](e.multiple ? i ? new Set(t) : t : t[0]), e._assigning = !0, xn(() => {
				e._assigning = !1;
			});
		}), e[Ho] = zo(r);
	},
	mounted(e, { value: t }) {
		Yo(e, t);
	},
	beforeUpdate(e, t, n) {
		e[Ho] = zo(n);
	},
	updated(e, { value: t }) {
		e._assigning || Yo(e, t);
	}
};
function Yo(e, t) {
	let n = e.multiple, r = p(t);
	if (!(n && !r && !h(t))) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = Xo(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : Se(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (xe(Xo(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Xo(e) {
	return "_value" in e ? e._value : e.value;
}
function Zo(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var Qo = {
	created(e, t, n) {
		es(e, t, n, null, "created");
	},
	mounted(e, t, n) {
		es(e, t, n, null, "mounted");
	},
	beforeUpdate(e, t, n, r) {
		es(e, t, n, r, "beforeUpdate");
	},
	updated(e, t, n, r) {
		es(e, t, n, r, "updated");
	}
};
function $o(e, t) {
	switch (e) {
		case "SELECT": return Jo;
		case "TEXTAREA": return Wo;
		default: switch (t) {
			case "checkbox": return Go;
			case "radio": return qo;
			default: return Wo;
		}
	}
}
function es(e, t, n, r, i) {
	let a = $o(e.tagName, n.props && n.props.type)[i];
	a && a(e, t, n, r);
}
var ts = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], ns = {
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
	exact: (e, t) => ts.some((n) => e[`${n}Key`] && !t.includes(n))
}, rs = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = ns[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, is = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, as = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = D(n.key);
		if (t.some((e) => e === r || is[e] === r)) return e(n);
	}));
}, os = /* @__PURE__ */ l({ patchProp: jo }, $a), ss;
function cs() {
	return ss ||= Gi(os);
}
var ls = ((...e) => {
	cs().render(...e);
}), us = ((...e) => {
	let t = cs().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = fs(e);
		if (!r) return;
		let i = t._component;
		!v(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, ds(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function ds(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function fs(e) {
	return y(e) ? document.querySelector(e) : e;
}
//#endregion
//#region src/composables/useThemeScope.ts
var ps = Symbol("selecto-theme-scope");
function ms(e) {
	In(ps, e);
}
function hs() {
	let e = Ln(ps, null);
	return q(() => ({
		class: "selecto-theme-scope",
		style: e?.value.style ?? {},
		"data-selecto-color-scheme": e?.value.scheme
	}));
}
//#endregion
//#region src/lib/theme.ts
var gs = /^#[0-9A-Fa-f]{6}$/u, _s = [
	["primary", "--selecto-brand"],
	["secondary", "--selecto-accent"],
	["onPrimary", "--selecto-on-brand"]
];
function vs(e) {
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
	return _s.forEach(([e, n]) => {
		let r = i[e];
		r !== void 0 && (typeof r == "string" && gs.test(r) ? t.style[n] = r.toUpperCase() : t.issues.push(`theme ${e === "onPrimary" ? "on_primary" : e} must be a hexadecimal color`));
	}), t;
}
function ys(e) {
	let { issues: t } = vs(e);
	if (t.length > 0) throw TypeError(t[0]);
}
//#endregion
//#region src/lib/cannedPage.ts
var bs = "selecto.spa.page-query-request/v1", xs = 1e5;
function Ss(e) {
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
function Cs(e, t) {
	return {
		view: t.state.view,
		page: { ...t.state.page },
		controls: Ts(e, t.state.controls),
		drilldown: t.state.drilldown ? {
			view: t.state.drilldown.view,
			constraints: t.state.drilldown.constraints.map((e) => ({ ...e }))
		} : null
	};
}
function ws(e, t) {
	let n = {
		schema: bs,
		pageId: e.id,
		view: t.view,
		page: {
			number: tc(t.page.number, 1, xs),
			size: tc(t.page.size, 1, Math.max(1, e.maxPageSize || t.page.size))
		},
		controls: Ts(e, t.controls)
	};
	return t.drilldown && (n.drilldown = {
		view: t.drilldown.view,
		constraints: t.drilldown.constraints.map((e) => ({ ...e }))
	}), n;
}
function Ts(e, t) {
	let n = {};
	return e.controls.forEach((e) => {
		let r = Es(e, t[e.id]);
		r && (n[e.id] = r);
	}), n;
}
function Es(e, t) {
	if (!(!t || typeof t != "object")) {
		if (e.kind === "facet") {
			let e = Ds(t.values), n = typeof t.search == "string" ? t.search.trim().slice(0, 100) : "";
			if (e.length === 0 && !n) return;
			let r = { values: e };
			return n && (r.search = n), r;
		}
		if (e.kind === "range") {
			let n = ks(e, t.min), r = ks(e, t.max);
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
function Ds(e) {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		if (!ec(r) || typeof r == "string" && r === "") continue;
		let e = Us(r);
		if (!t.has(e) && (t.add(e), n.push(r), n.length >= 200)) break;
	}
	return n;
}
var Os = /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2})?)?$/u;
function ks(e, t) {
	if (t == null) return;
	let n = typeof t == "number" ? String(t) : typeof t == "string" ? t.trim() : "";
	if (n) {
		if (e.inputType === "number") {
			let e = Number(n);
			return Number.isFinite(e) ? e : void 0;
		}
		return e.inputType === "date" || e.inputType === "datetime-local" ? Os.test(n) ? n : void 0 : n;
	}
}
function As(e, t, n, r) {
	let i = e.controls[t] ?? {}, a = i.values ?? [], o = Us(n), s = a.some((e) => Us(e) === o), c = r ?? !s ? s ? a : [...a, n] : a.filter((e) => Us(e) !== o);
	return Ms(e, t, {
		...i,
		values: c
	});
}
function js(e) {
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
function Ms(e, t, n) {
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
function Ns(e, t, n) {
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
function Ps(e) {
	return e === "aggregate" || e === "graph";
}
function Fs(e, t) {
	let n = e.rowMeta?.[t]?.drilldowns?.[0];
	return n && Array.isArray(n.constraints) && n.constraints.length > 0 ? n : void 0;
}
function Is(e, t, n, r) {
	return {
		...e,
		view: t.detailView,
		page: {
			...e.page,
			number: 1
		},
		drilldown: {
			view: n,
			constraints: r.constraints.map((e) => rc(e))
		}
	};
}
function Ls(e) {
	return {
		...e,
		page: {
			...e.page,
			number: 1
		},
		drilldown: null
	};
}
function Rs(e) {
	return e.constraints.map((e) => e.operator === "is_null" ? `${e.field} is empty` : `${e.field} = ${nc(e.value)}`).join(", ");
}
function zs(e, t) {
	return e === void 0 || !Number.isFinite(e) || e <= 0 ? 1 : Math.max(1, Math.ceil(e / Math.max(1, t)));
}
function Bs(e, t, n) {
	let r = Math.min(xs, n ?? 1e5);
	return {
		...e,
		page: {
			...e.page,
			number: tc(t, 1, r)
		}
	};
}
function Vs(e, t) {
	if (t <= 7) return Array.from({ length: t }, (e, t) => t + 1);
	let n = /* @__PURE__ */ new Set([1, t]);
	for (let r = e - 2; r <= e + 2; r += 1) r >= 1 && r <= t && n.add(r);
	return [...n].sort((e, t) => e - t);
}
function Hs(e, t, n = []) {
	let r = (t?.options ?? []).map((e) => ({
		...e,
		selected: n.some((t) => Us(t) === Us(e.value))
	})), i = new Set(r.map((e) => Us(e.value)));
	return n.forEach((t) => {
		if (i.has(Us(t))) return;
		i.add(Us(t));
		let n = e.choices?.find((e) => Us(e.value) === Us(t));
		r.push({
			value: t,
			label: n?.label ?? String(t),
			count: 0,
			selected: !0
		});
	}), r;
}
function Us(e) {
	return `${typeof e}:${String(e)}`;
}
function Ws(e, t) {
	let n = {}, r = e.columns.filter((e) => !e.hidden);
	if (!Ps(t)) return r.forEach((e) => {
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
function Gs(e, t, n) {
	return e == null ? n === "group" ? "[NULL]" : n === "measure" ? "—" : "" : e === "" && n === "group" ? "[NULL]" : Ks(e, t.type);
}
function Ks(e, t) {
	if (e == null) return "";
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
function qs(e) {
	return typeof e == "object" && !!e && !Array.isArray(e) && typeof e.text == "string" && typeof e.href == "string";
}
function Js(e) {
	if (typeof e != "string") return;
	let t = e.trim();
	if (!(!t || /[\u0000-\u001f]/u.test(t))) return t.startsWith("/") ? t.startsWith("//") || t.startsWith("/\\") ? void 0 : t : /^https?:\/\//iu.test(t) ? t : void 0;
}
function Ys(e) {
	return e ? e === "_blank" ? {
		target: e,
		rel: "noopener noreferrer"
	} : { target: e } : {};
}
function Xs(e, t) {
	let n = t?.[e.idField];
	if (!(!ec(n) || String(n).length === 0) && !(!e.urlTemplate.startsWith("/") || e.urlTemplate.startsWith("//") || !e.urlTemplate.includes("{{id}}"))) return e.urlTemplate.replaceAll("{{id}}", encodeURIComponent(String(n)));
}
function Zs(e, t, n = {}) {
	switch (e.kind) {
		case "link":
		case "collection_link": {
			let n = qs(t) ? Js(t.href) : void 0;
			return !n || !qs(t) ? {
				kind: "text",
				text: ""
			} : {
				kind: "link",
				text: t.text,
				href: n,
				...Ys(e.target)
			};
		}
		case "nested": return {
			kind: "nested",
			fields: Qs(e, t),
			rows: $s(t)
		};
		case "field": {
			let r = n.resultColumns?.find((t) => t.id === e.field), i = Gs(t, { type: r?.type ?? "text" }, "detail"), a = n.recordLink;
			if (a && e.field === a.field && i !== "") {
				let e = Xs(a, n.resultRow);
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
			text: t == null ? "" : Ks(t)
		};
	}
}
function Qs(e, t) {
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
function $s(e) {
	return Array.isArray(e) ? e.filter((e) => typeof e == "object" && !!e && !Array.isArray(e)).map((e) => {
		let t = {};
		return Object.entries(e).forEach(([e, n]) => {
			if (qs(n)) {
				let r = Js(n.href);
				t[e] = r ? {
					text: n.text,
					href: r
				} : { text: n.text };
			} else t[e] = { text: n == null ? "" : Ks(n) };
		}), t;
	}) : [];
}
function ec(e) {
	return typeof e == "string" || typeof e == "boolean" || typeof e == "number" && Number.isFinite(e);
}
function tc(e, t, n) {
	return Math.min(Math.max(Number.isFinite(e) ? Math.trunc(e) : t, t), n);
}
function nc(e) {
	return e == null ? "[NULL]" : typeof e == "object" ? JSON.stringify(e) : String(e);
}
function rc(e) {
	return JSON.parse(JSON.stringify(e));
}
//#endregion
//#region src/composables/useDialogFocus.ts
var ic = [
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
function ac(e) {
	return Array.from(e.querySelectorAll(ic)).filter((e) => e.closest("[inert]") || e.getAttribute("aria-hidden") === "true" || e.tagName === "SUMMARY" && e.parentElement?.tagName !== "DETAILS" ? !1 : !e.hidden && e.closest("[hidden]") === null && (typeof e.getClientRects != "function" || e.getClientRects().length > 0 || cc()));
}
function oc(e, t) {
	if (t.key !== "Tab") return;
	let n = ac(e);
	if (n.length === 0) {
		t.preventDefault(), e.focus();
		return;
	}
	let r = n[0], i = n[n.length - 1], a = lc(e), o = a instanceof Node && e.contains(a);
	t.shiftKey && (!o || a === r || a === e) ? (t.preventDefault(), i.focus()) : !t.shiftKey && (!o || a === i) && (t.preventDefault(), r.focus());
}
function sc(e, t = {}) {
	let n = null;
	function r(n) {
		let r = e.value;
		if (!(!r || !uc(r))) {
			if (n.key === "Escape" && t.onEscape) {
				n.preventDefault(), n.stopPropagation(), t.onEscape();
				return;
			}
			oc(r, n);
		}
	}
	function i(t) {
		let n = e.value, r = t.target;
		!n || !(r instanceof Node) || n.contains(r) || uc(n) && (ac(n)[0] ?? n).focus();
	}
	Dr(async () => {
		let a = lc(e.value ?? document.body);
		n = a instanceof HTMLElement ? a : null, document.addEventListener("keydown", r, !0), document.addEventListener("focusin", i), await xn();
		let o = e.value;
		o && (t.initialFocus === "first" ? ac(o)[0] ?? o : o).focus();
	}), Ar(() => {
		document.removeEventListener("keydown", r, !0), document.removeEventListener("focusin", i), a();
	});
	function a() {
		let e = n;
		n = null, e && e.isConnected && e.focus();
	}
	return { restoreFocus: a };
}
function cc() {
	return typeof navigator < "u" && /jsdom/iu.test(navigator.userAgent);
}
function lc(e) {
	let t = e.getRootNode();
	return typeof ShadowRoot < "u" && t instanceof ShadowRoot ? t.activeElement ?? document.activeElement : document.activeElement;
}
function uc(e) {
	let t = e.getRootNode(), n = t instanceof Document || typeof ShadowRoot < "u" && t instanceof ShadowRoot ? t : document;
	return Array.from(n.querySelectorAll("[role=\"dialog\"][aria-modal=\"true\"]")).at(-1) === e;
}
//#endregion
//#region src/composables/useTeleportTarget.ts
var dc = Symbol("selecto-teleport-target");
function fc(e) {
	In(dc, e);
}
function pc() {
	return Ln(dc, /* @__PURE__ */ I("body"));
}
//#endregion
//#region src/components/SelectoCannedRecordModal.vue?vue&type=script&setup=true&lang.ts
var mc = { class: "selecto-canned-record-dialog__header" }, hc = { class: "selecto-canned-record-dialog__toolbar" }, gc = ["href"], _c = ["src", "title"], vc = /* @__PURE__ */ sr({
	__name: "SelectoCannedRecordModal",
	props: {
		title: {},
		href: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = pc(), r = t, i = hs(), a = /* @__PURE__ */ I(null), o = `selecto-canned-record-title-${Math.random().toString(36).slice(2)}`;
		function s(e) {
			let t = a.value;
			!t || !(e.target instanceof Node) || t.contains(e.target) || c();
		}
		function c() {
			let e = a.value;
			e && (e.querySelector("button, a[href]") ?? e).focus();
		}
		return Dr(() => {
			document.body.classList.add("selecto-modal-open"), document.addEventListener("focusin", s);
		}), Ar(() => {
			document.removeEventListener("focusin", s), document.body.classList.remove("selecto-modal-open");
		}), sc(a, {
			onEscape: () => r("close"),
			initialFocus: "first"
		}), (t, s) => (B(), H(nr, { to: L(n) }, [U("div", Sa({ class: "selecto-modal-backdrop selecto-canned-modal-backdrop" }, L(i), { onClick: s[1] ||= rs((e) => r("close"), ["self"]) }), [U("section", {
			ref_key: "dialog",
			ref: a,
			class: "selecto-canned-record-dialog",
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": o,
			tabindex: "-1"
		}, [
			U("header", mc, [U("h2", { id: o }, M(e.title), 1), U("button", {
				class: "selecto-button",
				type: "button",
				onClick: s[0] ||= (e) => r("close")
			}, "Close")]),
			U("div", hc, [U("a", {
				href: e.href,
				target: "_blank",
				rel: "noopener noreferrer"
			}, "Open in new tab", 8, gc)]),
			U("iframe", {
				class: "selecto-canned-record-dialog__frame",
				src: e.href,
				title: e.title,
				sandbox: "allow-scripts allow-forms allow-popups",
				referrerpolicy: "same-origin"
			}, null, 8, _c),
			U("span", {
				class: "selecto-canned-focus-sentinel",
				tabindex: "0",
				"aria-hidden": "true",
				onFocus: c
			}, null, 32)
		], 512)], 16)], 8, ["to"]));
	}
}), yc = ["aria-busy", "data-selecto-color-scheme"], bc = { class: "selecto-canned-header" }, xc = {
	key: 0,
	class: "selecto-canned-description"
}, Sc = {
	key: 0,
	role: "status"
}, Cc = {
	key: 1,
	class: "selecto-alert selecto-canned-alert",
	role: "alert"
}, wc = {
	key: 2,
	class: "selecto-canned-status",
	role: "status",
	"aria-live": "polite"
}, Tc = {
	key: 3,
	class: "selecto-canned-workspace"
}, Ec = {
	class: "selecto-canned-controls",
	"aria-label": "Search controls"
}, Dc = {
	key: 0,
	class: "selecto-canned-field"
}, Oc = ["for"], kc = ["id", "value"], Ac = ["value"], jc = ["data-selecto-control"], Mc = {
	key: 0,
	class: "selecto-canned-facet-search"
}, Nc = ["value", "onInput"], Pc = [
	"value",
	"checked",
	"onChange"
], Fc = { class: "selecto-canned-option__label" }, Ic = { class: "selecto-canned-option__count" }, Lc = {
	key: 1,
	class: "selecto-canned-note"
}, Rc = {
	key: 2,
	class: "selecto-canned-note"
}, zc = {
	key: 3,
	class: "selecto-canned-note selecto-canned-note--error"
}, Bc = ["data-selecto-control"], Vc = [
	"type",
	"step",
	"value",
	"aria-label",
	"onInput"
], Hc = ["data-selecto-control"], Uc = ["for"], Wc = [
	"id",
	"value",
	"onInput"
], Gc = ["aria-busy"], Kc = { class: "selecto-canned-results__meta" }, qc = {
	class: "selecto-canned-status",
	role: "status",
	"aria-live": "polite"
}, Jc = {
	key: 0,
	class: "selecto-canned-chip",
	role: "group",
	"aria-label": "Drilldown active"
}, Yc = { class: "selecto-canned-chip__detail" }, Xc = {
	key: 1,
	class: "selecto-alert selecto-canned-alert",
	role: "alert"
}, Zc = { key: 0 }, Qc = {
	key: 2,
	class: "selecto-canned-pagination",
	"aria-label": "Results pages, top"
}, $c = {
	key: 0,
	class: "selecto-canned-pagination__buttons"
}, el = ["disabled"], tl = [
	"aria-label",
	"aria-current",
	"onClick"
], nl = ["disabled"], rl = {
	key: 0,
	class: "selecto-canned-empty"
}, il = ["aria-label"], al = ["data-selecto-layout-kind"], ol = ["href", "onClick"], sl = [
	"href",
	"target",
	"rel"
], cl = ["aria-label"], ll = { key: 0 }, ul = ["href"], dl = { key: 0 }, fl = ["colspan"], pl = ["aria-label"], ml = ["aria-label", "onClick"], hl = ["href", "onClick"], gl = {
	key: 4,
	class: "selecto-canned-pagination",
	"aria-label": "Results pages, bottom"
}, _l = { class: "selecto-canned-pagination__buttons" }, vl = ["disabled"], yl = ["disabled"], bl = /* @__PURE__ */ sr({
	__name: "SelectoCannedPage",
	props: {
		adapter: {},
		pageId: {},
		theme: {},
		title: {}
	},
	setup(e) {
		let t = e, n = q(() => (ys(t.theme), vs(t.theme)));
		ms(n);
		let r = `selecto-canned-${Math.random().toString(36).slice(2)}`, i = `${r}-title`, a = ["min", "max"], o = /* @__PURE__ */ I(null), s = /* @__PURE__ */ I(null), c = /* @__PURE__ */ I({
			view: "",
			page: {
				number: 1,
				size: 25
			},
			controls: {},
			drilldown: null
		}), l = /* @__PURE__ */ I({}), u = /* @__PURE__ */ I(!1), d = /* @__PURE__ */ I(""), f = /* @__PURE__ */ I(null), p = /* @__PURE__ */ I(null), m = null, h = 0, g = q(() => t.title || o.value?.title || t.pageId), _ = q(() => s.value?.layout ?? null), v = q(() => s.value?.result.columns.filter((e) => !e.hidden) ?? []), y = q(() => s.value?.result.page?.totalRows ?? s.value?.result.rows.length ?? 0), b = q(() => zs(y.value, c.value.page.size)), x = q(() => Vs(c.value.page.number, b.value)), S = q(() => s.value ? Ws(s.value.result, s.value.view.kind) : {}), C = q(() => {
			let e = s.value?.view.kind;
			return e === "aggregate" ? "Aggregate Results" : e === "graph" ? "Graph Results" : "Detail Results";
		}), w = q(() => o.value?.recordLink), ee = q(() => w.value?.modalTitle ? {} : Ys(w.value?.target));
		Vn(() => [t.adapter, t.pageId], () => {
			te();
		}, { immediate: !0 }), Ar(() => m?.abort());
		async function te() {
			m?.abort(), h += 1;
			let e = h;
			if (o.value = null, s.value = null, d.value = "", f.value = null, !(!t.adapter.getPage || !t.adapter.queryPage)) try {
				let n = await t.adapter.getPage(t.pageId);
				if (e !== h) return;
				o.value = n, c.value = Ss(n), l.value = {}, await T(c.value);
			} catch (t) {
				if (e !== h) return;
				d.value = be(t).message;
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
				let a = await t.adapter.queryPage(ws(n, e), { signal: r.signal });
				if (i !== h || r.signal.aborted) return;
				s.value = a, c.value = Cs(n, a);
			} catch (e) {
				if (i !== h || r.signal.aborted) return;
				f.value = be(e);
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
			l.value = {}, T(js(c.value));
		}
		function E(e) {
			let t = o.value;
			t && T(Ns(c.value, t, e.target.value));
		}
		function ae(e, t, n) {
			let r = n.target.checked, i = As(ne(c.value), e, t, r);
			l.value = {
				...l.value,
				[e]: i.controls[e]
			}, T(i);
		}
		function D(e, t) {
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
		function O(e, t, n) {
			let r = n.target.value, i = l.value[e] ?? c.value.controls[e] ?? {};
			l.value = {
				...l.value,
				[e]: {
					...i,
					[t]: r === "" ? null : r
				}
			};
		}
		function k(e, t) {
			l.value = {
				...l.value,
				[e]: { value: t.target.value }
			};
		}
		function oe(e, t) {
			let n = (l.value[e] ?? c.value.controls[e])?.[t];
			return n == null ? "" : String(n);
		}
		function A(e) {
			return [
				"number",
				"date",
				"datetime-local"
			].includes(e.inputType) ? e.inputType : "text";
		}
		function se(e) {
			let t = c.value.controls[e.id]?.values ?? [];
			return Hs(e, s.value?.facets[e.id], t);
		}
		function ce(e) {
			T(Bs(c.value, e, b.value));
		}
		function le(e) {
			return o.value?.views.find((t) => t.id === e)?.label ?? e;
		}
		function ue() {
			T(Ls(c.value));
		}
		function de(e) {
			let t = s.value;
			if (!t || !Ps(t.view.kind)) return;
			let n = Fs(t.result, e);
			if (n) return v.value.some((e) => e.id === n.columnId) ? n.columnId : v.value.find((e) => S.value[e.id] === "group")?.id;
		}
		function pe(e) {
			let t = o.value, n = s.value;
			if (!t || !n) return;
			let r = Fs(n.result, e);
			r && T(Is(c.value, t, n.view.id, r));
		}
		function me(e) {
			let t = s.value?.result.rowMeta?.[e]?.rollupKind;
			return t ? `selecto-rollup-row selecto-rollup-row--${t}` : void 0;
		}
		function he(e, t) {
			return Gs(e[t.id], t, S.value[t.id] ?? "detail");
		}
		function ge(e, t) {
			if (s.value?.view.kind !== "detail" || e[t.id] === null || e[t.id] === void 0 || e[t.id] === "") return;
			let n = w.value;
			if (n && t.id === n.field) return Xs(n, e);
			if (t.link) return Xs({
				urlTemplate: t.link.urlTemplate,
				idField: t.link.targetField
			}, e);
		}
		function _e(e, t, n) {
			return Zs(e, t[e.id], {
				resultRow: s.value?.result.rows[n],
				resultColumns: s.value?.result.columns,
				recordLink: w.value
			});
		}
		function ve(e, t) {
			let n = w.value?.modalTitle;
			!n || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || (e.preventDefault(), p.value = {
				title: n,
				href: t
			});
		}
		function ye(e) {
			return e === "integer" || e === "decimal" || e === "float";
		}
		function be(e) {
			let t = e instanceof Error && e.message ? e.message : "The page could not be loaded.", n = e?.issues;
			return {
				message: t,
				issues: Array.isArray(n) ? n.map((e) => {
					let t = e, n = typeof t.message == "string" ? t.message : String(e);
					return typeof t.path == "string" && t.path ? `${t.path}: ${n}` : n;
				}) : []
			};
		}
		return (t, m) => (B(), V("section", {
			class: "selecto-canned-page selecto-theme-scope",
			"aria-labelledby": i,
			"aria-busy": u.value ? "true" : void 0,
			style: fe(n.value.style),
			"data-selecto-color-scheme": n.value.scheme
		}, [
			U("header", bc, [U("div", null, [U("h1", { id: i }, M(g.value), 1), o.value?.description ? (B(), V("p", xc, M(o.value.description), 1)) : K("", !0)])]),
			!e.adapter.getPage || !e.adapter.queryPage ? (B(), V("p", Sc, "Canned pages are unavailable for this host.")) : d.value && !o.value ? (B(), V("div", Cc, M(d.value), 1)) : o.value ? K("", !0) : (B(), V("p", wc, "Loading page…")),
			o.value ? (B(), V("div", Tc, [U("aside", Ec, [U("form", {
				class: "selecto-canned-form",
				onSubmit: rs(re, ["prevent"])
			}, [
				m[6] ||= U("p", { class: "selecto-canned-eyebrow" }, "Views and filters", -1),
				o.value.views.length > 1 ? (B(), V("div", Dc, [U("label", { for: `${r}-view` }, "View", 8, Oc), U("select", {
					id: `${r}-view`,
					value: c.value.view,
					onChange: E
				}, [(B(!0), V(z, null, R(o.value.views, (e) => (B(), V("option", {
					key: e.id,
					value: e.id
				}, M(e.label), 9, Ac))), 128))], 40, kc)])) : K("", !0),
				(B(!0), V(z, null, R(o.value.controls, (e) => (B(), V(z, { key: e.id }, [e.kind === "facet" ? (B(), V("fieldset", {
					key: 0,
					class: "selecto-canned-facet",
					"data-selecto-control": e.id
				}, [
					U("legend", null, M(e.label), 1),
					e.searchable ? (B(), V("label", Mc, [G(" Find " + M(e.label) + " options ", 1), U("input", {
						type: "search",
						value: l.value[e.id]?.search ?? "",
						maxlength: "100",
						onInput: (t) => D(e.id, t)
					}, null, 40, Nc)])) : K("", !0),
					(B(!0), V(z, null, R(se(e), (t) => (B(), V("label", {
						key: L(Us)(t.value),
						class: j(["selecto-canned-option", { "is-empty": t.count === 0 }])
					}, [
						U("input", {
							type: "checkbox",
							value: String(t.value),
							checked: t.selected,
							onChange: (n) => ae(e.id, t.value, n)
						}, null, 40, Pc),
						U("span", Fc, M(t.label ?? "(missing)"), 1),
						U("span", Ic, "(" + M(t.count) + ")", 1)
					], 2))), 128)),
					se(e).length === 0 && !s.value?.facets[e.id]?.error ? (B(), V("p", Lc, " No values. ")) : K("", !0),
					s.value?.facets[e.id]?.truncated ? (B(), V("p", Rc, "More values are available.")) : K("", !0),
					s.value?.facets[e.id]?.error ? (B(), V("p", zc, " Counts for " + M(e.label) + " could not be loaded. ", 1)) : K("", !0)
				], 8, jc)) : e.kind === "range" ? (B(), V("fieldset", {
					key: 1,
					class: "selecto-canned-range",
					"data-selecto-control": e.id
				}, [U("legend", null, M(e.label), 1), (B(), V(z, null, R(a, (t) => U("label", { key: t }, [G(M(t === "min" ? "Min" : "Max") + " ", 1), U("input", {
					type: A(e),
					step: A(e) === "number" ? "any" : void 0,
					value: oe(e.id, t),
					"aria-label": `${t === "min" ? "Minimum" : "Maximum"} ${e.label}`,
					onInput: (n) => O(e.id, t, n)
				}, null, 40, Vc)])), 64))], 8, Bc)) : e.kind === "search" ? (B(), V("div", {
					key: 2,
					class: "selecto-canned-field",
					"data-selecto-control": e.id
				}, [U("label", { for: `${r}-search-${e.id}` }, M(e.label), 9, Uc), U("input", {
					id: `${r}-search-${e.id}`,
					type: "search",
					value: l.value[e.id]?.value ?? "",
					onInput: (t) => k(e.id, t)
				}, null, 40, Wc)], 8, Hc)) : K("", !0)], 64))), 128)),
				U("div", { class: "selecto-canned-actions" }, [m[5] ||= U("button", {
					class: "selecto-button selecto-button--primary",
					type: "submit"
				}, "Apply filters", -1), U("button", {
					class: "selecto-button",
					type: "button",
					onClick: ie
				}, "Reset")])
			], 32)]), U("section", {
				class: "selecto-canned-results",
				"aria-label": "Search results",
				"aria-busy": u.value ? "true" : void 0
			}, [
				U("div", Kc, [U("h2", null, M(C.value), 1), U("p", qc, [u.value ? (B(), V(z, { key: 0 }, [G("Loading results…")], 64)) : s.value ? (B(), V(z, { key: 1 }, [
					U("strong", null, M(y.value), 1),
					G(" " + M(y.value === 1 ? "row" : "rows") + " matched · ", 1),
					U("strong", null, M(b.value), 1),
					G(" " + M(b.value === 1 ? "page" : "pages"), 1)
				], 64)) : K("", !0)])]),
				c.value.drilldown ? (B(), V("div", Jc, [U("span", null, [
					m[7] ||= U("strong", null, "Drilldown active:", -1),
					G(" showing matching detail rows from " + M(le(c.value.drilldown.view)) + " ", 1),
					U("span", Yc, "(" + M(L(Rs)(c.value.drilldown)) + ")", 1)
				]), U("button", {
					class: "selecto-button selecto-button--small",
					type: "button",
					onClick: ue
				}, "Clear drilldown")])) : K("", !0),
				f.value ? (B(), V("div", Xc, [U("p", null, M(f.value.message), 1), f.value.issues.length > 0 ? (B(), V("ul", Zc, [(B(!0), V(z, null, R(f.value.issues, (e, t) => (B(), V("li", { key: t }, M(e), 1))), 128))])) : K("", !0)])) : K("", !0),
				s.value ? (B(), V("nav", Qc, [U("span", null, "Page " + M(c.value.page.number) + " of " + M(b.value), 1), b.value > 1 ? (B(), V("div", $c, [
					U("button", {
						class: "selecto-button",
						type: "button",
						disabled: c.value.page.number <= 1,
						onClick: m[0] ||= (e) => ce(c.value.page.number - 1)
					}, "Previous", 8, el),
					(B(!0), V(z, null, R(x.value, (e) => (B(), V("button", {
						key: e,
						class: "selecto-button",
						type: "button",
						"aria-label": e === c.value.page.number ? `Page ${e}, current page` : `Page ${e}`,
						"aria-current": e === c.value.page.number ? "page" : void 0,
						onClick: (t) => ce(e)
					}, M(e), 9, tl))), 128)),
					U("button", {
						class: "selecto-button",
						type: "button",
						disabled: c.value.page.number >= b.value,
						onClick: m[1] ||= (e) => ce(c.value.page.number + 1)
					}, "Next", 8, nl)
				])) : K("", !0)])) : K("", !0),
				s.value ? (B(), V("div", {
					key: 3,
					class: j(["selecto-canned-table-wrap", { "is-loading": u.value }])
				}, [s.value.result.rows.length === 0 ? (B(), V("p", rl, "No rows match these filters.")) : K("", !0), _.value ? (B(), V("table", {
					key: 1,
					class: "selecto-table selecto-canned-table",
					"aria-label": `${s.value.view.label} results`
				}, [U("thead", null, [U("tr", null, [(B(!0), V(z, null, R(_.value.columns, (e) => (B(), V("th", {
					key: e.id,
					scope: "col"
				}, M(e.label), 1))), 128))])]), U("tbody", null, [(B(!0), V(z, null, R(_.value.rows, (e, t) => (B(), V("tr", { key: t }, [(B(!0), V(z, null, R(_.value.columns, (n) => (B(), V("td", {
					key: n.id,
					"data-selecto-layout-kind": n.kind
				}, [(B(!0), V(z, null, R([_e(n, e, t)], (e) => (B(), V(z, { key: n.id }, [e.kind === "record" ? (B(), V("a", Sa({
					key: 0,
					class: "selecto-object-link",
					href: e.href
				}, { ref_for: !0 }, ee.value, { onClick: (t) => ve(t, e.href) }), M(e.text), 17, ol)) : e.kind === "link" ? (B(), V("a", {
					key: 1,
					class: "selecto-object-link",
					href: e.href,
					target: e.target,
					rel: e.rel
				}, M(e.text), 9, sl)) : e.kind === "nested" ? (B(), V("table", {
					key: 2,
					class: "selecto-nested-table selecto-canned-nested",
					"aria-label": `${n.label} related rows`
				}, [e.fields.length > 0 ? (B(), V("thead", ll, [U("tr", null, [(B(!0), V(z, null, R(e.fields, (e) => (B(), V("th", {
					key: e.id,
					scope: "col"
				}, M(e.label), 1))), 128))])])) : K("", !0), U("tbody", null, [(B(!0), V(z, null, R(e.rows, (t, n) => (B(), V("tr", { key: n }, [(B(!0), V(z, null, R(e.fields, (e) => (B(), V("td", { key: e.id }, [t[e.id]?.href ? (B(), V("a", {
					key: 0,
					class: "selecto-object-link",
					href: t[e.id].href
				}, M(t[e.id].text), 9, ul)) : (B(), V(z, { key: 1 }, [G(M(t[e.id]?.text ?? ""), 1)], 64))]))), 128))]))), 128)), e.rows.length === 0 ? (B(), V("tr", dl, [U("td", {
					class: "selecto-nested-empty",
					colspan: Math.max(e.fields.length, 1)
				}, "No data", 8, fl)])) : K("", !0)])], 8, cl)) : (B(), V(z, { key: 3 }, [G(M(e.text), 1)], 64))], 64))), 128))], 8, al))), 128))]))), 128))])], 8, il)) : s.value.result.rows.length > 0 ? (B(), V("table", {
					key: 2,
					class: "selecto-table selecto-canned-table",
					"aria-label": `${s.value.view.label} results`
				}, [U("thead", null, [U("tr", null, [(B(!0), V(z, null, R(v.value, (e) => (B(), V("th", {
					key: e.id,
					scope: "col",
					class: j({ "selecto-numeric": ye(e.type) })
				}, M(e.label), 3))), 128))])]), U("tbody", null, [(B(!0), V(z, null, R(s.value.result.rows, (e, t) => (B(), V("tr", {
					key: t,
					class: j(me(t))
				}, [(B(!0), V(z, null, R(v.value, (n) => (B(), V("td", {
					key: n.id,
					class: j({ "selecto-numeric": ye(n.type) })
				}, [de(t) === n.id ? (B(), V("button", {
					key: 0,
					class: "selecto-drilldown-link selecto-canned-drilldown",
					type: "button",
					"aria-label": `Show matching items for ${he(e, n)}`,
					onClick: (e) => pe(t)
				}, M(he(e, n)), 9, ml)) : ge(e, n) ? (B(), V("a", Sa({
					key: 1,
					class: "selecto-object-link",
					href: ge(e, n)
				}, { ref_for: !0 }, ee.value, { onClick: (t) => ve(t, ge(e, n)) }), M(he(e, n)), 17, hl)) : (B(), V(z, { key: 2 }, [G(M(he(e, n)), 1)], 64))], 2))), 128))], 2))), 128))])], 8, pl)) : K("", !0)], 2)) : K("", !0),
				s.value && b.value > 1 ? (B(), V("nav", gl, [U("span", null, "Page " + M(c.value.page.number) + " of " + M(b.value), 1), U("div", _l, [U("button", {
					class: "selecto-button",
					type: "button",
					disabled: c.value.page.number <= 1,
					onClick: m[2] ||= (e) => ce(c.value.page.number - 1)
				}, "Previous", 8, vl), U("button", {
					class: "selecto-button",
					type: "button",
					disabled: c.value.page.number >= b.value,
					onClick: m[3] ||= (e) => ce(c.value.page.number + 1)
				}, "Next", 8, yl)])])) : K("", !0)
			], 8, Gc)])) : K("", !0),
			p.value ? (B(), H(vc, {
				key: 4,
				title: p.value.title,
				href: p.value.href,
				onClose: m[4] ||= (e) => p.value = null
			}, null, 8, ["title", "href"])) : K("", !0)
		], 12, yc));
	}
}), xl = [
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
], Sl = new Set(xl.map((e) => e.value)), Cl = (e, t = 2) => String(e).padStart(t, "0");
function wl(e, t, n) {
	if (!n || !Sl.has(n)) return;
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
	let s = o.getUTCFullYear(), c = o.getUTCMonth() + 1, l = o.getUTCDate(), u = `${Cl(s, 4)}-${Cl(c)}-${Cl(l)}`, d = o.getUTCDay() || 7, f = new Date(Date.UTC(s, c - 1, l + 4 - d)), p = f.getUTCFullYear(), m = Math.ceil(((f.getTime() - Date.UTC(p, 0, 1)) / 864e5 + 1) / 7), h = `${Cl(p, 4)}-W${Cl(m)}`, g = o.toISOString();
	switch (n) {
		case "iso8601": return i ? u : g.replace(/\.\d{3}Z$/, "Z");
		case "rfc3339_millis": return g;
		case "epoch_seconds": return String(Math.floor(o.getTime() / 1e3));
		case "epoch_milliseconds": return String(o.getTime());
		case "day": return u;
		case "time": return `${Cl(o.getUTCHours())}:${Cl(o.getUTCMinutes())}:${Cl(o.getUTCSeconds())}`;
		case "day_hour": return `${u} ${Cl(o.getUTCHours())}`;
		case "week":
		case "iso_week": return h;
		case "iso_week_date": return `${h}-${d}`;
		case "month": return `${Cl(s, 4)}-${Cl(c)}`;
		case "quarter": return `${Cl(s, 4)}-Q${Math.ceil(c / 3)}`;
		case "year": return Cl(s, 4);
		case "month_of_year": return Cl(c);
		case "day_of_month": return Cl(l);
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
		case "day_of_year": return Cl(Math.floor((Date.UTC(s, c - 1, l) - Date.UTC(s, 0, 1)) / 864e5) + 1, 3);
		case "hour": return Cl(o.getUTCHours());
		case "timezone_offset": return "+00:00";
	}
	return String(e);
}
//#endregion
//#region src/api/protocol.ts
var Tl = {
	domainDescriptor: "selecto.spa.domain-descriptor/v1",
	queryRequest: "selecto.spa.query-request/v1",
	queryResponse: "selecto.spa.query-response/v1",
	actionPreview: "selecto.spa.action-preview/v1",
	actionResult: "selecto.spa.action-result/v1",
	error: "selecto.spa.error/v1"
}, El = [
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
new Set(El.flatMap((e) => e.choices.map((e) => e.value)));
var Dl = /* @__PURE__ */ new Set([
	"last_14_days",
	"last_3_months",
	"this_and_last_month",
	"this_and_last_year"
]);
function Ol(e) {
	let t = e?.metadata?.canonical?.dateShortcuts;
	return El.map((e) => ({
		...e,
		choices: e.choices.filter((e) => t ? t.includes(e.value) : !Dl.has(e.value))
	})).filter((e) => e.choices.length);
}
function kl() {
	return {
		conjunction: "and",
		items: []
	};
}
function Al(e) {
	return {
		selected: e.defaults?.selected ?? Pl(e).slice(0, 5).map((e) => e.id),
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
function jl(e) {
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
		...xl,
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
		...xl,
		{
			value: "datetime_short",
			label: "Short date and time"
		},
		{
			value: "datetime_medium",
			label: "Medium date and time"
		}
	] : e === "time" ? [
		...xl,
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
function Ml(e) {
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
function Nl(e) {
	let t = Ml(e.type), n = e.metadata?.canonical;
	if (!n) return t;
	let r = {
		buckets: "numeric",
		year_buckets: "year",
		age_buckets: "elapsed_days",
		custom_buckets: "relative_days"
	};
	return t.filter(({ value: e }) => n.groupFormats?.includes(e) || n.buckets?.includes(r[e] ?? ""));
}
function Pl(e) {
	return e.fields.filter((e) => e.selectable !== !1);
}
function Fl(e) {
	return e.filterOperators?.[0] ?? "equals";
}
//#endregion
//#region src/api/stateCodec.ts
var Il = 65536, Ll = "selecto_state", Rl = "selecto_saved_view";
function zl(e) {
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
function Bl(e) {
	return {
		schema: Tl.queryRequest,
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
function Vl(e) {
	return encodeURIComponent(JSON.stringify(e));
}
function Hl(e) {
	if (new TextEncoder().encode(e).byteLength > Il) throw Error("Selecto explorer snapshot exceeds the 64 KiB limit.");
	return Gl(JSON.parse(decodeURIComponent(e)));
}
function Ul(e, t = new URLSearchParams()) {
	return t.set(Ll, Vl(e)), t;
}
function Wl(e) {
	let t = e.get(Ll);
	return t ? Hl(t) : null;
}
function Gl(e) {
	let t = lu(e, "snapshot");
	if (t.version !== void 0 && t.version !== 2) throw hu("snapshot.version", "unsupported state version");
	let n = lu(t.state, "snapshot.state");
	t.version === 2 && (Kl(t, [
		"version",
		"domainId",
		"view",
		"state",
		"filters",
		"page",
		"publication",
		"presentation"
	], "snapshot"), Kl(n, [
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
	], "snapshot.state"), ql(t, n));
	let r = Ql(n.fieldConfigs, "snapshot.state.fieldConfigs"), i = Ql(n.groupConfigs, "snapshot.state.groupConfigs"), a = su(n.graph, "snapshot.state.graph"), o = Zl(n.queryLibrary, "snapshot.state.queryLibrary"), s = Xl(n.queryOptions, "snapshot.state.queryOptions");
	return {
		...t.version === 2 ? { version: 2 } : {},
		...t.publication === void 0 ? {} : { publication: Jl(t.publication) },
		...t.presentation === void 0 ? {} : { presentation: Yl(t.presentation) },
		domainId: du(t.domainId, "snapshot.domainId"),
		view: du(t.view, "snapshot.view"),
		state: {
			selected: fu(n.selected ?? [], "snapshot.state.selected"),
			preventDenormalization: n.preventDenormalization === void 0 || mu(n.preventDenormalization, "snapshot.state.preventDenormalization"),
			...n.rowClickAction === void 0 ? {} : { rowClickAction: du(n.rowClickAction, "snapshot.state.rowClickAction") },
			...r === void 0 ? {} : { fieldConfigs: r },
			orderBy: eu(n.orderBy ?? [], "snapshot.state.orderBy"),
			groupBy: fu(n.groupBy ?? [], "snapshot.state.groupBy"),
			...i === void 0 ? {} : { groupConfigs: i },
			rollup: n.rollup === void 0 || mu(n.rollup, "snapshot.state.rollup"),
			...n.aggregateGrid === void 0 ? {} : { aggregateGrid: mu(n.aggregateGrid, "snapshot.state.aggregateGrid") },
			...n.aggregateGridColorize === void 0 ? {} : { aggregateGridColorize: mu(n.aggregateGridColorize, "snapshot.state.aggregateGridColorize") },
			...n.aggregateGridColorScale === void 0 ? {} : { aggregateGridColorScale: xu(n.aggregateGridColorScale, "snapshot.state.aggregateGridColorScale") },
			...n.columns === void 0 ? {} : { columns: Su(n.columns, "snapshot.state.columns") },
			aggregates: tu(n.aggregates ?? [], "snapshot.state.aggregates"),
			...a === void 0 ? {} : { graph: a },
			...o === void 0 ? {} : { queryLibrary: o },
			...s === void 0 ? {} : { queryOptions: s }
		},
		filters: au(t.filters ?? kl(), "snapshot.filters"),
		page: cu(t.page, "snapshot.page")
	};
}
function Kl(e, t, n) {
	for (let r of Object.keys(e)) if (!t.includes(r)) throw hu(`${n}.${r}`, "unsupported state member");
}
function ql(e, t) {
	let n = (e, t, n) => {
		e !== void 0 && Kl(lu(e, n), t, n);
	}, r = (e, t, n) => {
		e !== void 0 && uu(e, t).forEach((e, r) => n(e, `${t}.${r}`));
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
		let i = lu(e, t);
		n(i, ["conjunction", "items"], t), r(i.items, `${t}.items`, (e, t) => {
			let r = lu(e, t);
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
	for (let e of ["fieldConfigs", "groupConfigs"]) t[e] !== void 0 && Object.entries(lu(t[e], `snapshot.state.${e}`)).forEach(([t, n]) => a(n, `snapshot.state.${e}.${t}`));
	if (n(t.queryLibrary, [
		"view",
		"segments",
		"parameters"
	], "snapshot.state.queryLibrary"), t.graph !== void 0) {
		let e = lu(t.graph, "snapshot.state.graph");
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
			let r = lu(e, t);
			n(r.transform, [
				"type",
				"window",
				"alpha"
			], `${t}.transform`);
		});
	}
}
function Jl(e) {
	let t = lu(e, "snapshot.publication");
	return {
		fingerprint: du(t.fingerprint, "snapshot.publication.fingerprint"),
		...t.publication === void 0 ? {} : { publication: du(t.publication, "snapshot.publication.publication") }
	};
}
function Yl(e) {
	let t = lu(e, "snapshot.presentation"), n = t.timezone === void 0 ? void 0 : du(t.timezone, "snapshot.presentation.timezone");
	if (n !== void 0) try {
		new Intl.DateTimeFormat("en", { timeZone: n });
	} catch {
		throw hu("snapshot.presentation.timezone", "unknown execution timezone");
	}
	return {
		...n === void 0 ? {} : { timezone: n },
		...t.locale === void 0 ? {} : { locale: du(t.locale, "snapshot.presentation.locale") },
		...t.asOf === void 0 ? {} : { asOf: du(t.asOf, "snapshot.presentation.asOf") }
	};
}
function Xl(e, t) {
	if (e === void 0) return;
	let n = lu(e, t), r = {};
	for (let [e, i] of Object.entries(n)) {
		if (e.length === 0) throw hu(t, "expected non-empty query option names");
		r[e] = du(i, `${t}.${e}`);
	}
	return Object.keys(r).length > 0 ? r : void 0;
}
function Zl(e, t) {
	if (e === void 0) return;
	let n = lu(e, t), r = lu(n.parameters ?? {}, `${t}.parameters`);
	return {
		...n.view === void 0 ? {} : { view: du(n.view, `${t}.view`) },
		segments: fu(n.segments ?? [], `${t}.segments`),
		parameters: r
	};
}
function Ql(e, t) {
	if (e !== void 0) return Object.fromEntries(Object.entries(lu(e, t)).map(([e, n]) => {
		if (e.length === 0) throw hu(t, "expected non-empty field IDs");
		return [e, $l(n, `${t}.${e}`)];
	}));
}
function $l(e, t) {
	let n = lu(e, t), r = n.format === void 0 ? void 0 : ru(n.format, `${t}.format`), i = n.groupFormat === void 0 ? void 0 : iu(n.groupFormat, `${t}.groupFormat`), a = n.prefixLength === void 0 ? void 0 : pu(n.prefixLength, `${t}.prefixLength`);
	if (a !== void 0 && (a < 1 || a > 10)) throw hu(`${t}.prefixLength`, "expected an integer from 1 to 10");
	return {
		...n.alias === void 0 ? {} : { alias: du(n.alias, `${t}.alias`) },
		...r === void 0 ? {} : { format: r },
		...i === void 0 ? {} : { groupFormat: i },
		...n.bucketRanges === void 0 ? {} : { bucketRanges: du(n.bucketRanges, `${t}.bucketRanges`) },
		...a === void 0 ? {} : { prefixLength: a },
		...n.excludeArticles === void 0 ? {} : { excludeArticles: mu(n.excludeArticles, `${t}.excludeArticles`) }
	};
}
function eu(e, t) {
	return uu(e, t).map((e, n) => {
		let r = lu(e, `${t}.${n}`), i = du(r.direction, `${t}.${n}.direction`);
		if (i !== "asc" && i !== "desc") throw hu(`${t}.${n}.direction`, "expected 'asc' or 'desc'");
		return {
			field: du(r.field, `${t}.${n}.field`),
			direction: i
		};
	});
}
function tu(e, t) {
	return uu(e, t).map((e, n) => nu(e, `${t}.${n}`));
}
function nu(e, t) {
	let n = lu(e, t), r = du(n.function, `${t}.function`);
	if (!gu.includes(r)) throw hu(`${t}.function`, "expected a supported aggregate function");
	return {
		field: du(n.field, `${t}.field`),
		function: r,
		...n.alias === void 0 ? {} : { alias: du(n.alias, `${t}.alias`) },
		...n.format === void 0 ? {} : { format: ru(n.format, `${t}.format`) },
		...n.ignoreNulls === void 0 ? {} : { ignoreNulls: n.ignoreNulls === "auto" ? "auto" : mu(n.ignoreNulls, `${t}.ignoreNulls`) },
		...n.bucketRanges === void 0 ? {} : { bucketRanges: du(n.bucketRanges, `${t}.bucketRanges`) }
	};
}
function ru(e, t) {
	let n = du(e, t);
	if (!yu.includes(n)) throw hu(t, "expected a supported display format");
	return n;
}
function iu(e, t) {
	let n = du(e, t);
	if (!bu.includes(n)) throw hu(t, "expected a supported group format");
	return n;
}
function au(e, t) {
	let n = lu(e, t), r = du(n.conjunction, `${t}.conjunction`);
	if (r !== "and" && r !== "or") throw hu(`${t}.conjunction`, "expected 'and' or 'or'");
	return {
		conjunction: r,
		items: uu(n.items, `${t}.items`).map((e, n) => {
			let r = `${t}.items.${n}`, i = lu(e, r);
			return "items" in i ? au(i, r) : ou(i, r);
		})
	};
}
function ou(e, t) {
	let n = du(e.operator, `${t}.operator`);
	if (!_u.includes(n)) throw hu(`${t}.operator`, "expected a supported filter operator");
	return {
		id: e.id === void 0 ? t : du(e.id, `${t}.id`),
		field: du(e.field, `${t}.field`),
		operator: n,
		...e.value === void 0 ? {} : { value: e.value },
		...e.valueTo === void 0 ? {} : { valueTo: e.valueTo },
		...e.promoted === void 0 ? {} : { promoted: mu(e.promoted, `${t}.promoted`) },
		...e.groupConfig === void 0 ? {} : { groupConfig: $l(e.groupConfig, `${t}.groupConfig`) }
	};
}
function su(e, t) {
	if (e === void 0) return;
	let n = lu(e, t), r = n.chartType === void 0 ? void 0 : du(n.chartType, `${t}.chartType`);
	if (r !== void 0 && !vu.includes(r)) throw hu(`${t}.chartType`, "expected a supported chart type");
	let i = n.seriesGroup ?? n.series, a = n.valueScale === void 0 ? void 0 : xu(n.valueScale, `${t}.valueScale`), o = n.xScale === void 0 ? void 0 : xu(n.xScale, `${t}.xScale`), s = n.relativeMultiplier === void 0 || n.relativeMultiplier === null ? void 0 : n.relativeMultiplier === "min" || n.relativeMultiplier === "max" ? n.relativeMultiplier : (() => {
		throw hu(`${t}.relativeMultiplier`, "expected 'min' or 'max'");
	})();
	return {
		...n.xAxis === void 0 ? {} : { xAxis: du(n.xAxis, `${t}.xAxis`) },
		...n.yAxis === void 0 ? {} : { yAxis: nu(n.yAxis, `${t}.yAxis`) },
		...i === void 0 ? {} : { seriesGroup: du(i, `${t}.seriesGroup`) },
		...n.showTable === void 0 ? {} : { showTable: mu(n.showTable, `${t}.showTable`) },
		...n.measures === void 0 ? {} : { measures: Cu(n.measures, `${t}.measures`) },
		...r === void 0 ? {} : { chartType: r },
		...a === void 0 ? {} : { valueScale: a },
		...o === void 0 ? {} : { xScale: o },
		...n.showValues === void 0 ? {} : { showValues: mu(n.showValues, `${t}.showValues`) },
		...s === void 0 ? {} : { relativeMultiplier: s },
		...n.colorBy === void 0 ? {} : { colorBy: du(n.colorBy, `${t}.colorBy`) },
		...n.patternBy === void 0 ? {} : { patternBy: du(n.patternBy, `${t}.patternBy`) },
		...n.palette === void 0 ? {} : { palette: du(n.palette, `${t}.palette`) },
		...n.colorPalette && typeof n.colorPalette == "object" && !Array.isArray(n.colorPalette) ? { colorPalette: n.colorPalette } : {},
		...Array.isArray(n.referenceLines) ? { referenceLines: n.referenceLines } : {}
	};
}
function cu(e, t) {
	if (e === void 0) return;
	let n = lu(e, t), r = pu(n.number, `${t}.number`), i = pu(n.size, `${t}.size`);
	if (r < 1) throw hu(`${t}.number`, "expected a positive integer");
	if (i < 1 || i > 500) throw hu(`${t}.size`, "expected an integer from 1 through 500");
	return {
		number: r,
		size: i
	};
}
function lu(e, t) {
	if (typeof e != "object" || !e || Array.isArray(e)) throw hu(t, "expected an object");
	return e;
}
function uu(e, t) {
	if (!Array.isArray(e)) throw hu(t, "expected an array");
	return e;
}
function du(e, t) {
	if (typeof e != "string" || e.length === 0) throw hu(t, "expected a non-empty string");
	return e;
}
function fu(e, t) {
	return uu(e, t).map((e, n) => du(e, `${t}.${n}`));
}
function pu(e, t) {
	if (!Number.isInteger(e)) throw hu(t, "expected an integer");
	return e;
}
function mu(e, t) {
	if (typeof e != "boolean") throw hu(t, "expected a boolean");
	return e;
}
function hu(e, t) {
	return /* @__PURE__ */ Error(`Invalid Selecto explorer snapshot at ${e}: ${t}.`);
}
var gu = [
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
], _u = [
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
], vu = [
	"bar",
	"horizontal_bar",
	"stacked_bar",
	"line",
	"area",
	"pie",
	"doughnut",
	"scatter",
	"dumbbell"
], yu = [
	...xl.map((e) => e.value),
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
], bu = [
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
function xu(e, t) {
	if (e !== "linear" && e !== "log") throw hu(t, "expected 'linear' or 'log'");
	return e;
}
function Su(e, t) {
	return uu(e, t).map((e, n) => {
		let r = lu(e, `${t}.${n}`);
		return {
			field: du(r.field, `${t}.${n}.field`),
			...r.alias === void 0 ? {} : { alias: du(r.alias, `${t}.${n}.alias`) },
			...r.format === void 0 ? {} : { format: ru(r.format, `${t}.${n}.format`) }
		};
	});
}
function Cu(e, t) {
	return uu(e, t).map((e, n) => {
		let r = lu(e, `${t}.${n}`), i = `${t}.${n}`, a = (e) => r[e] === void 0 ? {} : { [e]: typeof r[e] == "string" ? r[e] : du(r[e], `${i}.${e}`) }, o;
		if (r.transform !== void 0) {
			let e = lu(r.transform, `${i}.transform`);
			o = {
				type: du(e.type, `${i}.transform.type`),
				...e.window === void 0 ? {} : { window: pu(e.window, `${i}.transform.window`) },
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
function wu(e) {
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
function Tu(e) {
	try {
		let t = Gl({
			...e,
			state: wu(e.state)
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
var Eu = /* @__PURE__ */ t({
	CanonicalHttpError: () => Du,
	CanonicalWireError: () => J,
	EXPLORER_PROFILE: () => Bd,
	assertAsOf: () => Zu,
	assertCatalog: () => zu,
	assertColumn: () => Ku,
	assertDomain: () => Hu,
	assertError: () => Uu,
	assertExactResultNumbers: () => rd,
	assertExplorerFeatures: () => Xd,
	assertExplorerResult: () => ef,
	assertManifest: () => Bu,
	assertNestedDetailFeatures: () => Ed,
	assertNestedDetailQuery: () => Nd,
	assertNestedDetailResult: () => zd,
	assertNestedDetailScalar: () => Md,
	assertPeriodOn: () => Yu,
	assertQueryResult: () => ed,
	assertRootPredicateFeatures: () => md,
	assertRootPredicateQuery: () => gd,
	assertRootPredicateResult: () => xd,
	assertRootScalar: () => hd,
	assertScalar: () => $u,
	assertTimezone: () => _d,
	assertUnicode: () => od,
	buildExplorerRequest: () => Zd,
	buildNestedDetailRequest: () => Fd,
	buildRemoteRequest: () => id,
	buildRootPredicateRequest: () => yd,
	canonicalRootFields: () => pd,
	createCanonicalClient: () => ad,
	encodeNestedDetailContext: () => Ad,
	explorerAggregates: () => Wd,
	explorerExportMediaTypes: () => Vd,
	explorerFieldTypes: () => Hd,
	explorerGroupFormats: () => Ud,
	integer: () => Nu,
	keys: () => Iu,
	markNestedDetailRefusal: () => Au,
	nestedDetailContext: () => Od,
	nestedDetailRefusal: () => ku,
	nonEmptyString: () => Mu,
	parseCanonicalRequestText: () => bd,
	parseNestedDetailRequestText: () => Id,
	parseStrictJSON: () => sd,
	record: () => Y,
	routePath: () => Vu,
	safePath: () => ju
}), J = class extends Error {
	constructor(e, t, n) {
		super(`${e}: ${t}`), this.name = "CanonicalWireError", this.code = "invalid_response", this.path = e, n !== void 0 && (this.validationReason = n);
	}
}, Du = class extends Error {
	constructor(e, t) {
		super(t.error.message), this.name = "CanonicalHttpError", this.status = e, this.code = t.error.code, this.details = t.error.details, this.requestId = t.meta?.request_id, this.envelope = t;
	}
}, Ou = Object.freeze(Object.assign(Object.create(null), {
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
function ku(e) {
	try {
		let t = e?.nestedDetailRefusalReason, n = e?.nestedDetailRefusalFamily;
		return typeof t == "string" && Object.hasOwn(Ou, t) && n === Ou[t] ? {
			reason: t,
			family: n
		} : null;
	} catch {
		return null;
	}
}
function Au(e, t) {
	if (!Object.hasOwn(Ou, t)) throw TypeError("Unknown nested refusal reason");
	return !(e instanceof Error) || ku(e) || !Object.isExtensible(e) || Object.hasOwn(e, "nestedDetailRefusalReason") || Object.hasOwn(e, "nestedDetailRefusalFamily") || Object.defineProperties(e, {
		nestedDetailRefusalReason: { value: t },
		nestedDetailRefusalFamily: { value: Ou[t] }
	}), e;
}
function ju(e) {
	if (typeof e != "string" || !/^\/(?!\/)[A-Za-z0-9._~!$&'()*+,;=:@%/-]+$/.test(e) || e.includes("//")) throw new J("path", "expected an absolute same-origin path");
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
			throw new J("path", "invalid escaping");
		}
		if (e === "." || e === ".." || /[\\/\u0000-\u0020]/.test(e)) throw new J("path", "unsafe path segment");
	}
	return e;
}
function Y(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw new J(t, "expected an object");
	return e;
}
function Mu(e, t) {
	if (typeof e != "string" || !e.length) throw new J(t, "expected a non-empty string");
	return e;
}
function Nu(e, t, n = 0) {
	if (!Number.isSafeInteger(e) || e < n) throw new J(t, `expected an integer >= ${n}`);
	return e;
}
function Pu(e, t) {
	if (typeof e != "boolean") throw new J(t, "expected a boolean");
}
function Fu(e, t, n) {
	if (!t.includes(e)) throw new J(n, `expected one of ${t.join(", ")}`);
}
function Iu(e, t, n) {
	Y(e, n);
	let r = Object.keys(e).filter((e) => !t.includes(e));
	if (r.length) throw new J(n, `unsupported members: ${r.join(", ")}`);
}
function Lu(e, t) {
	if (!Array.isArray(e)) throw new J(t, "expected an array");
	return e;
}
function Ru(e, t, n) {
	if (Y(e, n), e.format !== t || e.format_version !== 1) throw new J(n, `expected ${t} version 1`);
}
function zu(e) {
	Ru(e, "selecto.domain-catalog", "catalog");
	let t = /* @__PURE__ */ new Set();
	return Lu(e.domains, "catalog.domains").forEach((e, n) => {
		if (Y(e, `catalog.domains.${n}`), Mu(e.id, "catalog.domain.id"), Mu(e.label, "catalog.domain.label"), Mu(e.publication, "catalog.domain.publication"), ju(e.manifest), ju(e.explorer_metadata), t.has(e.id)) throw new J("catalog.domains", "duplicate domain id");
		t.add(e.id);
	}), e;
}
function Bu(e) {
	Ru(e, "selecto.canonical-domain-api", "manifest"), Y(e.domain, "manifest.domain"), Mu(e.domain.fingerprint, "manifest.domain.fingerprint");
	let t = /* @__PURE__ */ new Set();
	if (Lu(e.routes, "manifest.routes").forEach((e) => {
		if (Y(e, "manifest.route"), Mu(e.operation_id, "manifest.route.operation_id"), Mu(e.method, "manifest.route.method"), [
			"queryDomain",
			"getDomain",
			"getOpenApi",
			"getExplorerMetadata",
			"getDomainCatalog",
			"getRootPredicateFeatures",
			"getNestedDetailFeatures",
			"getExplorerFeatures",
			"queryExplorer"
		].includes(e.operation_id) && ju(e.path), t.has(e.operation_id)) throw new J("manifest.routes", "duplicate operation id");
		t.add(e.operation_id);
	}), Lu(e.profiles, "manifest.profiles").forEach((e) => Mu(e, "manifest.profile")), !e.profiles.includes("remote_query.v1")) throw new J("manifest.profiles", "remote_query.v1 is required");
	return Vu(e, "queryDomain", "POST"), e;
}
function Vu(e, t, n) {
	let r = e.routes.find((e) => e.operation_id === t && e.method.toUpperCase() === n);
	if (!r) throw new J("manifest.routes", `missing ${n} ${t}`);
	return ju(r.path);
}
function Hu(e, t) {
	if (Y(e, "domain"), e.domain_fingerprint !== t) throw new J("domain.domain_fingerprint", "differs from manifest fingerprint");
	return Y(e.source, "domain.source"), Y(e.source.columns, "domain.source.columns"), Lu(e.source.fields, "domain.source.fields").forEach((e) => Mu(e, "domain.source.field")), e;
}
function Uu(e) {
	if (Y(e, "error response"), e.ok !== !1) throw new J("error response.ok", "expected false");
	return Y(e.error, "error response.error"), Mu(e.error.code, "error.code"), Mu(e.error.message, "error.message"), Y(e.error.details, "error.details"), e.meta !== void 0 && (Y(e.meta, "error.meta"), e.meta.request_id !== void 0 && Mu(e.meta.request_id, "error.meta.request_id")), e;
}
var Wu = [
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
], Gu = [
	"json",
	"string",
	"decimal-string",
	"rfc3339",
	"base64"
];
function Ku(e, t = "column") {
	return Y(e, t), Mu(e.id, `${t}.id`), Mu(e.label, `${t}.label`), Fu(e.type, Wu, `${t}.type`), Fu(e.encoding, Gu, `${t}.encoding`), Pu(e.nullable, `${t}.nullable`), e;
}
function qu(e) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(e)) return !1;
	let t = /* @__PURE__ */ new Date(`${e}T00:00:00Z`);
	return Number.isFinite(t.getTime()) && t.toISOString().slice(0, 10) === e;
}
var Ju = /* @__PURE__ */ new Set([
	"date",
	"datetime",
	"naive_datetime",
	"utc_datetime",
	"epoch_datetime"
]);
function Yu(e, t, n = "on.value") {
	let r = typeof e == "string" && /^(\d{4})(?:-(\d{2})(?:-(\d{2})(?:[T ](\d{2})(?::(\d{2}))?)?)?)?$/.exec(e), i = r && `${r[1]}-${r[2] || "01"}-${r[3] || "01"}`;
	if (!Ju.has(t) || !r || r[1] === "0000" || !qu(i) || r[4] !== void 0 && (t === "date" || +r[4] > 23) || r[5] !== void 0 && +r[5] > 59) throw new J(n, "on requires a valid calendar period (year, month, day, hour or minute; date fields allow year/month/day only)");
	return e.replace(" ", "T");
}
function Xu(e, t) {
	if (Array.isArray(e)) for (let n of e) {
		if (!n || typeof n != "object" || (Xu(n.all, t), Xu(n.any, t), n.not && Xu([n.not], t), n.op !== "on")) continue;
		let e = t?.find((e) => e.path === n.field);
		if (t && (!e || !e.operators?.includes("on"))) throw new J("filters", "on is not published for this field");
		Yu(n.value, e?.type || "datetime");
	}
}
function Zu(e) {
	let t = typeof e == "string" && e.length <= 45 && /^([0-9]{4}-[0-9]{2}-[0-9]{2})(?:T([0-9]{2}):([0-9]{2}):([0-9]{2})(\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})?)?$/.exec(e), n = t && t[6];
	if (!t || e.startsWith("0000-") || !qu(t[1]) || t[2] !== void 0 && (+t[2] > 23 || +t[3] > 59 || +t[4] > 59) || n && n !== "Z" && (+n.slice(1, 3) > 23 || +n.slice(4) > 59)) throw new J("as_of", "must be a valid ISO date or timestamp");
	return e;
}
function Qu(e) {
	return typeof e == "number" ? Number.isFinite(e) && (!Number.isInteger(e) || Number.isSafeInteger(e)) : e === null || ["string", "boolean"].includes(typeof e) ? !0 : Array.isArray(e) ? e.every(Qu) : e && typeof e == "object" && Object.values(e).every(Qu);
}
function $u(e, t, n) {
	if (e === null) {
		if (!t.nullable) throw new J(n, "null in non-nullable column");
		return;
	}
	let r = !1;
	if (r = t.encoding === "decimal-string" ? typeof e == "string" && (t.type === "integer" ? /^-?(0|[1-9]\d*)$/ : /^-?(0|[1-9]\d*)(\.\d+)?$/).test(e) : t.type === "integer" ? Number.isSafeInteger(e) : t.type === "decimal" ? typeof e == "number" && Number.isFinite(e) : t.type === "boolean" ? typeof e == "boolean" : t.type === "date" ? typeof e == "string" && qu(e) : t.type === "time" ? typeof e == "string" && /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?$/.test(e) : t.type === "datetime" ? typeof e == "string" && /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(e) && qu(e.slice(0, 10)) : t.type === "uuid" ? typeof e == "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(e) : t.type === "binary" ? typeof e == "string" && t.encoding === "base64" && /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(e) : ["json", "unknown"].includes(t.type) ? Qu(e) : typeof e == "string", !r) throw new J(n, `invalid ${t.type}/${t.encoding} value`);
}
function ed(e, t, n = {}) {
	if (Y(e, "response"), e.ok !== !0) throw new J("response.ok", "expected true");
	let r = Y(e.data, "response.data");
	if (Ru(r, "selecto.remote-query-result", "response.data"), Mu(Y(r.domain, "response.data.domain").fingerprint, "response.data.domain.fingerprint"), t !== void 0 && r.domain.fingerprint !== t) throw new J("response.data.domain", "Domain fingerprint drift");
	let i = Lu(r.columns, "response.data.columns"), a = /* @__PURE__ */ new Set();
	i.forEach((e, t) => {
		if (Ku(e, `columns.${t}`), a.has(e.id)) throw new J("columns", "duplicate column id");
		a.add(e.id);
	});
	let o = r.row_format ?? "arrays";
	if (Fu(o, ["arrays", "objects"], "response.data.row_format"), o !== (n.row_format ?? "arrays")) throw new J("response.data.row_format", "does not match request");
	let s = Lu(r.rows, "response.data.rows");
	if (s.forEach((e, t) => {
		if (o === "arrays") {
			if (!Array.isArray(e) || e.length !== i.length) throw new J(`rows.${t}`, "row width differs from columns");
		} else if (Y(e, `rows.${t}`), Object.keys(e).length !== a.size || Object.keys(e).some((e) => !a.has(e))) throw new J(`rows.${t}`, "row keys differ from columns");
		i.forEach((n, r) => $u(o === "arrays" ? e[r] : e[n.id], n, `rows.${t}.${n.id}`));
	}), Nu(r.row_count, "response.data.row_count") !== s.length) throw new J("row_count", "differs from returned rows");
	if (Y(r.page, "response.data.page"), Nu(r.page.limit, "page.limit", 1), Nu(r.page.offset, "page.offset"), Pu(r.page.has_more, "page.has_more"), s.length > r.page.limit || n.limit !== void 0 && n.limit !== r.page.limit || n.offset !== void 0 && n.offset !== r.page.offset) throw new J("page", "does not match requested page");
	return e;
}
function td(e) {
	return String(e).replace(/~/g, "~0").replace(/\//g, "~1");
}
function nd(e) {
	let t = e.startsWith("-") ? e.slice(1) : e, n = e.startsWith("-");
	return t.includes(".") && (t = t.replace(/0+$/, "").replace(/\.$/, "")), t === "0" ? "0" : `${n ? "-" : ""}${t}`;
}
function rd(e, t) {
	if (!t) return e;
	let n = e.data;
	return n.rows.forEach((e, r) => n.columns.forEach((n, i) => {
		if (!["integer", "decimal"].includes(n.type) || n.encoding !== "json") return;
		let a = t.get(`/data/rows/${r}/${Array.isArray(e) ? i : td(n.id)}`);
		if (a !== void 0 && !(n.type === "integer" ? /^-?(?:0|[1-9]\d*)$/.test(a) && Number.isSafeInteger(Number(a)) : /^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(a) && !/e/i.test(String(Number(a))) && nd(a) === nd(String(Number(a))))) throw new J(`rows.${r}.${n.id}`, "inexact numeric lexeme; exact values require decimal-string");
	})), e;
}
function id(e, t, n) {
	if (e !== void 0 && Mu(e, "domain.fingerprint"), Iu(t, [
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
		Y(t.segment_choices, "query.segment_choices");
		for (let [e, n] of Object.entries(t.segment_choices)) if (typeof n != "string") throw new J(`query.segment_choices.${e}`, "must be a string (empty means Off)");
	}
	if ([
		"select",
		"projection",
		"view"
	].filter((e) => Object.hasOwn(t, e)).length !== 1) throw new J("query", "exactly one authoring mode is required");
	if (t.select !== void 0 && !Lu(t.select, "query.select").length) throw new J("query.select", "selection cannot be empty");
	if (t.limit !== void 0 && (Nu(t.limit, "query.limit", 1), t.limit > 1e4)) throw new J("query.limit", "exceeds protocol maximum");
	if (t.offset !== void 0 && Nu(t.offset, "query.offset"), t.row_format !== void 0 && Fu(t.row_format, ["arrays", "objects"], "query.row_format"), t.timezone !== void 0 && Mu(t.timezone, "query.timezone"), t.as_of !== void 0 && Zu(t.as_of), Xu(t.filters), !Qu(t)) throw new J("query", "must contain finite JSON values");
	let r = {
		format: "selecto.remote-query",
		format_version: 1,
		...e === void 0 ? {} : { domain: { fingerprint: e } },
		query: t
	};
	if (n !== void 0) {
		if (Mu(n, "request_id"), n.length > 128) throw new J("request_id", "too long");
		r.request_id = n;
	}
	return r;
}
function ad(e = {}) {
	let t = ju((e.baseUrl ?? "/api/v1/selecto").replace(/\/+$/, "")), n = e.fetch ?? globalThis.fetch;
	async function r(t, r = {}, i = void 0) {
		let a = new Headers(typeof e.headers == "function" ? e.headers() : e.headers);
		a.set("accept", "application/json"), r.body !== void 0 && a.set("content-type", "application/json"), new Headers(r.headers).forEach((e, t) => a.set(t, e));
		let o = await n(ju(t), {
			...r,
			headers: a,
			credentials: "same-origin",
			redirect: "error"
		}), s = i?.exact ? Infinity : i ? o.ok ? 262144 : 8192 : Infinity, c = await o.arrayBuffer().then((e) => sd(new TextDecoder("utf-8", {
			fatal: !0,
			ignoreBOM: !!i
		}).decode(e), {
			maxBytes: s,
			tokens: !!i
		})).catch((e) => {
			throw e?.name === "AbortError" ? e : new J("response", "server did not return JSON");
		}), l = i ? c.value : c;
		if (!o.ok) throw i?.context && Rd(l, i.context, o.status), new Du(o.status, Uu(l));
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
			return zu((await r(e.catalogPath ?? `${t}/catalog`, { signal: n })).payload);
		},
		async manifest(e = `${t}/`, n) {
			return Bu((await r(e, { signal: n })).payload);
		},
		async domain(e, t) {
			return Hu((await r(Vu(e, "getDomain", "GET"), { signal: t })).payload, e.domain.fingerprint);
		},
		async metadata(e, t) {
			return (await r(e, { signal: t })).payload;
		},
		async query(e, t, n = {}) {
			Bu(e);
			let i = id(n.pinDomain === !1 && e.query_capabilities?.optional_domain_pin === !0 ? void 0 : n.fingerprint ?? e.domain.fingerprint, t, n.requestId), a = await r(Vu(e, "queryDomain", "POST"), {
				method: "POST",
				body: JSON.stringify(i),
				signal: n.signal
			}, { exact: !0 });
			return ed(a.payload, i.domain?.fingerprint, t), rd(a.payload, a.numberTokens), a.payload;
		},
		async nestedDetailFeatures(e, t) {
			if (Bu(e), !e.profiles.includes("remote_query.v1")) throw new J("manifest.profiles", "nested detail unavailable");
			let n = await r(Vu(e, "getNestedDetailFeatures", "GET"), { signal: t }, { featuresOnly: !0 });
			for (let e of [
				"/format_version",
				"/request_format_version",
				"/result/format_version"
			]) if (n.numberTokens.get(e) !== "1") throw new J("nested.features", "lexical version1 required");
			return Ed(n.payload);
		},
		async queryNestedDetail(e, t, n = {}) {
			let r = Fd(n.context?.fingerprint, t, n);
			return this.queryNestedDetailText(e, JSON.stringify(r), n);
		},
		async queryNestedDetailText(e, t, n = {}) {
			if (Bu(e), !e.profiles.includes("remote_query.v1") || e.domain.fingerprint !== n.context?.fingerprint) throw new J("manifest", "nested profile/binding unavailable");
			Vu(e, "getNestedDetailFeatures", "GET");
			let i = Id(t, n), a = Od(n.features), o = await r(Vu(e, "queryDomain", "POST"), {
				method: "POST",
				body: i.raw,
				signal: n.signal,
				headers: { "Selecto-Nested-Detail-Context": Ad(a) }
			}, { context: a });
			if (zd(o.payload, {
				features: n.features,
				context: a,
				query: i.request.query,
				numberTokens: o.numberTokens,
				pinDomain: Object.hasOwn(i.request, "domain")
			}), o.payload.meta.request_id !== i.request.request_id) throw new J("nested.meta.request_id", "request ID echo mismatch");
			return o.payload;
		},
		async rootPredicateFeatures(e, t) {
			if (!e.profiles.includes("remote_query.v2")) throw new J("manifest.profiles", "remote_query.v2 unavailable");
			return md((await r(Vu(e, "getRootPredicateFeatures", "GET"), { signal: t })).payload);
		},
		async queryRootPredicate(e, t, n = {}) {
			let r = yd(n.fingerprint ?? e.domain.fingerprint, t, n);
			return this.queryText(e, JSON.stringify(r), n);
		},
		async queryText(e, t, n = {}) {
			let i = bd(t, {
				manifest: e,
				features: n.features
			}), a = await r(Vu(e, "queryDomain", "POST"), {
				method: "POST",
				body: i.raw,
				signal: n.signal
			});
			return i.request.format_version === 2 ? xd(a.payload, {
				fingerprint: i.request.domain.fingerprint,
				query: i.request.query,
				features: n.features
			}) : ed(a.payload, i.request.domain?.fingerprint, i.request.query), a.payload;
		},
		async explorerFeatures(e, t, n) {
			if (Bu(e), !e.profiles.includes("remote_query.explorer.v1")) throw new J("manifest.profiles", `${Bd} unavailable`);
			return Vu(e, "queryExplorer", "POST"), Xd((await r(Vu(e, "getExplorerFeatures", "GET"), { signal: t })).payload, {
				manifest: e,
				entry: n
			});
		},
		async queryExplorer(e, t, n, i = {}) {
			let a = Zd(t, n, i.requestId);
			if (e.domain.fingerprint !== t.domain.fingerprint) throw new J("features.domain.fingerprint", "differs from manifest fingerprint");
			let o = await r(Vu(e, "queryExplorer", "POST"), {
				method: "POST",
				body: JSON.stringify(a),
				signal: i.signal
			}, { exact: !0 });
			return ef(o.payload, {
				features: t,
				query: n,
				requestId: a.request_id
			}), rd(o.payload, o.numberTokens), o.payload;
		},
		async exportExplorer(t, r, i, a, o = {}) {
			if (!Object.hasOwn(Vd, a)) throw new J("export.format", "unknown export format");
			if (!r.supports.export.includes(a)) throw new J("export.format", "export format not advertised");
			if (!i.export) throw new J("query.export", "export member required");
			let s = Zd(r, i, o.requestId), c = new Headers(typeof e.headers == "function" ? e.headers() : e.headers);
			c.set("accept", Vd[a]), c.set("content-type", "application/json");
			let l = await n(ju(Vu(t, "queryExplorer", "POST")), {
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
					e = sd(new TextDecoder("utf-8", { fatal: !0 }).decode(u), { maxBytes: 8192 });
				} catch {
					throw new J("response", "server did not return JSON");
				}
				throw new Du(l.status, Uu(e));
			}
			let d = (l.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
			if (d !== Vd[a]) throw new J("export.content-type", "differs from the requested media type");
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
function od(e, t = "string", n = Infinity, r = !1) {
	if (typeof e != "string") throw new J(t, "expected a string");
	for (let n = 0; n < e.length; n++) {
		let r = e.charCodeAt(n);
		if (r >= 55296 && r <= 56319) {
			let r = e.charCodeAt(++n);
			if (!(r >= 56320 && r <= 57343)) throw new J(t, "unpaired UTF-16 surrogate");
		} else if (r >= 56320 && r <= 57343) throw new J(t, "unpaired UTF-16 surrogate");
	}
	if (!r && e.includes("\0")) throw new J(t, "NUL is unavailable");
	if (new TextEncoder().encode(e).length > n) throw new J(t, "UTF-8 byte limit exceeded", "utf8-byte-limit");
	return e;
}
function sd(e, t = {}) {
	od(e, "JSON", t.maxBytes ?? 1048576, !0);
	let n = 0, r = /* @__PURE__ */ new Map(), i = (e) => {
		throw new J("JSON", `${e} at character ${n}`);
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
				return od(r, "JSON string", Infinity, !0), r;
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
var cd = [
	"eq",
	"ne",
	"gt",
	"gte",
	"lt",
	"lte",
	"is_null",
	"is_not_null"
], ld = {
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
}, ud = {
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
function dd(e, t, n) {
	if (Iu(e, t, n), t.some((t) => !Object.hasOwn(e, t))) throw new J(n, "missing required member");
}
function fd(e, t) {
	if (!{
		integer: ["json", "decimal-string"],
		decimal: ["decimal-string"],
		string: ["string"],
		boolean: ["json"],
		date: ["string"]
	}[e.type]?.includes(e.encoding)) throw new J(t, "unsupported type/encoding pair");
	if (typeof e.nullable != "boolean") throw new J(t, "nullable must be boolean");
}
function pd(e) {
	return Y(e?.source?.columns, "domain.source.columns"), Lu(e.source.fields, "domain.source.fields").map((t) => {
		let n = Y(e.source.columns[t], `domain.source.columns.${t}`), r = {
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
function md(e, t) {
	if (dd(e, [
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
	], "features"), Ru(e, "selecto.root-predicate-features", "features"), e.profile !== "canonical_root_predicates.v1" || e.wire_profile !== "remote_query.v2" || e.request_format_version !== 2) throw new J("features.profile", "unsupported root predicate profile");
	od(Mu(e.revision, "features.revision"), "features.revision"), dd(e.domain, [
		"id",
		"fingerprint",
		"publication"
	], "features.domain"), Object.values(e.domain).forEach((e) => od(Mu(e, "features.domain"), "features.domain")), dd(e.result, ["format", "format_version"], "features.result"), Ru(e.result, "selecto.remote-query-result", "features.result");
	for (let [t, n] of [["limits", ld], ["supports", ud]]) {
		dd(e[t], Object.keys(n), `features.${t}`);
		for (let [r, i] of Object.entries(n)) if (e[t][r] !== i) throw new J(`features.${t}.${r}`, "unsupported capability or bound");
	}
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = Lu(e.fields, "features.fields");
	if (!i.length) throw new J("features.fields", "empty fields");
	i.forEach((e, t) => {
		let i = `features.fields.${t}`;
		if (dd(e, [
			"id",
			"path",
			"label",
			"type",
			"encoding",
			"nullable",
			"operators"
		], i), od(Mu(e.id, `${i}.id`), `${i}.id`, 16384), od(Mu(e.label, `${i}.label`), `${i}.label`, 16384), typeof e.path != "string" || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(e.path)) throw new J(`${i}.path`, "expected public root path");
		fd(e, i);
		let a = Lu(e.operators, `${i}.operators`), o = e.type === "boolean" ? [
			"eq",
			"ne",
			"is_null",
			"is_not_null"
		] : cd;
		if (!a.length || new Set(a).size !== a.length || a.some((e) => !o.includes(e))) throw new J(`${i}.operators`, "unsupported operators");
		if (n.has(e.id) || r.has(e.path)) throw new J(i, "duplicate field ID or path");
		n.add(e.id), r.add(e.path);
	});
	let a = Lu(e.default_select, "features.default_select");
	if (!a.length || a.length > 100 || new Set(a).size !== a.length || a.some((e) => !n.has(e))) throw new J("features.default_select", "unresolved or duplicate default selection");
	if (t) {
		let n = t.domain ?? t.metadata?.domain;
		if (!n || [
			"id",
			"fingerprint",
			"publication"
		].some((t) => n[t] !== e.domain[t])) throw new J("features.domain", "publication binding mismatch");
		if (t.profile !== void 0 && t.profile !== e.profile || t.revision !== void 0 && t.revision !== e.revision) throw new J("features.revision", "active feature binding mismatch");
		if (t.manifest && (!t.manifest.profiles.includes("remote_query.v2") || t.manifest.domain.fingerprint !== e.domain.fingerprint)) throw new J("features.domain", "manifest binding mismatch");
		let r = t.canonical_fields ?? (t.canonicalDomain ? pd(t.canonicalDomain) : void 0);
		if (!r) throw new J("features.fields", "canonical field context required");
		let a = new Map(r.map((e) => [e.path, e]));
		i.forEach((e) => {
			let t = a.get(e.path);
			if (!t || [
				"type",
				"encoding",
				"nullable"
			].some((n) => t[n] !== e[n])) throw new J("features.fields", "canonical path/type/codec binding mismatch");
		});
	}
	return e;
}
function hd(e, t, n = "value", r = !1) {
	if (fd(t, n), typeof e == "string" && od(e, n, 16384), r && typeof e != "string" && typeof e != "boolean") throw new J(n, "author scalar must be typed text or boolean");
	let i = !1;
	if (t.type === "integer") {
		if (typeof e == "number") i = Number.isSafeInteger(e);
		else if (typeof e == "string" && /^(?:0|[1-9]\d*|-[1-9]\d*)$/.test(e)) {
			let t = BigInt(e);
			i = t >= -9223372036854775808n && t <= 9223372036854775807n;
		}
	} else t.type === "decimal" ? i = typeof e == "number" ? Number.isSafeInteger(e) : typeof e == "string" && /^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(e) : t.type === "boolean" ? i = typeof e == "boolean" : t.type === "string" ? i = typeof e == "string" : t.type === "date" && (i = typeof e == "string" && !e.startsWith("0000-") && qu(e));
	if (!i) throw new J(n, `invalid exact ${t.type} scalar`);
	return e;
}
function gd(e, t, n = {}) {
	md(t), Iu(e, [
		"select",
		"where",
		"order_by",
		"limit",
		"offset",
		"timezone",
		"row_format"
	], "query");
	let r = new Map(t.fields.map((e) => [e.path, e])), i = Lu(e.select, "query.select");
	if (!i.length || i.length > 100 || new Set(i).size !== i.length || i.some((e) => !r.has(e))) throw new J("query.select", "unresolved, duplicate or excessive root selection");
	let a = 0;
	function o(e, t, i) {
		if (Y(e, i), ++a > 20 || t > 4) throw new J(i, "predicate node/depth bound exceeded");
		let s = ["and", "or"].filter((t) => Object.hasOwn(e, t));
		if (s.length) {
			dd(e, s.length === 1 ? s : [], i);
			let n = Lu(e[s[0]], i);
			if (!n.length) throw new J(i, "empty executable group");
			n.forEach((e, n) => o(e, t + 1, `${i}/${s[0]}/${n}`));
			return;
		}
		let c = ["is_null", "is_not_null"].includes(e.op);
		dd(e, c ? ["field", "op"] : [
			"field",
			"op",
			"value"
		], i);
		let l = r.get(e.field);
		if (!l) throw new J(i, "unresolved root field");
		if (!l.operators.includes(e.op)) throw new J(i, "operator unavailable for field");
		if (!c) {
			hd(e.value, l, `${i}/value`);
			let t = n.numberTokens?.get(`${i}/value`);
			if (t && !/^-?(?:0|[1-9]\d*)$/.test(t)) throw new J(i, "fraction/exponent numeric token unavailable");
		}
	}
	if (Object.hasOwn(e, "where") && o(e.where, 1, "/query/where"), Object.hasOwn(e, "order_by")) {
		let t = Lu(e.order_by, "query.order_by");
		if (t.length > 10) throw new J("query.order_by", "order bound exceeded");
		let n = /* @__PURE__ */ new Set();
		t.forEach((e) => {
			if (dd(e, ["field", "direction"], "order"), !r.has(e.field) || n.has(e.field) || !["asc", "desc"].includes(e.direction)) throw new J("order", "invalid or duplicate root order");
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
		if (Nu(e[t], `query.${t}`, i), e[t] > r) throw new J(`query.${t}`, "paging bound exceeded");
		let a = n.numberTokens?.get(`/query/${t}`);
		if (a && !/^(?:0|[1-9]\d*)$/.test(a)) throw new J(`query.${t}`, "integer token required");
	}
	return Object.hasOwn(e, "row_format") && Fu(e.row_format, ["arrays", "objects"], "query.row_format"), Object.hasOwn(e, "timezone") && _d(e.timezone), e;
}
function _d(e) {
	od(Mu(e, "timezone"), "timezone", 16384);
	try {
		new Intl.DateTimeFormat("en-US", { timeZone: e });
	} catch {
		throw new J("timezone", "unknown IANA timezone");
	}
	return e;
}
function vd(e) {
	if (od(Mu(e, "request_id"), "request_id", 128), /[\r\n]/.test(e)) throw new J("request_id", "line breaks unavailable");
}
function yd(e, t, n = {}) {
	if (od(Mu(e, "domain.fingerprint"), "domain.fingerprint"), !n.features) throw new J("features", "root feature context required");
	gd(t, n.features);
	let r = {
		format: "selecto.remote-query",
		format_version: 2,
		domain: { fingerprint: e },
		query: t
	};
	return n.requestId !== void 0 && (vd(n.requestId), r.request_id = n.requestId), sd(JSON.stringify(r)), r;
}
function bd(e, t) {
	let { value: n, numberTokens: r } = sd(e, { tokens: !0 }), i = [
		"format",
		"format_version",
		"query"
	];
	if (Object.hasOwn(n, "domain") && i.push("domain"), Object.hasOwn(n, "request_id") && i.push("request_id"), dd(n, i, "request"), n.format !== "selecto.remote-query") throw new J("request.format", "remote envelope required");
	if (Object.hasOwn(n, "domain")) dd(n.domain, ["fingerprint"], "request.domain"), od(Mu(n.domain.fingerprint, "request.domain.fingerprint"), "request.domain.fingerprint");
	else if (n.format_version !== 1 || t.manifest?.query_capabilities?.optional_domain_pin !== !0) throw new J("request.domain", "domain pin required by this profile");
	if (n.request_id !== void 0 && vd(n.request_id), n.format_version === 2) {
		if (r.get("/format_version") !== "2" || !t.manifest?.profiles.includes("remote_query.v2")) throw new J("request.format_version", "root v2 unavailable or noninteger token");
		if (!t.features) throw new J("features", "root features unavailable");
		gd(n.query, t.features, { numberTokens: r });
	} else if (n.format_version === 1) id(n.domain?.fingerprint, n.query, n.request_id);
	else throw new J("request.format_version", "unsupported protocol version");
	return {
		request: n,
		raw: e
	};
}
function xd(e, t) {
	let { fingerprint: n, query: r, features: i } = t;
	ed(e, n, r);
	let a = new Map(i.fields.map((e) => [e.path, e]));
	if (e.data.columns.length !== r.select.length) throw new J("response.columns", "selection width mismatch");
	if (e.data.columns.forEach((e, t) => {
		let n = a.get(r.select[t]);
		if (!n || e.id !== n.path || e.field !== n.path || e.label !== n.label || e.type !== n.type || e.nullable !== n.nullable || !(e.encoding === n.encoding || n.type === "integer" && n.encoding === "json" && e.encoding === "decimal-string")) throw new J("response.columns", "selection/type/codec binding mismatch");
	}), e.data.page.limit !== (r.limit ?? 100) || e.data.page.offset !== (r.offset ?? 0)) throw new J("response.page", "effective page mismatch");
	return e;
}
var Sd = {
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
}, Cd = {
	row_formats: ["arrays", "objects"],
	complete_children: !0,
	root_filters: "flat-and",
	child_filtering: !1,
	child_ordering: "fixed-public-pk-asc",
	root_required_order: !1,
	root_boolean: !1,
	partial_children: !1
};
function wd(e, t, n = 1024) {
	if (od(Mu(e, t), t, n), /[\r\n]/.test(e)) throw new J(t, "line breaks unavailable");
	return e;
}
function Td(e, t, n = !1) {
	dd(e, n ? [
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
	]) wd(e[n], `${t}.${n}`, 256);
	if (!(n ? /^[A-Za-z_][A-Za-z0-9_]*\.[A-Za-z_][A-Za-z0-9_]*$/ : /^[A-Za-z_][A-Za-z0-9_]*$/).test(e.path)) throw new J(t, "invalid public path");
	if (fd(e, t), !n) {
		let n = e.type === "boolean" ? [
			"eq",
			"ne",
			"is_null",
			"is_not_null"
		] : cd;
		if (!Array.isArray(e.operators) || e.operators.includes("on") && e.type !== "date" || new Set(e.operators).size !== e.operators.length || JSON.stringify(e.operators.filter((e) => e !== "on")) !== JSON.stringify(n)) throw new J(t, "unsupported operator inventory");
	}
}
function Ed(e, t) {
	if (dd(e, [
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
	], "nested.features"), Ru(e, "selecto.nested-detail-features", "nested.features"), e.profile !== "canonical_nested_detail.v1" || e.wire_profile !== "remote_query.v1" || e.request_format_version !== 1) throw new J("nested.features", "unsupported selected profile");
	wd(e.revision, "nested.features.revision"), dd(e.domain, [
		"id",
		"fingerprint",
		"publication"
	], "nested.features.domain");
	for (let t of Object.keys(e.domain)) wd(e.domain[t], `nested.features.domain.${t}`);
	dd(e.result, ["format", "format_version"], "nested.features.result"), Ru(e.result, "selecto.remote-query-result", "nested.features.result");
	for (let [t, n] of [["limits", Sd], ["supports", Cd]]) {
		let r = t === "supports" && Object.hasOwn(e.supports, "optional_domain_pin") ? ["optional_domain_pin"] : [];
		dd(e[t], [...Object.keys(n), ...r], `nested.features.${t}`), r.length && Pu(e.supports.optional_domain_pin, "nested.features.supports.optional_domain_pin");
		for (let [r, i] of Object.entries(n)) if (Array.isArray(i) ? JSON.stringify(e[t][r]) !== JSON.stringify(i) : e[t][r] !== i) throw new J(`nested.features.${t}.${r}`, "unsupported bound/capability");
	}
	let n = Lu(e.root_fields, "nested.root_fields"), r = Lu(e.collections, "nested.collections");
	if (!n.length || n.length > 20 || r.length !== 1) throw new J("nested.features", "root/collection bounds");
	let i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = (e, t, n = !1) => {
		if (Td(e, t, n), i.has(e.id) || a.has(e.path)) throw new J(t, "duplicate ID/path");
		i.add(e.id), a.add(e.path);
	};
	n.forEach((e, t) => o(e, `nested.root_fields.${t}`));
	let s = n.find((t) => t.path === e.root_primary_key);
	if (!s || s.type !== "integer" || s.nullable) throw new J("nested.root_primary_key", "published nonnull integer PK required");
	let c = r[0];
	dd(c, [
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
	]) wd(c[e], `nested.collection.${e}`, 256);
	if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(c.path) || c.result_id !== c.path || a.has(c.path) || i.has(c.id) || c.limit !== 20 || c.complete !== !0) throw new J("nested.collection", "invalid complete collection");
	i.add(c.id), a.add(c.path);
	let l = Lu(c.fields, "nested.collection.fields");
	if (!l.length || l.length > 20) throw new J("nested.collection.fields", "child field bound");
	l.forEach((e, t) => {
		if (o(e, `nested.collection.fields.${t}`, !0), e.path.split(".")[0] !== c.path) throw new J("nested.collection.fields", "foreign child scope");
	});
	let u = l.find((e) => e.path === c.primary_key), d = Lu(c.order_by, "nested.collection.order_by");
	if (d.length !== 1) throw new J("nested.collection.order_by", "one fixed child order required");
	if (dd(d[0], ["field", "direction"], "nested.collection.order_by.0"), !u || u.type !== "integer" || u.nullable || d[0].field !== c.primary_key || d[0].direction !== "asc") throw new J("nested.collection.primary_key", "published nonnull integer PK/fixed order required");
	let f = new Set(l.map((e) => e.path)), p = Lu(c.default_select, "nested.collection.default_select");
	if (!p.length || p.length > 20 || new Set(p).size !== p.length || p.some((e) => !f.has(e))) throw new J("nested.collection.default_select", "unpublished/duplicate default");
	if (dd(e.defaults, [
		"select",
		"limit",
		"offset",
		"row_format"
	], "nested.defaults"), e.defaults.limit !== 25 || e.defaults.offset !== 0 || e.defaults.row_format !== "arrays") throw new J("nested.defaults", "unsupported default page/format");
	if (Dd(e.defaults.select, e), Ad({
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
		].some((t) => r[t] !== e.domain[t])) throw new J("nested.features.domain", "current publication mismatch");
		let i = t.manifest;
		if (!i || !i.profiles.includes("remote_query.v1") || i.domain.fingerprint !== e.domain.fingerprint) throw new J("nested.features", "manifest binding required");
		Bu(i), Vu(i, "getNestedDetailFeatures", "GET");
		let a = t.canonicalDomain;
		Hu(a, e.domain.fingerprint);
		let o = pd(a), s = new Map(o.map((e) => [e.path, e]));
		for (let e of n) {
			let t = s.get(e.path);
			if (!t || [
				"type",
				"encoding",
				"nullable"
			].some((n) => t[n] !== e[n])) throw new J("nested.root_fields", "canonical path/type/codec mismatch");
		}
	}
	return e;
}
function Dd(e, t) {
	Lu(e, "nested.select");
	let n = new Set(t.root_fields.map((e) => e.path)), r = new Set(t.collections[0].fields.map((e) => e.path)), i = /* @__PURE__ */ new Set(), a = null;
	for (let t of e) if (Array.isArray(t)) {
		if (a !== null || !t.length || t.length > 20 || new Set(t).size !== t.length || t.some((e) => !r.has(e))) throw new J("nested.select", "invalid child selection");
		a = t;
	} else {
		if (!n.has(t) || i.has(t)) throw new J("nested.select", "unpublished/duplicate root selection");
		i.add(t);
	}
	if (!i.size || i.size > 20 || a === null) throw new J("nested.select", "root and exactly one collection required");
	return a;
}
function Od(e) {
	return Ed(e), {
		profile: e.profile,
		fingerprint: e.domain.fingerprint,
		publication: e.domain.publication,
		revision: e.revision
	};
}
function kd(e, t) {
	dd(e, [
		"profile",
		"fingerprint",
		"publication",
		"revision"
	], "nested.context");
	for (let t of Object.keys(e)) wd(e[t], `nested.context.${t}`);
	let n = Od(t);
	if (Object.keys(n).some((t) => e[t] !== n[t])) throw new J("nested.context", "stale nested detail context");
}
function Ad(e) {
	if (dd(e, [
		"profile",
		"fingerprint",
		"publication",
		"revision"
	], "nested.context"), e.profile !== "canonical_nested_detail.v1") throw new J("nested.context", "unknown profile");
	for (let t of Object.keys(e)) wd(e[t], `nested.context.${t}`);
	let t = new TextEncoder().encode(JSON.stringify(e)), n = "";
	for (let e of t) n += String.fromCharCode(e);
	let r = btoa(n).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
	if (r.length > 8192) throw new J("nested.context", "header limit");
	return r;
}
function jd(e) {
	return typeof e == "string" && /^(?:0|[1-9]\d*|-[1-9]\d*)$/.test(e) && e.length <= 20 && BigInt(e) >= -9223372036854775808n && BigInt(e) <= 9223372036854775807n;
}
function Md(e, t, n = "nested.scalar", r = {}) {
	if (fd(t, n), e === null) {
		if (r.author || !t.nullable) throw new J(n, "unexpected null");
		return e;
	}
	typeof e == "string" && od(e, n, 16384);
	let i = !1;
	if (t.type === "integer") i = r.author ? jd(e) : t.encoding === "json" ? Number.isSafeInteger(e) : jd(e), typeof e == "number" && r.numberToken !== void 0 && !/^-?(?:0|[1-9]\d*)$/.test(r.numberToken) && (i = !1);
	else if (t.type === "decimal") {
		let t = r.author ? /^-?(?:0|[1-9]\d{0,31})(?:\.\d{1,6})?$/ : /^-?(?:0|[1-9]\d{0,31})\.\d{6}$/;
		i = typeof e == "string" && t.test(e);
	} else t.type === "boolean" ? i = typeof e == "boolean" : t.type === "date" ? i = typeof e == "string" && !e.startsWith("0000-") && qu(e) : t.type === "string" && (i = typeof e == "string");
	if (!i) throw new J(n, `invalid nested ${t.type}/${t.encoding}`);
	return e;
}
function Nd(e, t, n = {}) {
	Ed(t), Iu(e, [
		"select",
		"filters",
		"order_by",
		"limit",
		"offset",
		"row_format",
		"timezone",
		"as_of"
	], "nested.query"), e.as_of !== void 0 && Zu(e.as_of), Dd(e.select, t);
	let r = new Map(t.root_fields.map((e) => [e.path, e]));
	if (Object.hasOwn(e, "filters")) {
		let t = Lu(e.filters, "nested.filters");
		if (t.length > 20) throw new J("nested.filters", "filter bound");
		t.forEach((e, t) => {
			let i = ["is_null", "is_not_null"].includes(e?.op);
			dd(e, i ? ["field", "op"] : [
				"field",
				"op",
				"value"
			], `nested.filters.${t}`);
			let a = r.get(e.field);
			if (!a || !a.operators.includes(e.op)) throw new J("nested.filters", "unpublished field/operator");
			if (e.op === "on") Yu(e.value, a.type, `nested.filters.${t}.value`);
			else if (!i) {
				if (typeof e.value == "number") {
					if (!["integer", "decimal"].includes(a.type) || !Number.isSafeInteger(e.value)) throw new J("nested.filters", "unsafe/nonnumeric integer");
					let r = n.numberTokens?.get(`/query/filters/${t}/value`);
					if (r !== void 0 && !/^-?(?:0|[1-9]\d*)$/.test(r)) throw new J("nested.filters", "noninteger numeric token");
				} else Md(e.value, a, `nested.filters.${t}.value`, { author: !0 });
			}
		});
	}
	if (Object.hasOwn(e, "order_by")) {
		let t = Lu(e.order_by, "nested.order_by"), n = /* @__PURE__ */ new Set();
		if (t.length > 10) throw new J("nested.order_by", "order bound");
		t.forEach((e) => {
			if (dd(e, ["field", "direction"], "nested.order"), !r.has(e.field) || n.has(e.field) || !["asc", "desc"].includes(e.direction)) throw new J("nested.order", "invalid/duplicate root order");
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
		if (Nu(e[t], `nested.query.${t}`, r), e[t] > i) throw new J(t, "page bound");
		let a = n.numberTokens?.get(`/query/${t}`);
		if (a !== void 0 && !/^(?:0|[1-9]\d*)$/.test(a)) throw new J(t, "noninteger page token");
	}
	return Object.hasOwn(e, "row_format") && Fu(e.row_format, ["arrays", "objects"], "nested.row_format"), Object.hasOwn(e, "timezone") && _d(e.timezone), e;
}
function Pd(e) {
	if (wd(e, "nested.request_id", 128), /[\u0000-\u001f\u007f]/.test(e)) throw new J("nested.request_id", "control unavailable");
}
function Fd(e, t, n = {}) {
	if (kd(n.context, n.features), e !== n.context.fingerprint) throw new J("nested.fingerprint", "context/body mismatch");
	Nd(t, n.features);
	let r = {
		format: "selecto.remote-query",
		format_version: 1,
		...n.pinDomain === !1 && n.features.supports.optional_domain_pin === !0 ? {} : { domain: { fingerprint: e } },
		query: t
	};
	return n.requestId !== void 0 && (Pd(n.requestId), r.request_id = n.requestId), sd(JSON.stringify(r)), r;
}
function Id(e, t) {
	let { value: n, numberTokens: r } = sd(e, {
		tokens: !0,
		maxBytes: 1048576
	}), i = [
		"format",
		"format_version",
		"query"
	];
	if (Object.hasOwn(n, "domain") && i.push("domain"), Object.hasOwn(n, "request_id") && i.push("request_id"), dd(n, i, "nested.request"), n.format !== "selecto.remote-query" || n.format_version !== 1 || r.get("/format_version") !== "1") throw new J("nested.request", "lexical version1 required");
	if (kd(t.context, t.features), Object.hasOwn(n, "domain")) {
		if (dd(n.domain, ["fingerprint"], "nested.request.domain"), Mu(n.domain.fingerprint, "nested.request.domain.fingerprint"), n.domain.fingerprint !== t.context.fingerprint) throw new J("nested.request.domain", "stale context/body binding");
	} else if (t.features.supports.optional_domain_pin !== !0) throw new J("nested.request.domain", "domain pin required by this profile");
	return Object.hasOwn(n, "request_id") && Pd(n.request_id), Nd(n.query, t.features, { numberTokens: r }), {
		request: n,
		raw: e,
		numberTokens: r
	};
}
function Ld(e, t, n) {
	if (e === void 0) {
		if (n) throw new J("nested.meta", "context required");
		return;
	}
	if (Iu(e, [
		"selecto_nested_detail",
		"request_id",
		"as_of"
	], "nested.meta"), Object.hasOwn(e, "as_of") && Zu(e.as_of), Object.hasOwn(e, "request_id") && Pd(e.request_id), Object.hasOwn(e, "selecto_nested_detail")) {
		if (dd(e.selecto_nested_detail, [
			"profile",
			"fingerprint",
			"publication",
			"revision"
		], "nested.meta.context"), Object.keys(t).some((n) => e.selecto_nested_detail[n] !== t[n])) throw new J("nested.meta.context", "context drift");
	} else if (n) throw new J("nested.meta.context", "missing admitted context");
}
function Rd(e, t, n) {
	if (dd(e, Object.hasOwn(e, "meta") ? [
		"ok",
		"error",
		"meta"
	] : ["ok", "error"], "nested.error"), Uu(e), dd(e.error, [
		"code",
		"message",
		"details"
	], "nested.error.error"), dd(e.error.details, [], "nested.error.details"), Fu(e.error.code, [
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
	], "nested.error.code"), od(e.error.message, "nested.error.message", 512), n !== {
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
	}[e.error.code]) throw new J("nested.error.status", "code/status mismatch");
	Ld(e.meta, t, !1);
}
function zd(e, { query: t, features: n, context: r, numberTokens: i, pinDomain: a = !0 } = {}) {
	if (Nd(t, n), kd(r, n), dd(e, [
		"ok",
		"data",
		"meta"
	], "nested.response"), e.ok !== !0) throw new J("nested.response", "success required");
	Ld(e.meta, r, !0);
	let o = e.data;
	if (dd(o, [
		"format",
		"format_version",
		"domain",
		"columns",
		"rows",
		"row_count",
		"page",
		"row_format",
		"subtables"
	], "nested.data"), Ru(o, "selecto.remote-query-result", "nested.data"), dd(o.domain, ["fingerprint"], "nested.data.domain"), Mu(o.domain.fingerprint, "nested.data.domain.fingerprint"), a && o.domain.fingerprint !== r.fingerprint) throw new J("nested.data.domain", "fingerprint drift");
	let s = (e) => {
		let t = i?.get(e);
		if (t !== void 0 && !/^(?:0|[1-9]\d*)$/.test(t)) throw new J(e, "lexical integer required");
	};
	for (let e of [
		"/data/format_version",
		"/data/row_count",
		"/data/page/limit",
		"/data/page/offset",
		"/data/subtables/" + n.collections[0].result_id + "/limit"
	]) s(e);
	let c = n.collections[0], l = Dd(t.select, n), u = new Map(n.root_fields.map((e) => [e.path, e])), d = Lu(o.columns, "nested.columns");
	if (d.length !== t.select.length) throw new J("nested.columns", "selection width");
	let f = l.map((e) => c.fields.find((t) => t.path === e));
	d.forEach((e, n) => {
		dd(e, [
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
		].some((t) => e[t] !== r[t])) throw new J("nested.columns", "descriptor binding drift");
	}), dd(o.subtables, [c.result_id], "nested.subtables");
	let p = o.subtables[c.result_id];
	if (dd(p, [
		"columns",
		"limit",
		"complete"
	], "nested.subtable"), JSON.stringify(p.columns) !== JSON.stringify(l) || p.limit !== 20 || p.complete !== !0) throw new J("nested.subtable", "selection/completeness drift");
	if (o.row_format !== (t.row_format ?? "arrays")) throw new J("nested.row_format", "request mismatch");
	let m = Lu(o.rows, "nested.rows");
	if (Nu(o.row_count, "nested.row_count"), o.row_count !== m.length) throw new J("nested.row_count", "row count mismatch");
	if (dd(o.page, [
		"limit",
		"offset",
		"has_more"
	], "nested.page"), Nu(o.page.limit, "nested.page.limit", 1), Nu(o.page.offset, "nested.page.offset"), Pu(o.page.has_more, "nested.page.has_more"), o.page.limit !== (t.limit ?? 25) || o.page.offset !== (t.offset ?? 0) || m.length > o.page.limit || m.length > 25) throw new J("nested.page", "request/page mismatch");
	let h = (e, t, n) => {
		if (o.row_format === "arrays") {
			if (!Array.isArray(e) || e.length !== t.length) throw new J(n, "row width");
		} else dd(e, t.map((e) => e.path), n);
	}, g = 0;
	return m.forEach((e, n) => {
		h(e, d.map((e) => ({ path: e.id })), `nested.rows.${n}`), d.forEach((r, a) => {
			let s = o.row_format === "arrays" ? e[a] : e[r.id], c = `/data/rows/${n}/${o.row_format === "arrays" ? a : r.id}`;
			if (Array.isArray(t.select[a])) {
				let e = Lu(s, "nested.children");
				if (e.length > 20 || (g += e.length) > 500) throw new J("nested.children", "complete child bound");
				e.forEach((e, t) => {
					h(e, f, `nested.children.${t}`), f.forEach((n, r) => Md(o.row_format === "arrays" ? e[r] : e[n.path], n, `nested.children.${t}.${n.path}`, { numberToken: i?.get(`${c}/${t}/${o.row_format === "arrays" ? r : n.path}`) }));
				});
			} else Md(s, u.get(r.field), `nested.rows.${n}.${r.id}`, { numberToken: i?.get(c) });
		});
	}), e;
}
var Bd = "remote_query.explorer.v1", Vd = Object.freeze({
	csv: "text/csv",
	tsv: "text/tab-separated-values",
	json: "application/json",
	xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
}), Hd = Object.freeze([
	"integer",
	"decimal",
	"string",
	"boolean",
	"date",
	"naive_datetime",
	"utc_datetime"
]), Ud = Object.freeze([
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
]), Wd = Object.freeze([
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
]), Gd = [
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
], Kd = [
	"numeric",
	"year",
	"elapsed_days",
	"relative_days"
], qd = [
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
], Jd = [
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
function Yd(e, t, n) {
	if (Lu(e, t).forEach((e, r) => {
		if (Mu(e, `${t}.${r}`), n && !n.includes(e)) throw new J(`${t}.${r}`, `unknown value ${JSON.stringify(e)}`);
	}), new Set(e).size !== e.length) throw new J(t, "duplicate entries");
	return e;
}
function Xd(e, t = {}) {
	if (Ru(e, "selecto.explorer-features", "features"), e.profile !== "remote_query.explorer.v1") throw new J("features.profile", `expected ${Bd}`);
	od(Mu(e.revision, "features.revision"), "features.revision", 128), Y(e.domain, "features.domain");
	for (let t of [
		"id",
		"fingerprint",
		"publication"
	]) Mu(e.domain[t], `features.domain.${t}`);
	if (t.manifest && t.manifest.domain.fingerprint !== e.domain.fingerprint) throw new J("features.domain.fingerprint", "differs from manifest fingerprint");
	if (t.entry && (t.entry.id !== e.domain.id || t.entry.publication !== e.domain.publication)) throw new J("features.domain", "differs from catalog publication");
	let n = Y(e.supports, "features.supports");
	for (let e of qd) Pu(n[e], `features.supports.${e}`);
	Fu(n.timezones, ["utc", "iana"], "features.supports.timezones"), Yd(n.export, "features.supports.export", Object.keys(Vd));
	let r = Y(e.limits, "features.limits");
	for (let e of Jd) Nu(r[e], `features.limits.${e}`);
	n.count_exact && Nu(r.max_count_rows, "features.limits.max_count_rows");
	let i = Lu(e.collections, "features.collections"), a = /* @__PURE__ */ new Set();
	i.forEach((e, t) => {
		let n = `features.collections.${t}`;
		Y(e, n);
		for (let t of [
			"id",
			"path",
			"label"
		]) Mu(e[t], `${n}.${t}`);
		if (Nu(e.limit, `${n}.limit`), a.has(e.id)) throw new J(n, "duplicate collection id");
		a.add(e.id);
	});
	let o = Lu(e.fields, "features.fields");
	if (!o.length) throw new J("features.fields", "expected published fields");
	let s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set();
	o.forEach((e, t) => {
		let n = `features.fields.${t}`;
		Y(e, n);
		for (let t of [
			"id",
			"path",
			"label"
		]) Mu(e[t], `${n}.${t}`);
		Fu(e.type, Hd, `${n}.type`), Fu(e.encoding, [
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
		]) Pu(e[t], `${n}.${t}`);
		if (Yd(e.operators, `${n}.operators`, Gd), e.operators.includes("on") && !Ju.has(e.type)) throw new J(n, "on requires a temporal field");
		if (Yd(e.aggregates, `${n}.aggregates`, Wd), Yd(e.group_formats, `${n}.group_formats`, Ud), Yd(e.buckets, `${n}.buckets`, Kd), Yd(e.date_shortcuts, `${n}.date_shortcuts`), e.collection !== null && !a.has(e.collection)) throw new J(`${n}.collection`, "unknown collection");
		if (e.collection !== null && (e.operators.length || e.sortable || e.groupable || e.aggregates.length)) throw new J(n, "to-many fields are selectable only inside a collection");
		if (s.has(e.id) || c.has(e.path)) throw new J(n, "duplicate field id or path");
		s.add(e.id), c.add(e.path);
	}), Y(e.query_library, "features.query_library"), e.query_library.segments !== void 0 && Lu(e.query_library.segments, "features.query_library.segments").forEach((e, t) => {
		Y(e, `features.query_library.segments.${t}`), Mu(e.name, `features.query_library.segments.${t}.name`), Lu(e.parameters ?? [], `features.query_library.segments.${t}.parameters`).forEach((e, n) => {
			Y(e, `features.query_library.segments.${t}.parameters.${n}`), Mu(e.name, `features.query_library.segments.${t}.parameters.${n}.name`);
		});
	}), Y(e.services, "features.services");
	for (let [t, n] of Object.entries(e.services)) Y(n, `features.services.${t}`), ju(n.path);
	return e.default !== void 0 && Y(e.default, "features.default"), e.links !== void 0 && Y(e.links, "features.links"), e;
}
function Zd(e, t, n) {
	if (Y(e, "features"), Y(e.domain, "features.domain"), Mu(e.domain.fingerprint, "domain.fingerprint"), Iu(t, [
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
	], "query"), !Lu(t.select, "query.select").length) throw new J("query.select", "selection cannot be empty");
	t.limit !== void 0 && Nu(t.limit, "query.limit"), t.offset !== void 0 && Nu(t.offset, "query.offset"), t.row_format !== void 0 && Fu(t.row_format, ["arrays", "objects"], "query.row_format"), t.as_of !== void 0 && Zu(t.as_of), t.count !== void 0 && Fu(t.count, ["none", "exact"], "query.count");
	for (let e of ["rollup", "complete"]) t[e] !== void 0 && Pu(t[e], `query.${e}`);
	if (t.timezone !== void 0 && _d(t.timezone), Xu(t.filters, e.fields), !Qu(t)) throw new J("query", "must contain finite JSON values");
	let r = {
		format: "selecto.explorer-query",
		format_version: 1,
		domain: { fingerprint: e.domain.fingerprint },
		features: { revision: e.revision },
		query: t
	};
	if (n !== void 0) {
		if (od(Mu(n, "request_id"), "request_id", 128), n.length > 128) throw new J("request_id", "too long");
		r.request_id = n;
	}
	return r;
}
var Qd = [...Hd, "collection"];
function $d(e, t, n) {
	if (e === null) {
		if (!t.nullable) throw new J(n, "null in non-nullable column");
		return;
	}
	let r;
	if (r = t.encoding === "decimal-string" ? typeof e == "string" && (t.type === "integer" ? /^-?(0|[1-9]\d*)$/ : /^-?(0|[1-9]\d*)(\.\d+)?$/).test(e) : t.type === "integer" ? Number.isSafeInteger(e) : t.type === "decimal" ? typeof e == "number" && Number.isFinite(e) : t.type === "boolean" ? typeof e == "boolean" : t.type === "date" ? typeof e == "string" && qu(e) : t.type === "naive_datetime" ? typeof e == "string" && /^\d{4}-\d{2}-\d{2}[T ](?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?$/.test(e) && qu(e.slice(0, 10)) : t.type === "utc_datetime" ? typeof e == "string" && /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(e) && qu(e.slice(0, 10)) : typeof e == "string", !r) throw new J(n, `invalid ${t.type}/${t.encoding} value`);
}
function ef(e, { features: t, query: n = {}, requestId: r } = {}) {
	if (Y(e, "response"), e.ok !== !0) throw new J("response.ok", "expected true");
	let i = Y(e.data, "response.data");
	if (Ru(i, "selecto.explorer-query-result", "response.data"), Y(i.domain, "response.data.domain").fingerprint !== t.domain.fingerprint) throw new J("response.data.domain", "Domain fingerprint drift");
	if (Y(i.features, "response.data.features").revision !== t.revision) throw new J("response.data.features", "explorer features revision drift");
	let a = Lu(i.columns, "response.data.columns"), o = /* @__PURE__ */ new Set();
	a.forEach((e, t) => {
		let n = `columns.${t}`;
		if (Y(e, n), Mu(e.id, `${n}.id`), Mu(e.label, `${n}.label`), Fu(e.type, Qd, `${n}.type`), Fu(e.encoding, [
			"json",
			"string",
			"decimal-string"
		], `${n}.encoding`), Pu(e.nullable, `${n}.nullable`), Fu(e.role, [
			"field",
			"group",
			"aggregate"
		], `${n}.role`), e.role === "aggregate" && Fu(e.aggregate, Wd, `${n}.aggregate`), o.has(e.id)) throw new J("columns", "duplicate column id");
		o.add(e.id);
	});
	let s = i.subtables === void 0 ? {} : Y(i.subtables, "response.data.subtables");
	for (let e of a) if (e.type === "collection") {
		let t = Y(s[e.id], `subtables.${e.id}`);
		if (Yd(t.columns, `subtables.${e.id}.columns`), Nu(t.limit, `subtables.${e.id}.limit`), t.complete !== !0) throw new J(`subtables.${e.id}.complete`, "collections are complete");
	}
	let c = i.row_format ?? "arrays";
	if (Fu(c, ["arrays", "objects"], "response.data.row_format"), c !== (n.row_format ?? "arrays")) throw new J("response.data.row_format", "does not match request");
	let l = Lu(i.rows, "response.data.rows"), u = (e, t, n) => c === "arrays" ? e[n] : e[t.id];
	if (l.forEach((e, t) => {
		if (c === "arrays") {
			if (!Array.isArray(e) || e.length !== a.length) throw new J(`rows.${t}`, "row width differs from columns");
		} else if (Y(e, `rows.${t}`), Object.keys(e).length !== o.size || Object.keys(e).some((e) => !o.has(e))) throw new J(`rows.${t}`, "row keys differ from columns");
		a.forEach((n, r) => {
			let i = u(e, n, r);
			if (n.type !== "collection") {
				$d(i, n, `rows.${t}.${n.id}`);
				return;
			}
			Lu(i, `rows.${t}.${n.id}`).forEach((e, r) => {
				let i = s[n.id].columns.length;
				if (Array.isArray(e) ? e.length !== i : Object.keys(Y(e, `rows.${t}.${n.id}.${r}`)).length !== i) throw new J(`rows.${t}.${n.id}.${r}`, "child width differs from subtable columns");
			});
		});
	}), Nu(i.row_count, "response.data.row_count") !== l.length) throw new J("row_count", "differs from returned rows");
	if (Y(i.page, "response.data.page"), Nu(i.page.limit, "page.limit"), Nu(i.page.offset, "page.offset"), Pu(i.page.has_more, "page.has_more"), !n.export && (l.length > i.page.limit || n.limit !== void 0 && n.limit !== i.page.limit || (n.offset ?? 0) !== i.page.offset)) throw new J("page", "does not match requested page");
	if (n.complete === !0 && (i.complete !== !0 || i.page.has_more)) throw new J("response.data.complete", "a complete result never has more rows");
	if (i.total_count !== void 0 && Nu(i.total_count, "response.data.total_count"), n.count === "exact" && i.total_count === void 0) throw new J("response.data.total_count", "exact count requested");
	if (Array.isArray(n.group_by) && n.group_by.length > 0) {
		let e = Lu(i.row_meta, "response.data.row_meta");
		if (e.length !== l.length) throw new J("row_meta", "one entry per row required");
		e.forEach((e, t) => {
			if (Y(e, `row_meta.${t}`), Nu(e.level, `row_meta.${t}.level`), Fu(e.kind, [
				"detail",
				"subtotal",
				"total"
			], `row_meta.${t}.kind`), e.drilldown === null) return;
			if (Y(e.drilldown, `row_meta.${t}.drilldown`), !o.has(e.drilldown.column)) throw new J(`row_meta.${t}.drilldown.column`, "unknown column");
			let n = Lu(e.drilldown.filters, `row_meta.${t}.drilldown.filters`);
			if (!n.length) throw new J(`row_meta.${t}.drilldown.filters`, "expected leaves");
			n.forEach((e, n) => {
				let r = `row_meta.${t}.drilldown.filters.${n}`;
				Iu(e, [
					"field",
					"op",
					"value",
					"format"
				], r), Mu(e.field, `${r}.field`), Fu(e.op, ["eq", "is_null"], `${r}.op`), e.format !== void 0 && Fu(e.format, Ud, `${r}.format`);
			});
		});
	} else if (i.row_meta !== void 0) throw new J("row_meta", "present only with group_by");
	if (e.meta !== void 0 && (Y(e.meta, "response.meta"), r !== void 0 && e.meta.request_id !== void 0 && e.meta.request_id !== r)) throw new J("response.meta.request_id", "request ID echo mismatch");
	return e;
}
//#endregion
//#region node_modules/@selecto/explorer-client/dist/index.js
var tf = {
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
}, nf = Object.fromEntries(Object.entries(tf).map(([e, t]) => [t, e])), { record: rf, nonEmptyString: af, integer: of, keys: sf, safePath: cf, CanonicalWireError: lf } = Eu, uf = class extends Error {
	constructor(e, t, n = "operation_unsupported") {
		super(`${e}: ${t}`), this.name = "ExplorerIntentError", this.path = e, this.code = n, this.details = { path: e };
	}
};
function X(e, t, n) {
	throw new uf(e, t, n);
}
function df(e, t) {
	return e instanceof uf || e instanceof lf ? Au(e, t) : e;
}
function ff(e, t, n, r) {
	throw Au(new uf(e, t, n), r);
}
function pf(e) {
	return String(e).replaceAll("_", " ").split(/\s+/u).filter(Boolean).map((e) => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()).join(" ");
}
function mf(e) {
	return typeof e.label == "string" && e.label.trim() && e.label !== e.path && e.label !== e.id ? e.label : String(e.path ?? e.id).split(".").map(pf).join(" ");
}
function hf(e) {
	let t = e?.metadata?.canonical?.unsupported;
	return Array.isArray(t) ? t.filter((e) => e && typeof e.id == "string" && typeof e.label == "string" && typeof e.reason == "string") : [];
}
function gf(e, t) {
	return !hf(e).some((e) => e.id === t);
}
function _f(e, t) {
	if (e?.metadata?.canonical?.transport !== "canonical") return t;
	let n = (t, n) => {
		let r = hf(e).find((e) => e.id === t);
		r && X(n, `${r.label} is not available: ${r.reason}`);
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
function vf(e) {
	return e == null || e === !1 || Array.isArray(e) && !e.length || typeof e == "object" && !Object.keys(e).length;
}
function yf(e, t, n, r) {
	if (rf(e, "metadata"), e.format !== "selecto.explorer-metadata" || e.format_version !== 1) throw new lf("metadata", "expected selecto.explorer-metadata version 1");
	if (rf(e.domain, "metadata.domain"), af(e.domain.id, "metadata.domain.id"), af(e.domain.fingerprint, "metadata.domain.fingerprint"), af(e.domain.publication, "metadata.domain.publication"), t && t.domain.fingerprint !== e.domain.fingerprint) throw new lf("metadata.domain.fingerprint", "differs from manifest fingerprint");
	if (n && (n.id !== e.domain.id || n.publication !== e.domain.publication)) throw new lf("metadata.domain", "differs from catalog publication");
	if (af(e.label, "metadata.label"), !Array.isArray(e.fields) || !e.fields.length) throw new lf("metadata.fields", "expected non-empty fields");
	let i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
	if (e.fields.forEach((e, t) => {
		if (Ku(e, `metadata.fields.${t}`), af(e.path, `metadata.fields.${t}.path`), r && (!r.source.fields.includes(e.path) || !Object.hasOwn(r.source.columns, e.path))) throw new lf(`metadata.fields.${t}.path`, "field absent from canonical publication");
		if (i.has(e.id) || a.has(e.path)) throw new lf("metadata.fields", "duplicate field id or path");
		i.add(e.id), a.add(e.path);
	}), !Array.isArray(e.default_select) || e.default_select.some((e) => !i.has(e)) || new Set(e.default_select).size !== e.default_select.length) throw new lf("metadata.default_select", "expected unique published field IDs");
	if (rf(e.query, "metadata.query"), e.query.profile !== "remote_query.v1") throw new lf("metadata.query.profile", "requires remote_query.v1");
	if (!Array.isArray(e.query.operators) || e.query.operators.some((e) => typeof e != "string")) throw new lf("metadata.query.operators", "expected operator IDs");
	rf(e.query.supports, "metadata.query.supports");
	for (let t of [
		"detail",
		"nested",
		"recursive_filters",
		"aggregates"
	]) if (typeof e.query.supports[t] != "boolean") throw new lf(`metadata.query.supports.${t}`, "expected boolean");
	if (!e.query.supports.detail) throw new lf("metadata.query.supports.detail", "Detail profile unavailable");
	if (rf(e.query.limits, "metadata.query.limits"), of(e.query.limits.max_limit, "metadata.query.limits.max_limit", 1), of(e.query.limits.max_offset, "metadata.query.limits.max_offset"), of(e.query.limits.max_filters, "metadata.query.limits.max_filters"), rf(e.services, "metadata.services"), e.links !== void 0 && (rf(e.links, "metadata.links"), e.links.api_console !== void 0 && (af(e.links.api_console, "metadata.links.api_console"), cf(e.links.api_console.split("?")[0]), e.links.api_console.includes("#")))) throw new lf("metadata.links.api_console", "fragments are reserved for request handoff");
	return e;
}
function bf(e) {
	return yf(e), {
		schema: "selecto.spa.domain-descriptor/v1",
		schemaVersion: 1,
		id: e.domain.id,
		name: e.label,
		source: e.label,
		capabilities: ["detail"],
		protocolFeatures: e.links?.api_console ? ["api_console"] : [],
		fields: e.fields.map((t) => ({
			id: t.id,
			label: mf(t),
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
			].includes(t.type)).map((e) => nf[e]).filter(Boolean)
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
			unsupported: xf(e)
		} }
	};
}
function xf(e) {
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
	]) (!n.has(t) || !tf[e]) && i.push({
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
function Sf(e, t) {
	yf(t), sf(e, [
		"schema",
		"domainId",
		"view",
		"state",
		"filters",
		"page",
		"presentation",
		"publication",
		"exportShape"
	], "request"), _f(bf(t), e), e.schema !== "selecto.spa.query-request/v1" && X("request.schema", "unknown SPA request version", "invalid_query"), e.domainId !== t.domain.id && X("request.domainId", "does not match publication", "invalid_query"), e.view !== "detail" && X("request.view", "only Detail is supported"), e.publication !== void 0 && (sf(e.publication, ["fingerprint", "publication"], "request.publication"), (e.publication.fingerprint !== t.domain.fingerprint || e.publication.publication !== void 0 && e.publication.publication !== t.domain.publication) && X("request.publication", "publication changed; reload the domain", "stale_domain_fingerprint")), e.exportShape !== void 0 && X("request.exportShape", "export is not available");
	let n = rf(e.state, "request.state");
	sf(n, [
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
	]) vf(n[e]) || X(`request.state.${e}`, "requires a richer profile");
	n.preventDenormalization !== void 0 && n.preventDenormalization !== !0 && X("request.state.preventDenormalization", "denormalization is unavailable"), n.rowClickAction && n.rowClickAction !== "__default_modal__" && X("request.state.rowClickAction", "configured row actions are unavailable"), n.columns !== void 0 && !vf(n.columns) && X("request.state.columns", "repeated/formatted columns require a richer profile");
	for (let e of ["fieldConfigs", "groupConfigs"]) if (n[e] !== void 0) for (let [t, r] of Object.entries(rf(n[e], `request.state.${e}`))) {
		let n = Object.keys(rf(r, `request.state.${e}.${t}`)).filter((e) => !["alias", "format"].includes(e));
		n.length && X(`request.state.${e}.${t}`, `unsupported members: ${n.join(", ")}; they change query semantics and require a richer profile`), r.alias !== void 0 && typeof r.alias != "string" && X(`request.state.${e}.${t}.alias`, "expected text", "invalid_query"), r.format !== void 0 && typeof r.format != "string" && X(`request.state.${e}.${t}.format`, "expected a display format", "invalid_query");
	}
	let r = new Map(t.fields.map((e) => [e.id, e]));
	function i(e, t) {
		let n = r.get(e);
		return n || X(t, `unresolved field ${JSON.stringify(e)}`, "invalid_field"), n;
	}
	(!Array.isArray(n.selected) || !n.selected.length || new Set(n.selected).size !== n.selected.length) && X("request.state.selected", "expected unique non-empty fields", "invalid_query");
	let a = { select: n.selected.map((e) => i(e, "request.state.selected").path) }, o = rf(e.filters, "request.filters");
	return sf(o, ["conjunction", "items"], "request.filters"), (o.conjunction !== "and" || !Array.isArray(o.items)) && X("request.filters", "only flat AND filters are supported"), o.items.length > t.query.limits.max_filters && X("request.filters", "exceeds advertised filter limit", "invalid_query"), a.filters = o.items.map((e, n) => {
		let r = `request.filters.items.${n}`;
		(e?.items !== void 0 || e?.conjunction !== void 0) && X(r, "recursive filters require a richer profile"), sf(e, [
			"id",
			"field",
			"operator",
			"value",
			"valueTo",
			"promoted",
			"groupConfig"
		], r), vf(e.groupConfig) || X(r, "grouping semantics require a richer profile");
		let a = tf[e.operator];
		(!a || !t.query.operators.includes(a)) && X(`${r}.operator`, "operator not supported by this profile"), e.valueTo !== void 0 && a !== "between" && X(`${r}.valueTo`, "only between carries an end value", "invalid_query");
		let o = {
			field: i(e.field, `${r}.field`).path,
			op: a
		};
		return a === "on" ? o.value = Yu(e.value, i(e.field, `${r}.field`).type, `${r}.value`) : a === "between" ? ((!Object.hasOwn(e, "value") || !Object.hasOwn(e, "valueTo")) && X(r, "between requires value and valueTo", "invalid_query"), o.value = e.value, o.end = e.valueTo) : a === "in" || a === "not_in" ? ((!Array.isArray(e.value) || !e.value.length) && X(`${r}.value`, "a non-empty list is required", "invalid_query"), o.value = e.value) : ["is_null", "is_not_null"].includes(a) ? e.value !== void 0 && e.value !== null && e.value !== "" && X(`${r}.value`, "null test cannot carry a value", "invalid_query") : (Object.hasOwn(e, "value") || X(`${r}.value`, "a value is required", "invalid_query"), o.value = e.value), o;
	}), Array.isArray(n.orderBy) || X("request.state.orderBy", "expected an array", "invalid_query"), a.order_by = n.orderBy.map((e, t) => (sf(e, ["field", "direction"], `request.state.orderBy.${t}`), ["asc", "desc"].includes(e.direction) || X("request.state.orderBy", "invalid direction", "invalid_query"), {
		field: i(e.field, "request.state.orderBy").path,
		direction: e.direction
	})), sf(e.page, ["number", "size"], "request.page"), of(e.page.number, "request.page.number", 1), of(e.page.size, "request.page.size", 1), a.limit = e.page.size, a.offset = (e.page.number - 1) * e.page.size, (!Number.isSafeInteger(a.offset) || a.limit > t.query.limits.max_limit || a.offset > t.query.limits.max_offset) && X("request.page", "exceeds advertised paging limits", "invalid_query"), e.presentation !== void 0 && (sf(e.presentation, ["timezone", "locale"], "request.presentation"), e.presentation.timezone !== void 0 && (af(e.presentation.timezone, "request.presentation.timezone"), a.timezone = e.presentation.timezone), e.presentation.locale !== void 0 && af(e.presentation.locale, "request.presentation.locale")), id(t.domain.fingerprint, a), a;
}
function Cf(e, t, n) {
	let r = Sf(t, n);
	ed(e, n.domain.fingerprint, r);
	let i = new Map(n.fields.map((e) => [e.path, e])), a = e.data.columns.map((e) => {
		let t = i.get(e.field ?? e.id);
		if (!t) throw new lf("response.columns", "unresolved canonical field");
		return {
			id: t.id,
			label: mf(t),
			type: e.type === "string" || e.type === "binary" ? "text" : e.type,
			encoding: e.encoding
		};
	});
	if (a.length !== r.select.length || a.some((e, n) => e.id !== t.state.selected[n])) throw new lf("response.columns", "selection differs from requested fields");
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
function wf(e = {}) {
	let t = ad(e);
	async function n(e, n) {
		let r = (await t.catalog(n)).domains.find((t) => t.id === e);
		r || X("domainId", "domain is unavailable in the current publication", "operation_forbidden");
		let [i, a] = await Promise.all([t.manifest(r.manifest, n), t.metadata(r.explorer_metadata, n)]), o = await t.domain(i, n);
		return {
			entry: r,
			manifest: i,
			canonicalDomain: o,
			metadata: yf(a, i, r, o)
		};
	}
	async function r(e, r) {
		let i = await n(e, r), a = await t.rootPredicateFeatures(i.manifest, r);
		return md(a, {
			...i,
			domain: i.metadata.domain
		}), {
			...i,
			features: a,
			binding: Zf(a)
		};
	}
	async function i(e, n) {
		try {
			let r = (await t.catalog(n)).domains.find((t) => t.id === e);
			r || X("domainId", "domain unavailable in current publication", "operation_forbidden");
			let i = await t.manifest(r.manifest, n), a = await t.domain(i, n), o = await t.nestedDetailFeatures(i, n);
			return Ed(o, {
				entry: r,
				manifest: i,
				canonicalDomain: a
			}), {
				entry: r,
				manifest: i,
				canonicalDomain: a,
				features: o,
				binding: op(o)
			};
		} catch (e) {
			throw e instanceof Du && e.status === 401 && e.code === "authentication_required" ? Au(e, "authentication-required") : df(e, "nested-unavailable");
		}
	}
	return {
		async getNestedDetailContext(e, t = {}) {
			return i(e, t.signal);
		},
		async executeNestedDetailIntent(e, n = {}) {
			let r = sd(JSON.stringify(e));
			cp(r);
			let a = await i(r.binding.domain_id, n.signal), o = fp(r, a);
			return _p(await t.queryNestedDetail(a.manifest, o, {
				...n,
				features: a.features,
				context: Od(a.features)
			}), r, a);
		},
		async getRootPredicateContext(e, t = {}) {
			return r(e, t.signal);
		},
		async executeRootPredicateIntent(e, n = {}) {
			let i = sd(JSON.stringify(e)), a = await r(i.binding.domain_id, n.signal), o = tp(i, a);
			return ap(await t.queryRootPredicate(a.manifest, o, {
				...n,
				features: a.features,
				fingerprint: i.binding.fingerprint
			}), i, a);
		},
		async listDomains() {
			let e = await t.catalog();
			return Promise.all(e.domains.map(async (e) => {
				let [n, r] = await Promise.all([t.manifest(e.manifest), t.metadata(e.explorer_metadata)]);
				return bf(yf(r, n, e, await t.domain(n)));
			}));
		},
		async getDomain(e) {
			return bf((await n(e)).metadata);
		},
		async execute(e, r = {}) {
			let { manifest: i, metadata: a } = await n(e.domainId, r.signal), o = Sf(e, a);
			return Cf(await t.query(i, o, r), e, a);
		}
	};
}
async function Tf(e = {}) {
	let { mode: t = "auto", baseUrl: n = "/api/v1/selecto", catalogPath: r, signal: i } = e;
	if (t === "spa" || t === "canonical") return t;
	if (t !== "auto") throw TypeError("transport mode must be \"spa\", \"canonical\" or \"auto\"");
	let a = ju(r ?? `${String(n).replace(/\/+$/, "")}/catalog`), o = new Headers(typeof e.headers == "function" ? e.headers() : e.headers);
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
	if (!s.ok) throw new Du(s.status, { error: {
		code: "transport_selection_failed",
		message: `canonical catalog probe failed (${s.status})`
	} });
	let c;
	try {
		c = JSON.parse(await s.text());
	} catch {
		return "spa";
	}
	return !c || typeof c != "object" || c.format !== "selecto.domain-catalog" ? "spa" : (zu(c), "canonical");
}
var Ef = class extends Error {
	constructor(e = "superseded by a newer request") {
		super(e), this.name = "AbortError", this.code = "stale_result", this.stale = !0;
	}
}, Df = Object.freeze({
	id: "remote_query.v1",
	accepts({ manifest: e, entry: t }) {
		return e.profiles.includes("remote_query.v1") && typeof t.explorer_metadata == "string";
	},
	async discover({ client: e, entry: t, manifest: n, canonicalDomain: r, signal: i }) {
		let a = yf(await e.metadata(t.explorer_metadata, i), n, t, r);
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
		return bf(e.metadata);
	},
	translate(e, t) {
		return Sf(e, t.metadata);
	},
	run(e, t, n, r) {
		return e.query(t.manifest, n, r);
	},
	toResponse(e, t, n) {
		return Cf(e, t, n.metadata);
	}
}), Of = {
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
}, kf = Object.fromEntries(Object.entries(Of).map(([e, t]) => [t, e])), Af = {
	count: "Count",
	count_distinct: "Distinct count",
	sum: "Sum",
	avg: "Average",
	min: "Min",
	max: "Max",
	true_count: "True count",
	false_count: "False count",
	true_percentage: "True percentage"
}, jf = /* @__PURE__ */ new Set([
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
]), Mf = {
	buckets: "numeric",
	age_buckets: "elapsed_days",
	custom_buckets: "relative_days",
	year_buckets: "year"
}, Nf = {
	buckets: "numeric",
	age_buckets: "elapsed_days"
}, Pf = [
	["saved_views", "Saved views"],
	["actions", "Actions"],
	["canned_pages", "Canned pages"],
	["record_editors", "Record editors"],
	["row_refresh", "Row refresh"],
	["diagnostics", "SQL debug"],
	["localization", "Localized descriptors"]
];
function Ff(e) {
	return e.path.includes(".") ? e.path : `source.${e.path}`;
}
function If(e) {
	return e === "string" ? "text" : e === "naive_datetime" || e === "utc_datetime" ? "datetime" : e;
}
function Lf(e, t) {
	let n = String(e).replace(/[^A-Za-z0-9_]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 56) || "c";
	/^[A-Za-z_]/.test(n) || (n = `c_${n}`.slice(0, 56));
	let r = n, i = 1;
	for (; t.has(r);) r = `${n}_${++i}`;
	return t.add(r), r;
}
function Rf(e, t, n = {}) {
	(typeof e != "string" || !e.trim()) && X("bucketRanges", "bucket ranges are required", "invalid_query");
	let r = e.trim(), i = /^\*\/([1-9]\d{0,8})$/.exec(r);
	if (i) return (n.allowStep === !1 || !["numeric", "year"].includes(t)) && X("bucketRanges", "step buckets apply to numeric and year buckets only", "invalid_query"), {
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
			return t > r && X("bucketRanges", `range ${e} is reversed`, "invalid_query"), {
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
		X("bucketRanges", `unrecognized bucket range ${JSON.stringify(e)}`, "invalid_query");
	}), o = new Set(a.map((e) => e.label));
	return (o.size !== a.length || o.has("Other")) && X("bucketRanges", "bucket labels must be unique and not Other", "invalid_query"), n.maxBuckets !== void 0 && a.length > n.maxBuckets && X("bucketRanges", `at most ${n.maxBuckets} ranges are allowed`, "invalid_query"), {
		kind: t,
		ranges: a
	};
}
function zf(e) {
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
	for (let [t, r] of Pf) Object.hasOwn(e.services ?? {}, t) || n.push({
		id: `service.${t}`,
		label: r,
		reason: "host service not advertised"
	});
	return n;
}
function Bf(e) {
	Xd(e);
	let t = e.supports, n = new Map(e.collections.map((e) => [e.id, e])), r = e.fields.filter((e) => e.collection === null || t.nested).map((e) => {
		let r = e.aggregates.filter((e) => e !== "bucket_count" && (t.boolean_aggregates || !e.startsWith("true_") && e !== "false_count"));
		if (t.buckets) for (let [t, n] of Object.entries(Nf)) e.buckets.includes(n) && r.push(t);
		let i = {
			id: Ff(e),
			label: mf(e),
			...e.description ? { metadata: { description: e.description } } : {},
			type: If(e.type),
			encoding: e.encoding,
			selectable: e.selectable,
			sortable: e.sortable,
			groupable: e.groupable,
			aggregatable: r.length > 0,
			aggregateFunctions: r,
			filterOperators: e.operators.map((e) => kf[e]).filter(Boolean)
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
				collectionLabel: mf(t),
				targetSchema: t.id,
				field: e.path.slice(t.path.length + 1)
			};
		}
		return i;
	}), i = new Map(e.fields.map((e) => [e.path, Ff(e)])), a = (e) => i.get(e) ?? e, o = [];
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
		name: mf({
			id: e.domain.id,
			label: e.label
		}),
		source: mf({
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
			profile: Bd,
			fingerprint: e.domain.fingerprint,
			publication: e.domain.publication,
			revision: e.revision,
			supports: {
				...t,
				export: [...t.export]
			},
			limits: { ...e.limits },
			services: { ...e.services },
			unsupported: zf(e)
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
function Vf(e, t, n) {
	if (t.type === "integer") {
		if (Number.isSafeInteger(e)) return e;
		if (typeof e == "string" && /^-?(0|[1-9]\d*)$/.test(e.trim()) && Number.isSafeInteger(Number(e.trim()))) return Number(e.trim());
		X(n, "expected an integer within the exact JSON number range", "invalid_query");
	}
	if (t.type === "decimal") {
		if (typeof e == "number" && Number.isFinite(e)) return e;
		if (typeof e == "string" && /^-?\d{1,30}(\.\d{1,30})?$/.test(e.trim())) return e.trim();
		X(n, "expected a decimal number", "invalid_query");
	}
	if (t.type === "boolean") {
		if (typeof e == "boolean") return e;
		if (e === "true" || e === "false") return e === "true";
		X(n, "expected true or false", "invalid_query");
	}
	return (typeof e != "string" || e === "" && t.type !== "string") && X(n, "expected a text value", "invalid_query"), t.type === "naive_datetime" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(e) ? `${e}:00` : e;
}
function Hf(e, t, n = {}) {
	try {
		return Uf(e, t, n);
	} catch (e) {
		throw e instanceof lf ? new uf(e.path, e.message.replace(/^[^:]*: /, ""), "invalid_query") : e;
	}
}
function Uf(e, t, n) {
	sf(e, [
		"schema",
		"domainId",
		"view",
		"state",
		"filters",
		"page",
		"presentation",
		"publication",
		"exportShape"
	], "request"), e.schema !== "selecto.spa.query-request/v1" && X("request.schema", "unknown SPA request version", "invalid_query"), e.domainId !== t.domain.id && X("request.domainId", "does not match publication", "invalid_query"), e.publication !== void 0 && (sf(e.publication, ["fingerprint", "publication"], "request.publication"), (e.publication.fingerprint !== t.domain.fingerprint || e.publication.publication !== void 0 && e.publication.publication !== t.domain.publication) && X("request.publication", "publication changed; reload the domain", "stale_domain_fingerprint")), _f(Bf(t), e);
	let r = t.supports, i = t.limits, a = e.view;
	(![
		"detail",
		"aggregate",
		"graph"
	].includes(a) || !r[a]) && X("request.view", `the ${a} view is not available on this host`);
	let o = rf(e.state, "request.state");
	sf(o, [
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
	], "request.state"), o.rowClickAction && o.rowClickAction !== "__default_modal__" && X("request.state.rowClickAction", "configured row actions are unavailable");
	let s = new Map(t.fields.map((e) => [Ff(e), e])), c = (e, t) => {
		let n = s.get(e);
		return n || X(t, `unresolved field ${JSON.stringify(e)}`, "invalid_field"), n;
	}, l = {
		select: [],
		row_format: "arrays"
	}, u = [], d = /* @__PURE__ */ new Set(), f = 0;
	function p(e, t, n) {
		if (e && typeof e == "object" && Object.hasOwn(e, "items")) {
			sf(e, [
				"conjunction",
				"items",
				"id"
			], n), t > i.max_filter_depth && X(n, `filters nest deeper than ${i.max_filter_depth} groups`, "invalid_query"), (!["and", "or"].includes(e.conjunction ?? "and") || !Array.isArray(e.items)) && X(n, "invalid filter group", "invalid_query");
			let a = e.items.map((e, r) => p(e, t + 1, `${n}.items.${r}`)).filter(Boolean);
			return a.length ? a.length === 1 ? a[0] : (r.recursive_filters || X(n, "OR and nested filter groups are not available on this host"), { [(e.conjunction ?? "and") === "or" ? "any" : "all"]: a }) : null;
		}
		sf(e, [
			"id",
			"field",
			"operator",
			"value",
			"valueTo",
			"promoted",
			"groupConfig"
		], n), ++f > i.max_filters && X("request.filters", `more than ${i.max_filters} filters`, "invalid_query");
		let a = c(e.field, `${n}.field`);
		!a.filterable && !e.groupConfig?.groupFormat && X(`${n}.field`, "field is not filterable", "invalid_field");
		let o = e.groupConfig && !vf(e.groupConfig) ? rf(e.groupConfig, `${n}.groupConfig`) : null;
		if (o) return (Object.keys(o).filter((e) => ![
			"groupFormat",
			"alias",
			"format"
		].includes(e)).length || !jf.has(o.groupFormat)) && X(`${n}.groupConfig`, "only date group formats can be drilled into on this profile"), ["equals", "is_null"].includes(e.operator) || X(`${n}.operator`, "a group drilldown compares with equals or is null", "invalid_query"), e.operator === "is_null" ? {
			field: a.path,
			format: o.groupFormat,
			op: "is_null"
		} : (typeof e.value != "string" && X(`${n}.value`, "a formatted group value is text", "invalid_query"), {
			field: a.path,
			format: o.groupFormat,
			op: "eq",
			value: e.value
		});
		let s = Of[e.operator];
		(!s || !a.operators.includes(s)) && X(`${n}.operator`, `operator ${e.operator} is not available for ${mf(a)}`), e.valueTo !== void 0 && e.valueTo !== null && e.valueTo !== "" && s !== "between" && X(`${n}.valueTo`, "only between carries an end value", "invalid_query");
		let l = {
			field: a.path,
			op: s
		};
		if (s === "on") l.value = Yu(e.value, a.type, `${n}.value`);
		else if (s === "between") l.value = Vf(e.value, a, `${n}.value`), l.end = Vf(e.valueTo, a, `${n}.valueTo`);
		else if (s === "in" || s === "not_in") {
			let t = Array.isArray(e.value) ? e.value : typeof e.value == "string" ? e.value.split(",").map((e) => e.trim()).filter(Boolean) : null;
			t?.length || X(`${n}.value`, "a non-empty list is required", "invalid_query"), t.length > i.max_filter_values && X(`${n}.value`, `at most ${i.max_filter_values} values`, "invalid_query"), l.value = t.map((e, t) => Vf(e, a, `${n}.value.${t}`));
		} else s === "date_shortcut" ? (a.date_shortcuts.includes(e.value) || X(`${n}.value`, "unknown date shortcut", "invalid_query"), l.value = e.value) : s !== "is_null" && s !== "not_null" ? l.value = Vf(e.value, a, `${n}.value`) : e.value !== void 0 && e.value !== null && e.value !== "" && X(`${n}.value`, "null test cannot carry a value", "invalid_query");
		return l;
	}
	let m = p(rf(e.filters, "request.filters"), 0, "request.filters");
	if (l.filters = m ? Object.hasOwn(m, "all") ? m.all : [m] : [], o.queryLibrary !== void 0 && !vf(o.queryLibrary)) {
		sf(o.queryLibrary, [
			"view",
			"segments",
			"parameters"
		], "request.state.queryLibrary");
		let e = new Set((t.query_library.segments ?? []).map((e) => e.name)), n = [.../* @__PURE__ */ new Set([...o.queryLibrary.segments ?? [], ...(t.query_library.views ?? []).find((e) => e.name === o.queryLibrary.view)?.segments ?? []])];
		o.queryLibrary.view !== void 0 && !(t.query_library.views ?? []).some((e) => e.name === o.queryLibrary.view) && X("request.state.queryLibrary.view", "unknown query library view", "invalid_query"), n.forEach((t) => {
			e.has(t) || X("request.state.queryLibrary.segments", `unknown segment ${JSON.stringify(t)}`, "invalid_query");
		}), n.length && (l.segments = n), o.queryLibrary.parameters !== void 0 && !vf(o.queryLibrary.parameters) && (l.parameters = { ...rf(o.queryLibrary.parameters, "request.state.queryLibrary.parameters") });
	}
	e.presentation !== void 0 && (sf(e.presentation, ["timezone", "locale"], "request.presentation"), e.presentation.timezone !== void 0 && (l.timezone = _d(e.presentation.timezone))), sf(e.page, ["number", "size"], "request.page"), (!Number.isSafeInteger(e.page.number) || e.page.number < 1) && X("request.page.number", "expected a page number of at least 1", "invalid_query"), (!Number.isSafeInteger(e.page.size) || e.page.size < 1) && X("request.page.size", "expected a page size of at least 1", "invalid_query");
	let h = e.page.size, g = (e.page.number - 1) * e.page.size, _ = l.timezone ?? "UTC", v = (e, t) => {
		e.type === "utc_datetime" && r.timezones === "utc" && _ !== "UTC" && X(t, "this host converts instants to UTC only");
	}, y = !1, b = !1, x = [], S = [];
	if (a === "detail") {
		o.preventDenormalization === !1 && t.fields.some((e) => e.collection !== null) && X("request.state.preventDenormalization", "denormalized to-many rows are unavailable; collections are nested"), (!Array.isArray(o.selected) || !o.selected.length || new Set(o.selected).size !== o.selected.length) && X("request.state.selected", "expected unique non-empty fields", "invalid_query");
		let e = o.selected.map((e) => ({ field: e }));
		if (o.columns !== void 0 && !vf(o.columns)) {
			Array.isArray(o.columns) || X("request.state.columns", "expected an array", "invalid_query");
			let t = [...new Set(o.columns.map((e) => rf(e, "request.state.columns").field))];
			(t.length !== o.selected.length || t.some((e, t) => e !== o.selected[t])) && X("request.state.columns", "columns must list the selected fields", "invalid_query"), e = o.columns;
		}
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
		for (let n of e) {
			sf(n, [
				"field",
				"alias",
				"format"
			], "request.state.columns");
			let e = c(n.field, "request.state.selected");
			e.collection !== null && !r.nested && X("request.state.selected", "nested collection columns are not available on this host"), e.selectable || X("request.state.selected", `${e.label} is not selectable`, "invalid_field");
			let o = typeof n.alias == "string" && n.alias.trim() ? n.alias : mf(e);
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
								label: mf(r),
								type: "nested",
								nestedFields: []
							}
						}
					}, a.set(e.collection, n), l.select.push(n.children), n.column.wire = r.path, u.push(n.column);
				}
				if (n.children.includes(e.path)) continue;
				n.children.push(e.path), n.column.spa.nestedFields.push({
					id: Ff(e),
					key: Ff(e),
					label: o,
					type: If(e.type),
					encoding: e.encoding,
					nullable: e.nullable
				});
				continue;
			}
			let s = (i.get(Ff(e)) ?? 0) + 1;
			i.set(Ff(e), s);
			let f = s === 1 && !d.has(e.path) ? e.path : Lf(`${e.path}_${s}`, d);
			d.add(f), l.select.push(f === e.path ? e.path : {
				field: e.path,
				alias: f
			});
			let p = {
				id: s === 1 ? Ff(e) : `${Ff(e)}~${s}`,
				label: o,
				type: If(e.type),
				encoding: e.encoding
			};
			typeof n.format == "string" && (p.format = n.format), s > 1 && Object.assign(p, {
				field: Ff(e),
				occurrence: s
			}), u.push({
				kind: "field",
				field: e,
				wire: f,
				spa: p
			});
		}
		Array.isArray(o.orderBy) || X("request.state.orderBy", "expected an array", "invalid_query"), l.order_by = o.orderBy.map((e, t) => {
			sf(e, ["field", "direction"], `request.state.orderBy.${t}`);
			let n = c(e.field, `request.state.orderBy.${t}.field`);
			return n.sortable || X(`request.state.orderBy.${t}.field`, `${n.label} is not sortable`, "invalid_field"), {
				field: n.path,
				direction: Gf(e, `request.state.orderBy.${t}.direction`)
			};
		}), l.limit = h, l.offset = g, r.count_exact && !n.export && (l.count = "exact");
	} else {
		let e = o.groupBy ?? [];
		(!Array.isArray(e) || new Set(e).size !== e.length) && X("request.state.groupBy", "expected unique group fields", "invalid_query"), e.length > i.max_group_by && X("request.state.groupBy", `at most ${i.max_group_by} groups`, "invalid_query");
		let t = o.aggregates ?? [];
		Array.isArray(t) || X("request.state.aggregates", "expected an array", "invalid_query"), !e.length && !t.length && X("request.state", "choose a group or an aggregate", "invalid_query");
		let f = o.groupConfigs ?? {};
		x = e;
		let p = e.map((e, t) => {
			let n = c(e, `request.state.groupBy.${t}`);
			n.groupable || X(`request.state.groupBy.${t}`, `${n.label} cannot be grouped`, "invalid_field");
			let a = f[e] ?? {}, o = {
				id: e,
				label: typeof a.alias == "string" && a.alias.trim() ? a.alias : mf(n),
				type: If(n.type),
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
			let l = Lf(`${n.path}_${s}`, d);
			if (jf.has(s)) return (!r.group_formats || !n.group_formats.includes(s)) && X(`request.state.groupConfigs.${e}.groupFormat`, `grouping by ${s} is not available for ${mf(n)}`), v(n, `request.state.groupConfigs.${e}`), Object.assign(o, {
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
			let u = Mf[s];
			return u || X(`request.state.groupConfigs.${e}.groupFormat`, `group format ${s} is not part of remote_query.explorer.v1`), (!r.buckets || !n.buckets.includes(u)) && X(`request.state.groupConfigs.${e}.groupFormat`, `${s} are not available for ${mf(n)}`), v(n, `request.state.groupConfigs.${e}`), Object.assign(o, {
				type: "text",
				encoding: "string"
			}), delete o.format, {
				entry: {
					field: n.path,
					alias: l,
					buckets: Rf(a.bucketRanges, u, { maxBuckets: i.max_buckets })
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
		t.length > i.max_aggregates && X("request.state.aggregates", `at most ${i.max_aggregates} measures`, "invalid_query");
		let m = new Set(e);
		for (let [e, n] of t.entries()) {
			sf(n, [
				"field",
				"function",
				"alias",
				"format",
				"ignoreNulls",
				"bucketRanges"
			], `request.state.aggregates.${e}`);
			let t = c(n.field, `request.state.aggregates.${e}.field`), a = typeof n.alias == "string" && n.alias !== "", o = a ? n.alias : `${n.function}_${n.field.replace(/\./g, "_")}`;
			(m.has(o) || s.has(o)) && X(`request.state.aggregates.${e}.alias`, "duplicate aggregate alias", "invalid_query"), m.add(o), S.push({
				id: o,
				function: n.function
			});
			let f = Nf[n.function];
			if (f) {
				(!r.buckets || !t.buckets.includes(f)) && X(`request.state.aggregates.${e}.function`, `${n.function} are not available for ${mf(t)}`), v(t, `request.state.aggregates.${e}`);
				let s = Rf(n.bucketRanges, f, {
					allowStep: !1,
					maxBuckets: i.max_buckets
				}), c = Lf(o, d);
				l.select.push({
					aggregate: "bucket_count",
					field: t.path,
					alias: c,
					buckets: s
				});
				let p = a ? n.alias : mf(t);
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
			(!Af[p] || !t.aggregates.includes(p)) && X(`request.state.aggregates.${e}.function`, `${p} is not available for ${mf(t)}`), (p.startsWith("true_") || p === "false_count") && (r.boolean_aggregates || X(`request.state.aggregates.${e}.function`, "boolean aggregates are not available on this host"));
			let h = Lf(o, d), g = {
				aggregate: p,
				field: t.path,
				alias: h
			};
			n.ignoreNulls !== void 0 && n.ignoreNulls !== !1 && ((p !== "sum" || n.ignoreNulls !== !0 && n.ignoreNulls !== "auto") && X(`request.state.aggregates.${e}.ignoreNulls`, "null handling applies to sums only", "invalid_query"), g.ignore_nulls = "auto"), l.select.push(g);
			let _ = {
				id: o,
				label: a ? n.alias : `${Af[p]} of ${mf(t)}`,
				type: [
					"count",
					"count_distinct",
					"true_count",
					"false_count"
				].includes(p) ? "integer" : ["avg", "true_percentage"].includes(p) ? "decimal" : If(t.type)
			};
			typeof n.format == "string" && (_.format = n.format), u.push({
				kind: "aggregate",
				wire: h,
				spa: _
			});
		}
		l.select.length > i.max_select && X("request.state", `at most ${i.max_select} result columns`, "invalid_query"), y = a === "aggregate" && o.aggregateGrid === !0, y && (r.grid || X("request.state.aggregateGrid", "the aggregate grid is not available on this host"), (e.length !== 2 || t.length !== 1 || Nf[t[0].function]) && X("request.state.aggregateGrid", "the grid needs two groups and one measure", "invalid_query")), b = a === "aggregate" && !y && e.length > 0 && o.rollup !== !1, b && !r.rollup && (b = !1);
		let _ = Array.isArray(o.orderBy) ? o.orderBy : [];
		_.forEach((e, t) => Gf(e ?? {}, `request.state.orderBy.${t}.direction`));
		let C = new Map([...u.filter((e) => e.kind === "group").map((e) => [e.spa.id, e.wire]), ...u.filter((e) => e.kind === "aggregate").map((e) => [e.spa.id, e.wire])]);
		l.order_by = b ? [] : _.filter((e) => C.has(e?.field)).slice(0, i.max_orders).map((e) => ({
			field: C.get(e.field),
			direction: e.direction === "desc" ? "desc" : "asc"
		})), e.length ? (b && (l.rollup = !0), y ? (l.complete = !0, l.limit = Math.min(i.max_groups, i.max_limit), l.offset = 0) : (l.limit = h, l.offset = g, !b && r.count_exact && !n.export && (l.count = "exact"))) : (l.limit = h, l.offset = g);
	}
	if (l.select.length > i.max_select && X("request.state", `at most ${i.max_select} result columns`, "invalid_query"), !n.export && l.limit > i.max_limit && X("request.page.size", `at most ${i.max_limit} rows per page`, "invalid_query"), !n.export && l.offset > i.max_offset && X("request.page", `pages beyond row ${i.max_offset} are unavailable`, "invalid_query"), l.filters.length || delete l.filters, l.order_by?.length || delete l.order_by, n.export) {
		let t = e.exportShape ?? "rows";
		["rows", "grid"].includes(t) || X("request.exportShape", "unknown export shape", "invalid_query"), t === "grid" && !y && X("request.exportShape", "the grid shape exports the aggregate grid", "invalid_query"), delete l.count, delete l.complete, delete l.limit, delete l.offset, t === "grid" && delete l.rollup, l.export = {
			all_rows: !0,
			shape: t
		};
	} else e.exportShape !== void 0 && X("request.exportShape", "export shapes apply to downloads only", "invalid_query");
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
function Wf(e, t, n = {}) {
	return Hf(e, t, n).query;
}
function Gf(e, t) {
	let n = e.direction ?? "asc";
	return n !== "asc" && n !== "desc" && X(t, "sort direction must be asc or desc", "invalid_query"), n;
}
function Kf(e, t, n) {
	let r = e.map((e) => e[t]).map((e) => typeof e == "number" ? e : typeof e == "string" && e.trim() !== "" ? Number(e) : NaN).filter(Number.isFinite), i = r.filter((e) => e > 0);
	return {
		scale: n === "log" ? "log" : "linear",
		measure: t,
		minimum: r.length ? Math.min(...r) : null,
		maximum: r.length ? Math.max(...r) : null,
		minimumPositive: i.length ? Math.min(...i) : null
	};
}
function qf(e, t, n) {
	let r = Hf(t, n);
	ef(e, {
		features: n,
		query: r.query
	});
	let i = e.data;
	if (i.columns.length !== r.columns.length) throw new lf("response.columns", "result columns differ from the requested selection");
	let a = new Map(n.fields.map((e) => [e.path, e])), o = /* @__PURE__ */ new Map(), s = r.columns.map((e, t) => {
		let n = i.columns[t];
		if (n.id !== e.wire) throw new lf(`response.columns.${t}`, "column differs from the requested selection");
		let r = { ...e.spa };
		return e.kind !== "collection" && (!e.bucket && !e.format && (r.type = If(n.type)), r.encoding = n.encoding), o.set(n.id, r.id), r;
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
			profile: Bd,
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
				if (!t) throw new lf("response.row_meta", "drilldown names an unpublished field");
				return {
					field: Ff(t),
					operator: e.op === "is_null" ? "is_null" : "equals",
					...e.op === "eq" ? { value: e.value } : {},
					...e.format ? { groupConfig: { groupFormat: e.format } } : {}
				};
			})
		}]
	}))), r.grid && t.state.aggregateGridColorize === !0 && (l.gridColor = Kf(c, s[2].id, t.state.aggregateGridColorScale)), l;
}
var Jf = Object.freeze({
	id: Bd,
	accepts({ manifest: e }) {
		return e.profiles.includes("remote_query.explorer.v1") && ["getExplorerFeatures", "queryExplorer"].every((t) => e.routes.some((e) => e.operation_id === t));
	},
	async discover({ client: e, entry: t, manifest: n, canonicalDomain: r, signal: i }) {
		let a = await e.explorerFeatures(n, i, t);
		return {
			profile: Bd,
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
		return Bf(e.features);
	},
	translate(e, t) {
		return Wf(e, t.features);
	},
	run(e, t, n, r) {
		return e.queryExplorer(t.manifest, t.features, n, r);
	},
	toResponse(e, t, n) {
		return qf(e, t, n.features);
	},
	async export(e, t, n, r, i) {
		let a = Wf(n, t.features, { export: !0 });
		return t.features.supports.export.includes(r) || X("export", `${r} export is not available on this host`), e.exportExplorer(t.manifest, t.features, a, r, i);
	}
});
function Yf(e = {}) {
	let { profiles: t = [Jf, Df], supersede: n = !1, ...r } = e;
	if (!Array.isArray(t) || !t.length) throw TypeError("At least one canonical profile strategy is required");
	if (![
		!1,
		"domain",
		"adapter"
	].includes(n)) throw TypeError("supersede must be false, \"domain\" or \"adapter\"");
	let i = ad(r), a = wf(r), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
	async function l(e, n) {
		let r = (await i.catalog(n)).domains.find((t) => t.id === e);
		r || X("domainId", "domain is unavailable in the current publication", "operation_forbidden");
		let a = await i.manifest(r.manifest, n), o = t.find((e) => e.accepts({
			entry: r,
			manifest: a
		}));
		o || X("domainId", "the host advertises no supported canonical explorer profile", "operation_unsupported");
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
		i && i.profile !== r.profile && X("request", "the host's explorer profile changed; reload the domain", "stale_domain_fingerprint"), i && i.revision !== void 0 && i.revision !== r.binding.revision && X("request", "the host's explorer features changed; reload the domain", "stale_explorer_features");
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
			n !== null && (s.set(n, r), c.get(n)?.abort(new Ef()));
			let a = new AbortController(), o = () => a.abort(t.signal.reason);
			t.signal?.aborted ? o() : t.signal?.addEventListener("abort", o, { once: !0 }), n !== null && c.set(n, a);
			try {
				let { strategy: o, context: c, effective: l } = await d(e, a.signal), u = o.translate(l, c), f = await o.run(i, c, u, {
					signal: a.signal,
					requestId: t.requestId
				});
				if (n !== null && s.get(n) !== r) throw new Ef();
				if (a.signal.aborted) throw a.signal.reason ?? new Ef("request cancelled");
				return o.toResponse(f, l, c);
			} finally {
				t.signal?.removeEventListener("abort", o), n !== null && c.get(n) === a && c.delete(n);
			}
		},
		async export(e, t, n = {}) {
			let { strategy: r, context: a, effective: o } = await d(e, n.signal);
			typeof r.export != "function" && X("export", "export requires the remote_query.explorer.v1 profile");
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
function Xf(e, t, n) {
	sf(e, t, n), t.some((t) => !Object.hasOwn(e, t)) && X(n, "missing required member", "invalid_query");
}
function Zf(e) {
	return md(e), {
		domain_id: e.domain.id,
		fingerprint: e.domain.fingerprint,
		publication: e.domain.publication,
		wire_profile: e.wire_profile,
		feature_profile: e.profile,
		feature_revision: e.revision
	};
}
function Qf(e) {
	Xf(e, [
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
	], "intent"), (e.format !== "selecto.root-predicate-ui-intent" || e.format_version !== 1 || e.mode !== "recursive") && X("intent", "unknown root intent format/version/mode", "invalid_query"), Xf(e.binding, [
		"domain_id",
		"fingerprint",
		"publication",
		"wire_profile",
		"feature_profile",
		"feature_revision"
	], "intent.binding"), Object.values(e.binding).forEach((e) => od(af(e, "intent.binding"), "intent.binding", 16384)), (e.binding.wire_profile !== "remote_query.v2" || e.binding.feature_profile !== "canonical_root_predicates.v1") && X("intent.binding", "unsupported bound profile", "invalid_query"), (!Array.isArray(e.select) || !e.select.length || e.select.length > 100 || new Set(e.select).size !== e.select.length) && X("intent.select", "unique nonempty selection required", "invalid_query"), e.select.forEach((e) => od(af(e, "intent.select"), "intent.select", 16384)), Xf(e.predicate, e.predicate?.kind === "absent" ? ["kind"] : ["kind", "tree"], "intent.predicate"), ["absent", "tree"].includes(e.predicate.kind) || X("intent.predicate", "unknown predicate kind", "invalid_query");
	let t = 0;
	function n(e, r) {
		rf(e, "intent.predicate.tree"), (++t > 20 || r > 4) && X("intent.predicate.tree", "node/depth bound exceeded", "invalid_query");
		let i = ["and", "or"].filter((t) => Object.hasOwn(e, t));
		if (i.length) {
			i.length !== 1 && X("intent.predicate.tree", "mixed group kinds", "invalid_query"), Xf(e, i, "intent.predicate.tree"), (!Array.isArray(e[i[0]]) || !e[i[0]].length) && X("intent.predicate.tree", "empty executable group", "invalid_query"), e[i[0]].forEach((e) => n(e, r + 1));
			return;
		}
		let a = ["is_null", "is_not_null"].includes(e.op);
		Xf(e, a ? ["field", "op"] : [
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
		].includes(e.op) || X("intent.predicate.tree.op", "unsupported operator"), od(af(e.field, "intent.predicate.tree.field"), "intent.predicate.tree.field", 16384), !a && typeof e.value != "string" && typeof e.value != "boolean" && X("intent.predicate.tree.value", "typed text or boolean required", "invalid_query"), typeof e.value == "string" && od(e.value, "intent.predicate.tree.value", 16384);
	}
	e.predicate.kind === "tree" && n(e.predicate.tree, 1), (!Array.isArray(e.order_by) || e.order_by.length > 10) && X("intent.order_by", "order bound exceeded", "invalid_query");
	let r = /* @__PURE__ */ new Set();
	e.order_by.forEach((e) => {
		Xf(e, ["field", "direction"], "intent.order_by"), od(af(e.field, "intent.order_by.field"), "intent.order_by.field", 16384), (r.has(e.field) || !["asc", "desc"].includes(e.direction)) && X("intent.order_by", "duplicate or invalid order", "invalid_query"), r.add(e.field);
	}), of(e.limit, "intent.limit", 1), of(e.offset, "intent.offset"), (e.limit > 100 || e.offset > 1e5) && X("intent", "paging bound exceeded", "invalid_query"), Xf(e.presentation, ["timezone", "locale"], "intent.presentation"), _d(e.presentation.timezone), od(af(e.presentation.locale, "intent.presentation.locale"), "intent.presentation.locale", 16384);
	try {
		new Intl.NumberFormat(e.presentation.locale);
	} catch {
		X("intent.presentation.locale", "unknown locale", "invalid_query");
	}
	return e;
}
function $f(e) {
	let t = e?.features;
	return t || X("features", "recursive mode unavailable"), md(t, e.canonical_fields ? e : {
		domain: e.metadata?.domain ?? t.domain,
		manifest: e.manifest,
		canonicalDomain: e.canonicalDomain
	}), t;
}
function ep(e, t) {
	Qf(e);
	let n = $f(t), r = Zf(n);
	Object.keys(r).some((t) => e.binding[t] !== r[t]) && X("intent.binding", "publication or feature revision changed; retain state and reload", "stale_domain_fingerprint");
	let i = new Map(n.fields.map((e) => [e.id, e])), a = (e) => {
		let t = i.get(e);
		return t || X("intent.field", "unresolved opaque field ID", "invalid_field"), t;
	};
	e.select.forEach(a), e.order_by.forEach((e) => a(e.field));
	function o(e) {
		if (Object.hasOwn(e, "and") || Object.hasOwn(e, "or")) {
			(e.and ?? e.or).forEach(o);
			return;
		}
		let t = a(e.field);
		t.operators.includes(e.op) || X("intent.predicate.tree.op", "operator unavailable for field"), ["is_null", "is_not_null"].includes(e.op) || hd(e.value, t, "intent.predicate.tree.value", !0);
	}
	return e.predicate.kind === "tree" && o(e.predicate.tree), e;
}
function tp(e, t) {
	ep(e, t);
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
	return e.predicate.kind === "tree" && (i.where = r(e.predicate.tree)), gd(i, t.features), i;
}
function np(e, t) {
	let { value: n, numberTokens: r } = sd(e, {
		tokens: !0,
		maxBytes: 65536
	});
	return Xf(n, [
		"format",
		"format_version",
		"intent"
	], "state"), (n.format !== "selecto.root-predicate-state" || n.format_version !== 1 || r.get("/format_version") !== "1" || r.get("/intent/format_version") !== "1") && X("state", "unknown/noninteger root state version", "invalid_query"), Qf(n.intent), t && ep(n.intent, t), n;
}
function rp(e) {
	let t = JSON.stringify(e);
	np(t);
	let n = encodeURIComponent(t);
	return n.length > 65536 && X("state", "encoded state exceeds 64KiB", "invalid_query"), n;
}
function ip(e, t) {
	(typeof e != "string" || e.length > 65536) && X("state", "encoded state exceeds 64KiB", "invalid_query");
	let n = e;
	if (!n.trimStart().startsWith("{")) try {
		n = decodeURIComponent(n);
	} catch {
		X("state", "invalid URI escaping", "invalid_query");
	}
	return np(n, t);
}
function ap(e, t, n) {
	let r = tp(t, n);
	xd(e, {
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
function op(e) {
	return Ed(e), {
		domain_id: e.domain.id,
		fingerprint: e.domain.fingerprint,
		publication: e.domain.publication,
		wire_profile: "remote_query.v1",
		feature_profile: "canonical_nested_detail.v1",
		feature_revision: e.revision
	};
}
function sp(e, t, n = 256) {
	return od(af(e, t), t, n), /[\r\n]/.test(e) && X(t, "line breaks unavailable", "invalid_query"), e;
}
function cp(e) {
	try {
		Xf(e, [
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
		], "nested.intent"), Object.hasOwn(e, "as_of") && Zu(e.as_of);
	} catch (t) {
		throw e && typeof e == "object" && !Array.isArray(e) && [
			"where",
			"child_order_by",
			"formatter"
		].some((t) => Object.hasOwn(e, t)) ? df(t, "closed-intent-violation") : t;
	}
	(e.format !== "selecto.nested-detail-ui-intent" || e.format_version !== 1 || e.mode !== "nested") && X("nested.intent", "unknown nested mode/version", "invalid_query"), Xf(e.binding, [
		"domain_id",
		"fingerprint",
		"publication",
		"wire_profile",
		"feature_profile",
		"feature_revision"
	], "nested.intent.binding");
	for (let t of Object.values(e.binding)) sp(t, "nested.intent.binding", 1024);
	(e.binding.wire_profile !== "remote_query.v1" || e.binding.feature_profile !== "canonical_nested_detail.v1") && X("nested.intent.binding", "unsupported bound profile"), sp(e.collection_id, "nested.intent.collection_id"), (!Array.isArray(e.select) || e.select.length < 2 || e.select.length > 21) && X("nested.intent.select", "selection bound", "invalid_query");
	let t = /* @__PURE__ */ new Set(), n = 0;
	e.select.forEach((e) => {
		Array.isArray(e) ? (n++, (!e.length || e.length > 20 || new Set(e).size !== e.length) && X("nested.intent.select", "child selection bound/duplicate", "invalid_query"), e.forEach((e) => sp(e, "nested.intent.child"))) : (sp(e, "nested.intent.select"), t.has(e) && X("nested.intent.select", "duplicate root ID", "invalid_query"), t.add(e));
	}), (n !== 1 || !t.size || t.size > 20) && X("nested.intent.select", "one collection and root selection required", "invalid_query"), (!Array.isArray(e.filters) || e.filters.length > 20) && X("nested.intent.filters", "filter bound", "invalid_query");
	let r = /* @__PURE__ */ new Set();
	e.filters.forEach((e) => {
		let t = ["is_null", "is_not_null"].includes(e?.op);
		Xf(e, t ? [
			"id",
			"field",
			"op"
		] : [
			"id",
			"field",
			"op",
			"value"
		], "nested.intent.filter"), sp(e.id, "nested.intent.filter.id", 128), (/[\u0000-\u001f\u007f]/.test(e.id) || r.has(e.id)) && X("nested.intent.filter.id", "control/duplicate filter ID", "invalid_query"), r.add(e.id), sp(e.field, "nested.intent.filter.field"), [
			"eq",
			"ne",
			"gt",
			"gte",
			"lt",
			"lte",
			"is_null",
			"is_not_null",
			"on"
		].includes(e.op) || X("nested.intent.filter.op", "unknown operator"), t || (typeof e.value != "string" && typeof e.value != "boolean" && X("nested.intent.filter.value", "typed text/boolean required", "invalid_query"), typeof e.value == "string" && od(e.value, "nested.intent.filter.value", 16384));
	}), (!Array.isArray(e.order_by) || e.order_by.length > 10) && X("nested.intent.order_by", "order bound", "invalid_query");
	let i = /* @__PURE__ */ new Set();
	return e.order_by.forEach((e) => {
		Xf(e, ["field", "direction"], "nested.intent.order"), sp(e.field, "nested.intent.order.field"), (i.has(e.field) || !["asc", "desc"].includes(e.direction)) && X("nested.intent.order", "duplicate/direction", "invalid_query"), i.add(e.field);
	}), of(e.limit, "nested.intent.limit", 1), of(e.offset, "nested.intent.offset"), (e.limit > 25 || e.offset > 1e5) && X("nested.intent.page", "page bound", "invalid_query"), ["arrays", "objects"].includes(e.row_format) || X("nested.intent.row_format", "unknown format", "invalid_query"), Xf(e.presentation, ["timezone", "locale"], "nested.intent.presentation"), (e.presentation.timezone !== "UTC" || e.presentation.locale !== "en-US") && X("nested.intent.presentation", "first browser presentation is UTC/en-US"), e;
}
function lp(e) {
	let t = op(e), n = e.collections[0], r = new Map(e.root_fields.map((e) => [e.path, e.id])), i = new Map(n.fields.map((e) => [e.path, e.id]));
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
function up(e, t, n = {}) {
	try {
		return dp(e, t);
	} catch (e) {
		throw df(e, n.origin === "state" ? "invalid-nested-state" : "invalid-nested-intent");
	}
}
function dp(e, t) {
	cp(e);
	let n = t?.features;
	n || ff("nested.features", "nested detail unavailable", "operation_unsupported", "nested-unavailable");
	try {
		Ed(n, t);
	} catch (e) {
		throw df(e, "nested-unavailable");
	}
	let r = op(n);
	Object.keys(r).some((t) => e.binding[t] !== r[t]) && ff("nested.intent.binding", "publication/revision changed; retain state", "stale_nested_detail_context", "stale-nested-context");
	let i = n.collections[0], a = new Map(n.root_fields.map((e) => [e.id, e])), o = new Map(i.fields.map((e) => [e.id, e]));
	e.collection_id !== i.id && ff("nested.intent.collection_id", "unpublished collection", "invalid_field", "unpublished-field-id");
	let s = (e, t) => {
		let n = t.get(e);
		return n || ff("nested.intent.field", "unpublished opaque ID", "invalid_field", "unpublished-field-id"), n;
	};
	return e.select.forEach((e) => Array.isArray(e) ? e.forEach((e) => s(e, o)) : s(e, a)), e.order_by.forEach((e) => s(e.field, a)), e.filters.forEach((e) => {
		let t = s(e.field, a);
		t.operators.includes(e.op) || X("nested.intent.filter.op", "unavailable operator"), e.op === "on" ? Yu(e.value, t.type, "nested.intent.filter.value") : Object.hasOwn(e, "value") && Md(e.value, t, "nested.intent.filter.value", { author: !0 });
	}), e;
}
function fp(e, t) {
	up(e, t);
	let n = t.features.collections[0], r = new Map(t.features.root_fields.map((e) => [e.id, e])), i = new Map(n.fields.map((e) => [e.id, e])), a = {
		select: e.select.map((e) => Array.isArray(e) ? e.map((e) => i.get(e).path) : r.get(e).path),
		filters: e.filters.map((e) => ({
			field: r.get(e.field).path,
			op: e.op,
			...Object.hasOwn(e, "value") ? { value: e.op === "on" ? Yu(e.value, r.get(e.field).type) : e.value } : {}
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
	return e.as_of !== void 0 && (a.as_of = e.as_of), Nd(a, t.features), a;
}
function pp(e, t) {
	try {
		let { value: n, numberTokens: r } = sd(e, {
			tokens: !0,
			maxBytes: 65536
		});
		Xf(n, [
			"format",
			"format_version",
			"intent"
		], "nested.state"), (n.format !== "selecto.nested-detail-state" || n.format_version !== 1 || r.get("/format_version") !== "1" || r.get("/intent/format_version") !== "1") && X("nested.state", "unknown/noninteger version", "invalid_query");
		for (let e of ["limit", "offset"]) /^(?:0|[1-9]\d*)$/.test(r.get(`/intent/${e}`) ?? "") || X("nested.state", "noninteger page token", "invalid_query");
		return cp(n.intent), t && up(n.intent, t, { origin: "state" }), n;
	} catch (e) {
		throw df(e, e instanceof lf && e.path === "JSON" && e.validationReason === "utf8-byte-limit" ? "state-limit" : "invalid-nested-state");
	}
}
function mp(e) {
	let t = JSON.stringify(e);
	pp(t);
	let n = encodeURIComponent(t);
	return n.length > 65536 && ff("nested.state", "encoded state exceeds64KiB", "invalid_query", "state-limit"), n;
}
function hp(e, t) {
	typeof e != "string" && ff("nested.state", "state exceeds64KiB", "invalid_query", "invalid-nested-state"), e.length > 65536 && ff("nested.state", "state exceeds64KiB", "invalid_query", "state-limit");
	let n = e;
	if (!n.trimStart().startsWith("{")) try {
		n = decodeURIComponent(n);
	} catch {
		ff("nested.state", "invalid URI layer", "invalid_query", "invalid-nested-state");
	}
	return pp(n, t);
}
function gp(e, t) {
	af(e, "nested.console.path"), e.includes("#") && X("nested.console.path", "fragment reserved for nested handoff"), cf(e.split("?")[0]);
	let n = new URLSearchParams();
	return n.set("nested_request", mp(t)), `${e}#${n}`;
}
function _p(e, t, n, r = {}) {
	let i = fp(t, n), a = n.features;
	zd(e, {
		query: i,
		features: a,
		context: Od(a),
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
			nestedContext: Od(a),
			completeChildren: !0
		} }
	};
}
//#endregion
//#region src/api/validation.ts
var vp = class extends Error {
	issues;
	constructor(e) {
		super(e.map((e) => e.message).join("; ")), this.name = "SelectoProtocolError", this.issues = e;
	}
};
function yp(e, t) {
	let n = [];
	try {
		_f(e, t);
	} catch (e) {
		n.push(Z("unsupported_protocol", "request", e instanceof Error ? e.message : String(e)));
	}
	t.state.aggregateGrid && (!e.capabilities.includes("aggregate_grid") || t.view !== "aggregate" || t.state.groupBy.length !== 2 || t.state.aggregates.length !== 1 || t.state.rollup !== !1) && n.push(Z("invalid_grid_shape", "state.aggregateGrid", "Grid requires host support, two groups, one measure and rollup disabled."));
	let r = new Set(e.fields.map((e) => e.id));
	t.schema !== Tl.queryRequest && n.push(Z("unsupported_protocol", "schema", `Expected query schema '${Tl.queryRequest}', got '${t.schema}'.`)), t.domainId !== e.id && n.push(Z("domain_mismatch", "domainId", `Expected domain '${e.id}', got '${t.domainId}'.`)), e.views.some((e) => e.id === t.view) || n.push(Z("unknown_view", "view", `Unknown view '${t.view}'.`)), t.state.selected.forEach((t, i) => {
		if (!r.has(t)) {
			n.push(Z("unknown_field", `state.selected.${i}`, `Unknown selected field '${t}'.`));
			return;
		}
		Mp(e, t)?.selectable === !1 && n.push(Z("field_not_selectable", `state.selected.${i}`, `Field '${t}' is not selectable.`));
	}), Tp(e, t.state.fieldConfigs, new Set(t.state.selected), "state.fieldConfigs", n, !1), t.state.orderBy.forEach((t, r) => {
		Sp(e, t, `state.orderBy.${r}`, n);
	});
	let i = /* @__PURE__ */ new Set();
	t.state.groupBy.forEach((t, r) => {
		let a = jp(e, t, `state.groupBy.${r}`, n, "field_not_groupable", "groupable");
		if (a?.dimension) {
			let e = `${a.dimension.keyField}\u0000${a.dimension.displayField}`;
			i.has(e) && n.push(Z("duplicate_dimension_group", `state.groupBy.${r}`, `Dimension '${a.dimension.label ?? a.label}' can only be grouped once.`)), i.add(e);
		}
	}), Tp(e, t.state.groupConfigs, new Set(t.state.groupBy), "state.groupConfigs", n, !0), t.state.aggregates.forEach((t, r) => {
		Cp(e, t, `state.aggregates.${r}`, n);
	}), Rp(e, t, n), Hp(e, t, n), Up(t, n);
	let a = t.state.rowClickAction, o = /* @__PURE__ */ new Set([
		"",
		"__default_modal__",
		...(e.detailActions ?? []).map((e) => e.id),
		...(e.rowActions ?? []).map((e) => e.id)
	]);
	return a !== void 0 && !o.has(a) && n.push(Z("unknown_row_click_action", "state.rowClickAction", `Unknown row click action '${a}'.`)), bp(e, t, n), kp(e, t.filters, "filters", n), (!Number.isInteger(t.page.number) || t.page.number < 1) && n.push(Z("invalid_page", "page.number", "Page number must be a positive integer.")), (!Number.isInteger(t.page.size) || t.page.size < 1 || t.page.size > 500) && n.push(Z("invalid_page", "page.size", "Page size must be between 1 and 500.")), n;
}
function bp(e, t, n) {
	let r = t.state.queryLibrary;
	if (!r) return;
	let i = e.queryLibrary ?? {
		views: [],
		segments: []
	}, a = r.view ? i.views.find((e) => e.id === r.view) : void 0;
	r.view && !a && n.push(Z("unknown_query_library_view", "state.queryLibrary.view", `Unknown query-library view '${r.view}'.`)), r.segments.forEach((e, t) => {
		i.segments.some((t) => t.id === e) || n.push(Z("unknown_query_library_segment", `state.queryLibrary.segments.${t}`, `Unknown query-library segment '${e}'.`));
	});
	let o = /* @__PURE__ */ new Set([...a?.segments ?? [], ...r.segments]), s = i.segments.filter((e) => o.has(e.id)).flatMap((e) => e.parameters).filter((e, t, n) => n.findIndex((t) => t.id === e.id) === t), c = new Set(s.map((e) => e.id));
	Object.keys(r.parameters).forEach((e) => {
		c.has(e) || n.push(Z("unknown_query_library_parameter", `state.queryLibrary.parameters.${e}`, `Unknown or inactive query-library parameter '${e}'.`));
	}), s.forEach((e) => {
		let t = r.parameters[e.id];
		e.required && (t == null || t === "") && n.push(Z("missing_query_library_parameter", `state.queryLibrary.parameters.${e.id}`, `Query-library parameter '${e.id}' is required.`));
	});
}
function xp(e, t) {
	let n = yp(e, t);
	if (n.length > 0) throw new vp(n);
}
function Sp(e, t, n, r) {
	jp(e, t.field, `${n}.field`, r, "field_not_sortable", "sortable"), t.direction !== "asc" && t.direction !== "desc" && r.push(Z("invalid_sort_direction", `${n}.direction`, "Sort direction must be 'asc' or 'desc'."));
}
function Cp(e, t, n, r) {
	let i = jp(e, t.field, `${n}.field`, r, "field_not_aggregatable", "aggregatable");
	i && ((i.aggregateFunctions ?? ["count"]).includes(t.function) || r.push(Z("unsupported_aggregate_function", `${n}.function`, `Field '${t.field}' does not support '${t.function}'.`)), t.format && Op([
		"count",
		"count_distinct",
		"true_count",
		"false_count",
		"buckets",
		"age_buckets"
	].includes(t.function) ? "integer" : t.function === "avg" || t.function === "true_percentage" ? "decimal" : i.type, t.format, `${n}.format`, r), t.ignoreNulls !== void 0 && t.ignoreNulls !== !0 && t.ignoreNulls !== !1 && t.ignoreNulls !== "auto" && r.push(Z("unsupported_aggregate_option", `${n}.ignoreNulls`, "NULL handling must be true, false, or \"auto\".")), t.ignoreNulls !== void 0 && t.function !== "sum" && r.push(Z("unsupported_aggregate_option", `${n}.ignoreNulls`, "NULL handling can only be configured for SUM measures.")), ["buckets", "age_buckets"].includes(t.function) ? wp(t.bucketRanges) || r.push(Z("unsupported_aggregate_option", `${n}.bucketRanges`, "Bucket measures require explicit ranges such as '0-10, 11-25, 26+'.")) : t.bucketRanges !== void 0 && r.push(Z("unsupported_aggregate_option", `${n}.bucketRanges`, "Bucket ranges can only be configured for bucket measures.")));
}
function wp(e) {
	return e?.trim() ? e.split(",").every((e) => {
		let t = e.trim();
		if (/^\d+$/.test(t) || /^\d+\+$/.test(t) || /^-\d+$/.test(t)) return !0;
		let n = /^(\d+)-(\d+)$/.exec(t);
		return n !== null && Number(n[1]) <= Number(n[2]);
	}) : !1;
}
function Tp(e, t, n, r, i, a) {
	Object.entries(t ?? {}).forEach(([t, o]) => {
		let s = Mp(e, t);
		if (!s || !n.has(t)) {
			i.push(Z("inactive_field_configuration", `${r}.${t}`, `Configuration references inactive field '${t}'.`));
			return;
		}
		o.format && Op(s.type, o.format, `${r}.${t}.format`, i), a ? Ep(s, o, `${r}.${t}`, i) : (o.groupFormat || o.bucketRanges || o.prefixLength || o.excludeArticles) && i.push(Z("invalid_group_configuration", `${r}.${t}`, "Grouping options are only valid for active group fields."));
	});
}
function Ep(e, t, n, r) {
	let i = t.groupFormat;
	if (!i) return;
	if (e.dimension) {
		r.push(Z("unsupported_group_format", `${n}.groupFormat`, `Dimension '${e.dimension.label ?? e.label}' uses its governed display field and cannot be reformatted.`));
		return;
	}
	let a = e.type;
	if (!Nl(e).some((e) => e.value === i)) {
		r.push(Z("unsupported_group_format", `${n}.groupFormat`, `Group format '${i}' is not supported for '${a}' values.`));
		return;
	}
	let o = [
		"buckets",
		"age_buckets",
		"custom_buckets",
		"year_buckets"
	].includes(i);
	o && !Dp(t.bucketRanges, i === "custom_buckets", i === "buckets" || i === "year_buckets") && r.push(Z("invalid_group_configuration", `${n}.bucketRanges`, "Enter comma-separated ranges such as 0-10, 11+, -5, or */10.")), !o && t.bucketRanges !== void 0 && r.push(Z("invalid_group_configuration", `${n}.bucketRanges`, "Bucket ranges require a bucket group format.")), i === "text_prefix" ? t.prefixLength !== void 0 && (!Number.isInteger(t.prefixLength) || t.prefixLength < 1 || t.prefixLength > 10) && r.push(Z("invalid_group_configuration", `${n}.prefixLength`, "Prefix length must be an integer from 1 to 10.")) : (t.prefixLength !== void 0 || t.excludeArticles !== void 0) && r.push(Z("invalid_group_configuration", n, "Prefix options require the Text prefix group format."));
}
function Dp(e, t, n) {
	return e?.trim() ? n && /^\s*\*\/[1-9]\d*\s*$/.test(e) ? !0 : e.split(",").every((e) => {
		let n = e.trim();
		return /^\d+$/.test(n) || /^\d+-\d+$/.test(n) || /^\d+\+$/.test(n) || /^-\d+$/.test(n) ? !0 : t && /^(today|yesterday|tomorrow)$/i.test(n);
	}) : !1;
}
function Op(e, t, n, r) {
	jl(e).some((e) => e.value === t) || r.push(Z("unsupported_display_format", n, `Display format '${t}' is not supported for '${e}' values.`));
}
function kp(e, t, n, r) {
	t.conjunction !== "and" && t.conjunction !== "or" && r.push(Z("invalid_filter_conjunction", `${n}.conjunction`, "Filter conjunction must be 'and' or 'or'.")), t.items.forEach((t, i) => {
		let a = `${n}.items.${i}`;
		if (Np(t)) {
			kp(e, t, a, r);
			return;
		}
		Ap(e, t, a, r);
	});
}
function Ap(e, t, n, r) {
	let i = Mp(e, t.field);
	if (!i) {
		r.push(Z("unknown_field", `${n}.field`, `Unknown filter field '${t.field}'.`));
		return;
	}
	if ((i.filterOperators ?? []).includes(t.operator) || r.push(Z("unsupported_filter_operator", `${n}.operator`, `Field '${t.field}' does not support '${t.operator}'.`)), t.groupConfig && Ep(i, t.groupConfig, `${n}.groupConfig`, r), t.operator === "on") try {
		Yu(t.value, i.type);
	} catch (e) {
		r.push(Z("invalid_filter_value", `${n}.value`, e instanceof Error ? e.message : String(e)));
	}
	if ((t.operator === "in" || t.operator === "not_in") && !t.groupConfig) {
		let e = Array.isArray(t.value) ? t.value : [t.value];
		(e.length < 1 || e.length > 1e3 || e.some((e) => !Lp(e))) && r.push(Z("invalid_filter_value", `${n}.value`, "Choose between 1 and 1000 values."));
	}
	if (i.choices && i.choices.length > 0 && !t.groupConfig && Pp.has(t.operator)) {
		let e = new Set(i.choices.map((e) => Ip(e.value))), a = Array.isArray(t.value) ? t.value : [t.value];
		(t.operator !== "equals" && t.operator !== "not_equals" || t.value !== "" && t.value !== null && t.value !== void 0) && a.some((t) => !e.has(Ip(t))) && r.push(Z("invalid_filter_choice", `${n}.value`, `Choose an available value for '${i.label}'.`));
	}
	let a = new Set(Ol(i).flatMap((e) => e.choices.map((e) => e.value)));
	t.operator === "date_shortcut" && (typeof t.value != "string" || !a.has(t.value)) && r.push(Z("invalid_date_shortcut", `${n}.value`, `Date shortcut '${String(t.value ?? "")}' is not available.`));
}
function jp(e, t, n, r, i, a) {
	let o = Mp(e, t);
	return o ? (o[a] || r.push(Z(i, n, `Field '${t}' is not ${a}.`)), o) : (r.push(Z("unknown_field", n, `Unknown field '${t}'.`)), null);
}
function Mp(e, t) {
	return e.fields.find((e) => e.id === t);
}
function Np(e) {
	return "conjunction" in e;
}
function Z(e, t, n) {
	return {
		code: e,
		path: t,
		message: n
	};
}
var Pp = /* @__PURE__ */ new Set([
	"equals",
	"not_equals",
	"in",
	"not_in"
]), Fp = /* @__PURE__ */ new Set([
	...xl.map((e) => e.value),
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
function Ip(e) {
	return typeof e == "string" ? e : JSON.stringify(e ?? null);
}
function Lp(e) {
	return typeof e == "string" ? e.length > 0 : typeof e == "number" && Number.isFinite(e) || typeof e == "boolean";
}
function Rp(e, t, n) {
	let r = t.state.columns;
	if (r === void 0) return;
	if (!Array.isArray(r) || r.length < 1 || r.length > 200) {
		n.push(Z("invalid_columns", "state.columns", "Detail columns must list 1 to 200 entries."));
		return;
	}
	let i = [], a = /* @__PURE__ */ new Map();
	r.forEach((t, r) => {
		let o = `state.columns.${r}`, s = Mp(e, t.field);
		s ? s.selectable === !1 && n.push(Z("field_not_selectable", `${o}.field`, `Field '${t.field}' is not selectable.`)) : n.push(Z("unknown_field", `${o}.field`, `Unknown column field '${t.field}'.`)), i.includes(t.field) || i.push(t.field), a.set(t.field, (a.get(t.field) ?? 0) + 1), s?.relationship?.cardinality === "many" && (a.get(t.field) ?? 0) > 1 && n.push(Z("unsupported_repeated_column", o, `To-many field '${t.field}' can appear only once.`)), t.alias !== void 0 && (t.alias.length > 80 || /[\u0000-\u001f\u007f]/u.test(t.alias)) && n.push(Z("invalid_column_alias", `${o}.alias`, "Column labels are limited to 80 printable characters.")), t.format !== void 0 && !Fp.has(t.format) && n.push(Z("unsupported_column_format", `${o}.format`, `Display format '${t.format}' is not supported.`));
	}), i.join("\0") !== t.state.selected.join("\0") && n.push(Z("columns_mismatch", "state.columns", "Distinct column fields must equal the selected fields in order."));
}
var zp = /^[a-z][a-z0-9_]{0,63}$/u, Bp = /^[a-z][a-z0-9_]{0,31}$/u, Vp = /^#[0-9a-f]{6}$/iu;
function Hp(e, t, n) {
	let r = t.state.graph;
	if (!r) return;
	r.seriesGroup !== void 0 && !t.state.groupBy.includes(r.seriesGroup) && n.push(Z("invalid_series_group", "state.graph.seriesGroup", "The series group must be one of the selected groups."));
	let i = r.measures ?? [];
	i.length > Math.min(12, t.state.aggregates.length) && n.push(Z("invalid_graph_series", "state.graph.measures", "Graph series options must align with at most 12 measures."));
	let a = /* @__PURE__ */ new Set();
	i.forEach((r, i) => {
		let o = `state.graph.measures.${i}`;
		if (r.seriesId !== void 0 && (zp.test(r.seriesId) ? a.has(r.seriesId) && n.push(Z("duplicate_series_id", `${o}.seriesId`, `Duplicate series id '${r.seriesId}'.`)) : n.push(Z("invalid_series_id", `${o}.seriesId`, "Series ids use lowercase letters, digits, and underscores.")), a.add(r.seriesId)), r.chartType !== void 0 && ![
			"auto",
			"bar",
			"line",
			"area",
			"tail"
		].includes(r.chartType) && n.push(Z("unsupported_series_chart_type", `${o}.chartType`, "Series style must be auto, bar, line, area, or tail.")), r.axis !== void 0 && ![
			"auto",
			"left",
			"right"
		].includes(r.axis) && n.push(Z("unsupported_series_axis", `${o}.axis`, "Series axis must be auto, left, or right.")), r.stack !== void 0 && r.stack !== "" && !Bp.test(r.stack) && n.push(Z("invalid_series_stack", `${o}.stack`, "Stack groups use lowercase letters, digits, and underscores.")), r.color !== void 0 && r.color !== "" && !Vp.test(r.color) && n.push(Z("invalid_series_color", `${o}.color`, "Series colors must be #RRGGBB.")), r.transform) {
			let a = t.state.aggregates[i];
			(a ? Mp(e, a.field)?.graphTransforms?.[a.function] ?? [] : []).includes(r.transform.type) || n.push(Z("unsupported_transform", `${o}.transform.type`, `Transform '${r.transform.type}' is not available for this measure.`));
			let { window: s, alpha: c } = r.transform;
			(s !== void 0 && (!Number.isInteger(s) || s < 2 || s > 365) || c !== void 0 && (!(c > 0) || c > 1)) && n.push(Z("invalid_transform_parameters", `${o}.transform`, "Window must be 2-365 and alpha in (0, 1]."));
		}
	});
}
function Up(e, t) {
	let { aggregateGridColorize: n, aggregateGridColorScale: r, aggregateGrid: i } = e.state;
	n && !i && t.push(Z("invalid_grid_colorize", "state.aggregateGridColorize", "Colorize requires the aggregate grid.")), r !== void 0 && r !== "linear" && r !== "log" && t.push(Z("unsupported_grid_color_scale", "state.aggregateGridColorScale", "Color scale must be linear or log."));
}
//#endregion
//#region src/lib/columnOccurrences.ts
function Wp(e, t = !0) {
	return t && e.columns && e.columns.length > 0 ? e.columns.map((e) => ({ ...e })) : e.selected.map((t) => Yp({
		field: t,
		alias: e.fieldConfigs?.[t]?.alias,
		format: e.fieldConfigs?.[t]?.format
	}));
}
function Gp(e, t = {}) {
	let n = [], r = {}, i = !1;
	return e.forEach((e) => {
		if (n.includes(e.field)) {
			i = !0;
			return;
		}
		n.push(e.field);
		let a = {
			...Xp(t[e.field]),
			...e.alias ? { alias: e.alias } : {},
			...e.format ? { format: e.format } : {}
		};
		Object.keys(a).length > 0 && (r[e.field] = a);
	}), {
		selected: n,
		fieldConfigs: r,
		...i ? { columns: e.map(Yp) } : {}
	};
}
function Kp(e, t) {
	let n = e[t].field, r = e.slice(0, t + 1).filter((e) => e.field === n).length;
	return r === 1 ? n : `${n}~${r}`;
}
function qp(e) {
	return Object.fromEntries(e.flatMap((t, n) => {
		let { field: r, ...i } = Yp(t);
		return Object.keys(i).length > 0 ? [[Kp(e, n), i]] : [];
	}));
}
function Jp(e, t, n) {
	return t.map((t, r) => t === null || e[t] === void 0 ? n(r) : e[t]);
}
function Yp(e) {
	return {
		field: e.field,
		...e.alias ? { alias: e.alias } : {},
		...e.format ? { format: e.format } : {}
	};
}
function Xp(e) {
	if (!e) return {};
	let { alias: t, format: n, ...r } = e;
	return r;
}
var Zp = "Add a column again to show it twice with its own label and format.", Qp = "Each column can be added once; this host does not support repeated columns.", $p = "Already set; this host does not support adding it again";
function em(e, t) {
	if (t || e.columns === void 0) return e;
	let { columns: n, ...r } = e;
	return r;
}
//#endregion
//#region src/lib/filterChoices.ts
var tm = /* @__PURE__ */ new Set([
	"equals",
	"not_equals",
	"in",
	"not_in"
]);
function nm(e) {
	return e === "in" || e === "not_in";
}
function rm(e, t) {
	return (e?.choices?.length ?? 0) > 0 && tm.has(t.operator) && !t.groupConfig;
}
function im(e, t) {
	let n = new Set(sm(t).map(Ip)), r = /* @__PURE__ */ new Set(), i = (e.choices ?? []).map((e) => {
		let t = Ip(e.value);
		return r.add(t), {
			key: t,
			label: e.label,
			selected: n.has(t),
			unavailable: !1
		};
	});
	return sm(t).forEach((e) => {
		let t = Ip(e);
		r.has(t) || i.push({
			key: t,
			label: "Unavailable option",
			selected: !0,
			unavailable: !0
		});
	}), i;
}
function am(e, t, n) {
	let r = new Map((e.choices ?? []).map((e) => [Ip(e.value), e.value])), i = new Map(sm(n).map((e) => [Ip(e), e]));
	return t.filter((e) => e !== "").map((e) => r.has(e) ? r.get(e) : i.get(e) ?? e);
}
function om(e, t) {
	return e?.choices?.find((e) => Ip(e.value) === Ip(t))?.label ?? String(t ?? "");
}
function sm(e) {
	return Array.isArray(e) ? e : e == null || e === "" ? [] : [e];
}
function cm(e) {
	return (e.choices?.length ?? 0) > 0 ? "choice" : /date|time/iu.test(e.type) ? "date" : e.type === "integer" || e.type === "decimal" || e.type === "float" ? "number" : e.type === "boolean" ? "boolean" : "text";
}
var lm = new Map(El.flatMap((e) => e.choices.map((e) => [e.value, e.label])));
function um(e) {
	let t = String(e ?? "");
	return lm.get(t) ?? t;
}
var dm = {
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
function fm(e, t) {
	let n = t.operator ?? "equals";
	if (n === "is_null") return "Empty";
	if (n === "is_not_null") return "Not empty";
	if (n === "date_shortcut") return um(t.value);
	if (n === "between") {
		let e = pm(t.value), n = pm(t.valueTo);
		return !e && !n ? "Any" : n ? e ? `${e} – ${n}` : `until ${n}` : `from ${e}`;
	}
	let r = mm(t.value);
	if (r.length === 0) return "Any";
	let i;
	if ((e?.choices?.length ?? 0) > 0) {
		let t = r.map((t) => om(e, t));
		i = t.length > 2 ? `${t.slice(0, 2).join(", ")} +${t.length - 2}` : t.join(", ");
	} else i = r.map(pm).join(", ");
	return (dm[n] ?? "") + i;
}
function pm(e) {
	return e == null ? "" : typeof e == "boolean" ? e ? "True" : "False" : String(e);
}
function mm(e) {
	return e == null ? [] : (Array.isArray(e) ? e : typeof e == "string" ? e.split(",").map((e) => e.trim()) : [e]).filter((e) => e != null && String(e) !== "");
}
function hm(e) {
	return "field" in e;
}
function gm(e) {
	return e.conjunction !== "and" && e.items.length > 1 ? [] : e.items.flatMap((e) => hm(e) ? [e] : gm(e));
}
function _m(e) {
	return e.promoted === !0 && !e.groupConfig;
}
function vm(e) {
	let t = /* @__PURE__ */ new Set();
	return gm(e).filter((e) => !_m(e) || t.has(e.field) ? !1 : (t.add(e.field), !0));
}
function ym(e, t) {
	let n = new Map(e.fields.map((e) => [e.id, e]));
	return vm(t).flatMap((e) => {
		let t = n.get(e.field);
		return t ? [{
			field: e.field,
			label: t.label,
			type: t.type,
			kind: cm(t),
			rule: e,
			summary: fm(t, e)
		}] : [];
	});
}
function bm(e, t) {
	let n = /* @__PURE__ */ new Map();
	return t.forEach((t) => {
		ym(e, t.filters).forEach((e) => {
			let r = n.get(e.field);
			r ? r.viewIds.push(t.id) : n.set(e.field, {
				...e,
				viewIds: [t.id]
			});
		});
	}), [...n.values()];
}
function xm(e, t) {
	let n = new Set(vm(e).filter((e) => Object.prototype.hasOwnProperty.call(t, e.field)));
	if (n.size === 0) return e;
	let r = (e) => ({
		...e,
		items: e.items.map((e) => {
			if (!hm(e)) return r(e);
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
function Sm(e) {
	return {
		operator: e.operator,
		...e.value === void 0 ? {} : { value: e.value },
		...e.valueTo === void 0 ? {} : { valueTo: e.valueTo }
	};
}
function Cm(e, t = {}, n = {}) {
	let r = e.view === "graph" ? n.graphLimit ?? 30 : n.rowLimit ?? 5;
	return {
		schema: Tl.queryRequest,
		domainId: e.domainId,
		view: e.view,
		state: wu(e.state),
		filters: xm(e.filters, t),
		page: {
			number: 1,
			size: r
		},
		...n.presentation ? { presentation: n.presentation } : {}
	};
}
function wm(e) {
	let t = e.state;
	if (e.view === "detail") return {
		...t.fieldConfigs ?? {},
		...qp(Wp(t))
	};
	let n = { ...t.groupConfigs ?? {} };
	return t.aggregates.forEach((e) => {
		n[e.alias || `${e.function}:${e.field}`] = {
			...e.alias ? { alias: e.alias } : {},
			...e.format ? { format: e.format } : {}
		};
	}), n;
}
function Tm(e) {
	return e.scope ?? (e.readonly ? "client" : "user");
}
function Em(e) {
	return e.readonly === !0 || Tm(e) !== "user";
}
function Dm(e) {
	let t = Tm(e);
	return t === "priv" ? "Privilege" : t === "client" ? "Client" : "Personal";
}
function Om(e, t) {
	if (t) {
		let n = new Map(e.map((e) => [e.id, e]));
		return t.flatMap((e) => n.get(e) ?? []);
	}
	return [...e].sort((e, t) => (e.folder ?? "").localeCompare(t.folder ?? "") || e.name.localeCompare(t.name));
}
//#endregion
//#region node_modules/lucide-vue-next/dist/esm/shared/src/utils.js
var km = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Am = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), jm = (e) => {
	let t = Am(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, Mm = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), Nm = (e) => e === "", Pm = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, Fm = ({ name: e, iconNode: t, absoluteStrokeWidth: n, "absolute-stroke-width": r, strokeWidth: i, "stroke-width": a, size: o = Pm.width, color: s = Pm.stroke, ...c }, { slots: l }) => Wa("svg", {
	...Pm,
	...c,
	width: o,
	height: o,
	stroke: s,
	"stroke-width": Nm(n) || Nm(r) || n === !0 || r === !0 ? Number(i || a || Pm["stroke-width"]) * 24 / Number(o) : i || a || Pm["stroke-width"],
	class: Mm("lucide", c.class, ...e ? [`lucide-${km(jm(e))}-icon`, `lucide-${km(e)}`] : ["lucide-icon"])
}, [...t.map((e) => Wa(...e)), ...l.default ? [l.default()] : []]), Im = (e, t) => (n, { slots: r, attrs: i }) => Wa(Fm, {
	...i,
	...n,
	iconNode: t,
	name: e
}, r), Lm = Im("arrow-down", [["path", {
	d: "M12 5v14",
	key: "s699le"
}], ["path", {
	d: "m19 12-7 7-7-7",
	key: "1idqje"
}]]), Rm = Im("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]), zm = Im("chart-column", [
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
]), Bm = Im("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]), Vm = Im("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]), Hm = Im("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]), Um = Im("download", [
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
]), Wm = Im("external-link", [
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
]), Gm = Im("folder-plus", [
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
]), Km = Im("grip-vertical", [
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
]), qm = Im("list-tree", [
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
]), Jm = Im("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]), Ym = Im("map", [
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
]), Xm = Im("play", [["path", {
	d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
	key: "10ikf1"
}]]), Zm = Im("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]), Qm = Im("rows-3", [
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
]), $m = Im("shield-check", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]), eh = Im("trash-2", [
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
]), th = Im("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]), nh = /* @__PURE__ */ sr({
	__name: "CustomRendererHost",
	props: { render: { type: Function } },
	setup(e) {
		let t = e, n = /* @__PURE__ */ I(null), r = null;
		function i() {
			if (r) try {
				r();
			} finally {
				r = null;
			}
		}
		return Dr(() => {
			Bn(() => {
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
		}), Ar(() => {
			i();
		}), (e, t) => (B(), V("span", {
			ref_key: "host",
			ref: n,
			class: "selecto-custom-renderer"
		}, null, 512));
	}
}), rh = /* @__PURE__ */ new Map(), ih = /* @__PURE__ */ new Map(), ah = /* @__PURE__ */ Xt(0);
function oh(e, t) {
	if (!e || typeof t != "function") throw TypeError("Selecto cell renderer requires a non-empty name and a renderer function.");
	rh.set(e, t), ah.value += 1;
}
function sh(e) {
	let t = rh.delete(e);
	return t && (ah.value += 1), t;
}
function ch(e, t) {
	if (!e || typeof t != "function") throw TypeError("Selecto filter renderer requires a non-empty name and a renderer function.");
	ih.set(e, t), ah.value += 1;
}
function lh(e) {
	let t = ih.delete(e);
	return t && (ah.value += 1), t;
}
function uh(e) {
	if (ah.value, rh.size !== 0) return e.htmlFormat && rh.has(e.htmlFormat) ? rh.get(e.htmlFormat) : e.format && rh.has(e.format) ? rh.get(e.format) : rh.get(e.id);
}
function dh(e, t) {
	if (ah.value, ih.size === 0) return;
	let n = e?.metadata && typeof e.metadata.renderer == "string" ? e.metadata.renderer : void 0;
	return n && ih.has(n) ? ih.get(n) : ih.get(t);
}
function fh() {
	(rh.size !== 0 || ih.size !== 0) && (rh.clear(), ih.clear(), ah.value += 1);
}
function ph(e) {
	let t = e.replace(/^field:/u, ""), n = t.indexOf(".");
	if (n <= 0) return "";
	let r = t.slice(0, n);
	return r === "source" ? "" : r;
}
function mh(e, t = "Main record") {
	let n = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		let r = ph(e.sectionFieldId), i = n.get(r);
		i || (i = {
			key: r,
			label: r === "" ? t : hh(r, e.field),
			items: []
		}, n.set(r, i)), i.items.push(e);
	}), [...n.values()].sort((e, t) => e.key === "" ? -1 : t.key === "" ? 1 : e.label.localeCompare(t.label, void 0, { sensitivity: "base" }));
}
function hh(e, t) {
	let n = t?.relationship;
	return n?.collectionLabel && n.path[0] === e ? n.collectionLabel : gh(e);
}
function gh(e) {
	return e.replace(/([a-z])([A-Z])/gu, "$1 $2").replace(/[_-]+/gu, " ").trim().replace(/\b\p{L}/gu, (e) => e.toLocaleUpperCase());
}
function _h(e, t) {
	if (!t) return e;
	let n = e.toLocaleLowerCase(), r = t.toLocaleLowerCase();
	if (!n.startsWith(r)) return e;
	let i = e.slice(t.length).replace(/^\s*[-:·]?\s*/u, "");
	return i.length > 0 && i !== e ? i : e;
}
function vh(e) {
	let t = 2166136261;
	for (let n of e) t = Math.imul(t ^ n.charCodeAt(0), 16777619);
	return t ^= t >>> 16, (t >>> 0) % 8;
}
function yh(e, t) {
	return t ? ["selecto-is-picked", `selecto-pick-tone-${vh(e)}`] : [];
}
//#endregion
//#region src/components/FilterRuleEditor.vue?vue&type=script&setup=true&lang.ts
var bh = { class: "selecto-filter-card__header" }, xh = ["aria-label"], Sh = { class: "selecto-filter-card__controls" }, Ch = { key: 0 }, wh = ["value"], Th = ["value"], Eh = ["value", "aria-label"], Dh = ["value"], Oh = {
	key: 1,
	class: "selecto-filter-card__value-wide"
}, kh = {
	key: 2,
	class: "selecto-filter-card__no-value"
}, Ah = {
	key: 3,
	class: "selecto-filter-card__value-wide"
}, jh = ["value", "aria-label"], Mh = ["label"], Nh = ["value"], Ph = {
	key: 4,
	class: "selecto-filter-card__value-wide"
}, Fh = [
	"multiple",
	"size",
	"aria-label"
], Ih = ["selected"], Lh = ["value", "selected"], Rh = {
	key: 5,
	class: "selecto-filter-card__value-wide"
}, zh = ["value", "aria-label"], Bh = {
	key: 6,
	class: "selecto-filter-card__range"
}, Vh = [
	"value",
	"type",
	"aria-label"
], Hh = [
	"value",
	"type",
	"aria-label"
], Uh = {
	key: 7,
	class: "selecto-filter-card__value-wide"
}, Wh = [
	"value",
	"type",
	"placeholder",
	"aria-label"
], Gh = {
	key: 8,
	class: "selecto-filter-card__promotion"
}, Kh = ["checked", "aria-label"], qh = /* @__PURE__ */ sr({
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
		let n = e, r = t, i = q(() => n.fields.find((e) => e.id === n.modelValue.field)), a = q(() => dh(i.value, n.modelValue.field)), o = q(() => i.value?.filterOperators ?? ["equals"]), s = q(() => {
			if (n.modelValue.operator === "on" || nm(n.modelValue.operator)) return "text";
			let e = i.value?.type;
			return i.value?.encoding === "decimal-string" ? "text" : e === "date" ? "date" : e === "datetime" ? "datetime-local" : e === "time" ? "time" : e === "integer" || e === "decimal" || e === "float" ? "number" : "text";
		});
		function c(e) {
			let t = b(e), i = n.fields.find((e) => e.id === t);
			if (!i) return;
			let a = Fl(i);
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
				let e = Ol(i.value).flatMap((e) => e.choices), t = i.value?.metadata?.canonical?.dateShortcuts;
				a = e.some((e) => e.value === a) ? a : t?.[0] ?? "this_week";
			} else r ? a = _(i.value?.type ?? "text") : nm(t) && !Array.isArray(a) ? a = a === "" || a === void 0 ? [] : [a] : !nm(t) && Array.isArray(a) && (a = a[0] ?? "");
			p({
				operator: t,
				value: a,
				valueTo: t === "between" ? n.modelValue.valueTo : void 0
			});
		}
		function u(e, t) {
			let r = b(t), i = nm(n.modelValue.operator) && e === "value" ? r.split(",").map((e) => h(e.trim())).filter((e) => e !== "") : h(r);
			p({ [e]: i });
		}
		let d = q(() => i.value ? im(i.value, n.modelValue.value) : []);
		function f(e) {
			if (!i.value) return;
			let t = e.target, r = Array.from(t.selectedOptions, (e) => e.value), a = am(i.value, r, n.modelValue.value);
			p({ value: nm(n.modelValue.operator) ? a : a[0] ?? "" });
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
		return (t, n) => (B(), V("article", { class: j(["selecto-filter-card", [{ "selecto-filter-card--promoted": e.appearance === "promoted" }, e.appearance === "promoted" ? [] : L(yh)(e.modelValue.field, !0)]]) }, [U("header", bh, [U("span", null, [U("strong", null, M(i.value?.label ?? e.modelValue.field), 1), U("small", null, M(i.value?.type ?? "unknown") + " · " + M(e.modelValue.field), 1)]), e.showRemove ? (B(), V("button", {
			key: 0,
			class: "selecto-icon-button",
			type: "button",
			"aria-label": `Remove ${i.value?.label ?? e.modelValue.field} filter`,
			title: "Remove filter",
			onClick: n[0] ||= (e) => t.$emit("remove")
		}, [W(L(eh), { "aria-hidden": "true" })], 8, xh)) : K("", !0)]), U("div", Sh, [
			e.allowFieldChange ? (B(), V("label", Ch, [n[7] ||= U("span", null, "Field", -1), U("select", {
				value: e.modelValue.field,
				"aria-label": "Filter field",
				onChange: c
			}, [(B(!0), V(z, null, R(e.fields, (e) => (B(), V("option", {
				key: e.id,
				value: e.id
			}, M(e.label), 9, Th))), 128))], 40, wh)])) : K("", !0),
			U("label", null, [n[8] ||= U("span", null, "Match", -1), U("select", {
				value: e.modelValue.operator,
				"aria-label": e.appearance === "promoted" ? `Match mode for ${i.value?.label ?? e.modelValue.field}` : "Filter operator",
				onChange: l
			}, [(B(!0), V(z, null, R(o.value, (e) => (B(), V("option", {
				key: e,
				value: e
			}, M(y(e)), 9, Dh))), 128))], 40, Eh)]),
			a.value ? (B(), V("div", Oh, [W(nh, { render: () => a.value({
				rule: e.modelValue,
				field: i.value,
				onChange: (e) => r("update:modelValue", e)
			}) }, null, 8, ["render"])])) : v(e.modelValue.operator) ? (B(), V("div", kh, " No value needed ")) : e.modelValue.operator === "date_shortcut" ? (B(), V("label", Ah, [n[9] ||= U("span", null, "Period", -1), U("select", {
				value: String(e.modelValue.value ?? "this_week"),
				"aria-label": e.appearance === "promoted" ? `Period for ${i.value?.label ?? e.modelValue.field}` : "Filter period",
				onChange: n[1] ||= (e) => u("value", e)
			}, [(B(!0), V(z, null, R(L(Ol)(i.value), (e) => (B(), V("optgroup", {
				key: e.group,
				label: e.group
			}, [(B(!0), V(z, null, R(e.choices, (e) => (B(), V("option", {
				key: e.value,
				value: e.value
			}, M(e.label), 9, Nh))), 128))], 8, Mh))), 128))], 40, jh)])) : i.value && L(rm)(i.value, e.modelValue) ? (B(), V("label", Ph, [U("span", null, M(L(nm)(e.modelValue.operator) ? "Values" : "Value"), 1), U("select", {
				multiple: L(nm)(e.modelValue.operator),
				size: L(nm)(e.modelValue.operator) ? Math.min(8, Math.max(3, i.value.choices.length)) : void 0,
				"aria-label": `Choices for ${i.value.label}`,
				onChange: f
			}, [L(nm)(e.modelValue.operator) ? K("", !0) : (B(), V("option", {
				key: 0,
				value: "",
				selected: d.value.every((e) => !e.selected)
			}, "Choose a value", 8, Ih)), (B(!0), V(z, null, R(d.value, (e) => (B(), V("option", {
				key: e.key,
				value: e.key,
				selected: e.selected
			}, M(e.label), 9, Lh))), 128))], 40, Fh)])) : i.value?.type === "boolean" ? (B(), V("label", Rh, [n[11] ||= U("span", null, "Value", -1), U("select", {
				value: String(e.modelValue.value ?? !0),
				"aria-label": e.appearance === "promoted" ? `Value for ${i.value.label}` : "Filter value",
				onChange: n[2] ||= (e) => p({ value: b(e) === "true" })
			}, [...n[10] ||= [U("option", { value: "true" }, "True", -1), U("option", { value: "false" }, "False", -1)]], 40, zh)])) : e.modelValue.operator === "between" ? (B(), V("div", Bh, [U("label", null, [n[12] ||= U("span", null, "Start", -1), U("input", {
				value: g(e.modelValue.value),
				type: s.value,
				"aria-label": e.appearance === "promoted" ? `Start value for ${i.value?.label ?? e.modelValue.field}` : "Filter value from",
				onInput: n[3] ||= (e) => u("value", e)
			}, null, 40, Vh)]), U("label", null, [n[13] ||= U("span", null, "End", -1), U("input", {
				value: g(e.modelValue.valueTo),
				type: s.value,
				"aria-label": e.appearance === "promoted" ? `End value for ${i.value?.label ?? e.modelValue.field}` : "Filter value to",
				onInput: n[4] ||= (e) => u("valueTo", e)
			}, null, 40, Hh)])])) : (B(), V("label", Uh, [n[14] ||= U("span", null, "Value", -1), U("input", {
				value: g(e.modelValue.value),
				type: s.value,
				placeholder: L(nm)(e.modelValue.operator) ? "Comma-separated values" : void 0,
				"aria-label": e.appearance === "promoted" ? `Value for ${i.value?.label ?? e.modelValue.field}` : "Filter value",
				onInput: n[5] ||= (e) => u("value", e)
			}, null, 40, Wh)])),
			e.showPromotion ? (B(), V("label", Gh, [U("input", {
				type: "checkbox",
				checked: e.modelValue.promoted === !0,
				"aria-label": `Promote ${i.value?.label ?? e.modelValue.field} to View Controller`,
				onChange: n[6] ||= (e) => p({ promoted: e.target.checked || void 0 })
			}, null, 40, Kh), n[15] ||= U("span", null, [U("strong", null, "Promote to View Controller"), U("small", null, "Show this as a quick filter above the results.")], -1)])) : K("", !0)
		])], 2));
	}
}), Jh = {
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
function Yh(e, t = {}) {
	return e.replace(/\{(\w+)\}/gu, (e, n) => n in t ? String(t[n]) : e);
}
function Xh(e) {
	return (t, n) => Yh(e?.[t] ?? Jh[t], n);
}
//#endregion
//#region src/composables/useMessages.ts
var Zh = Symbol("selecto-messages");
function Qh(e) {
	let t = q(() => Xh(e()));
	return In(Zh, t), t;
}
function $h() {
	return Ln(Zh, q(() => Xh(void 0)));
}
//#endregion
//#region src/lib/sqlPresentation.ts
var eg = /* @__PURE__ */ new Set(/* @__PURE__ */ "ALL.AND.AS.ASC.BETWEEN.BY.CASE.CAST.CROSS.DESC.DISTINCT.ELSE.END.EXCEPT.EXISTS.FALSE.FETCH.FIRST.FROM.FULL.GROUP.HAVING.ILIKE.IN.INNER.INTERSECT.IS.JOIN.LAST.LEFT.LIKE.LIMIT.NOT.NULL.NULLS.OFFSET.ON.OR.ORDER.OUTER.OVER.PARTITION.RECURSIVE.RIGHT.SELECT.THEN.TRUE.UNION.USING.WHEN.WHERE.WINDOW.WITH".split(".")), tg = /(--[^\n]*|\/\*[\s\S]*?\*\/)|('(?:''|[^'])*')|("(?:""|[^"])*")|(\$\d+|\?(?:\d+)?|:[A-Za-z_][A-Za-z0-9_]*|@[A-Za-z_][A-Za-z0-9_]*)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)/gu;
function ng(e) {
	let t = ag(e.trim());
	return og(ig(t.sql.replace(/\s+/gu, " ")).replace(/\s+(FROM|(?:LEFT|RIGHT|FULL|INNER|CROSS) JOIN|WHERE|GROUP BY|ORDER BY|HAVING|LIMIT|OFFSET)\s+/giu, "\n$1 ").replace(/\s+(AND|OR)\s+/giu, "\n  $1 ").replace(/\s+ON\s+/giu, "\n  ON "), t.segments);
}
function rg(e) {
	let t = ng(e), n = [], r = 0;
	for (let e of t.matchAll(tg)) {
		let i = e.index;
		i > r && n.push({
			kind: "text",
			text: t.slice(r, i)
		}), n.push({
			kind: sg(e),
			text: e[0]
		}), r = i + e[0].length;
	}
	return r < t.length && n.push({
		kind: "text",
		text: t.slice(r)
	}), n;
}
function ig(e) {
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
function ag(e) {
	let t = [];
	return {
		sql: e.replace(/--[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|"(?:""|[^"])*"/gu, (e) => {
			let n = `\uE000${t.length}\uE001`;
			return t.push(e), n;
		}),
		segments: t
	};
}
function og(e, t) {
	return e.replace(/\uE000(\d+)\uE001/gu, (e, n) => t[Number(n)] ?? "");
}
function sg(e) {
	return e[1] ? "comment" : e[2] ? "string" : e[3] ? "identifier" : e[4] ? "parameter" : e[5] ? "number" : e[6] && eg.has(e[6].toUpperCase()) ? "keyword" : "text";
}
//#endregion
//#region src/components/SqlCode.vue?vue&type=script&setup=true&lang.ts
var cg = {
	class: "selecto-sql",
	"aria-label": "Formatted SQL"
}, lg = /* @__PURE__ */ sr({
	__name: "SqlCode",
	props: { sql: {} },
	setup(e) {
		let t = e, n = q(() => rg(t.sql));
		return (e, t) => (B(), V("pre", null, [U("code", cg, [(B(!0), V(z, null, R(n.value, (e, t) => (B(), V("span", {
			key: t,
			class: j(e.kind === "text" ? void 0 : `selecto-sql-${e.kind}`)
		}, M(e.text), 3))), 128))])]));
	}
});
//#endregion
//#region src/lib/debugPresentation.ts
function ug(e) {
	return e == null ? "NULL" : JSON.stringify(typeof e == "object" ? e : String(e));
}
function dg(e) {
	return typeof e == "number" && Number.isFinite(e) ? `${e} ms` : "—";
}
function fg(e) {
	return typeof e == "number" && Number.isFinite(e) ? new Intl.NumberFormat().format(e) : "—";
}
function pg(e) {
	let t = e.debug?.timings ?? {};
	return [
		["Total query time", dg(t.total)],
		["Data execution", dg(t.data ?? t.execution)],
		["Count execution", dg(t.count)],
		["Query construction", dg(t.build)],
		["Server total", dg(t.server)],
		["Rows returned", fg(e.debug?.rowCount)],
		["Rows matched", fg(e.page?.totalRows)]
	];
}
//#endregion
//#region src/lib/rowTemplates.ts
function mg(e) {
	let t = {};
	return Object.entries(e).forEach(([e, n]) => {
		t[e] = n;
		let r = e.split(".").at(-1);
		r in t || (t[r] = n);
	}), t;
}
function hg(e, t, n) {
	let r = mg(t);
	return e.replace(/\{\{\s*([^}]+?)\s*\}\}/gu, (e, t) => {
		let i = r[t.trim()];
		if (i == null || typeof i == "object") return "";
		let a = String(i);
		return n ? encodeURIComponent(a) : a;
	});
}
function gg(e, t = globalThis.location?.href ?? "http://localhost/") {
	let n = e.trim(), r = n.toLowerCase();
	if (!n || n.includes("\0") || n.includes("\\") || /\s/u.test(n) || n.startsWith("//") || r.startsWith("javascript:") || r.startsWith("data:") || r.startsWith("vbscript:")) return null;
	try {
		let e = new URL(n, t);
		return e.protocol !== "http:" && e.protocol !== "https:" ? null : n;
	} catch {
		return null;
	}
}
function _g(e, t = "_self") {
	if (t === "_blank") {
		globalThis.open?.(e, "_blank", "noopener");
		return;
	}
	((t === "_parent" ? globalThis.parent : t === "_top" ? globalThis.top : globalThis) ?? globalThis).location.assign(e);
}
function vg(e) {
	return e === !0 || e === 1 || e === "1" || e === "true" || e === "t";
}
//#endregion
//#region src/lib/rowRefresh.ts
function yg(e) {
	return `${typeof e}:${String(e)}`;
}
function bg(e, t) {
	let { exportShape: n, ...r } = e;
	return {
		schema: "selecto.spa.row-refresh-request/v1",
		query: r,
		rowIds: t.slice(0, 100)
	};
}
function xg(e, t) {
	let n = new Set(e.state.orderBy.map((e) => e.field));
	return t.some((e) => n.has(e));
}
function Sg(e, t, n = /* @__PURE__ */ new Map()) {
	let r = t.primaryKey, i = new Map(t.rows.map((e) => [yg(e[r]), e])), a = new Map(t.tombstones.map((e) => [yg(e.rowId), e.reason === "unavailable" ? "unavailable" : "filtered_out"])), o = (e, t) => e.get(yg(t)) ?? e.get(yg(String(t))) ?? (typeof t == "string" && t.trim() !== "" && Number.isFinite(Number(t)) ? e.get(yg(Number(t))) : void 0), s = new Map(n), c = 0, l = e.rows.map((e, t) => {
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
function Cg(e) {
	return e === "unavailable" ? "Updated — no longer available" : "Updated — no longer matches this result";
}
//#endregion
//#region src/lib/chartModel.ts
var wg = [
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
], Tg = "All rows";
function Eg(e, t) {
	if (e.graph) return Ng(e, e.graph, t);
	let n = e.columns.filter((e) => !e.hidden && e.type !== "nested");
	if (e.rows.length === 0 || n.length === 0) return Og(e);
	let r = new Set(t.groupBy), i = n.filter((e) => r.has(e.id));
	i.length === 0 && t.groupBy.length > 0 && (i = n.slice(0, Math.min(t.groupBy.length, n.length - 1)));
	let a = new Set(i), o = n.filter((e) => !a.has(e));
	if (o.length === 0) return Og(e);
	let s = t.columnLabel ?? ((e) => e.label), c = t.formatValue ?? ((e) => e == null ? "[NULL]" : String(e)), l = i.find((e) => e.id === t.seriesGroup), u = l ? i.filter((e) => e !== l) : i, d = l ? t.groupBy.indexOf(l.id) : -1, f = [], p = /* @__PURE__ */ new Map(), m = [], h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map();
	e.rows.forEach((t, n) => {
		let r = e.rowMeta?.[n];
		if (r?.rollupKind === "subtotal" || r?.rollupKind === "total") return;
		let i = u.map((e) => t[e.id]), a = JSON.stringify(i), o = p.get(a), s = r?.drilldowns?.find((e) => e.constraints.length > 0) ?? r?.drilldowns?.[0];
		if (s && _.set(n, s), o === void 0) {
			o = f.length, p.set(a, o);
			let e = i[0], t = Dg(s, d), n = u.length > 0 && Ag(e) ? Number(e) : void 0;
			f.push({
				key: a,
				label: u.length === 0 ? Tg : u.map((e, t) => c(i[t], e)).join(" · "),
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
				color: wg[v.length % wg.length],
				values: r.map((n) => n === null ? null : kg(e.rows[n][t.id])),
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
function Dg(e, t) {
	if (!e || e.constraints.length === 0) return;
	if (t < 0) return e;
	let n = e.constraints.filter((e, n) => n !== t);
	return n.length > 0 ? {
		columnId: e.columnId,
		constraints: n
	} : void 0;
}
function Og(e) {
	let t = e.chart;
	return t ? {
		points: t.labels.map((e, t) => ({
			key: `${t}`,
			label: e
		})),
		series: t.series.map((e, n) => ({
			id: `chart-${n}`,
			label: e.name,
			color: wg[n % wg.length],
			values: t.labels.map((t, n) => kg(e.values[n])),
			rowIndices: t.labels.map(() => null)
		})),
		drilldowns: /* @__PURE__ */ new Map()
	} : {
		points: [],
		series: [],
		drilldowns: /* @__PURE__ */ new Map()
	};
}
function kg(e) {
	if (typeof e == "number") return Number.isFinite(e) ? e : null;
	if (typeof e == "string" && e.trim() !== "") {
		let t = Number(e);
		return Number.isFinite(t) ? t : null;
	}
	return null;
}
function Ag(e) {
	return kg(e) !== null && typeof e != "boolean";
}
function jg(e, t, n = 5) {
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
function Mg(e, t) {
	let n = e > 0 && Number.isFinite(e) ? e : 1, r = t > n && Number.isFinite(t) ? t : n * 10, i = Math.floor(Math.log10(n)), a = Math.ceil(Math.log10(r)), o = Math.max(1, a - i), s = [];
	for (let e = i; e <= a; e++) {
		let t = 10 ** e;
		s.push(Number(t.toPrecision(12))), o <= 2 && e < a && (s.push(Number((2 * t).toPrecision(12))), s.push(Number((5 * t).toPrecision(12))));
	}
	return s;
}
function Ng(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	e.rowMeta?.forEach((e, t) => {
		let n = e?.drilldowns?.find((e) => e.constraints.length > 0);
		n && e.rollupKind !== "subtotal" && e.rollupKind !== "total" && r.set(t, n);
	});
	let i = t.seriesGroup?.field, a = i ? n.groupBy.indexOf(i) : -1, o = t.labels.map((e, n) => {
		let i = t.labelFields.length === 0 && e === "" ? Tg : e, o = t.series.map((e) => e.rows[n]).find((e) => e != null), s = o == null ? void 0 : Dg(r.get(o), a), c = Number(i);
		return {
			key: `${n}:${i}`,
			label: i,
			...s ? { axisDrilldown: s } : {},
			...i.trim() !== "" && Number.isFinite(c) ? { x: c } : {}
		};
	}), s = t.series.map((e, t) => ({
		id: e.id,
		label: e.name,
		color: e.color && /^#[0-9a-f]{6}$/iu.test(e.color) ? e.color : wg[t % wg.length],
		values: e.values.map(kg),
		rawValues: e.rawValues?.map(kg),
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
function Pg(e) {
	return e ? e.kind === "percentage" ? "%" : e.kind === "currency" ? e.code ?? "Currency" : e.code ? `${e.code.charAt(0).toUpperCase()}${e.code.slice(1)}s` : e.kind.charAt(0).toUpperCase() + e.kind.slice(1) : "";
}
function Fg(e, t, n = !1) {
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
var Ig = ["aria-label"], Lg = {
	key: 0,
	class: "selecto-chart-legend",
	"aria-label": "Chart legend"
}, Rg = [
	"aria-pressed",
	"aria-label",
	"onClick"
], zg = {
	key: 1,
	class: "selecto-empty"
}, Bg = {
	key: 2,
	class: "selecto-chart__canvas"
}, Vg = ["viewBox", "aria-label"], Hg = { key: 0 }, Ug = [
	"d",
	"fill",
	"tabindex",
	"role",
	"aria-label",
	"onClick",
	"onKeydown",
	"onMouseenter",
	"onFocus"
], Wg = {
	class: "selecto-chart-axis",
	"aria-hidden": "true"
}, Gg = [
	"x1",
	"x2",
	"y1",
	"y2"
], Kg = [
	"x1",
	"x2",
	"y1",
	"y2"
], qg = ["x", "y"], Jg = ["x", "y"], Yg = ["x", "y"], Xg = ["y", "transform"], Zg = [
	"x",
	"y",
	"transform"
], Qg = [
	"x1",
	"x2",
	"y1",
	"y2"
], $g = [
	"x1",
	"x2",
	"y1",
	"y2"
], e_ = {
	key: 0,
	class: "selecto-chart-reflines",
	"aria-hidden": "true"
}, t_ = [
	"x1",
	"x2",
	"y1",
	"y2",
	"stroke"
], n_ = [
	"x1",
	"x2",
	"y1",
	"y2",
	"stroke"
], r_ = [
	"x",
	"y",
	"text-anchor",
	"fill"
], i_ = { class: "selecto-chart-axis selecto-chart-axis--category" }, a_ = [
	"x",
	"y",
	"text-anchor",
	"transform",
	"tabindex",
	"role",
	"aria-label",
	"onClick",
	"onKeydown"
], o_ = {
	key: 1,
	class: "selecto-chart-dumbbells"
}, s_ = [
	"x1",
	"x2",
	"y1",
	"y2",
	"stroke"
], c_ = [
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
], l_ = [
	"cx",
	"cy",
	"tabindex",
	"role",
	"aria-label",
	"onClick",
	"onKeydown",
	"onMouseenter",
	"onFocus"
], u_ = ["d", "fill"], d_ = ["d", "stroke"], f_ = {
	key: 0,
	class: "selecto-chart-tails",
	"aria-hidden": "true"
}, p_ = [
	"x1",
	"x2",
	"y1",
	"y2",
	"stroke"
], m_ = [
	"x1",
	"x2",
	"y1",
	"y2",
	"stroke"
], h_ = {
	key: 3,
	class: "selecto-chart-annotations",
	"aria-hidden": "true"
}, g_ = [
	"x",
	"y",
	"font-weight",
	"fill",
	"fill-opacity"
], __ = {
	key: 3,
	class: "selecto-chart-hint"
}, v_ = 760, y_ = /* @__PURE__ */ sr({
	__name: "GraphChart",
	props: {
		model: {},
		chartType: {},
		axisLabel: {}
	},
	emits: ["drilldown"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ I(null), a = /* @__PURE__ */ I(/* @__PURE__ */ new Set());
		Vn(() => n.model, () => {
			a.value = /* @__PURE__ */ new Set();
		});
		let o = q(() => n.chartType.replaceAll("_", " ")), s = q(() => n.chartType === "pie" || n.chartType === "doughnut"), c = q(() => n.chartType === "horizontal_bar"), l = q(() => n.chartType === "dumbbell"), u = q(() => c.value || l.value), d = q(() => [
			"bar",
			"line",
			"area",
			"stacked_bar",
			"horizontal_bar"
		].includes(n.chartType)), f = q(() => n.model.series.map((e) => e.label).join(", ") || "values"), p = q(() => n.axisLabel || "group"), m = q(() => n.model.drilldowns.size > 0), h = q(() => Math.max(0, ...n.model.points.map((e) => e.label.length))), g = q(() => !u.value && n.model.points.length > 6 && h.value > 6), _ = q(() => !!n.model.pointPatterns?.some((e) => e === "hatch")), v = q(() => u.value ? Math.max(340, n.model.points.length * 26 + 72) : 340), y = q(() => n.model.series.flatMap((e, t) => a.value.has(e.id) ? [] : [t])), b = q(() => y.value.filter((e) => ne(e) === "tail")), x = q(() => y.value.filter((e) => ne(e) !== "tail")), S = q(() => d.value && !u.value && y.value.some((e) => T(e) === "right")), C = q(() => u.value && (!!n.model.showValues || !!n.model.relativeMultiplier)), w = q(() => {
			let e = u.value ? Math.min(200, Math.max(124, 36 + Math.min(h.value, 24) * 7.4)) : 72, t = S.value ? 72 : C.value ? 124 : 24, r = u.value && (n.model.referenceLines?.length ?? 0) > 0 ? 28 : 22, i = v.value - (u.value ? 34 : g.value ? 84 : 40);
			return {
				left: e,
				right: v_ - t,
				top: r,
				bottom: i
			};
		}), ee = q(() => s.value ? n.model.points.map((e, t) => ({
			key: e.key,
			label: e.label || "[blank]",
			color: De(t),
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
		let ie = q(() => y.value.filter((e) => ne(e) === "bar")), E = q(() => y.value.filter((e) => ne(e) === "line" || ne(e) === "area")), ae = q(() => {
			let e = [];
			return ie.value.forEach((t) => {
				let n = re(t) ?? `series:${t}`;
				e.includes(n) || e.push(n);
			}), e;
		});
		function D(e, t, r) {
			let i = re(e), a = n.model.series[e].values[t] ?? 0, o = 0;
			for (let s of ie.value) {
				if (s === e && r) break;
				if (re(s) !== i) continue;
				let c = n.model.series[s].values[t] ?? 0;
				if (c >= 0 == a >= 0 && (o += c), s === e) break;
			}
			return o;
		}
		let O = q(() => {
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
					let o = i ? D(t, a, !1) : n;
					e[r].used = !0, e[r].max = Math.max(e[r].max, o), e[r].min = Math.min(e[r].min, o), o > 0 && (e[r].minPos = Math.min(e[r].minPos, o));
				});
			});
			for (let t of n.model.referenceLines ?? []) {
				let n = t.axis === "right" ? "right" : "left";
				e[n].used && Number.isFinite(t.value) && (e[n].max = Math.max(e[n].max, t.value), e[n].min = Math.min(e[n].min, t.value), t.value > 0 && (e[n].minPos = Math.min(e[n].minPos, t.value)));
			}
			return e;
		});
		function k(e) {
			return n.model.valueScale === "log" && O.value[e].minPos < Infinity && O.value[e].max > 0;
		}
		let oe = q(() => ({
			left: k("left") ? Mg(O.value.left.minPos, O.value.left.max) : jg(O.value.left.min, O.value.left.max),
			right: k("right") ? Mg(O.value.right.minPos, O.value.right.max) : jg(O.value.right.min, O.value.right.max)
		}));
		function A(e, t) {
			let n = oe.value[t], r = n[0] ?? 0, i = n.at(-1) ?? 1, a;
			if (k(t)) {
				let t = Math.log10(Math.max(r, 1e-12)), n = Math.log10(Math.max(i, r * 10, 1e-11));
				a = (Math.log10(Math.max(e, r)) - t) / (n - t || 1);
			} else a = (e - r) / (i - r || 1);
			return u.value ? w.value.left + a * (w.value.right - w.value.left) : w.value.bottom - a * (w.value.bottom - w.value.top);
		}
		let se = q(() => k("left") ? oe.value.left[0] ?? 1 : 0), ce = q(() => A(se.value, "left")), le = q(() => A(se.value, "left")), ue = q(() => (n.model.referenceLines ?? []).filter((e) => Number.isFinite(e.value) && (!k(e.axis === "right" ? "right" : "left") || e.value > 0)).map((e) => ({
			pos: A(e.value, e.axis === "right" ? "right" : "left"),
			label: e.label ?? "",
			color: e.color ?? "#f59e0b"
		})));
		function de(e) {
			let t = n.model.axes?.[e];
			if (t) return t;
			let r = y.value.find((t) => T(t) === e);
			return r === void 0 ? void 0 : n.model.series[r].unit;
		}
		function pe(e) {
			return Pg(de(e));
		}
		let me = q(() => {
			let e = n.model.points.map((e) => e.x);
			if (n.chartType !== "scatter" && n.model.xScale !== "log" || e.some((e) => e === void 0)) return null;
			let t = e, r = Math.min(...t), i = Math.max(...t), a = n.model.xScale === "log" && r > 0;
			return {
				min: r,
				max: i === r ? r + 1 : i,
				log: a
			};
		});
		function he() {
			return (u.value ? w.value.bottom - w.value.top : w.value.right - w.value.left) / Math.max(1, n.model.points.length);
		}
		function ge(e) {
			let t = me.value;
			if (t && !u.value) {
				let r = n.model.points[e], i = t.log ? (Math.log2(r.x) - Math.log2(t.min)) / (Math.log2(t.max) - Math.log2(t.min) || 1) : (r.x - t.min) / (t.max - t.min);
				return w.value.left + 16 + i * (w.value.right - w.value.left - 32);
			}
			return (u.value ? w.value.top : w.value.left) + he() * (e + .5);
		}
		function _e(e, t) {
			let r = n.model.pointColors?.[t];
			return r && ie.value.length <= 1 ? r : n.model.series[e].color;
		}
		function ve(e) {
			return ie.value.length <= 1 && n.model.pointPatterns?.[e] === "hatch";
		}
		function ye(e, t) {
			let r = n.model.series[e]?.rowIndices[t];
			return r != null && n.model.drilldowns.has(r);
		}
		function be(e) {
			let t = n.model.series[e], r = T(e), i = ne(e), a = he(), o = k(r) ? oe.value[r][0] ?? 1 : 0, s = [];
			return t.values.forEach((t, n) => {
				if (t === null || k(r) && t <= 0) return;
				let l = ge(n), u = ye(e, n), d = _e(e, n);
				if (i !== "bar") {
					let e = A(t, r);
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
				let f = re(e), p = f ?? `series:${e}`, m = Math.max(1, ae.value.length), h = Math.max(0, ae.value.indexOf(p)), g = a * .8 / m, _ = Math.max(2, g - 2), v = l - a * .8 / 2 + g * h + (g - _) / 2, y = A(f ? D(e, n, !0) : o, r), b = A(f ? D(e, n, !1) : t, r), x = Math.min(y, b), S = Math.max(2, Math.abs(b - y) - (f ? 2 : 0)), C = c.value ? {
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
					hatched: ve(n),
					drillable: u,
					tipX: c.value ? b : v + _ / 2,
					tipY: c.value ? v : b
				});
			}), s;
		}
		let xe = q(() => {
			if (!c.value || b.value.length === 0 || ie.value.length === 0) return [];
			let e = ie.value[0], t = n.model.series[e], r = [];
			for (let i of b.value) {
				let a = n.model.series[i], o = T(i);
				a.values.forEach((n, a) => {
					let s = t.values[a];
					n !== null && s != null && (k(o) && (n <= 0 || s <= 0) || n <= s || r.push({
						seriesIndex: i,
						pointIndex: a,
						startX: A(s, o),
						endX: A(n, o),
						y: ge(a),
						color: _e(e, a)
					}));
				});
			}
			return r;
		}), Se = q(() => {
			if (!l.value || y.value.length === 0) return [];
			let e = y.value[0], t = y.value.length > 1 ? y.value[1] : null, r = n.model.series[e], i = t === null ? null : n.model.series[t], a = [];
			return n.model.points.forEach((o, s) => {
				let c = r.values[s];
				if (c == null || k("left") && c <= 0) return;
				let l = i?.values[s] ?? null, u = l !== null && (!k("left") || l > 0);
				a.push({
					pointIndex: s,
					startSeries: e,
					endSeries: u ? t : null,
					startX: A(c, "left"),
					endX: u ? A(l, "left") : null,
					y: ge(s),
					color: n.model.pointColors?.[s] ?? r.color,
					drillable: ye(e, s)
				});
			}), a;
		}), Ce = q(() => {
			if (!C.value || y.value.length === 0) return [];
			let e = l.value ? y.value[0] : ie.value[0] ?? y.value[0], t = n.model.series[e], r = n.model.relativeMultiplier ?? null, i = t.values.filter((e) => typeof e == "number" && Number.isFinite(e) && e > 0), a = r === "min" ? i.length ? Math.min(...i) : null : r === "max" && i.length ? Math.max(...i) : null, o = [];
			return t.values.forEach((e, i) => {
				if (e == null || k("left") && e <= 0) return;
				let s = A(e, "left");
				for (let e of xe.value) e.pointIndex === i && (s = Math.max(s, e.endX));
				if (l.value) {
					let e = Se.value.find((e) => e.pointIndex === i);
					e && e.endX !== null && (s = Math.max(s, e.endX + 4));
				}
				let c = [];
				n.model.showValues && c.push(Fg(e, t.unit, !0));
				let u = !1;
				if (a !== null && e > 0) {
					let t = r === "min" ? e / a : a / e;
					u = t <= 1.005, c.push(`${t.toFixed(t >= 10 ? 1 : 2)}×`);
				}
				c.length > 0 && o.push({
					pointIndex: i,
					x: Math.min(s + 6, 752),
					y: ge(i) + 4,
					text: c.join(" · "),
					isBest: u
				});
			}), o;
		});
		function we(e) {
			let t = T(e), r = [], i = [];
			return n.model.series[e].values.forEach((e, n) => {
				if (e === null || k(t) && e <= 0) {
					i.length > 0 && r.push(i), i = [];
					return;
				}
				i.push([ge(n), A(e, t)]);
			}), i.length > 0 && r.push(i), r;
		}
		function Te(e) {
			return e.map(([e, t], n) => `${n === 0 ? "M" : "L"}${e.toFixed(1)},${t.toFixed(1)}`).join(" ");
		}
		function N(e, t) {
			let n = T(t), r = A(k(n) ? oe.value[n][0] ?? 1 : 0, n).toFixed(1), i = e[0], a = e.at(-1);
			return `${Te(e)} L${a[0].toFixed(1)},${r} L${i[0].toFixed(1)},${r} Z`;
		}
		let Ee = q(() => {
			let e = v_ / 2, t = v.value / 2, r = Math.min(v_, v.value) / 2 - 12, i = n.chartType === "doughnut" ? r * .45 : 0, o = y.value, s = (r - i) / Math.max(1, o.length);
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
							path: P(e, t, d, f, a, h),
							drillable: ye(c, r),
							tipX: e + Math.cos(o) * s,
							tipY: t + Math.sin(o) * s
						}];
					})
				};
			});
		});
		function P(e, t, n, r, i, a) {
			a - i >= Math.PI * 2 - 1e-6 && (a = i + Math.PI * 2 - 1e-4);
			let o = +(a - i > Math.PI), s = (n, r) => `${(e + Math.cos(r) * n).toFixed(2)},${(t + Math.sin(r) * n).toFixed(2)}`;
			return r <= 0 ? `M${e},${t} L${s(n, i)} A${n},${n} 0 ${o} 1 ${s(n, a)} Z` : `M${s(n, i)} A${n},${n} 0 ${o} 1 ${s(n, a)} L${s(r, a)} A${r},${r} 0 ${o} 0 ${s(r, i)} Z`;
		}
		function De(e) {
			return wg[e % wg.length];
		}
		function Oe(e, t) {
			return Fg(e, de(t), !0);
		}
		function ke(e, t) {
			let r = n.model.series[e], i = r.values[t];
			if (i == null) return "—";
			let a = Fg(i, r.unit), o = r.rawValues?.[t];
			return r.transform && o != null && o !== i ? `${a} (${Fg(o, void 0)} before transform)` : a;
		}
		function Ae(e, t) {
			let r = n.model.series[e], i = n.model.points[t]?.label || "[blank]", a = r.label || "Value", o = ye(e, t) ? ". Drill down to Detail" : "";
			return `${i}, ${a}: ${ke(e, t)}${o}`;
		}
		function je(e) {
			let t = u.value ? 24 : g.value ? 16 : Math.max(6, Math.floor(he() / 7)), n = e || "[blank]";
			return n.length > t ? `${n.slice(0, Math.max(1, t - 1))}…` : n;
		}
		function F(e, t, r, a) {
			let o = n.model.series[e];
			i.value = {
				x: r,
				y: a,
				point: n.model.points[t]?.label || "[blank]",
				series: o.label || "Value",
				value: ke(e, t),
				color: s.value ? De(t) : _e(e, t)
			};
		}
		function Me() {
			i.value = null;
		}
		function Ne(e, t) {
			let i = n.model.series[e]?.rowIndices[t], a = i == null ? void 0 : n.model.drilldowns.get(i);
			a && r("drilldown", a);
		}
		function Pe(e) {
			let t = n.model.points[e]?.axisDrilldown;
			t && r("drilldown", t);
		}
		return (t, n) => (B(), V("div", {
			class: j(["selecto-chart", `selecto-chart--${e.chartType}`]),
			role: "group",
			"aria-label": `${o.value} graph results`
		}, [
			ee.value.length > 0 ? (B(), V("ul", Lg, [(B(!0), V(z, null, R(ee.value, (e) => (B(), V("li", { key: e.key }, [U("button", {
				type: "button",
				class: j(["selecto-chart-legend__item", { "is-hidden": e.hidden }]),
				"aria-pressed": e.hidden ? "false" : "true",
				"aria-label": `${e.hidden ? "Show" : "Hide"} ${e.label}`,
				onClick: (t) => te(e.key)
			}, [U("span", {
				class: j(["selecto-chart-legend__swatch", {
					"selecto-chart-legend__swatch--dot": e.marker === "dot",
					"selecto-chart-legend__swatch--ring": e.marker === "ring"
				}]),
				style: fe(e.marker === "ring" ? { borderColor: e.color } : { background: e.color }),
				"aria-hidden": "true"
			}, null, 6), G(" " + M(e.label), 1)], 10, Rg)]))), 128))])) : K("", !0),
			e.model.points.length === 0 || e.model.series.length === 0 ? (B(), V("p", zg, " The query returned no chartable rows. ")) : (B(), V("div", Bg, [(B(), V("svg", {
				viewBox: `0 0 ${v_} ${v.value}`,
				class: "selecto-chart__svg",
				role: "img",
				"aria-label": `${o.value} chart of ${f.value} by ${p.value}`,
				preserveAspectRatio: "xMidYMid meet"
			}, [_.value ? (B(), V("defs", Hg, [...n[0] ||= [U("pattern", {
				id: "selecto-chart-hatch",
				patternUnits: "userSpaceOnUse",
				width: "6",
				height: "6",
				patternTransform: "rotate(45)"
			}, [U("line", {
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "6",
				stroke: "rgba(255,255,255,0.45)",
				"stroke-width": "2.2"
			})], -1)]])) : K("", !0), s.value ? (B(!0), V(z, { key: 1 }, R(Ee.value, (e) => (B(), V("g", { key: e.seriesIndex }, [(B(!0), V(z, null, R(e.slices, (t) => (B(), V("path", {
				key: t.pointIndex,
				class: j(["selecto-chart-mark", { "is-drillable": t.drillable }]),
				d: t.path,
				fill: De(t.pointIndex),
				tabindex: t.drillable ? 0 : void 0,
				role: t.drillable ? "button" : void 0,
				"aria-label": Ae(e.seriesIndex, t.pointIndex),
				onClick: (n) => Ne(e.seriesIndex, t.pointIndex),
				onKeydown: [as(rs((n) => Ne(e.seriesIndex, t.pointIndex), ["prevent"]), ["enter"]), as(rs((n) => Ne(e.seriesIndex, t.pointIndex), ["prevent"]), ["space"])],
				onMouseenter: (n) => F(e.seriesIndex, t.pointIndex, t.tipX, t.tipY),
				onFocus: (n) => F(e.seriesIndex, t.pointIndex, t.tipX, t.tipY),
				onMouseleave: Me,
				onBlur: Me
			}, [U("title", null, M(Ae(e.seriesIndex, t.pointIndex)), 1)], 42, Ug))), 128))]))), 128)) : (B(), V(z, { key: 2 }, [
				U("g", Wg, [
					(B(!0), V(z, null, R(oe.value.left, (e) => (B(), V(z, { key: `l${e}` }, [u.value ? (B(), V("line", {
						key: 0,
						x1: A(e, "left"),
						x2: A(e, "left"),
						y1: w.value.top,
						y2: w.value.bottom,
						class: "selecto-chart-grid"
					}, null, 8, Gg)) : (B(), V("line", {
						key: 1,
						x1: w.value.left,
						x2: w.value.right,
						y1: A(e, "left"),
						y2: A(e, "left"),
						class: "selecto-chart-grid"
					}, null, 8, Kg)), u.value ? (B(), V("text", {
						key: 2,
						x: A(e, "left"),
						y: w.value.bottom + 16,
						"text-anchor": "middle"
					}, M(Oe(e, "left")), 9, qg)) : (B(), V("text", {
						key: 3,
						x: w.value.left - 8,
						y: A(e, "left") + 4,
						"text-anchor": "end"
					}, M(Oe(e, "left")), 9, Jg))], 64))), 128)),
					S.value ? (B(!0), V(z, { key: 0 }, R(oe.value.right, (e) => (B(), V("text", {
						key: `r${e}`,
						x: w.value.right + 8,
						y: A(e, "right") + 4,
						"text-anchor": "start"
					}, M(Oe(e, "right")), 9, Yg))), 128)) : K("", !0),
					pe("left") && !u.value ? (B(), V("text", {
						key: 1,
						class: "selecto-chart-axis__title",
						x: "18",
						y: (w.value.top + w.value.bottom) / 2,
						transform: `rotate(-90 18 ${(w.value.top + w.value.bottom) / 2})`,
						"text-anchor": "middle"
					}, M(pe("left")), 9, Xg)) : K("", !0),
					S.value && pe("right") ? (B(), V("text", {
						key: 2,
						class: "selecto-chart-axis__title",
						x: 742,
						y: (w.value.top + w.value.bottom) / 2,
						transform: `rotate(90 742 ${(w.value.top + w.value.bottom) / 2})`,
						"text-anchor": "middle"
					}, M(pe("right")), 9, Zg)) : K("", !0),
					u.value ? (B(), V("line", {
						key: 3,
						x1: ce.value,
						x2: ce.value,
						y1: w.value.top,
						y2: w.value.bottom,
						class: "selecto-chart-baseline"
					}, null, 8, Qg)) : (B(), V("line", {
						key: 4,
						x1: w.value.left,
						x2: w.value.right,
						y1: le.value,
						y2: le.value,
						class: "selecto-chart-baseline"
					}, null, 8, $g))
				]),
				ue.value.length > 0 ? (B(), V("g", e_, [(B(!0), V(z, null, R(ue.value, (e, t) => (B(), V(z, { key: `ref-${t}` }, [u.value ? (B(), V("line", {
					key: 0,
					x1: e.pos,
					x2: e.pos,
					y1: w.value.top,
					y2: w.value.bottom,
					stroke: e.color,
					"stroke-width": "1.5",
					"stroke-dasharray": "4 3"
				}, null, 8, t_)) : (B(), V("line", {
					key: 1,
					x1: w.value.left,
					x2: w.value.right,
					y1: e.pos,
					y2: e.pos,
					stroke: e.color,
					"stroke-width": "1.5",
					"stroke-dasharray": "4 3"
				}, null, 8, n_)), e.label ? (B(), V("text", {
					key: 2,
					x: u.value ? e.pos : w.value.right - 4,
					y: u.value ? w.value.top - 7 : e.pos - 4,
					"text-anchor": u.value ? "middle" : "end",
					fill: e.color,
					"font-size": "11",
					"font-weight": "600"
				}, M(e.label), 9, r_)) : K("", !0)], 64))), 128))])) : K("", !0),
				U("g", i_, [(B(!0), V(z, null, R(e.model.points, (e, t) => (B(), V("text", {
					key: e.key,
					class: j({ "is-drillable": !!e.axisDrilldown }),
					x: u.value ? w.value.left - 8 : ge(t),
					y: u.value ? ge(t) + 4 : w.value.bottom + 16,
					"text-anchor": u.value || g.value ? "end" : "middle",
					transform: !u.value && g.value ? `rotate(-35 ${ge(t)} ${w.value.bottom + 16})` : void 0,
					tabindex: e.axisDrilldown ? 0 : void 0,
					role: e.axisDrilldown ? "button" : void 0,
					"aria-label": e.axisDrilldown ? `Drill down to Detail for ${e.label || "[blank]"}` : void 0,
					onClick: (e) => Pe(t),
					onKeydown: [as(rs((e) => Pe(t), ["prevent"]), ["enter"]), as(rs((e) => Pe(t), ["prevent"]), ["space"])]
				}, [G(M(je(e.label)), 1), U("title", null, M(e.label), 1)], 42, a_))), 128))]),
				l.value ? (B(), V("g", o_, [(B(!0), V(z, null, R(Se.value, (e) => (B(), V(z, { key: `db-${e.pointIndex}` }, [
					e.endX === null ? K("", !0) : (B(), V("line", {
						key: 0,
						x1: e.startX,
						x2: e.endX,
						y1: e.y,
						y2: e.y,
						stroke: e.color,
						"stroke-width": "2.5",
						"stroke-opacity": "0.7"
					}, null, 8, s_)),
					U("circle", {
						class: j(["selecto-chart-mark selecto-chart-mark--start", { "is-drillable": e.drillable }]),
						cx: e.startX,
						cy: e.y,
						r: "4.5",
						fill: e.color,
						tabindex: e.drillable ? 0 : void 0,
						role: e.drillable ? "button" : void 0,
						"aria-label": Ae(e.startSeries, e.pointIndex),
						onClick: (t) => Ne(e.startSeries, e.pointIndex),
						onKeydown: [as(rs((t) => Ne(e.startSeries, e.pointIndex), ["prevent"]), ["enter"]), as(rs((t) => Ne(e.startSeries, e.pointIndex), ["prevent"]), ["space"])],
						onMouseenter: (t) => F(e.startSeries, e.pointIndex, e.startX, e.y),
						onFocus: (t) => F(e.startSeries, e.pointIndex, e.startX, e.y),
						onMouseleave: Me,
						onBlur: Me
					}, [U("title", null, M(Ae(e.startSeries, e.pointIndex)), 1)], 42, c_),
					e.endX !== null && e.endSeries !== null ? (B(), V("circle", {
						key: 1,
						class: j(["selecto-chart-mark selecto-chart-mark--end", { "is-drillable": e.drillable }]),
						cx: e.endX,
						cy: e.y,
						r: "5",
						style: fe({ stroke: e.color }),
						tabindex: e.drillable ? 0 : void 0,
						role: e.drillable ? "button" : void 0,
						"aria-label": Ae(e.endSeries, e.pointIndex),
						onClick: (t) => Ne(e.endSeries, e.pointIndex),
						onKeydown: [as(rs((t) => Ne(e.endSeries, e.pointIndex), ["prevent"]), ["enter"]), as(rs((t) => Ne(e.endSeries, e.pointIndex), ["prevent"]), ["space"])],
						onMouseenter: (t) => F(e.endSeries, e.pointIndex, e.endX, e.y),
						onFocus: (t) => F(e.endSeries, e.pointIndex, e.endX, e.y),
						onMouseleave: Me,
						onBlur: Me
					}, [U("title", null, M(Ae(e.endSeries, e.pointIndex)), 1)], 46, l_)) : K("", !0)
				], 64))), 128))])) : (B(), V(z, { key: 2 }, [
					(B(!0), V(z, null, R(E.value, (t) => (B(), V(z, { key: `line-${t}` }, [(B(!0), V(z, null, R(we(t), (n, r) => Pn((B(), V("path", {
						key: `area-${r}`,
						class: "selecto-chart-area",
						d: N(n, t),
						fill: e.model.series[t].color,
						"aria-hidden": "true"
					}, null, 8, u_)), [[io, ne(t) === "area"]])), 128)), (B(!0), V(z, null, R(we(t), (n, r) => (B(), V("path", {
						key: `stroke-${r}`,
						class: "selecto-chart-line",
						d: Te(n),
						stroke: e.model.series[t].color,
						"aria-hidden": "true"
					}, null, 8, d_))), 128))], 64))), 128)),
					(B(!0), V(z, null, R(x.value, (t) => (B(), V("g", { key: e.model.series[t].id }, [(B(!0), V(z, null, R(be(t), (e) => (B(), V(z, { key: e.pointIndex }, [(B(), H(zr(e.shape), Sa({ ref_for: !0 }, e.attributes, {
						class: ["selecto-chart-mark", { "is-drillable": e.drillable }],
						fill: e.color,
						tabindex: e.drillable ? 0 : void 0,
						role: e.drillable ? "button" : void 0,
						"aria-label": Ae(t, e.pointIndex),
						onClick: (n) => Ne(t, e.pointIndex),
						onKeydown: [as(rs((n) => Ne(t, e.pointIndex), ["prevent"]), ["enter"]), as(rs((n) => Ne(t, e.pointIndex), ["prevent"]), ["space"])],
						onMouseenter: (n) => F(t, e.pointIndex, e.tipX, e.tipY),
						onFocus: (n) => F(t, e.pointIndex, e.tipX, e.tipY),
						onMouseleave: Me,
						onBlur: Me
					}), {
						default: Nn(() => [U("title", null, M(Ae(t, e.pointIndex)), 1)]),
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
					])), e.shape === "rect" && e.hatched ? (B(), V("rect", Sa({
						key: 0,
						ref_for: !0
					}, e.attributes, {
						fill: "url(#selecto-chart-hatch)",
						"pointer-events": "none",
						"aria-hidden": "true"
					}), null, 16)) : K("", !0)], 64))), 128))]))), 128)),
					xe.value.length > 0 ? (B(), V("g", f_, [(B(!0), V(z, null, R(xe.value, (e) => (B(), V(z, { key: `tail-${e.seriesIndex}-${e.pointIndex}` }, [U("line", {
						x1: e.startX,
						x2: e.endX,
						y1: e.y,
						y2: e.y,
						stroke: e.color,
						"stroke-width": "1.6",
						"stroke-opacity": "0.85"
					}, null, 8, p_), U("line", {
						x1: e.endX,
						x2: e.endX,
						y1: e.y - 4,
						y2: e.y + 4,
						stroke: e.color,
						"stroke-width": "1.6",
						"stroke-opacity": "0.9"
					}, null, 8, m_)], 64))), 128))])) : K("", !0)
				], 64)),
				Ce.value.length > 0 ? (B(), V("g", h_, [(B(!0), V(z, null, R(Ce.value, (e) => (B(), V("text", {
					key: `ann-${e.pointIndex}`,
					x: e.x,
					y: e.y,
					"text-anchor": "start",
					"font-size": "11",
					"font-weight": e.isBest ? "700" : "400",
					fill: e.isBest ? "#22c55e" : "currentColor",
					"fill-opacity": e.isBest ? "1" : "0.8"
				}, M(e.text), 9, g_))), 128))])) : K("", !0)
			], 64))], 8, Vg)), i.value ? (B(), V("div", {
				key: 0,
				class: "selecto-chart-tooltip",
				role: "presentation",
				style: fe({
					left: `${i.value.x / v_ * 100}%`,
					top: `${i.value.y / v.value * 100}%`
				})
			}, [U("strong", null, M(i.value.point), 1), U("span", null, [U("i", {
				style: fe({ background: i.value.color }),
				"aria-hidden": "true"
			}, null, 4), G(M(i.value.series) + ": " + M(i.value.value), 1)])], 4)) : K("", !0)])),
			m.value ? (B(), V("p", __, " Click a data point or horizontal-axis label to drill down to detail rows. ")) : K("", !0)
		], 10, Ig));
	}
}), b_ = { class: "selecto-table-wrap" }, x_ = {
	class: "selecto-table selecto-nested-detail-table",
	"aria-label": "Nested detail query results"
}, S_ = ["aria-label"], C_ = { key: 0 }, w_ = ["colspan"], T_ = ["aria-label"], E_ = { key: 0 }, D_ = ["colspan"], O_ = /* @__PURE__ */ sr({
	__name: "NestedDetailResults",
	props: { response: {} },
	setup(e) {
		function t(e) {
			return e === null ? "NULL" : String(e);
		}
		function n(e, t) {
			return e[t];
		}
		return (r, i) => (B(), V("div", b_, [U("table", x_, [U("thead", null, [U("tr", null, [(B(!0), V(z, null, R(e.response.columns, (e) => (B(), V("th", { key: e.id }, [G(M(e.label) + " ", 1), e.type === "nested" ? (B(), V("table", {
			key: 0,
			class: "selecto-nested-table selecto-child-schema",
			"aria-label": `${e.label} child schema`
		}, [U("thead", null, [U("tr", null, [(B(!0), V(z, null, R(e.nestedFields, (e) => (B(), V("th", { key: e.id }, M(e.label), 1))), 128))])])], 8, S_)) : K("", !0)]))), 128))])]), U("tbody", null, [e.response.rows.length === 0 ? (B(), V("tr", C_, [U("td", { colspan: e.response.columns.length }, "No rows", 8, w_)])) : K("", !0), (B(!0), V(z, null, R(e.response.rows, (r, i) => (B(), V("tr", { key: i }, [(B(!0), V(z, null, R(e.response.columns, (e) => (B(), V("td", { key: e.id }, [e.type === "nested" ? (B(), V("table", {
			key: 0,
			class: "selecto-nested-table",
			"aria-label": `${e.label} related rows`
		}, [U("thead", null, [U("tr", null, [(B(!0), V(z, null, R(e.nestedFields, (e) => (B(), V("th", { key: e.id }, M(e.label), 1))), 128))])]), U("tbody", null, [(B(!0), V(z, null, R(n(r, e.id), (n, r) => (B(), V("tr", { key: r }, [(B(!0), V(z, null, R(e.nestedFields, (e) => (B(), V("td", { key: e.id }, M(t(n[e.key])), 1))), 128))]))), 128)), n(r, e.id).length === 0 ? (B(), V("tr", E_, [U("td", { colspan: e.nestedFields.length }, "No children", 8, D_)])) : K("", !0)])], 8, T_)) : (B(), V(z, { key: 1 }, [G(M(t(r[e.key])), 1)], 64))]))), 128))]))), 128))])])]));
	}
}), k_ = { class: "selecto-results" }, A_ = { class: "selecto-results__header" }, j_ = { key: 0 }, M_ = {
	key: 0,
	class: "selecto-empty selecto-empty--large"
}, N_ = {
	key: 1,
	class: "selecto-empty selecto-empty--large"
}, P_ = {
	key: 4,
	class: "selecto-empty selecto-empty--large"
}, F_ = {
	class: "selecto-table",
	"aria-label": "Selecto query results"
}, I_ = {
	key: 0,
	class: "selecto-action-select-all"
}, L_ = [
	"checked",
	".indeterminate",
	"disabled",
	"aria-label",
	"onChange"
], R_ = {
	key: 0,
	class: "selecto-row-retired",
	"aria-disabled": "true"
}, z_ = ["colspan"], B_ = { class: "selecto-row-retired-identity" }, V_ = {
	class: "selecto-row-retired-badge",
	role: "status"
}, H_ = [
	"tabindex",
	"aria-label",
	"onClick",
	"onKeydown"
], U_ = [
	"disabled",
	"title",
	"checked",
	"aria-label",
	"onChange"
], W_ = ["aria-label"], G_ = [
	"aria-label",
	"aria-pressed",
	"onClick"
], K_ = {
	key: 1,
	class: "selecto-action-target-missing",
	title: "The host did not return this action's target field"
}, q_ = [
	"disabled",
	"title",
	"aria-label",
	"onClick"
], J_ = {
	key: 0,
	class: "selecto-nested-result"
}, Y_ = ["aria-label"], X_ = { key: 0 }, Z_ = [
	"href",
	"target",
	"rel",
	"onClick"
], Q_ = { class: "selecto-vin-suffix" }, $_ = { class: "selecto-vin-suffix" }, ev = { key: 0 }, tv = ["colspan"], nv = {
	key: 1,
	class: "selecto-nested-empty"
}, rv = ["aria-label", "onClick"], iv = [
	"href",
	"target",
	"rel",
	"onClick"
], av = { class: "selecto-vin-suffix" }, ov = { class: "selecto-vin-suffix" }, sv = {
	key: 2,
	class: "selecto-row-retired-notice"
}, cv = ["colspan"], lv = {
	class: "selecto-row-retired-badge",
	role: "status"
}, uv = {
	key: 6,
	class: "selecto-debug"
}, dv = { class: "selecto-debug-stats" }, fv = { class: "selecto-debug-parameters" }, pv = {
	key: 0,
	class: "selecto-debug-params"
}, mv = {
	key: 1,
	class: "selecto-debug-no-params"
}, hv = /* @__PURE__ */ sr({
	__name: "ResultsSurface",
	props: {
		response: {},
		activeView: {},
		chartType: {},
		columnConfigs: {},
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
		let n = e, r = t, i = q(() => n.response?.columns.filter((e) => !e.hidden) ?? []), a = q(() => n.activeView === "detail" ? n.bulkActions ?? [] : []), o = q(() => n.activeView === "detail" ? n.inlineActions ?? [] : []);
		function s(e, t) {
			let n = e.selection.eligibilityField;
			return n !== void 0 && !vg(t[n]);
		}
		function c(e, t) {
			let r = D(t, e);
			return r === null || s(e, t) ? !1 : O(e.id, r) ? !0 : (n.actionSelections?.[e.id]?.length ?? 0) < e.selection.maxSelected;
		}
		function l(e) {
			return (n.response?.rows ?? []).flatMap((t, r) => {
				let i = D(t, e);
				return i !== null && !s(e, t) && !n.tombstones?.has(r) ? [i] : [];
			});
		}
		function u(e) {
			let t = l(e), n = t.filter((t) => O(e.id, t)).length;
			return n === 0 ? "none" : n === t.length ? "all" : "some";
		}
		function d(e, t, n) {
			let i = n.link?.modalTitle;
			i && (e.preventDefault(), r("openlink", {
				href: t,
				title: i
			}));
		}
		let f = q(() => a.value.find((e) => e.selection.mode === "groups" && Object.keys(n.actionGroupAssignments?.[e.id] ?? {}).length > 0)), p = q(() => {
			let e = (n.response?.rows ?? []).map((e, t) => ({
				row: e,
				sourceIndex: t
			})), t = f.value;
			if (!t) return e;
			let r = new Map(t.selection.palette.slice(0, t.selection.maxGroups).map((e, t) => [e.id, t]));
			return e.sort((e, t) => {
				let n = A(e.row), i = A(t.row);
				return (n === void 0 ? 2 ** 53 - 1 : r.get(n) ?? 2 ** 53 - 1) - (i === void 0 ? 2 ** 53 - 1 : r.get(i) ?? 2 ** 53 - 1) || e.sourceIndex - t.sourceIndex;
			});
		}), m = q(() => {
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
		}), h = $h(), g = (e, t) => h.value(e, t), _ = q(() => n.activeView === "aggregate" ? g("results.aggregate") : n.activeView === "graph" ? g("results.graph") : g("results.detail")), v = q(() => n.response ? g("results.rendered", { count: n.response.rows.length }) : g("results.noQuery")), y = q(() => n.response ? Eg(n.response, {
			groupBy: n.groupBy ?? [],
			seriesGroup: n.seriesGroup,
			columnLabel: C,
			formatValue: (e, t) => e == null ? "[NULL]" : be(e, t)
		}) : {
			points: [],
			series: [],
			drilldowns: /* @__PURE__ */ new Map()
		}), b = q(() => {
			let e = y.value.seriesGroup;
			return i.value.filter((t) => (n.groupBy ?? []).includes(t.id) && t.id !== e).map(C).join(" and ");
		}), x = q(() => !!n.response && !n.loading && ((n.response?.rows.length ?? 0) > 0 || n.exactScalars === !0) && (n.activeView !== "graph" || n.showGraphTable === !0)), S = q(() => Math.max(0, ...n.response?.rowMeta?.map((e) => e.rollupLevel ?? 0) ?? []));
		function C(e) {
			return n.columnConfigs?.[e.id]?.alias || e.label;
		}
		function w(e, t) {
			return n.response?.rowMeta?.[e]?.drilldowns?.find((e) => e.columnId === t);
		}
		function ee(e, t, r) {
			let a = n.response?.rowMeta?.[t], o = i.value.findIndex((e) => e.id === r.id);
			return a?.rollupKind === "total" && o === 0 ? "Total" : a?.rollupLevel !== void 0 && o >= a.rollupLevel && o < S.value ? "" : te(e[r.id], r, o >= 0 && o < S.value);
		}
		function te(e, t, r) {
			return n.activeView === "detail" || e != null ? be(e, t) : r ? "[NULL]" : "—";
		}
		function T(e, t) {
			return e == null ? "[NULL]" : be(e, t);
		}
		function ne(e) {
			let t = n.response?.rowMeta?.[e]?.rollupKind;
			return t ? `selecto-rollup-row selecto-rollup-row--${t}` : void 0;
		}
		let re = q(() => a.value.length + o.value.length + i.value.length);
		function ie(e, t) {
			let r = n.recordIdField ? e[n.recordIdField] : void 0;
			return String(r ?? t + 1);
		}
		function E(e) {
			return !n.tombstones?.has(e) && n.rowClickEnabled === !0 && n.activeView === "detail" && !n.response?.rowMeta?.[e]?.rollupKind;
		}
		function ae(e) {
			E(e) && r("rowclick", e);
		}
		function D(e, t) {
			let n = e[t.selection.targetField];
			return typeof n == "string" || typeof n == "number" ? n : null;
		}
		function O(e, t) {
			return (n.actionSelections?.[e] ?? []).some((e) => le(e) === le(t));
		}
		function k(e, t, n) {
			r("toggleaction", e.id, t, n.target.checked);
		}
		function oe(e, t) {
			return n.actionGroupAssignments?.[e]?.[le(t)];
		}
		function A(e) {
			let t = f.value;
			if (!t) return;
			let n = D(e, t);
			return n === null ? void 0 : oe(t.id, n);
		}
		function se(e, t) {
			let r = oe(e.id, t);
			if (r) return e.selection.palette.filter((e) => e.id === r);
			let i = new Set(Object.values(n.actionGroupAssignments?.[e.id] ?? {})), a = e.selection.palette.slice(0, e.selection.maxGroups), o = a.find((e) => !i.has(e.id));
			return a.filter((e) => i.has(e.id) || e.id === o?.id);
		}
		function ce(e, t, n) {
			r("assignaction", e.id, t, oe(e.id, t) === n ? null : n);
		}
		function le(e) {
			return `${typeof e}:${String(e)}`;
		}
		function ue(e, t) {
			let n = e[t.id];
			return Array.isArray(n) ? n.filter((e) => typeof e == "object" && !!e) : [];
		}
		function de(e) {
			return e.nestedFields?.filter((e) => !e.hidden) ?? [];
		}
		function pe(e) {
			return n.columnConfigs?.[e.id]?.alias || e.label;
		}
		function me(e, t) {
			return be(e[t.key], {
				id: t.id,
				label: t.label,
				type: t.type,
				encoding: t.encoding
			});
		}
		function he(e, t) {
			let n = t.link, r = n ? e[n.targetField] : void 0;
			if (!(!n || typeof r != "string" && typeof r != "number" || String(r).length === 0) && !(!n.urlTemplate.startsWith("/") || n.urlTemplate.startsWith("//") || !n.urlTemplate.includes("{{id}}"))) return n.urlTemplate.replaceAll("{{id}}", encodeURIComponent(String(r)));
		}
		function ge(e, t) {
			return t.htmlFormat === "vin_last_six" && typeof e == "string" && /^[A-Za-z0-9]{17}$/u.test(e);
		}
		function _e(e, t, n) {
			let r = uh(n);
			return r ? r({
				value: e[n.id],
				row: e,
				rowIndex: t,
				column: n,
				formatted: ee(e, t, n)
			}) : null;
		}
		function ve(e) {
			return typeof e == "string" ? e.slice(0, 11) : "";
		}
		function ye(e) {
			return typeof e == "string" ? e.slice(11) : "";
		}
		function be(e, t) {
			if (n.exactScalars) return e === null ? "NULL" : e === void 0 ? "" : String(e);
			if (e == null) return "";
			if (t.encoding === "decimal-string") return String(e);
			let r = n.columnConfigs?.[t.id]?.format ?? t.format, i = wl(e, t.type, r);
			if (i !== void 0) return i;
			if (r === "yes_no" && typeof e == "boolean") return e ? "Yes" : "No";
			if (r === "plain" && typeof e != "object") return String(e);
			if (xe(t.type) || r === "number" || r === "percent") {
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
				let t = Se(e, r.startsWith("time"));
				if (t) return Ce(t, r);
			}
			return typeof e == "object" ? JSON.stringify(e) : String(e);
		}
		function xe(e) {
			return e === "integer" || e === "decimal" || e === "float";
		}
		function Se(e, t) {
			if (e instanceof Date && !Number.isNaN(e.getTime())) return e;
			if (typeof e != "string" && typeof e != "number") return null;
			if (typeof e == "string" && /^\d{4}-\d{2}-\d{2}$/.test(e)) {
				let [t, n, r] = e.split("-").map(Number), i = new Date(t, n - 1, r);
				return Number.isNaN(i.getTime()) ? null : i;
			}
			let n = t && typeof e == "string" ? `1970-01-01T${e}` : e, r = new Date(n);
			return Number.isNaN(r.getTime()) ? null : r;
		}
		function Ce(e, t) {
			return t === "date_short" ? new Intl.DateTimeFormat(void 0, { dateStyle: "short" }).format(e) : t === "date_medium" ? new Intl.DateTimeFormat(void 0, { dateStyle: "medium" }).format(e) : t === "date_long" ? new Intl.DateTimeFormat(void 0, { dateStyle: "long" }).format(e) : t === "datetime_short" ? new Intl.DateTimeFormat(void 0, {
				dateStyle: "short",
				timeStyle: "short"
			}).format(e) : t === "datetime_medium" ? new Intl.DateTimeFormat(void 0, {
				dateStyle: "medium",
				timeStyle: "short"
			}).format(e) : t === "time_short" ? new Intl.DateTimeFormat(void 0, { timeStyle: "short" }).format(e) : t === "time_medium" ? new Intl.DateTimeFormat(void 0, { timeStyle: "medium" }).format(e) : String(e);
		}
		return (t, n) => (B(), V("section", k_, [
			U("div", A_, [U("div", null, [U("h2", null, M(_.value), 1), U("p", null, M(v.value), 1)]), e.response?.page?.totalRows === void 0 ? K("", !0) : (B(), V("span", j_, M(e.response.page.totalRows) + " rows", 1))]),
			e.loading ? (B(), V("div", M_, M(g("explorer.runningQuery")), 1)) : e.response ? e.nestedDetailResponse ? (B(), H(O_, {
				key: 2,
				response: e.nestedDetailResponse
			}, null, 8, ["response"])) : e.activeView === "graph" ? (B(), H(y_, {
				key: 3,
				model: y.value,
				"chart-type": e.chartType,
				"axis-label": b.value,
				onDrilldown: n[0] ||= (e) => r("drilldown", e)
			}, null, 8, [
				"model",
				"chart-type",
				"axis-label"
			])) : e.response.rows.length === 0 ? (B(), V("div", P_, M(g("results.noRows")), 1)) : K("", !0) : (B(), V("div", N_, M(g("results.configure")), 1)),
			x.value && !e.nestedDetailResponse ? (B(), V("div", {
				key: 5,
				class: j(["selecto-table-wrap", { "selecto-graph-table": e.activeView === "graph" }])
			}, [U("table", F_, [U("thead", null, [U("tr", null, [
				(B(!0), V(z, null, R(a.value, (e) => (B(), V("th", {
					key: `action-${e.id}`,
					class: "selecto-action-column"
				}, [e.selection.mode === "multiple" ? (B(), V("label", I_, [U("input", {
					type: "checkbox",
					checked: u(e) === "all",
					".indeterminate": u(e) === "some",
					disabled: l(e).length === 0,
					"aria-label": `${e.label}: select all rows on this page`,
					onChange: (t) => r("selectpage", e.id, l(e), t.target.checked)
				}, null, 40, L_), U("span", null, M(e.label), 1)])) : (B(), V(z, { key: 1 }, [G(M(e.label), 1)], 64))]))), 128)),
				(B(!0), V(z, null, R(o.value, (e) => (B(), V("th", {
					key: `inline-${e.id}`,
					class: "selecto-action-column"
				}, M(e.label), 1))), 128)),
				(B(!0), V(z, null, R(i.value, (e) => (B(), V("th", {
					key: e.id,
					class: j({ "selecto-numeric": xe(e.type) })
				}, M(C(e)), 3))), 128))
			])]), U("tbody", null, [(B(!0), V(z, null, R(p.value, ({ row: t, sourceIndex: l }, u) => (B(), V(z, { key: `${l}:${A(t) ?? "unassigned"}` }, [e.tombstones?.get(l) === "unavailable" ? (B(), V("tr", R_, [U("td", { colspan: re.value }, [
				U("span", B_, "Record " + M(ie(t, l)), 1),
				U("span", V_, M(L(Cg)("unavailable")), 1),
				U("button", {
					class: "selecto-button selecto-button--small",
					type: "button",
					onClick: n[1] ||= (e) => r("refreshresults")
				}, M(g("results.refresh")), 1)
			], 8, z_)])) : (B(), V("tr", {
				key: 1,
				class: j([ne(l), {
					"selecto-row-retired": e.tombstones?.has(l),
					"selecto-row-clickable": E(l),
					"selecto-action-grouped-row": A(t) !== void 0
				}]),
				tabindex: E(l) ? 0 : void 0,
				"aria-label": E(l) ? `Open record ${l + 1} details` : void 0,
				onClick: (e) => ae(l),
				onKeydown: [as((e) => ae(l), ["enter"]), as(rs((e) => ae(l), ["prevent"]), ["space"])]
			}, [
				(B(!0), V(z, null, R(a.value, (e) => (B(), V("td", {
					key: `action-${e.id}`,
					class: "selecto-action-column",
					onClick: n[2] ||= rs(() => {}, ["stop"]),
					onKeydown: n[3] ||= rs(() => {}, ["stop"])
				}, [D(t, e) === null ? (B(), V("span", K_, "—")) : (B(), V(z, { key: 0 }, [e.selection.mode === "multiple" ? (B(), V("input", {
					key: 0,
					type: "checkbox",
					disabled: !c(e, t),
					title: s(e, t) ? "Not available for this row" : void 0,
					checked: O(e.id, D(t, e)),
					"aria-label": `${e.label}: select row ${l + 1}`,
					onChange: (n) => k(e, D(t, e), n)
				}, null, 40, U_)) : (B(), V("span", {
					key: 1,
					class: "selecto-action-marker-choices",
					"aria-label": `${e.label}: assign row ${l + 1} to a group`
				}, [(B(!0), V(z, null, R(se(e, D(t, e)), (n) => (B(), V("button", {
					key: n.id,
					class: j(["selecto-action-marker", { "selecto-action-marker--filled": oe(e.id, D(t, e)) === n.id }]),
					style: fe({ "--selecto-marker-color": n.color }),
					type: "button",
					"aria-label": `${oe(e.id, D(t, e)) === n.id ? "Remove from" : "Assign to"} ${n.label}`,
					"aria-pressed": oe(e.id, D(t, e)) === n.id,
					onClick: (r) => ce(e, D(t, e), n.id)
				}, M(n.symbol), 15, G_))), 128))], 8, W_))], 64))], 32))), 128)),
				(B(!0), V(z, null, R(o.value, (i) => (B(), V("td", {
					key: `inline-${i.id}`,
					class: "selecto-action-column",
					onClick: n[4] ||= rs(() => {}, ["stop"]),
					onKeydown: n[5] ||= rs(() => {}, ["stop"])
				}, [D(t, i) === null ? K("", !0) : (B(), V("button", {
					key: 0,
					class: "selecto-button selecto-button--small",
					type: "button",
					disabled: s(i, t) || e.tombstones?.has(l),
					title: s(i, t) ? "Not available for this row" : void 0,
					"aria-label": `${i.label}: row ${l + 1}`,
					onClick: (e) => r("rowaction", i, D(t, i), l)
				}, M(i.label), 9, q_))], 32))), 128)),
				(B(!0), V(z, null, R(i.value, (e) => (B(), V("td", {
					key: e.id,
					class: j({ "selecto-numeric": xe(e.type) })
				}, [e.type === "nested" ? (B(), V("div", J_, [de(e).length > 0 ? (B(), V("table", {
					key: 0,
					class: "selecto-nested-table",
					"aria-label": `${C(e)} related rows`,
					style: fe({ minWidth: `${Math.max(de(e).length * 120, 300)}px` })
				}, [
					U("colgroup", null, [(B(!0), V(z, null, R(de(e), (t) => (B(), V("col", {
						key: t.id,
						style: fe({ width: `${100 / Math.max(de(e).length, 1)}%` })
					}, null, 4))), 128))]),
					u === 0 ? (B(), V("thead", X_, [U("tr", null, [(B(!0), V(z, null, R(de(e), (e) => (B(), V("th", {
						key: e.id,
						class: j({ "selecto-numeric": xe(e.type) })
					}, M(pe(e)), 3))), 128))])])) : K("", !0),
					U("tbody", null, [(B(!0), V(z, null, R(ue(t, e), (t, n) => (B(), V("tr", { key: n }, [(B(!0), V(z, null, R(de(e), (e) => (B(), V("td", {
						key: e.id,
						class: j({ "selecto-numeric": xe(e.type) })
					}, [he(t, e) ? (B(), V("a", {
						key: 0,
						class: "selecto-object-link",
						href: he(t, e),
						target: e.link?.target,
						rel: e.link?.target === "_blank" ? "noopener" : void 0,
						onClick: rs((n) => d(n, he(t, e), e), ["stop"])
					}, [ge(t[e.key], e) ? (B(), V(z, { key: 0 }, [G(M(ve(t[e.key])), 1), U("strong", Q_, M(ye(t[e.key])), 1)], 64)) : (B(), V(z, { key: 1 }, [G(M(me(t, e)), 1)], 64))], 8, Z_)) : ge(t[e.key], e) ? (B(), V(z, { key: 1 }, [G(M(ve(t[e.key])), 1), U("strong", $_, M(ye(t[e.key])), 1)], 64)) : (B(), V(z, { key: 2 }, [G(M(me(t, e)), 1)], 64))], 2))), 128))]))), 128)), ue(t, e).length === 0 ? (B(), V("tr", ev, [U("td", {
						class: "selecto-nested-empty",
						colspan: Math.max(de(e).length, 1)
					}, "No data", 8, tv)])) : K("", !0)])
				], 12, Y_)) : (B(), V("span", nv, "No data"))])) : (B(), V(z, { key: 1 }, [w(l, e.id) ? (B(), V("button", {
					key: 0,
					class: "selecto-drilldown-link",
					type: "button",
					"aria-label": `Drill down to Detail for ${T(t[e.id], e)}`,
					onClick: rs((t) => r("drilldown", w(l, e.id)), ["stop"])
				}, M(T(t[e.id], e)), 9, rv)) : he(t, e) ? (B(), V("a", {
					key: 1,
					class: "selecto-object-link",
					href: he(t, e),
					target: e.link?.target,
					rel: e.link?.target === "_blank" ? "noopener" : void 0,
					onClick: rs((n) => d(n, he(t, e), e), ["stop"])
				}, [ge(t[e.id], e) ? (B(), V(z, { key: 0 }, [G(M(ve(t[e.id])), 1), U("strong", av, M(ye(t[e.id])), 1)], 64)) : (B(), V(z, { key: 1 }, [G(M(ee(t, l, e)), 1)], 64))], 8, iv)) : L(uh)(e) ? (B(), H(nh, {
					key: 2,
					render: () => _e(t, l, e)
				}, null, 8, ["render"])) : ge(t[e.id], e) ? (B(), V(z, { key: 3 }, [G(M(ve(t[e.id])), 1), U("strong", ov, M(ye(t[e.id])), 1)], 64)) : (B(), V(z, { key: 4 }, [G(M(ee(t, l, e)), 1)], 64))], 64))], 2))), 128))
			], 42, H_)), e.tombstones?.get(l) === "filtered_out" ? (B(), V("tr", sv, [U("td", { colspan: re.value }, [U("span", lv, M(L(Cg)("filtered_out")), 1), U("button", {
				class: "selecto-button selecto-button--small",
				type: "button",
				onClick: n[6] ||= (e) => r("refreshresults")
			}, M(g("results.refresh")), 1)], 8, cv)])) : K("", !0)], 64))), 128))])])], 2)) : K("", !0),
			e.response?.debug && (e.response.debug.sql || e.response.debug.countSql) ? (B(), V("details", uv, [
				n[8] ||= U("summary", null, "SQL and timing", -1),
				U("div", dv, [(B(!0), V(z, null, R(L(pg)(e.response), ([e, t]) => (B(), V("article", {
					key: e,
					class: "selecto-debug-stat"
				}, [U("span", null, M(e), 1), U("strong", null, M(t), 1)]))), 128))]),
				(B(!0), V(z, null, R(m.value, (e) => (B(), V(z, { key: e.title }, [
					U("h3", null, M(e.title), 1),
					W(lg, { sql: e.sql }, null, 8, ["sql"]),
					U("div", fv, [n[7] ||= U("h4", null, "Bound parameters", -1), e.params.length > 0 ? (B(), V("ol", pv, [(B(!0), V(z, null, R(e.params, (e, t) => (B(), V("li", { key: t }, [U("span", null, "$" + M(t + 1), 1), U("code", null, M(L(ug)(e)), 1)]))), 128))])) : (B(), V("p", mv, "No bound parameters."))])
				], 64))), 128))
			])) : K("", !0)
		]));
	}
}), gv = ["aria-labelledby", "data-selecto-color-scheme"], _v = { class: "selecto-dashboard-header" }, vv = { class: "selecto-eyebrow" }, yv = ["id"], bv = {
	key: 0,
	role: "status"
}, xv = {
	key: 1,
	class: "selecto-alert selecto-dashboard-alert",
	role: "alert"
}, Sv = {
	key: 2,
	class: "selecto-note",
	role: "status",
	"aria-live": "polite"
}, Cv = ["aria-labelledby"], wv = { class: "selecto-dashboard-filters__heading" }, Tv = ["id"], Ev = { class: "selecto-dashboard-filters__grid" }, Dv = ["data-selecto-dashboard-filter"], Ov = { class: "selecto-dashboard-filter__summary" }, kv = { class: "selecto-dashboard-filter__value" }, Av = {
	key: 1,
	class: "selecto-note selecto-dashboard-empty"
}, jv = {
	key: 2,
	class: "selecto-dashboard-tiles"
}, Mv = [
	"aria-labelledby",
	"aria-busy",
	"data-selecto-dashboard-tile"
], Nv = { class: "selecto-dashboard-tile__header" }, Pv = ["id"], Fv = { class: "selecto-dashboard-tile__meta" }, Iv = {
	key: 0,
	class: "selecto-dashboard-tile__folder"
}, Lv = ["title"], Rv = { class: "selecto-dashboard-badge__scope" }, zv = { class: "selecto-dashboard-tile__kind" }, Bv = { class: "selecto-dashboard-tile__body" }, Vv = {
	class: "selecto-dashboard-tile__status",
	role: "status",
	"aria-live": "polite"
}, Hv = {
	key: 0,
	class: "selecto-alert selecto-dashboard-tile__error",
	role: "alert"
}, Uv = {
	key: 1,
	class: "selecto-empty selecto-dashboard-tile__empty"
}, Wv = { class: "selecto-dashboard-tile__footer" }, Gv = ["href", "aria-label"], Kv = /* @__PURE__ */ sr({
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
		let t = e, n = `selecto-dashboard-${cr() ?? "0"}`, r = q(() => (ys(t.theme), vs(t.theme)));
		ms(r);
		let i = /* @__PURE__ */ I(null), a = /* @__PURE__ */ I([]), o = /* @__PURE__ */ I(!0), s = /* @__PURE__ */ I(null), c = /* @__PURE__ */ I({}), l = /* @__PURE__ */ I({}), u = /* @__PURE__ */ I([]), d = /* @__PURE__ */ I({}), f = /* @__PURE__ */ new Map(), p = 0, m = q(() => i.value ? bm(i.value, a.value) : []);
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
				n && (e[t] = Sm(n));
			}), d.value = e, C();
		}
		function v() {
			d.value = {}, h(), C();
		}
		function y(e) {
			let t = i.value?.fields.find((t) => t.id === e.field), n = d.value[e.field];
			return n ? fm(t, n) : e.summary;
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
				let i = Cm(r, d.value, {
					rowLimit: t.rowLimit,
					graphLimit: t.graphLimit,
					presentation: x()
				}), a = r.domainId === e.id ? yp(e, i) : [{ message: `This view belongs to domain '${r.domainId}'.` }];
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
			let { presentation: n, ...r } = c.value[e.id]?.request ?? Cm(e, d.value, {
				rowLimit: t.rowLimit,
				graphLimit: t.graphLimit
			}), i = {
				...zl(r),
				page: {
					number: 1,
					size: e.view === "graph" ? t.graphLimit : 30
				}
			};
			if (t.explorerHref) return t.explorerHref(i, e);
			let a = globalThis.location === void 0 ? "" : globalThis.location.pathname, o = Ul(i);
			return o.set(Rl, e.id), `${a}?${o.toString()}`;
		}
		async function E() {
			if (!t.adapter.listSavedViews) {
				o.value = !1;
				return;
			}
			let e = ++p;
			S(), o.value = !0, s.value = null, c.value = {}, d.value = {};
			try {
				let [n, r] = await Promise.all([t.adapter.getDomain(t.domainId), t.adapter.listSavedViews ? t.adapter.listSavedViews(t.domainId) : Promise.resolve([])]);
				if (e !== p) return;
				i.value = n, a.value = Om(r.filter((e) => e.domainId === t.domainId), t.savedViewIds), h(), o.value = !1, C();
			} catch (t) {
				if (e !== p) return;
				s.value = te(t), o.value = !1;
			}
		}
		return Vn(() => [
			t.adapter,
			t.domainId,
			t.savedViewIds?.join("\0")
		], () => void E()), Dr(() => void E()), Ar(S), (t, u) => (B(), V("section", {
			class: "selecto-dashboard selecto-theme-scope",
			"aria-labelledby": `${n}-title`,
			style: fe(r.value.style),
			"data-selecto-color-scheme": r.value.scheme
		}, [U("header", _v, [U("p", vv, M(i.value?.name ?? "Loading domain"), 1), U("h1", { id: `${n}-title` }, M(e.title), 9, yv)]), e.adapter.listSavedViews ? s.value ? (B(), V("p", xv, M(s.value), 1)) : o.value ? (B(), V("p", Sv, "Loading saved views…")) : i.value ? (B(), V(z, { key: 3 }, [m.value.length > 0 ? (B(), V("form", {
			key: 0,
			class: "selecto-dashboard-filters",
			role: "region",
			"aria-labelledby": `${n}-filters`,
			onSubmit: rs(_, ["prevent"])
		}, [U("div", wv, [U("div", null, [u[0] ||= U("small", null, "Dashboard", -1), U("h2", { id: `${n}-filters` }, "Shared filters", 8, Tv)]), U("div", { class: "selecto-dashboard-filters__actions" }, [u[1] ||= U("button", {
			class: "selecto-button selecto-button--primary",
			type: "submit"
		}, "Apply to all views", -1), U("button", {
			class: "selecto-button",
			type: "button",
			onClick: v
		}, "Reset")])]), U("div", Ev, [(B(!0), V(z, null, R(m.value, (e) => (B(), V("div", {
			key: e.field,
			class: "selecto-dashboard-filter",
			"data-selecto-dashboard-filter": e.field
		}, [W(qh, {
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
		]), U("p", Ov, [U("span", kv, M(y(e)), 1), U("small", null, M(b(e)), 1)])], 8, Dv))), 128))])], 40, Cv)) : K("", !0), a.value.length === 0 ? (B(), V("p", Av, "No saved views to show.")) : (B(), V("div", jv, [(B(!0), V(z, null, R(a.value, (e, t) => (B(), V("article", {
			key: e.id,
			class: "selecto-dashboard-tile",
			"aria-labelledby": `${n}-tile-${t}`,
			"aria-busy": c.value[e.id]?.loading === !0,
			"data-selecto-dashboard-tile": e.id
		}, [
			U("header", Nv, [U("h2", { id: `${n}-tile-${t}` }, M(e.name), 9, Pv), U("div", Fv, [
				e.folder ? (B(), V("span", Iv, M(e.folder), 1)) : K("", !0),
				L(Em)(e) ? (B(), V("span", {
					key: 1,
					class: "selecto-dashboard-badge",
					title: `${L(Dm)(e)}${e.readonly ? ", read-only" : ""}`
				}, [u[2] ||= G("Shared", -1), U("span", Rv, " · " + M(L(Dm)(e)), 1)], 8, Lv)) : K("", !0),
				U("span", zv, M(re(e.view)), 1)
			])]),
			U("div", Bv, [U("p", Vv, [c.value[e.id]?.loading ? (B(), V(z, { key: 0 }, [G("Loading…")], 64)) : c.value[e.id]?.response?.page?.totalRows === void 0 ? K("", !0) : (B(), V(z, { key: 1 }, [G(M(ne(c.value[e.id].response.page.totalRows)), 1)], 64))]), c.value[e.id]?.errors ? (B(), V("div", Hv, [U("ul", null, [(B(!0), V(z, null, R(c.value[e.id].errors, (e, t) => (B(), V("li", { key: t }, M(e), 1))), 128))])])) : c.value[e.id]?.response && e.view !== "graph" && c.value[e.id].response.rows.length === 0 ? (B(), V("p", Uv, "No rows match.")) : c.value[e.id]?.response ? (B(), H(hv, {
				key: 2,
				class: "selecto-dashboard-result",
				response: T(e, c.value[e.id].response),
				"active-view": e.view,
				"chart-type": c.value[e.id].request.state.graph?.chartType ?? "bar",
				"column-configs": L(wm)(c.value[e.id].request),
				loading: !1,
				"group-by": c.value[e.id].request.state.groupBy,
				"series-group": c.value[e.id].request.state.graph?.seriesGroup,
				"show-graph-table": !1
			}, null, 8, [
				"response",
				"active-view",
				"chart-type",
				"column-configs",
				"group-by",
				"series-group"
			])) : K("", !0)]),
			U("footer", Wv, [U("a", {
				class: "selecto-dashboard-tile__link",
				href: ie(e),
				"aria-label": `Open ${e.name} in Explorer`
			}, "Open in Explorer", 8, Gv)])
		], 8, Mv))), 128))]))], 64)) : K("", !0) : (B(), V("p", bv, "Saved views are unavailable for this host."))], 12, gv));
	}
}), qv = 0;
function Jv(e, t, n) {
	return qv += 1, {
		selecto: !0,
		selectoKey: `selecto-${Date.now().toString(36)}-${qv}`,
		snapshot: $v(e),
		executed: t,
		...n ? { savedView: {
			id: n.id,
			name: n.name
		} } : {}
	};
}
function Yv(e) {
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
function Xv(e, t) {
	return {
		...e && typeof e == "object" ? { ...e } : {},
		...t
	};
}
function Zv(e, t) {
	return e.domainId === t.domainId && e.view === t.view && ey(e.state) === ey(t.state) && ey(e.filters) === ey(t.filters);
}
var Qv = class {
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
function $v(e) {
	return JSON.parse(JSON.stringify(e));
}
function ey(e) {
	return JSON.stringify(ty(e));
}
function ty(e) {
	return Array.isArray(e) ? e.map(ty) : e && typeof e == "object" ? Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0).sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => [e, ty(t)])) : e;
}
//#endregion
//#region src/lib/graphMeasures.ts
function ny(e, t, n) {
	return n ? n.map((t) => t === null ? {} : e[t] ?? {}) : Array.from({ length: t }, (t, n) => e[n] ?? {});
}
function ry(e) {
	let t = e.map(iy), n = t.length;
	for (; n > 0 && Object.keys(t[n - 1]).length === 0;) --n;
	return t.slice(0, n);
}
function iy(e) {
	let t = {};
	return e.seriesId && (t.seriesId = e.seriesId), e.chartType && e.chartType !== "auto" && (t.chartType = e.chartType), e.axis && e.axis !== "auto" && (t.axis = e.axis), e.stack && (t.stack = e.stack), e.color && (t.color = e.color.toLowerCase()), e.transform?.type && (t.transform = { ...e.transform }), t;
}
var ay = [
	"percent_of_total",
	"percent_change",
	"index_to_first",
	"cumulative",
	"moving_average"
];
function oy(e, t, n) {
	return (t?.graphTransforms?.[e.function] ?? []).filter((e) => ay.includes(e)).map((e) => n.find((t) => t.id === e) ?? {
		id: e,
		label: e.replaceAll("_", " "),
		result: "preserve",
		requiresOrderedAxis: !1,
		parameters: {}
	});
}
function sy(e) {
	return {
		type: e.id,
		...e.parameters.window || e.id === "moving_average" ? { window: 3 } : {}
	};
}
//#endregion
//#region src/composables/useSelectoExplorer.ts
function cy(e) {
	let t = /* @__PURE__ */ I([]), n = /* @__PURE__ */ I(null), r = /* @__PURE__ */ I("detail"), i = /* @__PURE__ */ I({
		selected: [],
		preventDenormalization: !0,
		rowClickAction: "__default_modal__",
		fieldConfigs: {},
		orderBy: [],
		groupBy: [],
		groupConfigs: {},
		rollup: !0,
		aggregates: []
	}), a = /* @__PURE__ */ I(kl()), o = /* @__PURE__ */ I({
		number: 1,
		size: e.pageSize ?? 30
	}), s = /* @__PURE__ */ I({
		locale: Intl.DateTimeFormat().resolvedOptions().locale,
		timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
	}), c = /* @__PURE__ */ I(), l = /* @__PURE__ */ I(null), u = /* @__PURE__ */ I(!1), d = /* @__PURE__ */ I(!1), f = /* @__PURE__ */ I(null), p = /* @__PURE__ */ I([]), m = /* @__PURE__ */ I(null), h = /* @__PURE__ */ I([]), g = /* @__PURE__ */ I(!1), _ = 0, v = 0, y = null, b = null, x = !1, S = q(() => n.value?.fields ?? []), C = q(() => n.value?.views.find((e) => e.id === r.value)), w = q(() => u.value || d.value), ee = q(() => o.value.number > 1), te = q(() => {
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
			n === _ && (je(o, i), await Se());
		} catch (e) {
			n === _ && (f.value = Re(e));
		} finally {
			n === _ && (u.value = !1);
		}
	}
	async function ne(t) {
		let n = ++_;
		Le(), u.value = !0, f.value = null;
		try {
			let r = await e.adapter.getDomain(t);
			n === _ && (je(r), await Se());
		} catch (e) {
			n === _ && (f.value = Re(e));
		} finally {
			n === _ && (u.value = !1);
		}
	}
	function re(e) {
		r.value = e, e !== "aggregate" && (i.value = {
			...i.value,
			aggregateGrid: !1
		}), Fe(), l.value = null;
	}
	function ie(e) {
		let { columns: t, ...n } = i.value;
		i.value = {
			...n,
			selected: e,
			fieldConfigs: Ie(i.value.fieldConfigs, e)
		}, Fe();
	}
	function E(e) {
		let { columns: t, ...n } = i.value;
		i.value = {
			...n,
			...Gp(e, i.value.fieldConfigs)
		}, Fe();
	}
	function ae(e) {
		let { columns: t, ...n } = i.value;
		i.value = {
			...n,
			fieldConfigs: Ie(e, i.value.selected)
		}, l.value = null;
	}
	function D(e) {
		i.value = {
			...i.value,
			preventDenormalization: e
		}, Fe(), l.value = null;
	}
	function O(e) {
		i.value = {
			...i.value,
			rowClickAction: e
		}, l.value = null;
	}
	function k(e) {
		let t = i.value.graph, n = t?.seriesGroup !== void 0 && e.includes(t.seriesGroup);
		i.value = {
			...i.value,
			...t?.seriesGroup !== void 0 && !n ? { graph: ye(t) } : {},
			groupBy: e,
			aggregateGrid: e.length === 2 && i.value.aggregateGrid === !0,
			groupConfigs: Ie(i.value.groupConfigs, e)
		}, Fe();
	}
	function oe(e) {
		i.value = {
			...i.value,
			groupConfigs: Ie(e, i.value.groupBy)
		}, l.value = null;
	}
	function A(e) {
		let { aggregateGridColorize: t, ...n } = i.value;
		i.value = {
			...e ? i.value : n,
			aggregateGrid: e,
			rollup: !e && i.value.rollup
		}, l.value = null, Fe();
	}
	function se(e) {
		let { aggregateGridColorize: t, ...n } = i.value;
		i.value = e && i.value.aggregateGrid ? {
			...n,
			aggregateGridColorize: !0
		} : n;
	}
	function ce(e) {
		let { aggregateGridColorScale: t, ...n } = i.value;
		i.value = e === "log" ? {
			...n,
			aggregateGridColorScale: "log"
		} : n;
	}
	function le(e) {
		i.value = {
			...i.value,
			rollup: e,
			aggregateGrid: !e && i.value.aggregateGrid
		}, Fe();
	}
	function ue(e, t) {
		let n = i.value.graph, r = n?.measures ? ry(ny(n.measures, e.length, t)) : void 0, { measures: a, ...o } = n ?? {};
		i.value = {
			...i.value,
			...n ? { graph: r && r.length > 0 ? {
				...o,
				measures: r
			} : o } : {},
			aggregates: e,
			aggregateGrid: e.length === 1 && i.value.aggregateGrid === !0
		}, Fe();
	}
	function de(e) {
		a.value = e, Fe();
	}
	function fe(e) {
		i.value = {
			...i.value,
			orderBy: e
		}, Fe();
	}
	async function pe(t, r) {
		let a = { ...i.value.queryOptions ?? {} }, o = n.value?.queryOptions?.find((e) => e.name === t);
		o && r === o.default ? delete a[t] : a[t] = r;
		let { queryOptions: s, ...c } = i.value;
		if (i.value = Object.keys(a).length > 0 ? {
			...c,
			queryOptions: a
		} : c, Fe(), l.value = null, n.value) try {
			let t = await e.adapter.getDomain(n.value.id, { queryOptions: a });
			n.value = t;
		} catch {}
	}
	function me(e, t = !1) {
		let a = n.value?.queryLibrary?.views.find((t) => t.id === e.view), { columns: o, ...s } = i.value;
		i.value = {
			...t && a ? s : i.value,
			...t && a ? {
				selected: a.preset.selected,
				fieldConfigs: Ie(i.value.fieldConfigs, a.preset.selected),
				orderBy: a.preset.orderBy
			} : {},
			queryLibrary: e
		}, t && a && (r.value = "detail"), Fe(), l.value = null;
	}
	function he(e) {
		i.value = {
			...i.value,
			graph: {
				...i.value.graph,
				chartType: e
			}
		}, l.value = null;
	}
	function ge(e) {
		let t = i.value.graph ?? {};
		i.value = {
			...i.value,
			graph: e && i.value.groupBy.includes(e) ? {
				...ye(t),
				seriesGroup: e
			} : ye(t)
		};
	}
	function j(e) {
		let { showTable: t, ...n } = i.value.graph ?? {};
		i.value = {
			...i.value,
			graph: e ? {
				...n,
				showTable: e
			} : n
		};
	}
	function _e(e, t) {
		let n = { ...i.value.graph ?? {} };
		t == null || t === !1 || t === "" || e === "valueScale" && t === "linear" || e === "xScale" && t === "linear" ? delete n[e] : n[e] = t, i.value = {
			...i.value,
			graph: n
		}, l.value = null;
	}
	function ve(e) {
		let { measures: t, ...n } = i.value.graph ?? {}, r = ry(e);
		i.value = {
			...i.value,
			graph: r.length > 0 ? {
				...n,
				measures: r
			} : n
		}, l.value = null;
	}
	function ye(e) {
		let { series: t, seriesGroup: n, ...r } = e;
		return r;
	}
	function be(e) {
		o.value = {
			...o.value,
			number: Math.max(1, Math.trunc(e))
		};
	}
	function xe(e) {
		o.value = {
			number: 1,
			size: Math.min(500, Math.max(1, Math.trunc(e)))
		};
	}
	async function Se() {
		let t = n.value;
		if (m.value = null, Ce(t), !t?.capabilities.includes("saved_views") || !e.adapter.listSavedViews) {
			p.value = [];
			return;
		}
		g.value = !0;
		try {
			p.value = Pe(await e.adapter.listSavedViews(t.id));
		} catch (e) {
			m.value = Re(e);
		} finally {
			g.value = !1;
		}
	}
	async function Ce(t) {
		if (h.value = [], !(!t?.protocolFeatures?.includes("saved_views_v2") || !e.adapter.listSavedViewTargets)) try {
			let r = await e.adapter.listSavedViewTargets(t.id);
			n.value?.id === t.id && (h.value = r);
		} catch {
			h.value = [];
		}
	}
	async function M(t, n = {}) {
		let r = ke();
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
		return p.value = Pe([...p.value.filter((e) => e.id !== i.id && (n.operation !== void 0 || e.name !== i.name)), i]), i;
	}
	async function we(t, r) {
		if (!n.value || !e.adapter.deleteSavedView) throw Error("Saved queries are not available.");
		m.value = null, await e.adapter.deleteSavedView(n.value.id, t, r), p.value = p.value.filter((e) => e.id !== t);
	}
	function Te(e) {
		if (!n.value || e.domainId !== n.value.id) throw Error("Saved query belongs to another domain.");
		let t = {
			schema: Tl.queryRequest,
			domainId: e.domainId,
			view: e.view,
			state: wu(e.state),
			filters: e.filters,
			page: {
				number: 1,
				size: o.value.size
			}
		};
		xp(n.value, t), r.value = e.view, i.value = t.state, a.value = e.filters, o.value = t.page, l.value = null;
	}
	async function N() {
		let t = ke();
		if (!t) return null;
		try {
			Ne(n.value, t), xp(n.value, t);
		} catch (e) {
			return Le(), f.value = Re(e), null;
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
			return a === v && !ze(e) && (f.value = Re(e)), null;
		} finally {
			a === v && (d.value = !1, y === i && (y = null));
		}
	}
	async function Ee(t) {
		if (Le(), f.value = null, n.value?.id === t.domainId) try {
			return F(n.value, t), !0;
		} catch (e) {
			return f.value = Re(e), !1;
		}
		let r = ++_;
		u.value = !0;
		try {
			let n = await e.adapter.getDomain(t.domainId);
			return r === _ && (je(n, t), await Se(), !0);
		} catch (e) {
			return r === _ && (f.value = Re(e)), !1;
		} finally {
			r === _ && (u.value = !1);
		}
	}
	function P(e) {
		Le(), l.value = e;
	}
	function Oe() {
		let e = ke();
		return e ? zl(e) : null;
	}
	function ke() {
		return n.value ? {
			schema: Tl.queryRequest,
			domainId: n.value.id,
			view: r.value,
			state: n.value.metadata?.canonical ? i.value : em(Ae(i.value), n.value.protocolFeatures?.includes("column_occurrences") === !0),
			filters: a.value,
			page: o.value,
			presentation: s.value,
			...c.value ? { publication: c.value } : {}
		} : null;
	}
	function Ae(e) {
		if (e.aggregateGrid) return e;
		let { aggregateGridColorize: t, aggregateGridColorScale: n, ...r } = e;
		return r;
	}
	function je(t, u) {
		n.value = t, r.value = t.views[0]?.id ?? "detail", i.value = Al(t), a.value = kl(), o.value = {
			number: 1,
			size: e.pageSize ?? 30
		}, l.value = null, p.value = [], m.value = null, c.value = Me(t);
		let d = (t.metadata?.canonical)?.supports?.timezones === "utc";
		s.value = {
			locale: Intl.DateTimeFormat().resolvedOptions().locale,
			timezone: d ? "UTC" : t.asOf?.defaultTimezone ?? Intl.DateTimeFormat().resolvedOptions().timeZone,
			...t.asOf?.defaultAsOf ? { asOf: t.asOf.defaultAsOf } : {}
		}, u && u.domainId === t.id && F(t, u);
	}
	function F(e, t) {
		let n = Bl(t);
		r.value = n.view, i.value = n.state, a.value = n.filters, o.value = n.page, c.value = n.publication ?? Me(e), n.presentation && (s.value = n.presentation), l.value = null, Ne(e, ke()), xp(e, n);
	}
	function Me(e) {
		if (!e.release) return;
		let t = e.metadata?.canonical;
		return {
			fingerprint: e.release.fingerprint,
			...t?.publication ? { publication: t.publication } : {}
		};
	}
	function Ne(e, t) {
		let n = Me(e);
		if (t.publication && n && (t.publication.fingerprint !== n.fingerprint || t.publication.publication !== void 0 && t.publication.publication !== n.publication)) throw Error("Unresolved saved state: the domain publication changed. Reload the domain before running this query.");
	}
	function Pe(e) {
		return [...e].sort((e, t) => (e.folder ?? "").localeCompare(t.folder ?? "", void 0, { sensitivity: "base" }) || e.name.localeCompare(t.name, void 0, { sensitivity: "base" }));
	}
	function Fe() {
		o.value.number !== 1 && (o.value = {
			...o.value,
			number: 1
		});
	}
	function Ie(e, t) {
		let n = new Set(t);
		return Object.fromEntries(Object.entries(e ?? {}).filter(([e]) => n.has(e)));
	}
	function Le() {
		y?.abort(), y = null, b?.abort(), b = null, v += 1, d.value = !1;
	}
	function Re(e) {
		return e instanceof Error ? e.message : String(e);
	}
	function ze(e) {
		return e instanceof Error && e.name === "AbortError";
	}
	let Be = e.adapter.subscribeInvalidations?.(() => {
		!l.value || x || (x = !0, queueMicrotask(() => {
			x = !1, N();
		}));
	});
	return De(() => {
		Le(), Be?.();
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
		setColumns: E,
		setFieldConfigs: ae,
		setPreventDenormalization: D,
		setRowClickAction: O,
		setGroupBy: k,
		setGroupConfigs: oe,
		setRollup: le,
		setAggregateGrid: A,
		setGridColorize: se,
		setGridColorScale: ce,
		setAggregates: ue,
		setFilters: de,
		setOrderBy: fe,
		setQueryOption: pe,
		setQueryLibrary: me,
		setChartType: he,
		setGraphSeries: ge,
		setGraphShowTable: j,
		setGraphOption: _e,
		setGraphMeasures: ve,
		setPage: be,
		setPageSize: xe,
		refreshSavedViews: Se,
		saveCurrentView: M,
		deleteSavedView: we,
		applySavedView: Te,
		presentation: s,
		setTimezone: (e) => {
			s.value = {
				...s.value,
				timezone: e
			}, Fe(), l.value = null;
		},
		setAsOf: (e) => {
			let t = e?.trim(), { asOf: n, ...r } = s.value;
			s.value = t ? {
				...r,
				asOf: t
			} : r, Fe(), l.value = null;
		},
		currentRequest: ke,
		currentSnapshot: Oe,
		restoreSnapshot: Ee,
		showResult: P,
		cancel: Le,
		execute: N
	};
}
//#endregion
//#region src/lib/apiConsole.ts
var ly = /^\/(?!\/)[A-Za-z0-9/_.-]+(?:\?[^#\s]*)?$/u;
function uy(e, t) {
	if (!e || !dy(e) || !t) return null;
	let { exportShape: n, ...r } = t;
	return `${e}#request=${encodeURIComponent(JSON.stringify(r))}`;
}
function dy(e) {
	if (!ly.test(e)) return !1;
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
function fy(e, t) {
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
var py = class extends Error {
	path;
	constructor(e, t) {
		super(`${e}: ${t}`), this.name = "SelectoWireError", this.path = e;
	}
};
function my(e) {
	let t = Q(e, "domain");
	if (wy(t.schema, Tl.domainDescriptor, "domain.schema"), t.schemaVersion !== 1) throw new py("domain.schemaVersion", "expected 1");
	$(t.id, "domain.id"), $(t.name, "domain.name"), Cy(t.source, "domain.source"), ky(t.capabilities, "domain.capabilities");
	let n = xy(t.fields, "domain.fields"), r = /* @__PURE__ */ new Set();
	n.forEach((e, t) => {
		let n = Q(e, `domain.fields.${t}`), i = $(n.id, `domain.fields.${t}.id`);
		if (r.has(i)) throw new py(`domain.fields.${t}.id`, `duplicate field '${i}'`);
		if (r.add(i), $(n.label, `domain.fields.${t}.label`), $(n.type, `domain.fields.${t}.type`), Ey(n.selectable, `domain.fields.${t}.selectable`), Ey(n.sortable, `domain.fields.${t}.sortable`), Ey(n.groupable, `domain.fields.${t}.groupable`), Ey(n.aggregatable, `domain.fields.${t}.aggregatable`), Ay(n.filterOperators, `domain.fields.${t}.filterOperators`), Ay(n.aggregateFunctions, `domain.fields.${t}.aggregateFunctions`), Ey(n.pickerHidden, `domain.fields.${t}.pickerHidden`), n.choices !== void 0 && xy(n.choices, `domain.fields.${t}.choices`).forEach((e, n) => {
			let r = `domain.fields.${t}.choices.${n}`, i = Q(e, r);
			if (typeof i.value != "string" && typeof i.value != "boolean" && !Py(i.value)) throw new py(`${r}.value`, "expected a string, boolean, or finite number");
			$(i.label, `${r}.label`);
		}), n.dimension !== void 0) {
			let e = `domain.fields.${t}.dimension`, r = Q(n.dimension, e);
			$(r.keyField, `${e}.keyField`), $(r.displayField, `${e}.displayField`), Ty(r.label, `${e}.label`);
		}
		if (n.relationship !== void 0) {
			let e = `domain.fields.${t}.relationship`, r = Q(n.relationship, e), i = ky(r.path, `${e}.path`);
			if (i.length === 0 || i.some((e) => e.length === 0)) throw new py(`${e}.path`, "expected at least one non-empty relationship segment");
			if (Oy(r.cardinality, ["one", "many"], `${e}.cardinality`), $(r.collectionId, `${e}.collectionId`), $(r.collectionLabel, `${e}.collectionLabel`), $(r.targetSchema, `${e}.targetSchema`), $(r.field, `${e}.field`), r.cardinality === "many" && n.sortable !== !1) throw new py(`domain.fields.${t}.sortable`, "expected false for a to-many field that cannot order root detail rows");
		}
	});
	let i = xy(t.views, "domain.views"), a = /* @__PURE__ */ new Set();
	if (i.forEach((e, t) => {
		let n = Q(e, `domain.views.${t}`), r = $(n.id, `domain.views.${t}.id`);
		if (a.has(r)) throw new py(`domain.views.${t}.id`, `duplicate view '${r}'`);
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
			if (e.has(o)) throw new py(`${i}.id`, `duplicate aggregate preset '${o}'`);
			e.add(o), $(a.label, `${i}.label`);
			let s = $(a.field, `${i}.field`);
			if (!r.has(s)) throw new py(`${i}.field`, `unknown field '${s}'`);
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
			if (n.has(i)) throw new py(`domain.queryLibrary.segments.${t}.id`, `duplicate segment '${i}'`);
			n.add(i), $(r.label, `domain.queryLibrary.segments.${t}.label`), Ty(r.description, `domain.queryLibrary.segments.${t}.description`), xy(r.parameters, `domain.queryLibrary.segments.${t}.parameters`).forEach((e, n) => {
				let r = Q(e, `domain.queryLibrary.segments.${t}.parameters.${n}`);
				$(r.id, `domain.queryLibrary.segments.${t}.parameters.${n}.id`), $(r.label, `domain.queryLibrary.segments.${t}.parameters.${n}.label`), $(r.type, `domain.queryLibrary.segments.${t}.parameters.${n}.type`), Dy(r.required, `domain.queryLibrary.segments.${t}.parameters.${n}.required`);
			});
		});
		let i = /* @__PURE__ */ new Set();
		xy(e.views, "domain.queryLibrary.views").forEach((e, t) => {
			let a = Q(e, `domain.queryLibrary.views.${t}`), o = $(a.id, `domain.queryLibrary.views.${t}.id`);
			if (i.has(o)) throw new py(`domain.queryLibrary.views.${t}.id`, `duplicate query-library view '${o}'`);
			i.add(o), $(a.label, `domain.queryLibrary.views.${t}.label`), Ty(a.description, `domain.queryLibrary.views.${t}.description`), ky(a.segments, `domain.queryLibrary.views.${t}.segments`).forEach((e, r) => {
				if (!n.has(e)) throw new py(`domain.queryLibrary.views.${t}.segments.${r}`, `unknown segment '${e}'`);
			});
			let s = Q(a.preset, `domain.queryLibrary.views.${t}.preset`);
			ky(s.selected, `domain.queryLibrary.views.${t}.preset.selected`).forEach((e, n) => {
				if (!r.has(e)) throw new py(`domain.queryLibrary.views.${t}.preset.selected.${n}`, `unknown field '${e}'`);
			}), xy(s.orderBy, `domain.queryLibrary.views.${t}.preset.orderBy`).forEach((e, n) => {
				let i = Q(e, `domain.queryLibrary.views.${t}.preset.orderBy.${n}`), a = $(i.field, `domain.queryLibrary.views.${t}.preset.orderBy.${n}.field`);
				if (!r.has(a)) throw new py(`domain.queryLibrary.views.${t}.preset.orderBy.${n}.field`, `unknown field '${a}'`);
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
	wy(t.schema, Tl.queryResponse, "response.schema");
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
		if (e.length !== a.length) throw new py("response.rowMeta", "expected one metadata entry per result row");
		e.forEach((e, t) => {
			let n = Q(e, `response.rowMeta.${t}`);
			My(n.rollupLevel, `response.rowMeta.${t}.rollupLevel`), n.rollupKind !== void 0 && Oy(n.rollupKind, [
				"detail",
				"subtotal",
				"total"
			], `response.rowMeta.${t}.rollupKind`), n.drilldowns !== void 0 && xy(n.drilldowns, `response.rowMeta.${t}.drilldowns`).forEach((e, n) => {
				let i = `response.rowMeta.${t}.drilldowns.${n}`, a = Q(e, i), o = $(a.columnId, `${i}.columnId`);
				if (!r.has(o)) throw new py(`${i}.columnId`, `unknown result column '${o}'`);
				xy(a.constraints, `${i}.constraints`).forEach((e, t) => {
					let n = `${i}.constraints.${t}`, r = Q(e, n);
					if ($(r.field, `${n}.field`), Oy(r.operator, ["equals", "is_null"], `${n}.operator`), r.operator === "equals" && !("value" in r)) throw new py(`${n}.value`, "expected a value for equals");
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
				if (typeof e != "number" || !Number.isFinite(e)) throw new py(`response.chart.series.${t}.values.${n}`, "expected a finite number");
			});
		});
	}
}
function gy(e, t) {
	if (e.htmlFormat !== void 0 && Oy(e.htmlFormat, ["vin_last_six"], `${t}.htmlFormat`), e.link === void 0) return;
	let n = Q(e.link, `${t}.link`), r = $(n.urlTemplate, `${t}.link.urlTemplate`);
	if ($(n.targetField, `${t}.link.targetField`), !r.startsWith("/") || r.startsWith("//") || !r.includes("{{id}}") || r.includes("\\")) throw new py(`${t}.link.urlTemplate`, "expected a same-application path containing {{id}}");
}
function _y(e) {
	let t = Q(e, "actionPreview");
	wy(t.schema, Tl.actionPreview, "actionPreview.schema"), $(t.actionId, "actionPreview.actionId"), $(t.status, "actionPreview.status"), Ty(t.summary, "actionPreview.summary"), My(t.selectedCount, "actionPreview.selectedCount"), Sy(t.inputs, "actionPreview.inputs", !0), $(t.previewToken, "actionPreview.previewToken"), Ty(t.expiresAt, "actionPreview.expiresAt");
}
function vy(e) {
	let t = Q(e, "actionResult");
	wy(t.schema, Tl.actionResult, "actionResult.schema"), $(t.actionId, "actionResult.actionId"), $(t.status, "actionResult.status"), My(t.appliedCount, "actionResult.appliedCount"), Ty(t.message, "actionResult.message"), t.receipt !== void 0 && Q(t.receipt, "actionResult.receipt");
}
function yy(e) {
	return !by(e) || e.schema !== Tl.error || !by(e.error) || typeof e.error.code != "string" || e.error.code.length === 0 || typeof e.error.message != "string" || e.error.message.length === 0 ? null : e;
}
function Q(e, t) {
	if (!by(e)) throw new py(t, "expected an object");
	return e;
}
function by(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function xy(e, t) {
	if (!Array.isArray(e)) throw new py(t, "expected an array");
	return e;
}
function Sy(e, t, n = !1) {
	let r = /* @__PURE__ */ new Set();
	xy(e, t).forEach((e, i) => {
		let a = `${t}.${i}`, o = Q(e, a), s = $(o.id, `${a}.id`);
		if (r.has(s)) throw new py(`${a}.id`, `duplicate action input '${s}'`);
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
			if (typeof r.value != "string" && !Py(r.value)) throw new py(`${n}.value`, "expected a string or finite number");
			$(r.label, `${n}.label`);
		});
	});
}
function $(e, t) {
	if (typeof e != "string" || e.length === 0) throw new py(t, "expected a non-empty string");
	return e;
}
function Cy(e, t) {
	if (typeof e != "string") throw new py(t, "expected a string");
	return e;
}
function wy(e, t, n) {
	if (e !== t) throw new py(n, `expected '${t}'`);
}
function Ty(e, t) {
	e !== void 0 && Cy(e, t);
}
function Ey(e, t) {
	if (e !== void 0 && typeof e != "boolean") throw new py(t, "expected a boolean");
}
function Dy(e, t) {
	if (typeof e != "boolean") throw new py(t, "expected a boolean");
}
function Oy(e, t, n) {
	if (typeof e != "string" || !t.includes(e)) throw new py(n, `expected one of ${t.join(", ")}`);
}
function ky(e, t) {
	return xy(e, t).map((e, n) => $(e, `${t}.${n}`));
}
function Ay(e, t) {
	e !== void 0 && ky(e, t);
}
function jy(e, t) {
	if (!Number.isInteger(e) || e < 1) throw new py(t, "expected a positive integer");
	return e;
}
function My(e, t) {
	if (e !== void 0 && (!Number.isInteger(e) || e < 0)) throw new py(t, "expected a non-negative integer");
}
function Ny(e, t) {
	if (e !== void 0 && !Py(e)) throw new py(t, "expected a finite number");
}
function Py(e) {
	return typeof e == "number" && Number.isFinite(e);
}
function Fy(e, t) {
	let n = $(e, t);
	if (!/^sha256:[0-9a-f]{64}$/u.test(n)) throw new py(t, "expected a sha256 fingerprint");
}
function Iy(e, t, n, r) {
	let i = /* @__PURE__ */ new Set();
	xy(e, t).forEach((e, a) => {
		let o = `${t}.${a}`, s = Q(e, o), c = $(s.id, `${o}.id`);
		if (i.has(c)) throw new py(`${o}.id`, `duplicate detail action '${c}'`);
		i.add(c), $(s.name, `${o}.name`), Ty(s.description, `${o}.description`);
		let l = $(s.type, `${o}.type`);
		Oy(l, r, `${o}.type`), ky(s.requiredFields, `${o}.requiredFields`).forEach((e, t) => {
			if (!n.has(e)) throw new py(`${o}.requiredFields.${t}`, `unknown field '${e}'`);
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
		if (i.has(c)) throw new py(`${o}.id`, `duplicate bulk action '${c}'`);
		i.add(c), $(s.label, `${o}.label`), Ty(s.description, `${o}.description`), $(s.submitLabel, `${o}.submitLabel`), Dy(s.destructive, `${o}.destructive`), Dy(s.previewRequired, `${o}.previewRequired`), Sy(s.inputs, `${o}.inputs`, r);
		let l = Q(s.selection, `${o}.selection`);
		Oy(l.mode, ["multiple", "groups"], `${o}.selection.mode`);
		let u = $(l.targetField, `${o}.selection.targetField`);
		if (!n.has(u)) throw new py(`${o}.selection.targetField`, `unknown field '${u}'`);
		let d = jy(l.maxSelected, `${o}.selection.maxSelected`);
		if (l.presentation !== void 0 && Oy(l.presentation, [
			"toolbar",
			"row_dialog",
			"row_inline"
		], `${o}.selection.presentation`), l.minSelected !== void 0 && jy(l.minSelected, `${o}.selection.minSelected`) > d) throw new py(`${o}.selection.minSelected`, "expected at most maxSelected");
		if (l.eligibilityField !== void 0) {
			let e = $(l.eligibilityField, `${o}.selection.eligibilityField`);
			if (!n.has(e)) throw new py(`${o}.selection.eligibilityField`, `unknown field '${e}'`);
		}
		jy(l.maxGroups, `${o}.selection.maxGroups`), Sy(l.groupInputs, `${o}.selection.groupInputs`);
		let f = /* @__PURE__ */ new Set();
		xy(l.palette, `${o}.selection.palette`).forEach((e, t) => {
			let n = `${o}.selection.palette.${t}`, r = Q(e, n), i = $(r.id, `${n}.id`);
			if (f.has(i)) throw new py(`${n}.id`, `duplicate action marker '${i}'`);
			f.add(i), $(r.label, `${n}.label`);
			let a = $(r.color, `${n}.color`);
			if (!/^#[0-9a-f]{6}$/iu.test(a)) throw new py(`${n}.color`, "expected a six-digit hex color");
			$(r.symbol, `${n}.symbol`);
		});
		let p = /* @__PURE__ */ new Set();
		xy(l.rowDetails, `${o}.selection.rowDetails`).forEach((e, t) => {
			let r = `${o}.selection.rowDetails.${t}`, i = Q(e, r), a = $(i.id, `${r}.id`);
			if (p.has(a)) throw new py(`${r}.id`, `duplicate row detail '${a}'`);
			p.add(a);
			let s = $(i.field, `${r}.field`);
			if (!n.has(s)) throw new py(`${r}.field`, `unknown field '${s}'`);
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
	let t = qy(e.baseUrl ?? "/api/selecto"), n = fy(e), r = e.validateResponses ?? !0, i = e.wsUrl, a, o = /* @__PURE__ */ new Set(), s = null, c = null;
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
				schema: Tl.error,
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
			return e.validateRequests ? this.getDomain(t.domainId).then((e) => (xp(e, t), f(t, n?.signal))) : f(t, n?.signal);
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
			return e.validateRequests && xp(await this.getDomain(t.domainId), t), await p(t, n);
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
				schema: Tl.error,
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
	let t = Yf(Zy(e));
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
	return await Tf({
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
		fetch: fy(e)
	};
	let t = new URL(e.baseUrl);
	if (t.username || t.password || t.search || t.hash) throw Error("Invalid canonical base URL");
	let n = new URL(e.catalogPath ?? `${t.pathname.replace(/\/+$/, "")}/catalog`, t.origin);
	if (n.origin !== t.origin || n.username || n.password || n.search || n.hash) throw Error("Canonical catalog must use the configured host origin");
	return {
		...e,
		baseUrl: t.pathname,
		catalogPath: n.pathname,
		fetch: fy(e, t.origin)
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
	let t = new URLSearchParams(globalThis.location.search).get(Ll);
	if (!t) return null;
	try {
		let e = JSON.parse(decodeURIComponent(t));
		if (e && typeof e == "object" && ("format" in e || "intent" in e)) return t;
	} catch {}
	return null;
}
function $y(e, t) {
	if (!e || !dy(e)) return null;
	try {
		return `${e}#request=${rp(t)}`;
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
		refusal: ku(Au(Error(t), n))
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
		return gp(e, t);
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
], bb = ["aria-label"], xb = /* @__PURE__ */ sr({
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
		let n = e, r = t, i = q(() => "and" in n.modelValue ? "and" : "or" in n.modelValue ? "or" : "leaf"), a = q(() => "and" in n.modelValue ? n.modelValue.and : "or" in n.modelValue ? n.modelValue.or : []), o = q(() => "field" in n.modelValue ? n.modelValue : null), s = q(() => n.fields.find((e) => e.id === o.value?.field));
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
			let d = Lr("RootPredicateNodeEditor", !0);
			return B(), V("fieldset", {
				class: "selecto-root-node",
				"data-node-kind": i.value,
				"data-node-path": e.path
			}, [
				U("legend", null, M(i.value === "leaf" ? "Condition" : i.value.toUpperCase()), 1),
				i.value === "leaf" ? o.value ? (B(), V(z, { key: 1 }, [
					U("label", ub, [n[11] ||= U("span", null, "Field", -1), U("select", {
						value: o.value.field,
						"aria-label": `Field at ${e.path}`,
						onChange: n[4] ||= (e) => g(c(e))
					}, [s.value ? K("", !0) : (B(), V("option", {
						key: 0,
						value: o.value.field
					}, M(o.value.field) + " (unresolved)", 9, fb)), (B(!0), V(z, null, R(e.fields, (e) => (B(), V("option", {
						key: e.id,
						value: e.id
					}, M(e.label), 9, pb))), 128))], 40, db)]),
					U("label", mb, [n[12] ||= U("span", null, "Operator", -1), U("select", {
						value: o.value.op,
						"aria-label": `Operator at ${e.path}`,
						onChange: n[5] ||= (e) => _(c(e))
					}, [(B(!0), V(z, null, R(s.value?.operators ?? [o.value.op], (e) => (B(), V("option", {
						key: e,
						value: e
					}, M(e), 9, gb))), 128))], 40, hb)]),
					l(o.value.op) ? K("", !0) : (B(), V("label", _b, [n[14] ||= U("span", null, "Value", -1), s.value?.type === "boolean" ? (B(), V("select", {
						key: 0,
						value: String(o.value.value),
						"aria-label": `Value at ${e.path}`,
						onChange: n[6] ||= (e) => v(c(e) === "true")
					}, [...n[13] ||= [U("option", { value: "true" }, "true", -1), U("option", { value: "false" }, "false", -1)]], 40, vb)) : (B(), V("input", {
						key: 1,
						type: "text",
						value: String(o.value.value ?? ""),
						"aria-label": `Value at ${e.path}`,
						inputmode: s.value?.type === "integer" || s.value?.type === "decimal" ? "decimal" : "text",
						placeholder: s.value?.type === "date" ? "YYYY-MM-DD" : void 0,
						onInput: n[7] ||= (e) => v(c(e))
					}, null, 40, yb))]))
				], 64)) : K("", !0) : (B(), V(z, { key: 0 }, [
					U("label", ob, [n[10] ||= U("span", null, "Group", -1), U("select", {
						value: i.value,
						"aria-label": `Group at ${e.path}`,
						onChange: n[0] ||= (e) => f(c(e))
					}, [...n[9] ||= [U("option", { value: "and" }, "AND", -1), U("option", { value: "or" }, "OR", -1)]], 40, sb)]),
					a.value.length === 0 ? (B(), V("p", cb, "Empty " + M(i.value.toUpperCase()) + " group: add a condition before running.", 1)) : K("", !0),
					(B(!0), V(z, null, R(a.value, (t, n) => (B(), H(d, {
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
					U("div", lb, [
						U("button", {
							type: "button",
							class: "selecto-button",
							onClick: n[1] ||= (e) => p(u())
						}, "Add condition"),
						U("button", {
							type: "button",
							class: "selecto-button",
							onClick: n[2] ||= (e) => p({ and: [u()] })
						}, "Add AND group"),
						U("button", {
							type: "button",
							class: "selecto-button",
							onClick: n[3] ||= (e) => p({ or: [u()] })
						}, "Add OR group")
					])
				], 64)),
				e.removable ? (B(), V("button", {
					key: 2,
					type: "button",
					class: "selecto-button",
					"aria-label": `Remove node at ${e.path}`,
					onClick: n[8] ||= (e) => r("remove")
				}, "Remove", 8, bb)) : K("", !0)
			], 8, ab);
		};
	}
}), Sb = { class: "selecto-root-predicate-editor" }, Cb = { class: "selecto-control" }, wb = ["value"], Tb = ["disabled"], Eb = { key: 0 }, Db = /* @__PURE__ */ sr({
	__name: "RootPredicateEditor",
	props: {
		modelValue: {},
		fields: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = q(() => n.modelValue.kind === "absent" ? "absent" : "and" in n.modelValue.tree ? "and" : "or" in n.modelValue.tree ? "or" : "leaf");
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
		return (t, n) => (B(), V("div", Sb, [U("label", Cb, [n[4] ||= U("span", null, "Predicate root", -1), U("select", {
			value: i.value,
			"aria-label": "Predicate root",
			onChange: n[0] ||= (e) => o(e.target.value)
		}, [
			n[1] ||= U("option", { value: "absent" }, "No predicate", -1),
			U("option", {
				value: "leaf",
				disabled: i.value === "and" || i.value === "or"
			}, "Condition", 8, Tb),
			n[2] ||= U("option", { value: "and" }, "AND", -1),
			n[3] ||= U("option", { value: "or" }, "OR", -1)
		], 40, wb)]), e.modelValue.kind === "absent" ? (B(), V("p", Eb, "No predicate. All authorized rows may match.")) : (B(), H(xb, {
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
}, lx = { class: "selecto-control" }, ux = ["value"], dx = /* @__PURE__ */ sr({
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
		let t = e, n = /* @__PURE__ */ I(t.context), r = /* @__PURE__ */ I(null), i = /* @__PURE__ */ I(t.initialStateRaw ?? ""), a = /* @__PURE__ */ I(!!t.initialStateRaw), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ I(null), c = /* @__PURE__ */ I(null), l = /* @__PURE__ */ I(!1), u = 0, d = null, f = !1, p = null, m = null, h = q(() => s.value?.metadata?.canonical?.hasMore === !0), g = q(() => r.value && !o.value ? $y(t.consolePath, v()) : null), _ = q(() => {
			if (!r.value || o.value || typeof location > "u") return null;
			try {
				let e = new URL(location.href);
				return e.searchParams.set(Ll, rp(v())), e.searchParams.delete(Rl), e.searchParams.delete(eb), e.toString();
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
			O(), i.value = y(e), a.value = !0, o.value = !0, c.value = null;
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
			r.value && (O(), r.value = {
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
			O();
			let e = u;
			c.value = null;
			let n = new AbortController();
			d = n;
			try {
				if (!t.adapter.getRootPredicateContext) throw Error("Recursive predicates are unavailable for this publication.");
				let r = await t.adapter.getRootPredicateContext(t.domainId, { signal: n.signal });
				e === u && re(r);
			} catch (t) {
				e === u && (c.value = le(t));
			} finally {
				d === n && (d = null);
			}
		}
		function E() {
			let e = ae();
			return m = e, e.finally(() => {
				m === e && (m = null);
			});
		}
		async function ae() {
			O(), c.value = null, s.value = null;
			let e = u, l = new AbortController();
			d = l, o.value = !0;
			try {
				let s = ip(i.value);
				if (r.value = s.intent, !t.adapter.getRootPredicateContext) throw Error("Recursive predicates are unavailable for this publication.");
				let c = await t.adapter.getRootPredicateContext(s.intent.binding.domain_id, { signal: l.signal });
				return e === u && (n.value = c, ep(s.intent, c), o.value = !1, a.value = !1, i.value.trimStart().startsWith("{") || C(), !0);
			} catch (t) {
				return e === u && (o.value = !0, c.value = `Unresolved saved state: ${le(t)}`), !1;
			} finally {
				d === l && (d = null);
			}
		}
		async function D(e = !0) {
			if ((a.value || o.value) && !await (m ?? E())) return null;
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
				n.value = r, ep(p, r), se(e, !0);
				let a = await t.adapter.executeRootPredicateIntent(p, { signal: i.signal });
				return f === u ? (s.value = a, a) : null;
			} catch (e) {
				return f === u && !(e instanceof Error && e.name === "AbortError") && (c.value = le(e)), null;
			} finally {
				f === u && (l.value = !1, d === i && (d = null));
			}
		}
		function O() {
			d?.abort(), d = null, m = null, u += 1, l.value = !1;
		}
		async function k() {
			r.value && (w({ offset: Math.max(0, r.value.offset - r.value.limit) }), await D());
		}
		async function oe() {
			r.value && h.value && (w({ offset: r.value.offset + r.value.limit }), await D());
		}
		async function A() {
			(a.value || o.value) && !await (m ?? E()) || (c.value = null, !o.value && r.value && se(!1, !1));
		}
		function se(e, n) {
			if (!(t.urlState === "disabled" || typeof history > "u" || !r.value)) try {
				let r = rp(v()), i = new URL(location.href);
				i.searchParams.delete(Ll), i.searchParams.delete(Rl), i.searchParams.delete(eb), t.urlState === "shareable" && i.searchParams.set(Ll, r);
				let a = {
					...history.state && typeof history.state == "object" ? { ...history.state } : {},
					selectoRoot: !0,
					selectoNested: !1,
					rootStateRaw: JSON.stringify(v()),
					rootExecuted: n
				};
				delete a.nestedStateRaw, e ? history.pushState(a, "", i) : history.replaceState(a, "", i);
			} catch (e) {
				c.value = le(e);
			}
		}
		async function ce(e) {
			!e.state?.selectoRoot || typeof e.state.rootStateRaw != "string" || (i.value = e.state.rootStateRaw, a.value = !0, await E() && !o.value && e.state.rootExecuted === !0 && await D(!1));
		}
		function le(e) {
			return e instanceof Error ? e.message : String(e);
		}
		return Vn(() => t.context, (e) => {
			n.value = e, !f && (t.initialStateRaw !== void 0 && t.initialStateRaw !== null ? (f = !0, p = E()) : e && (f = !0, re(e)));
		}, { immediate: !0 }), Dr(async () => {
			t.urlState !== "disabled" && window.addEventListener("popstate", ce), !(p && !await p) && t.initialExecuted && !o.value && D(!1);
		}), Ar(() => {
			O(), window.removeEventListener("popstate", ce);
		}), vr(() => {
			t.urlState !== "disabled" && window.addEventListener("popstate", ce);
		}), yr(() => {
			O(), window.removeEventListener("popstate", ce);
		}), (t, a) => (B(), V("section", Ob, [
			U("div", kb, [
				U("button", {
					type: "button",
					class: "selecto-button",
					onClick: ie
				}, "New recursive query"),
				e.urlState === "disabled" ? K("", !0) : (B(), V("button", {
					key: 0,
					type: "button",
					class: "selecto-button",
					onClick: A
				}, M(e.urlState === "private" ? "Save private state" : "Update permalink"), 1)),
				e.urlState === "shareable" && _.value ? (B(), V("a", {
					key: 1,
					class: "selecto-button",
					href: _.value
				}, "Permalink", 8, Ab)) : K("", !0),
				e.urlState === "shareable" && g.value ? (B(), V("a", {
					key: 2,
					class: "selecto-button",
					href: g.value,
					target: "_blank",
					rel: "noopener",
					"data-selecto-api-console": ""
				}, "API", 8, jb)) : K("", !0)
			]),
			c.value ? (B(), V("div", Mb, M(c.value), 1)) : K("", !0),
			n.value ? K("", !0) : (B(), V("p", Nb, "Recursive predicates are unavailable for this publication.")),
			r.value ? K("", !0) : (B(), V("div", Pb, [U("button", {
				type: "button",
				class: "selecto-button selecto-button--primary",
				onClick: a[0] ||= (e) => D()
			}, "Run query")])),
			r.value ? (B(), V("div", Fb, [U("aside", Ib, [
				U("fieldset", Lb, [
					a[7] ||= U("legend", null, "Selected columns", -1),
					(B(!0), V(z, null, R(n.value?.features.fields ?? [], (e) => (B(), V("label", { key: e.id }, [U("input", {
						type: "checkbox",
						value: e.id,
						checked: r.value.select.includes(e.id),
						"aria-label": `Select ${e.label}`,
						onChange: (t) => ee(e.id, t.target.checked)
					}, null, 40, Rb), G(" " + M(e.label), 1)]))), 128)),
					U("ol", zb, [(B(!0), V(z, null, R(r.value.select, (e, t) => (B(), V("li", { key: e }, [
						G(M(S(e)) + " ", 1),
						U("button", {
							type: "button",
							disabled: t === 0,
							"aria-label": `Move ${S(e)} column earlier`,
							onClick: (e) => te(t, -1)
						}, "↑", 8, Bb),
						U("button", {
							type: "button",
							disabled: t === r.value.select.length - 1,
							"aria-label": `Move ${S(e)} column later`,
							onClick: (e) => te(t, 1)
						}, "↓", 8, Vb)
					]))), 128))])
				]),
				W(Db, {
					"model-value": r.value.predicate,
					fields: n.value?.features.fields ?? [],
					"onUpdate:modelValue": a[1] ||= (e) => w({
						predicate: e,
						offset: 0
					})
				}, null, 8, ["model-value", "fields"]),
				U("fieldset", null, [
					a[11] ||= U("legend", null, "Sort order", -1),
					(B(!0), V(z, null, R(r.value.order_by, (e, t) => (B(), V("div", {
						key: t,
						class: "selecto-root-order"
					}, [
						U("label", Hb, [a[8] ||= U("span", null, "Sort field", -1), U("select", {
							value: e.field,
							"aria-label": `Sort field ${t + 1}`,
							onChange: (e) => T(t, { field: y(e) })
						}, [(B(!0), V(z, null, R(n.value?.features.fields ?? [], (e) => (B(), V("option", {
							key: e.id,
							value: e.id
						}, M(e.label), 9, Wb))), 128))], 40, Ub)]),
						U("label", Gb, [a[10] ||= U("span", null, "Direction", -1), U("select", {
							value: e.direction,
							"aria-label": `Sort direction ${t + 1}`,
							onChange: (e) => T(t, { direction: y(e) })
						}, [...a[9] ||= [U("option", { value: "asc" }, "asc", -1), U("option", { value: "desc" }, "desc", -1)]], 40, Kb)]),
						U("button", {
							type: "button",
							"aria-label": `Remove sort ${t + 1}`,
							onClick: (e) => w({
								order_by: r.value.order_by.filter((e, n) => n !== t),
								offset: 0
							})
						}, "Remove sort", 8, qb)
					]))), 128)),
					U("button", {
						type: "button",
						class: "selecto-button",
						onClick: ne
					}, "Add sort")
				]),
				U("div", Jb, [
					U("label", Yb, [a[12] ||= U("span", null, "Limit", -1), U("input", {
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
					U("label", Zb, [a[13] ||= U("span", null, "Offset", -1), U("input", {
						type: "number",
						min: "0",
						max: "100000",
						value: r.value.offset,
						"aria-label": "Recursive offset",
						onInput: a[3] ||= (e) => w({ offset: x(e) })
					}, null, 40, Qb)]),
					U("label", $b, [a[14] ||= U("span", null, "Timezone", -1), U("input", {
						type: "text",
						value: r.value.presentation.timezone,
						"aria-label": "Execution timezone",
						onInput: a[4] ||= (e) => w({ presentation: {
							...r.value.presentation,
							timezone: y(e)
						} })
					}, null, 40, ex)]),
					U("label", tx, [a[15] ||= U("span", null, "Locale", -1), U("input", {
						type: "text",
						value: r.value.presentation.locale,
						"aria-label": "Presentation locale",
						onInput: a[5] ||= (e) => w({ presentation: {
							...r.value.presentation,
							locale: y(e)
						} })
					}, null, 40, nx)])
				])
			]), U("main", null, [
				U("div", rx, [
					U("button", {
						type: "button",
						class: "selecto-button selecto-button--primary",
						onClick: a[6] ||= (e) => D()
					}, "Run query"),
					l.value ? (B(), V("button", {
						key: 0,
						type: "button",
						class: "selecto-button",
						onClick: O
					}, "Cancel")) : K("", !0),
					U("span", ix, M(l.value ? "Running…" : ""), 1)
				]),
				W(hv, {
					response: s.value,
					"active-view": "detail",
					"chart-type": "bar",
					loading: l.value,
					"exact-scalars": !0
				}, null, 8, ["response", "loading"]),
				s.value ? (B(), V("nav", ax, [
					U("button", {
						type: "button",
						class: "selecto-button",
						disabled: r.value.offset === 0 || l.value,
						onClick: k
					}, "Previous", 8, ox),
					U("span", null, M(h.value ? "More rows available" : "No more rows"), 1),
					U("button", {
						type: "button",
						class: "selecto-button",
						disabled: !h.value || l.value,
						onClick: oe
					}, "Next", 8, sx)
				])) : K("", !0)
			])])) : K("", !0),
			U("details", cx, [
				a[17] ||= U("summary", null, "Recursive state", -1),
				U("label", lx, [a[16] ||= U("span", null, "Recursive state JSON", -1), U("textarea", {
					value: i.value,
					"aria-label": "Recursive state JSON",
					rows: "10",
					spellcheck: "false",
					onInput: b
				}, null, 40, ux)]),
				U("button", {
					type: "button",
					class: "selecto-button",
					onClick: E
				}, "Import state"),
				a[18] ||= U("p", null, "State includes the publication binding, full predicate tree, column and sort order, pagination and presentation.", -1)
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
	up(t, n);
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
	let a = Od(n.features), o = fx(i.nestedContext, "nested context");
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
				Md(r[e], c.get(e), `rows.${n}.${e}`);
				return;
			}
			let t = mx(r[s.id], `rows.${n}.${s.id}`);
			if (t.length > 20) throw Error("Nested child limit exceeded.");
			_ += t.length, t.forEach((e, t) => {
				let n = fx(e, `children.${t}`);
				px(n, u, `children.${t}`), u.forEach((e) => Md(n[e], l.get(e), `children.${t}.${e}`));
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
], Wx = ["aria-label", "onClick"], Gx = ["disabled"], Kx = { class: "selecto-control" }, qx = ["value"], Jx = { class: "selecto-control" }, Yx = ["value"], Xx = { class: "selecto-control" }, Zx = ["value"], Qx = /* @__PURE__ */ sr({
	__name: "NestedDetailEditor",
	props: {
		modelValue: {},
		features: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = q(() => n.features.collections[0]), a = q(() => n.modelValue.select.find(Array.isArray) ?? []);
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
		return (t, n) => (B(), V("aside", gx, [
			U("fieldset", null, [n[4] ||= U("legend", null, "Parent columns", -1), (B(!0), V(z, null, R(e.features.root_fields, (t) => (B(), V("label", {
				key: t.id,
				class: "selecto-nested-choice"
			}, [U("input", {
				type: "checkbox",
				checked: e.modelValue.select.includes(t.id),
				"aria-label": `Select parent ${t.label}`,
				onChange: (e) => d(t.id, s(e))
			}, null, 40, _x), G(" " + M(t.label), 1)]))), 128))]),
			U("fieldset", null, [
				n[6] ||= U("legend", null, "Child collection", -1),
				U("label", vx, [n[5] ||= U("span", null, "Collection", -1), U("select", {
					value: e.modelValue.collection_id,
					"aria-label": "Nested collection",
					onChange: n[0] ||= (e) => u({ collection_id: o(e) })
				}, [(B(!0), V(z, null, R(e.features.collections, (e) => (B(), V("option", {
					key: e.id,
					value: e.id
				}, M(e.label), 9, bx))), 128))], 40, yx)]),
				(B(!0), V(z, null, R(i.value.fields, (e) => (B(), V("label", {
					key: e.id,
					class: "selecto-nested-choice"
				}, [U("input", {
					type: "checkbox",
					checked: a.value.includes(e.id),
					"aria-label": `Select child ${e.label}`,
					onChange: (t) => f(e.id, s(t))
				}, null, 40, xx), G(" " + M(e.label), 1)]))), 128)),
				U("ol", Sx, [(B(!0), V(z, null, R(a.value, (e, t) => (B(), V("li", { key: e }, [
					G(M(l(e)) + " ", 1),
					U("button", {
						type: "button",
						disabled: t === 0,
						"aria-label": `Move ${l(e)} child earlier`,
						onClick: (e) => h(t, -1)
					}, "↑", 8, Cx),
					U("button", {
						type: "button",
						disabled: t === a.value.length - 1,
						"aria-label": `Move ${l(e)} child later`,
						onClick: (e) => h(t, 1)
					}, "↓", 8, wx)
				]))), 128))])
			]),
			U("fieldset", null, [n[7] ||= U("legend", null, "Parent and collection order", -1), U("ol", Tx, [(B(!0), V(z, null, R(e.modelValue.select, (t, n) => (B(), V("li", { key: Array.isArray(t) ? i.value.id : t }, [
				G(M(Array.isArray(t) ? i.value.label : l(t)) + " ", 1),
				U("button", {
					type: "button",
					disabled: n === 0,
					"aria-label": `Move column ${n + 1} earlier`,
					onClick: (e) => m(n, -1)
				}, "↑", 8, Ex),
				U("button", {
					type: "button",
					disabled: n === e.modelValue.select.length - 1,
					"aria-label": `Move column ${n + 1} later`,
					onClick: (e) => m(n, 1)
				}, "↓", 8, Dx)
			]))), 128))])]),
			U("fieldset", null, [
				n[12] ||= U("legend", null, "Parent filters (AND)", -1),
				(B(!0), V(z, null, R(e.modelValue.filters, (t, r) => (B(), V("div", {
					key: t.id,
					class: "selecto-nested-filter"
				}, [
					U("label", Ox, [n[8] ||= U("span", null, "Field", -1), U("select", {
						value: t.field,
						"aria-label": `Nested filter field ${r + 1}`,
						onChange: (e) => v(r, o(e))
					}, [(B(!0), V(z, null, R(e.features.root_fields, (e) => (B(), V("option", {
						key: e.id,
						value: e.id
					}, M(e.label), 9, Ax))), 128))], 40, kx)]),
					U("label", jx, [n[9] ||= U("span", null, "Operator", -1), U("select", {
						value: t.op,
						"aria-label": `Nested filter operator ${r + 1}`,
						onChange: (e) => y(r, o(e))
					}, [(B(!0), V(z, null, R(c(t.field)?.operators ?? [], (e) => (B(), V("option", {
						key: e,
						value: e
					}, M(e), 9, Nx))), 128))], 40, Mx)]),
					"value" in t ? (B(), V("label", Px, [n[11] ||= U("span", null, "Value", -1), c(t.field)?.type === "boolean" ? (B(), V("select", {
						key: 0,
						value: String(t.value),
						"aria-label": `Nested filter value ${r + 1}`,
						onChange: (e) => b(r, o(e) === "true")
					}, [...n[10] ||= [U("option", { value: "true" }, "true", -1), U("option", { value: "false" }, "false", -1)]], 40, Fx)) : (B(), V("input", {
						key: 1,
						type: "text",
						value: t.value,
						"aria-label": `Nested filter value ${r + 1}`,
						onInput: (e) => b(r, o(e))
					}, null, 40, Ix))])) : K("", !0),
					U("button", {
						type: "button",
						"aria-label": `Remove nested filter ${r + 1}`,
						onClick: (t) => u({ filters: e.modelValue.filters.filter((e, t) => t !== r) })
					}, "Remove filter", 8, Lx)
				]))), 128)),
				U("button", {
					type: "button",
					class: "selecto-button",
					disabled: e.modelValue.filters.length >= 20,
					onClick: x
				}, "Add parent filter", 8, Rx)
			]),
			U("fieldset", null, [
				n[16] ||= U("legend", null, "Parent sort order", -1),
				(B(!0), V(z, null, R(e.modelValue.order_by, (t, r) => (B(), V("div", { key: r }, [
					U("label", zx, [n[13] ||= U("span", null, "Field", -1), U("select", {
						value: t.field,
						"aria-label": `Nested sort field ${r + 1}`,
						onChange: (e) => S(r, { field: o(e) })
					}, [(B(!0), V(z, null, R(e.features.root_fields, (e) => (B(), V("option", {
						key: e.id,
						value: e.id
					}, M(e.label), 9, Vx))), 128))], 40, Bx)]),
					U("label", Hx, [n[15] ||= U("span", null, "Direction", -1), U("select", {
						value: t.direction,
						"aria-label": `Nested sort direction ${r + 1}`,
						onChange: (e) => S(r, { direction: o(e) })
					}, [...n[14] ||= [U("option", { value: "asc" }, "asc", -1), U("option", { value: "desc" }, "desc", -1)]], 40, Ux)]),
					U("button", {
						type: "button",
						"aria-label": `Remove nested sort ${r + 1}`,
						onClick: (t) => u({ order_by: e.modelValue.order_by.filter((e, t) => t !== r) })
					}, "Remove sort", 8, Wx)
				]))), 128)),
				U("button", {
					type: "button",
					class: "selecto-button",
					disabled: e.modelValue.order_by.length >= 10,
					onClick: C
				}, "Add parent sort", 8, Gx)
			]),
			U("div", null, [
				U("label", Kx, [n[17] ||= U("span", null, "Limit", -1), U("input", {
					type: "number",
					min: "1",
					max: "25",
					value: e.modelValue.limit,
					"aria-label": "Nested limit",
					onInput: n[1] ||= (e) => u({ limit: Number(o(e)) }, !0)
				}, null, 40, qx)]),
				U("label", Jx, [n[18] ||= U("span", null, "Offset", -1), U("input", {
					type: "number",
					min: "0",
					max: "100000",
					value: e.modelValue.offset,
					"aria-label": "Nested offset",
					onInput: n[2] ||= (e) => u({ offset: Number(o(e)) }, !1)
				}, null, 40, Yx)]),
				U("label", Xx, [n[20] ||= U("span", null, "Row format", -1), U("select", {
					value: e.modelValue.row_format,
					"aria-label": "Nested row format",
					onChange: n[3] ||= (e) => u({ row_format: o(e) }, !1)
				}, [...n[19] ||= [U("option", { value: "arrays" }, "arrays", -1), U("option", { value: "objects" }, "objects", -1)]], 40, Zx)]),
				n[21] ||= U("p", null, "UTC · en-US", -1)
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
}, pS = { class: "selecto-control" }, mS = ["value"], hS = /* @__PURE__ */ sr({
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
		let n = e, r = /* @__PURE__ */ I(n.context), i = /* @__PURE__ */ I(null), a = /* @__PURE__ */ I(n.initialStateRaw ?? ""), o = /* @__PURE__ */ I(n.initialStateRaw !== null && n.initialStateRaw !== void 0), s = /* @__PURE__ */ I(o.value || !!n.initialStateError), c = /* @__PURE__ */ I(n.initialStateError ?? null), l = /* @__PURE__ */ I(n.initialStateRefusal ?? null), u = /* @__PURE__ */ I(c.value), d = /* @__PURE__ */ I(l.value), f = /* @__PURE__ */ I(null), p = /* @__PURE__ */ I(null), m = /* @__PURE__ */ Xt(null), h = /* @__PURE__ */ I(!1), g = 0, _ = null, v = !1;
		function y() {
			return {
				format: "selecto.nested-detail-state",
				format_version: 1,
				intent: i.value
			};
		}
		let b = q(() => i.value && !s.value ? ib(n.consolePath, y()) : null), x = q(() => {
			if (!i.value || s.value || typeof location > "u") return null;
			try {
				let e = new URL(location.href);
				return e.searchParams.delete(Ll), e.searchParams.delete(Rl), e.searchParams.set(eb, mp(y())), e.toString();
			} catch {
				return null;
			}
		});
		function S(e) {
			return e instanceof Error ? e.message : String(e);
		}
		function C(e, t = "") {
			u.value = t + S(e), d.value = ku(e);
		}
		function w() {
			u.value = null, d.value = null;
		}
		function ee() {
			p.value = null, f.value = null;
		}
		function te() {
			let e = Error(c.value);
			return l.value ? Au(e, l.value.reason) : e;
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
		function E(e) {
			let t = lp(e.features);
			up(t, e), r.value = e, i.value = t, s.value = !1, c.value = null, l.value = null, w(), ee(), m.value = null, ne();
		}
		async function ae(e, t) {
			if (!n.adapter.getNestedDetailContext) throw Au(/* @__PURE__ */ Error("Nested detail is unavailable for this publication."), "nested-unavailable");
			let r = await n.adapter.getNestedDetailContext(e, { signal: t });
			if (r.features.domain.id !== e) throw Au(/* @__PURE__ */ Error("Nested discovery returned a different domain."), "nested-unavailable");
			return r;
		}
		async function D() {
			T();
			let e = g, t = new AbortController();
			_ = t;
			try {
				let r = await ae(n.domainId, t.signal);
				e === g && E(r);
			} catch (t) {
				e === g && C(t);
			} finally {
				_ === t && (_ = null);
			}
		}
		async function O() {
			T(), s.value = !0, m.value = null, w();
			let e = g, t = new AbortController();
			_ = t;
			try {
				if (c.value) throw te();
				let n = hp(a.value);
				i.value = n.intent;
				let l = await ae(n.intent.binding.domain_id, t.signal);
				return e === g && (up(n.intent, l, { origin: "state" }), r.value = l, s.value = !1, o.value = !1, a.value.trimStart().startsWith("{") || ne(), !0);
			} catch (t) {
				return e === g && C(t, "Unresolved saved state: "), !1;
			} finally {
				_ === t && (_ = null);
			}
		}
		async function k() {
			if (w(), ee(), (o.value || s.value) && !await O()) return;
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
				let i = await ae(a.binding.domain_id, e.signal);
				if (t !== g) return;
				if (up(a, i), !n.adapter.executeNestedDetailIntent) throw Au(/* @__PURE__ */ Error("Nested detail execution is unavailable."), "nested-unavailable");
				let o = await n.adapter.executeNestedDetailIntent(a, { signal: e.signal });
				if (t !== g) return;
				hx(o, a, i), r.value = i, m.value = o;
				try {
					oe(!0);
				} catch (e) {
					p.value = `Query completed; state could not be saved: ${S(e)}`, f.value = ku(e);
				}
			} catch (e) {
				t === g && !(e instanceof Error && e.name === "AbortError") && C(e);
			} finally {
				t === g && (h.value = !1, _ === e && (_ = null));
			}
		}
		function oe(e) {
			if (n.urlState === "disabled" || !i.value || typeof history > "u") return;
			let t = mp(y()), r = new URL(location.href);
			r.searchParams.delete(Ll), r.searchParams.delete(Rl), r.searchParams.delete(eb), n.urlState === "shareable" && r.searchParams.set(eb, t);
			let a = {
				...history.state && typeof history.state == "object" ? history.state : {},
				selectoRoot: !1,
				selectoNested: !0,
				nestedStateRaw: JSON.stringify(y())
			};
			delete a.rootStateRaw, delete a.rootExecuted, e ? history.pushState(a, "", r) : history.replaceState(a, "", r);
		}
		async function A() {
			if (w(), !((o.value || s.value) && !await O())) {
				if (!i.value) {
					u.value = "No nested state to save.";
					return;
				}
				try {
					oe(!1);
				} catch (e) {
					C(e);
				}
			}
		}
		async function se() {
			i.value && (re({
				...i.value,
				offset: Math.max(0, i.value.offset - i.value.limit)
			}), await k());
		}
		async function ce() {
			i.value && m.value?.metadata.canonical.hasMore && (re({
				...i.value,
				offset: i.value.offset + i.value.limit
			}), await k());
		}
		async function le(e) {
			if (e.state?.selectoNested !== !0 || typeof e.state.nestedStateRaw != "string") return;
			let t = nb(e.state);
			T(), a.value = t.raw, o.value = !0, c.value = t.error, l.value = t.refusal ?? null, await O();
		}
		async function ue(e, t = null, n = null) {
			return T(), a.value = e, o.value = !0, c.value = t, l.value = n, O();
		}
		t({ restoreState: ue }), Vn(() => n.context, (e) => {
			if (!v) {
				if (r.value = e, o.value || c.value) v = !0, O();
				else if (e) {
					v = !0;
					try {
						E(e);
					} catch (e) {
						s.value = !0, C(e);
					}
				}
			}
		}, { immediate: !0 });
		function de() {
			n.urlState !== "disabled" && window.addEventListener("popstate", le);
		}
		return Dr(de), vr(de), yr(() => {
			T(), window.removeEventListener("popstate", le);
		}), Ar(() => {
			T(), window.removeEventListener("popstate", le);
		}), (t, n) => (B(), V("section", $x, [
			U("div", eS, [
				U("button", {
					type: "button",
					class: "selecto-button",
					onClick: D
				}, "New nested query"),
				e.urlState === "disabled" ? K("", !0) : (B(), V("button", {
					key: 0,
					type: "button",
					class: "selecto-button",
					onClick: A
				}, M(e.urlState === "private" ? "Save private state" : "Update permalink"), 1)),
				e.urlState === "shareable" && x.value ? (B(), V("a", {
					key: 1,
					class: "selecto-button",
					href: x.value
				}, "Permalink", 8, tS)) : K("", !0),
				e.urlState === "shareable" && b.value ? (B(), V("a", {
					key: 2,
					class: "selecto-button",
					href: b.value,
					target: "_blank",
					rel: "noopener",
					"data-selecto-api-console": ""
				}, "API", 8, nS)) : K("", !0)
			]),
			u.value ? (B(), V("div", {
				key: 0,
				role: "alert",
				class: "selecto-alert",
				"data-selecto-refusal-reason": d.value?.reason,
				"data-selecto-refusal-family": d.value?.family
			}, M(u.value), 9, rS)) : K("", !0),
			p.value ? (B(), V("p", {
				key: 1,
				role: "status",
				"data-selecto-refusal-reason": f.value?.reason,
				"data-selecto-refusal-family": f.value?.family
			}, M(p.value), 9, iS)) : K("", !0),
			r.value ? K("", !0) : (B(), V("p", aS, "Nested detail is unavailable for this publication.")),
			U("div", oS, [i.value && r.value ? (B(), H(Qx, {
				key: 0,
				"model-value": i.value,
				features: r.value.features,
				"onUpdate:modelValue": re
			}, null, 8, ["model-value", "features"])) : K("", !0), U("main", null, [
				U("div", sS, [
					U("button", {
						type: "button",
						class: "selecto-button selecto-button--primary",
						onClick: k
					}, "Run query"),
					h.value ? (B(), V("button", {
						key: 0,
						type: "button",
						class: "selecto-button",
						onClick: T
					}, "Cancel")) : K("", !0),
					U("span", cS, M(h.value ? "Running…" : ""), 1)
				]),
				W(hv, {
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
				m.value && i.value ? (B(), V("nav", lS, [
					U("button", {
						type: "button",
						class: "selecto-button",
						disabled: i.value.offset === 0 || h.value,
						onClick: se
					}, "Previous", 8, uS),
					U("span", null, M(m.value.metadata.canonical.hasMore ? "More rows available" : "No more rows"), 1),
					U("button", {
						type: "button",
						class: "selecto-button",
						disabled: !m.value.metadata.canonical.hasMore || h.value || i.value.offset + i.value.limit > 1e5,
						onClick: ce
					}, "Next", 8, dS)
				])) : K("", !0)
			])]),
			U("details", fS, [
				n[1] ||= U("summary", null, "Nested state", -1),
				U("label", pS, [n[0] ||= U("span", null, "Nested state JSON", -1), U("textarea", {
					value: a.value,
					"aria-label": "Nested state JSON",
					rows: "10",
					spellcheck: "false",
					onInput: ie
				}, null, 40, mS)]),
				U("button", {
					type: "button",
					class: "selecto-button",
					onClick: O
				}, "Import state")
			])
		]));
	}
});
//#endregion
//#region src/composables/useDragReorder.ts
function gS(e) {
	let t = /* @__PURE__ */ I(null);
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
}, kS = ["aria-label"], AS = { class: "selecto-picker-heading" }, jS = ["aria-expanded", "aria-label"], MS = "(max-width: 620px)", NS = /* @__PURE__ */ sr({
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
		let r = e, i = n, a = $h(), o = (e, t) => a.value(e, t), s = /* @__PURE__ */ I(null), c = /* @__PURE__ */ I(null), l = /* @__PURE__ */ I(null), u = /* @__PURE__ */ I(null), d = /* @__PURE__ */ I(""), f = /* @__PURE__ */ I(!1), p = /* @__PURE__ */ I(!1), m = q(() => f.value && p.value), h = /* @__PURE__ */ Lt({}), g = null, _ = q(() => d.value.trim().toLocaleLowerCase()), v = q(() => r.items.filter((e) => !e.field?.pickerHidden || e.picked)), y = q(() => mh(v.value, r.rootLabel)), b = q(() => {
			let e = _.value;
			return e ? y.value.flatMap((t) => {
				if (t.label.toLocaleLowerCase().includes(e)) return [t];
				let n = t.items.filter((t) => `${t.label} ${t.detail} ${t.id} ${t.searchText ?? ""}`.toLocaleLowerCase().includes(e));
				return n.length > 0 ? [{
					...t,
					items: n
				}] : [];
			}) : y.value;
		}), x = q(() => b.value.reduce((e, t) => e + t.items.length, 0));
		function S(e) {
			return h[e] ?? e === "";
		}
		function C(e, t) {
			h[e] = t.target.open;
		}
		Vn(_, (e, t) => {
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
			f.value = !0, await xn(), u.value?.focus();
		}
		function T(e) {
			if (!f.value) return;
			let t = c.value?.contains(document.activeElement) ?? !1;
			f.value = !1, (e || t) && l.value && getComputedStyle(l.value).display !== "none" && l.value.focus();
		}
		function ne(e) {
			f.value && (e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), T(!0)) : m.value && c.value && oc(c.value, e));
		}
		function re(e) {
			f.value && s.value && e.target instanceof Node && !s.value.contains(e.target) && T(!1);
		}
		let ie = null;
		function E() {
			p.value = ie?.matches ?? !1, T(!1);
		}
		return Dr(() => {
			ie = typeof globalThis.matchMedia == "function" ? globalThis.matchMedia(MS) : null, p.value = ie?.matches ?? !1, ie?.addEventListener?.("change", E), document.addEventListener("click", re);
		}), Ar(() => {
			ie?.removeEventListener?.("change", E), document.removeEventListener("click", re);
		}), t({
			openAvailable: te,
			closeAvailable: T
		}), (t, n) => (B(), V("div", {
			ref_key: "root",
			ref: s,
			class: j(["selecto-list-picker", { "is-available-open": f.value }])
		}, [U("div", {
			ref_key: "sheet",
			ref: c,
			class: "selecto-picker-pane selecto-picker-available-pane",
			role: m.value ? "dialog" : void 0,
			"aria-modal": m.value ? "true" : void 0,
			"aria-label": m.value ? `Available ${e.noun}` : void 0,
			onKeydown: ne
		}, [
			U("div", bS, [
				U("span", null, M(o("picker.available")), 1),
				U("button", {
					class: "selecto-picker-available-close",
					type: "button",
					"aria-label": `Close available ${e.noun}`,
					onClick: n[0] ||= (e) => T(!0)
				}, M(o("picker.close")), 9, xS),
				U("span", null, M(x.value), 1)
			]),
			Pn(U("input", {
				ref_key: "searchInput",
				ref: u,
				"onUpdate:modelValue": n[1] ||= (e) => d.value = e,
				class: "selecto-picker-filter",
				type: "search",
				"aria-label": e.searchLabel,
				placeholder: e.searchLabel
			}, null, 8, SS), [[Wo, d.value]]),
			U("div", CS, [(B(!0), V(z, null, R(b.value, (t) => (B(), V("details", {
				key: t.key,
				class: "selecto-picker-group",
				"data-section": t.key || "root",
				open: S(t.key),
				onToggle: (e) => C(t.key, e)
			}, [U("summary", null, [G(M(t.label), 1), U("small", null, M(t.items.length), 1)]), U("div", TS, [(B(!0), V(z, null, R(t.items, (n) => (B(), V("button", {
				key: n.id,
				class: j(["selecto-picker-choice", L(yh)(n.toneKey ?? n.sectionFieldId, n.picked === !0)]),
				type: "button",
				"aria-label": n.ariaLabel,
				"aria-disabled": n.picked && !e.repeatable ? "true" : void 0,
				title: typeof n.field?.metadata?.description == "string" ? n.field.metadata.description : n.picked && !e.repeatable ? L($p) : void 0,
				onClick: (e) => w(n)
			}, [U("span", null, [
				U("strong", null, M(t.key ? L(_h)(n.label, t.label) : n.label), 1),
				U("small", null, M(n.detail), 1),
				n.badge ? (B(), V("em", DS, M(n.badge), 1)) : K("", !0)
			]), n.picked && !e.repeatable ? (B(), H(L(Bm), {
				key: 0,
				"aria-hidden": "true"
			})) : (B(), H(L(Zm), {
				key: 1,
				"aria-hidden": "true"
			}))], 10, ES))), 128))])], 40, wS))), 128)), b.value.length === 0 ? (B(), V("div", OS, M(d.value.trim() ? e.noMatchLabel : e.allSetLabel), 1)) : K("", !0)])
		], 40, yS), U("div", {
			class: "selecto-picker-pane selecto-picker-set-pane",
			"aria-label": e.setLabel
		}, [U("div", AS, [
			U("span", null, M(o("picker.set")), 1),
			U("button", {
				ref_key: "toggle",
				ref: l,
				class: "selecto-picker-available-toggle",
				type: "button",
				"aria-expanded": f.value ? "true" : "false",
				"aria-label": `Show available ${e.noun}`,
				onClick: ee
			}, M(o("picker.available")), 9, jS),
			U("span", null, M(e.setCount), 1)
		]), Hr(t.$slots, "default")], 8, kS)], 2));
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
}, gC = /* @__PURE__ */ sr({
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
		let n = e, r = q(() => n.features?.includes("null_handling_auto") === !0), i = t, a = gS((e, t) => s(e, t)), o = () => n.modelValue.map((e, t) => t);
		function s(e, t) {
			let r = vS(o(), e, t);
			i("update:modelValue", r.map((e) => n.modelValue[e]), r);
		}
		let c = q(() => n.fields.map((e) => ({
			...e,
			preset: e.metadata?.aggregatePreset
		}))), l = q(() => c.value.map((e) => {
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
		let d = q(() => n.fields.filter((e) => !e.metadata?.aggregatePreset)), f = (e) => d.value.find((t) => t.id === e) ?? c.value.find((t) => t.preset?.field === e), p = (e) => {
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
			return t ? jl(ne(e.function, t.type)) : [];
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
		function E(e, t, n) {
			let r = e + t, i = n.currentTarget.closest(".selecto-picker-set");
			w(e, t), i && xn(() => {
				let e = i.querySelectorAll(".selecto-picker-grip");
				e[Math.max(0, Math.min(r, e.length - 1))]?.focus();
			});
		}
		function ae(e) {
			return n.graphMeasures?.[e] ?? {};
		}
		function D(e) {
			return e.alias || p(e.field) || e.field;
		}
		function O(e) {
			return e.target.value;
		}
		function k(e) {
			let t = O(e).trim().toLowerCase();
			return /^[a-z][a-z0-9_]{0,31}$/u.test(t) ? t : void 0;
		}
		function oe(e) {
			return oy(e, f(e.field), n.transformCatalog ?? []);
		}
		function A(e, t) {
			let r = ny(n.graphMeasures ?? [], n.modelValue.length);
			r[e] = {
				...r[e],
				...t
			}, i("update:graphMeasures", r);
		}
		function se(e, t, n) {
			let r = oe(t).find((e) => e.id === n);
			A(e, { transform: r ? sy(r) : void 0 });
		}
		return (t, n) => (B(), V("section", PS, [U("div", FS, [U("h2", null, M(e.title), 1), U("span", null, M(e.modelValue.length), 1)]), W(NS, {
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
			default: Nn(() => [n[20] ||= U("p", { class: "selecto-picker-hint" }, "Choose domain columns or curated presets, then configure functions, labels, formats, and buckets. Drag or use arrows to reorder.", -1), U("div", IS, [(B(!0), V(z, null, R(e.modelValue, (t, i) => (B(), V("article", {
				key: `${t.field}:${i}`,
				class: j(["selecto-picker-set-item", [L(yh)(t.field, !0), { "is-dragging": L(a).draggingIndex.value === i }]]),
				draggable: "true",
				onDragstart: (e) => L(a).dragStart(i, e),
				onDragover: n[0] ||= (e) => L(a).dragOver(e),
				onDrop: (e) => L(a).drop(i, e),
				onDragend: n[1] ||= (e) => L(a).dragEnd()
			}, [
				U("button", {
					class: "selecto-picker-grip",
					type: "button",
					title: "Drag to reorder",
					"aria-label": `Drag ${t.alias || p(t.field)} to reorder`,
					onKeydown: [as(rs((e) => E(i, -1, e), ["prevent"]), ["up"]), as(rs((e) => E(i, 1, e), ["prevent"]), ["down"])]
				}, "⠿", 40, RS),
				U("span", zS, [U("strong", null, M(t.alias || p(t.field)), 1), U("small", null, M(re(t.function)) + " · " + M(p(t.field)), 1)]),
				U("span", BS, [
					U("button", {
						type: "button",
						disabled: i === 0,
						"aria-label": `Move ${p(t.field)} up`,
						onClick: (e) => w(i, -1)
					}, "↑", 8, VS),
					U("button", {
						type: "button",
						disabled: i === e.modelValue.length - 1,
						"aria-label": `Move ${p(t.field)} down`,
						onClick: (e) => w(i, 1)
					}, "↓", 8, HS),
					U("button", {
						type: "button",
						"aria-label": `Remove ${p(t.field)}`,
						onClick: (e) => C(i)
					}, "×", 8, US)
				]),
				U("details", WS, [n[19] ||= U("summary", null, "Configure", -1), U("div", GS, [
					U("label", null, [n[2] ||= U("span", null, "Function", -1), U("select", {
						value: t.function,
						"aria-label": `Aggregate function for ${p(t.field)}`,
						onChange: (e) => _(i, e)
					}, [(B(!0), V(z, null, R(te(t), (e) => (B(), V("option", {
						key: e,
						value: e
					}, M(re(e)), 9, qS))), 128))], 40, KS)]),
					U("label", null, [n[3] ||= U("span", null, "Measure label", -1), U("input", {
						value: t.alias ?? "",
						"aria-label": `Measure label for ${p(t.field)}`,
						maxlength: "80",
						placeholder: "Generated label",
						onInput: (e) => v(i, e)
					}, null, 40, JS)]),
					T(t).length > 0 ? (B(), V("label", YS, [n[5] ||= U("span", null, "Format", -1), U("select", {
						value: t.format ?? "",
						"aria-label": `Aggregate format for ${p(t.field)}`,
						onChange: (e) => y(i, e)
					}, [n[4] ||= U("option", { value: "" }, "Default", -1), (B(!0), V(z, null, R(T(t), (e) => (B(), V("option", {
						key: e.value,
						value: e.value
					}, M(e.label), 9, ZS))), 128))], 40, XS)])) : K("", !0),
					t.function === "sum" ? (B(), V("label", QS, [n[7] ||= U("span", null, "NULL handling", -1), U("select", {
						value: b(t),
						"aria-label": `NULL handling for ${p(t.field)}`,
						onChange: (e) => x(i, e)
					}, [
						n[6] ||= U("option", { value: "sql" }, "Keep SQL SUM behavior", -1),
						e.allowNullZero === !1 ? K("", !0) : (B(), V("option", eC, "Always treat NULL as 0")),
						r.value ? (B(), V("option", tC, "Automatic for view")) : K("", !0)
					], 40, $S)])) : K("", !0),
					e.graphMeasures ? (B(), V(z, { key: 2 }, [
						U("label", null, [n[9] ||= U("span", null, "Series style", -1), U("select", {
							value: ae(i).chartType ?? "auto",
							"aria-label": `Series style for ${D(t)}`,
							onChange: (e) => A(i, { chartType: O(e) })
						}, [...n[8] ||= [
							U("option", { value: "auto" }, "Use chart default", -1),
							U("option", { value: "bar" }, "Bar", -1),
							U("option", { value: "line" }, "Line", -1),
							U("option", { value: "area" }, "Area", -1)
						]], 40, nC)]),
						U("label", null, [n[11] ||= U("span", null, "Y axis", -1), U("select", {
							value: ae(i).axis ?? "auto",
							"aria-label": `Y axis for ${D(t)}`,
							onChange: (e) => A(i, { axis: O(e) })
						}, [...n[10] ||= [
							U("option", { value: "auto" }, "Automatic", -1),
							U("option", { value: "left" }, "Left", -1),
							U("option", { value: "right" }, "Right", -1)
						]], 40, rC)]),
						U("label", null, [n[12] ||= U("span", null, "Stack group", -1), U("input", {
							value: ae(i).stack ?? "",
							maxlength: "32",
							pattern: "[a-z][a-z0-9_]*",
							placeholder: "e.g. expenses",
							"aria-label": `Stack group for ${D(t)}`,
							onChange: (e) => A(i, { stack: k(e) })
						}, null, 40, iC)]),
						U("div", aC, [
							n[14] ||= U("span", null, "Series color", -1),
							U("input", {
								type: "color",
								value: ae(i).color ?? "#55d6be",
								disabled: !ae(i).color,
								"aria-label": `Color for ${D(t)}`,
								onInput: (e) => A(i, { color: O(e) })
							}, null, 40, oC),
							U("label", sC, [U("input", {
								type: "checkbox",
								checked: !ae(i).color,
								onChange: (e) => A(i, { color: e.target.checked ? void 0 : "#55d6be" })
							}, null, 40, cC), n[13] ||= U("span", null, "Automatic contrasting color", -1)])
						]),
						U("label", null, [n[16] ||= U("span", null, "Transform", -1), U("select", {
							value: ae(i).transform?.type ?? "",
							"aria-label": `Analytical transform for ${D(t)}`,
							onChange: (e) => se(i, t, O(e))
						}, [n[15] ||= U("option", { value: "" }, "None", -1), (B(!0), V(z, null, R(oe(t), (e) => (B(), V("option", {
							key: e.id,
							value: e.id
						}, M(e.label), 9, uC))), 128))], 40, lC)]),
						ae(i).transform?.type === "moving_average" ? (B(), V("label", dC, [n[17] ||= U("span", null, "Moving window", -1), U("input", {
							type: "number",
							min: "2",
							max: "365",
							value: ae(i).transform.window ?? 3,
							"aria-label": `Moving-average window for ${D(t)}`,
							onChange: (e) => A(i, { transform: {
								...ae(i).transform,
								window: Number(O(e))
							} })
						}, null, 40, fC)])) : K("", !0)
					], 64)) : K("", !0),
					["buckets", "age_buckets"].includes(t.function) ? (B(), V("label", pC, [n[18] ||= U("span", null, "Bucket ranges", -1), U("input", {
						value: t.bucketRanges ?? "",
						"aria-label": `Bucket ranges for ${p(t.field)}`,
						placeholder: "0-10, 11-25, 26+",
						onInput: (e) => S(i, e)
					}, null, 40, mC)])) : K("", !0)
				])])
			], 42, LS))), 128)), e.modelValue.length === 0 ? (B(), V("div", hC, "Choose aggregate fields or curated measures from Available.")) : K("", !0)])]),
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
}, CC = /* @__PURE__ */ sr({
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
		let n = e, r = t, i = `${n.id}-results`, a = /* @__PURE__ */ I(n.modelValue === void 0 || n.modelValue === null ? "" : String(n.modelValue)), o = /* @__PURE__ */ I([]), s = /* @__PURE__ */ I(!1), c = /* @__PURE__ */ I(-1), l = /* @__PURE__ */ I("Search by name, key, ID, or location."), u = q(() => n.input.lookup?.minimumQueryLength ?? 2), d, f = null;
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
		return Ar(() => {
			d && clearTimeout(d), f?.abort();
		}), (t, n) => (B(), V("div", _C, [
			Pn(U("input", {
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
					n[1] ||= as(rs((e) => v(1), ["prevent"]), ["down"]),
					n[2] ||= as(rs((e) => v(-1), ["prevent"]), ["up"]),
					as(_, ["enter"]),
					as(y, ["escape"])
				],
				onBlur: b
			}, null, 40, vC), [[Wo, a.value]]),
			Pn(U("ul", {
				id: i,
				class: "selecto-action-lookup__results",
				role: "listbox",
				"aria-label": `${e.input.label} results`
			}, [(B(!0), V(z, null, R(o.value, (e, t) => (B(), V("li", {
				id: `${i}-${t}`,
				key: e.value,
				role: "option",
				"aria-selected": t === c.value ? "true" : "false",
				class: j({ "is-active": t === c.value }),
				onMousedown: rs((t) => g(e), ["prevent"])
			}, [U("strong", null, M(e.label), 1), e.description ? (B(), V("small", xC, M(e.description), 1)) : K("", !0)], 42, bC))), 128))], 8, yC), [[io, s.value]]),
			U("small", SC, M(l.value), 1)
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
}, LC = ["disabled"], RC = ["disabled"], zC = ["disabled"], BC = /* @__PURE__ */ sr({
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
		let n = pc(), r = hs(), i = e, a = /* @__PURE__ */ I(null), o = t, s = `selecto-action-${i.action.id.replace(/[^a-z0-9_-]/giu, "-")}`, c = /* @__PURE__ */ Lt({}), l = /* @__PURE__ */ Lt(Object.fromEntries(i.groups.map((e) => [e.markerId, { ...e.inputs }]))), u = /* @__PURE__ */ I(null), d = /* @__PURE__ */ I(!1), f = null, p = /* @__PURE__ */ I(null), m = q(() => u.value?.inputs ?? i.action.inputs), h = /* @__PURE__ */ sr({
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
					return o = n.type === "lookup" ? Wa(CC, {
						id: r,
						input: n,
						adapter: i.adapter,
						domainId: i.domainId,
						actionId: i.action.id,
						selectedIds: i.selectedIds,
						modelValue: e.modelValue,
						disabled: d.value,
						"onUpdate:modelValue": (e) => t("update:modelValue", e)
					}) : n.type === "select" ? Wa("select", {
						...a,
						value: e.modelValue == null ? "" : String(e.modelValue),
						onChange: (e) => {
							let r = e.target.value, i = n.choices.find((e) => String(e.value) === r);
							t("update:modelValue", r === "" ? void 0 : i?.value ?? r);
						}
					}, [Wa("option", { value: "" }, "Choose…"), ...n.choices.map((e) => Wa("option", { value: String(e.value) }, e.label))]) : n.type === "textarea" ? Wa("textarea", {
						...a,
						maxlength: n.maxLength,
						value: e.modelValue ?? "",
						onInput: (e) => t("update:modelValue", e.target.value)
					}) : n.type === "boolean" ? Wa("input", {
						...a,
						type: "checkbox",
						checked: e.modelValue === !0,
						onChange: (e) => t("update:modelValue", e.target.checked)
					}) : Wa("input", {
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
					}), Wa("label", { class: "selecto-control selecto-action-field" }, [Wa("span", [n.label, n.required ? Wa("em", "Required") : null]), o]);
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
		return sc(a, { onEscape: () => {
			d.value || o("close");
		} }), Dr(b), (t, i) => (B(), H(nr, { to: L(n) }, [U("div", Sa({ class: "selecto-modal-backdrop selecto-action-dialog-backdrop" }, L(r), { onClick: i[2] ||= rs((e) => o("close"), ["self"]) }), [U("section", {
			ref_key: "dialog",
			ref: a,
			class: "selecto-action-dialog",
			tabindex: "-1",
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": `${s}-title`,
			"aria-describedby": `${s}-description`
		}, [
			U("header", null, [U("div", null, [
				i[3] ||= U("p", { class: "selecto-eyebrow" }, "Selected-row action", -1),
				U("h2", { id: `${s}-title` }, M(e.action.label), 9, TC),
				U("p", { id: `${s}-description` }, M(e.action.description || `${e.selectedIds.length} selected row${e.selectedIds.length === 1 ? "" : "s"}.`), 9, EC)
			]), U("button", {
				class: "selecto-modal-close",
				type: "button",
				"aria-label": "Close action dialog",
				onClick: i[0] ||= (e) => o("close")
			}, "×")]),
			U("div", DC, [
				p.value ? (B(), V("div", OC, M(p.value), 1)) : K("", !0),
				U("section", kC, [U("div", null, [i[4] ||= U("h3", { id: "selecto-action-selection-heading" }, "Selection", -1), U("span", null, M(e.selectedIds.length) + " rows", 1)]), e.groups.length > 0 ? (B(), V("div", AC, [(B(!0), V(z, null, R(e.groups, (t) => (B(), V("article", {
					key: t.markerId,
					class: "selecto-action-group-card"
				}, [
					U("header", { style: fe({ borderColor: S(t.markerId)?.color }) }, [
						U("span", {
							class: "selecto-action-marker selecto-action-marker--filled",
							style: fe(C(t.markerId)),
							"aria-hidden": "true"
						}, M(S(t.markerId)?.symbol), 5),
						U("strong", null, M(S(t.markerId)?.label), 1),
						U("small", null, M(t.selectedIds.length) + " rows", 1)
					], 4),
					U("ul", null, [(B(!0), V(z, null, R(t.selectedIds, (t) => (B(), V("li", { key: te(t) }, [U("strong", null, M(t), 1), (B(!0), V(z, null, R(e.action.selection.rowDetails, (e) => (B(), V("span", { key: e.id }, M(e.label) + ": " + M(w(t, e.field)), 1))), 128))]))), 128))]),
					e.action.selection.groupInputs.length > 0 ? (B(), V("div", jC, [(B(!0), V(z, null, R(e.action.selection.groupInputs, (e) => (B(), H(L(h), {
						key: e.id,
						input: e,
						"model-value": _(t.markerId, e.id),
						"onUpdate:modelValue": (n) => v(t.markerId, e.id, n)
					}, null, 8, [
						"input",
						"model-value",
						"onUpdate:modelValue"
					]))), 128))])) : K("", !0)
				]))), 128))])) : (B(), V("ul", MC, [(B(!0), V(z, null, R(e.selectedRows, (t) => (B(), V("li", { key: te(t.id) }, [U("strong", null, M(t.id), 1), (B(!0), V(z, null, R(e.action.selection.rowDetails, (e) => (B(), V("span", { key: e.id }, M(e.label) + ": " + M(ee(t.row[e.field])), 1))), 128))]))), 128))]))]),
				m.value.length > 0 ? (B(), V("section", NC, [i[5] ||= U("h3", { id: "selecto-action-inputs-heading" }, "Action details", -1), (B(!0), V(z, null, R(m.value, (e) => (B(), H(L(h), {
					key: e.id,
					input: e,
					"model-value": c[e.id],
					"onUpdate:modelValue": (t) => g(e.id, t)
				}, null, 8, [
					"input",
					"model-value",
					"onUpdate:modelValue"
				]))), 128))])) : K("", !0),
				u.value ? (B(), V("section", PC, [
					i[6] ||= U("strong", null, "Preview ready", -1),
					U("p", null, M(u.value.summary || `${u.value.selectedCount ?? e.selectedIds.length} rows are ready.`), 1),
					u.value.expiresAt ? (B(), V("small", FC, "Expires " + M(u.value.expiresAt), 1)) : K("", !0)
				])) : d.value ? (B(), V("section", IC, [...i[7] ||= [U("strong", null, "Preparing preview…", -1)]])) : K("", !0)
			]),
			U("footer", null, [
				U("button", {
					class: "selecto-button",
					type: "button",
					disabled: d.value,
					onClick: i[1] ||= (e) => o("close")
				}, "Cancel", 8, LC),
				U("button", {
					class: "selecto-button",
					type: "button",
					disabled: d.value,
					onClick: b
				}, M(d.value ? "Working…" : "Preview"), 9, RC),
				U("button", {
					class: j(["selecto-button selecto-button--primary", { "selecto-button--danger": e.action.destructive }]),
					type: "button",
					disabled: d.value || !u.value,
					onClick: x
				}, M(e.action.submitLabel), 11, zC)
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
}, ew = /* @__PURE__ */ sr({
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
		let o = q(() => n.modelValue.map((e) => n.fields.find((t) => t.id === e) ?? {
			id: e,
			label: e,
			type: "unknown"
		})), s = q(() => {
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
			u(e, t), i && xn(() => {
				let e = i.querySelectorAll(".selecto-picker-grip");
				e[Math.max(0, Math.min(r, e.length - 1))]?.focus();
			});
		}
		return (t, n) => (B(), V("section", {
			class: j(["selecto-panel selecto-selection-picker", e.pickerClass]),
			"aria-label": e.ariaLabel ?? e.title
		}, [U("div", HC, [U("h2", null, M(e.title), 1), U("span", null, M(e.modelValue.length), 1)]), W(NS, {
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
			default: Nn(() => [e.hint ? (B(), V("p", UC, M(e.hint), 1)) : K("", !0), U("div", WC, [(B(!0), V(z, null, R(o.value, (r, a) => (B(), V("article", {
				key: e.repeatable ? `${r.id}:${a}` : r.id,
				class: j(["selecto-picker-set-item", [L(yh)(r.id, !0), { "is-dragging": L(i).draggingIndex.value === a }]]),
				draggable: "true",
				onDragstart: (e) => L(i).dragStart(a, e),
				onDragover: n[0] ||= (e) => L(i).dragOver(e),
				onDrop: (e) => L(i).drop(a, e),
				onDragend: n[1] ||= (e) => L(i).dragEnd()
			}, [
				U("button", {
					class: "selecto-picker-grip",
					type: "button",
					title: "Drag to reorder",
					"aria-label": `Drag ${r.label} to reorder`,
					onKeydown: [as(rs((e) => d(a, -1, e), ["prevent"]), ["up"]), as(rs((e) => d(a, 1, e), ["prevent"]), ["down"])]
				}, [W(L(Km), { "aria-hidden": "true" })], 40, KC),
				U("span", qC, [
					U("strong", null, M(r.label), 1),
					U("small", null, M(r.id) + " · " + M(r.type), 1),
					r.relationship?.cardinality === "many" ? (B(), V("em", JC, " Nested table · " + M(r.relationship.collectionLabel), 1)) : K("", !0)
				]),
				U("span", YC, [
					U("button", {
						type: "button",
						disabled: a === 0,
						"aria-label": `Move ${r.label} up`,
						onClick: (e) => u(a, -1)
					}, [W(L(Rm), { "aria-hidden": "true" })], 8, XC),
					U("button", {
						type: "button",
						disabled: a === o.value.length - 1,
						"aria-label": `Move ${r.label} down`,
						onClick: (e) => u(a, 1)
					}, [W(L(Lm), { "aria-hidden": "true" })], 8, ZC),
					U("button", {
						type: "button",
						"aria-label": `Remove ${r.label}`,
						onClick: (e) => l(a)
					}, [W(L(th), { "aria-hidden": "true" })], 8, QC)
				]),
				Hr(t.$slots, "config", {
					field: r,
					index: a
				})
			], 42, GC))), 128)), o.value.length === 0 ? (B(), V("div", $C, M(e.emptyLabel), 1)) : K("", !0)])]),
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
], pw = { class: "selecto-selection-config__checkbox" }, mw = ["checked", "onChange"], hw = /* @__PURE__ */ sr({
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
		let n = e, r = t, i = q(() => n.occurrences ? n.occurrences.map((e) => e.field) : n.modelValue);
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
		let o = q(() => n.kind === "group" ? "Groups are ordered. Configure the formats and buckets available for each field." : `${n.fields.some((e) => e.relationship?.cardinality === "many") ? "Related to-many fields share an inline nested table. Configure labels and display formats per field." : "Drag or use arrows to reorder columns. Configure labels and display formats per column."} ${n.repeatable ? Zp : Qp}`);
		function s(e, t = e.map(() => null)) {
			if (n.occurrences) {
				let i = n.occurrences;
				r("update:occurrences", Jp(i, t, (t) => ({ field: e[t] })).map((t, n) => t.field === e[n] ? t : { field: e[n] }));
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
		return (t, n) => (B(), H(ew, {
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
			config: Nn(({ field: t, index: r }) => [U("details", tw, [n[7] ||= U("summary", null, "Configure", -1), U("div", nw, [
				U("label", null, [U("span", null, M(e.kind === "group" ? "Group label" : "Column label"), 1), U("input", {
					value: a(t.id, r)?.alias ?? "",
					"aria-label": `${e.kind === "group" ? "Group" : "Column"} label for ${t.label}`,
					maxlength: "80",
					placeholder: "Use domain label",
					onInput: (e) => c(t.id, r, { alias: l(e) || void 0 })
				}, null, 40, rw)]),
				e.kind === "group" && !t.dimension && L(Nl)(t).length > 0 ? (B(), V("label", iw, [n[1] ||= U("span", null, "Group values", -1), U("select", {
					value: a(t.id, r)?.groupFormat ?? "",
					"aria-label": `Group values for ${t.label}`,
					onChange: (e) => f(t.id, r, e)
				}, [n[0] ||= U("option", { value: "" }, "Default", -1), (B(!0), V(z, null, R(L(Nl)(t), (e) => (B(), V("option", {
					key: e.value,
					value: e.value
				}, M(e.label), 9, ow))), 128))], 40, aw)])) : K("", !0),
				e.kind !== "group" && L(jl)(t.type).length > 0 ? (B(), V("label", sw, [n[3] ||= U("span", null, "Format", -1), U("select", {
					value: a(t.id, r)?.format ?? "",
					"aria-label": `Format for ${t.label}`,
					onChange: (e) => c(t.id, r, { format: d(e) })
				}, [n[2] ||= U("option", { value: "" }, "Default", -1), (B(!0), V(z, null, R(L(jl)(t.type), (e) => (B(), V("option", {
					key: e.value,
					value: e.value
				}, M(e.label), 9, lw))), 128))], 40, cw)])) : K("", !0),
				e.kind === "group" && m(a(t.id, r)?.groupFormat) ? (B(), V("label", uw, [n[4] ||= U("span", null, "Bucket ranges", -1), U("input", {
					value: a(t.id, r)?.bucketRanges ?? "",
					"aria-label": `Bucket ranges for ${t.label}`,
					placeholder: a(t.id, r)?.groupFormat === "custom_buckets" ? "today, yesterday, 2-7, 8+" : "0-10, 11-25, 26+ or */10",
					onInput: (e) => c(t.id, r, { bucketRanges: l(e) || void 0 })
				}, null, 40, dw)])) : K("", !0),
				e.kind === "group" && a(t.id, r)?.groupFormat === "text_prefix" ? (B(), V(z, { key: 3 }, [U("label", null, [n[5] ||= U("span", null, "Prefix length", -1), U("input", {
					type: "number",
					min: "1",
					max: "10",
					value: a(t.id, r)?.prefixLength ?? 2,
					"aria-label": `Prefix length for ${t.label}`,
					onInput: (e) => c(t.id, r, { prefixLength: p(l(e)) })
				}, null, 40, fw)]), U("label", pw, [U("input", {
					type: "checkbox",
					checked: a(t.id, r)?.excludeArticles !== !1,
					onChange: (e) => c(t.id, r, { excludeArticles: u(e) })
				}, null, 40, mw), n[6] ||= U("span", null, "Ignore leading A, An, and The", -1)])], 64)) : K("", !0)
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
}, ww = /* @__PURE__ */ sr({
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
			let t = Fl(e);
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
			let r = Lr("FilterGroupEditor", !0);
			return B(), V("div", { class: j(["selecto-filter-group", { "selecto-filter-group--nested": e.depth > 0 }]) }, [U("div", gw, [e.allowRecursive && e.modelValue.items.length > 1 ? (B(), V("div", _w, [U("label", null, [n[2] ||= U("span", null, "Combine filters", -1), U("select", {
				class: "selecto-compact-select",
				value: e.modelValue.conjunction,
				"aria-label": e.depth === 0 ? "Combine filters" : "Combine nested filters",
				onChange: c
			}, [n[1] ||= U("option", { value: "and" }, "All filters must match (AND)", -1), U("option", {
				value: "or",
				disabled: !e.allowRecursive
			}, "Any filter can match (OR)", 8, yw)], 40, vw)]), n[3] ||= U("small", null, "This controls how the filters in this group work together.", -1)])) : e.depth > 0 ? (B(), V("div", bw, [...n[4] ||= [U("strong", null, "Nested filter group", -1), U("small", null, "Add two or more filters to choose AND or OR.", -1)]])) : K("", !0), U("div", xw, [
				e.allowAddRule ? (B(), V("button", {
					key: 0,
					class: "selecto-button selecto-button--small",
					type: "button",
					"aria-label": "Add filter",
					onClick: i
				}, [W(L(Zm), { "aria-hidden": "true" }), n[5] ||= G(" Filter ", -1)])) : K("", !0),
				e.allowRecursive ? (B(), V("button", {
					key: 1,
					class: "selecto-button selecto-button--small",
					type: "button",
					onClick: a
				}, [W(L(Gm), { "aria-hidden": "true" }), n[6] ||= G(" Nested Group ", -1)])) : K("", !0),
				e.depth > 0 ? (B(), V("button", {
					key: 2,
					class: "selecto-icon-button",
					type: "button",
					"aria-label": "Remove filter group",
					title: "Remove filter group",
					onClick: n[0] ||= (e) => t.$emit("remove")
				}, [W(L(eh), { "aria-hidden": "true" })])) : K("", !0)
			])]), e.modelValue.items.length === 0 ? (B(), V("div", Sw, "No filters selected")) : (B(), V("div", Cw, [(B(!0), V(z, null, R(e.modelValue.items, (t, n) => (B(), V(z, { key: p(t, n) }, [f(t) ? (B(), H(r, {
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
			])) : (B(), H(qh, {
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
}, Ew = { class: "selecto-panel__header" }, Dw = /* @__PURE__ */ sr({
	__name: "FilterBuilder",
	props: {
		fields: {},
		modelValue: {},
		allowRecursive: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = q(() => {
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
		let s = q(() => l(n.modelValue));
		function c(e) {
			let t = Fl(e);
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
		return (t, n) => (B(), V("section", Tw, [U("div", Ew, [n[1] ||= U("h2", null, "Filters", -1), U("span", null, M(s.value), 1)]), W(NS, {
			items: i.value,
			"search-label": "Filter available filters",
			noun: "filters",
			"set-count": s.value,
			repeatable: "",
			"no-match-label": "No matching filters",
			"all-set-label": "Every available filter is set",
			onChoose: a
		}, {
			default: Nn(() => [n[2] ||= U("p", { class: "selecto-picker-hint" }, "Filters are shared by Detail, Aggregate, and Graph views.", -1), W(ww, {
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
}, Lw = ["value"], Rw = ["value"], zw = { class: "selecto-control selecto-control--wide selecto-graph-options" }, Bw = ["value"], Vw = { class: "selecto-control selecto-control--wide selecto-graph-options" }, Hw = ["value"], Uw = { class: "selecto-rollup-control" }, Ww = ["checked"], Gw = { class: "selecto-rollup-control" }, Kw = ["checked"], qw = /* @__PURE__ */ sr({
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
		let t = e, n = q(() => Object.keys(t.palettes ?? {})), r = [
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
		return (t, a) => (B(), V("section", Ow, [
			a[18] ||= U("div", { class: "selecto-panel__header" }, [U("h2", null, "Chart")], -1),
			U("label", kw, [a[7] ||= U("span", null, "Chart type", -1), U("select", {
				value: e.modelValue,
				"aria-label": "Chart type",
				onChange: a[0] ||= (e) => t.$emit("update:modelValue", i(e))
			}, [(B(), V(z, null, R(r, (e) => U("option", {
				key: e.value,
				value: e.value
			}, M(e.label), 9, jw)), 64))], 40, Aw)]),
			U("label", Mw, [
				a[9] ||= U("span", null, "Separate series by", -1),
				U("select", {
					value: e.seriesGroup ?? "",
					"aria-label": "Separate series by",
					disabled: e.groups.length < 1,
					onChange: a[1] ||= (e) => t.$emit("update:seriesGroup", i(e) || void 0)
				}, [a[8] ||= U("option", { value: "" }, "One series per measure", -1), (B(!0), V(z, null, R(e.groups, (e) => (B(), V("option", {
					key: e.id,
					value: e.id
				}, M(e.label), 9, Pw))), 128))], 40, Nw),
				e.groups.length < 1 ? (B(), V("small", Fw, "Add a group to draw one series per group value.")) : K("", !0)
			]),
			n.value.length > 0 ? (B(), V("label", Iw, [a[11] ||= U("span", null, "Color palette", -1), U("select", {
				value: e.palette ?? "",
				"aria-label": "Color palette",
				onChange: a[2] ||= (e) => t.$emit("update:palette", i(e) || void 0)
			}, [a[10] ||= U("option", { value: "" }, "Default palette", -1), (B(!0), V(z, null, R(n.value, (e) => (B(), V("option", {
				key: e,
				value: e
			}, M(e), 9, Rw))), 128))], 40, Lw)])) : K("", !0),
			U("label", zw, [a[13] ||= U("span", null, "Value scale", -1), U("select", {
				value: e.valueScale ?? "linear",
				"aria-label": "Value scale",
				onChange: a[3] ||= (e) => t.$emit("update:valueScale", i(e))
			}, [...a[12] ||= [U("option", { value: "linear" }, "Linear", -1), U("option", { value: "log" }, "Logarithmic", -1)]], 40, Bw)]),
			U("label", Vw, [a[15] ||= U("span", null, "Relative multiplier", -1), U("select", {
				value: e.relativeMultiplier ?? "",
				"aria-label": "Relative multiplier",
				onChange: a[4] ||= (e) => t.$emit("update:relativeMultiplier", i(e) || null)
			}, [...a[14] ||= [
				U("option", { value: "" }, "Off", -1),
				U("option", { value: "min" }, "× min (lower is better)", -1),
				U("option", { value: "max" }, "× max (higher is better)", -1)
			]], 40, Hw)]),
			U("label", Uw, [U("input", {
				type: "checkbox",
				checked: !!e.showValues,
				onChange: a[5] ||= (e) => t.$emit("update:showValues", e.target.checked)
			}, null, 40, Ww), a[16] ||= U("span", null, [U("strong", null, "Show value labels on bars"), U("small", null, "Annotates bar tips with exact values and optional relative multipliers.")], -1)]),
			U("label", Gw, [U("input", {
				type: "checkbox",
				checked: e.showTable,
				onChange: a[6] ||= (e) => t.$emit("update:showTable", e.target.checked)
			}, null, 40, Kw), a[17] ||= U("span", null, [U("strong", null, "Show aggregate data below the graph"), U("small", null, "A series group draws one line or bar set per value. The table shows the underlying aggregate rows.")], -1)])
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
], rT = ["disabled", "aria-disabled"], iT = /* @__PURE__ */ sr({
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
		let n = e, r = t, i = $h(), a = (e, t) => i.value(e, t), o = q(() => n.pendingPage !== null && n.pendingPage !== void 0), s = q(() => o.value || n.locked === !0), c = q(() => Jw(n.page.number, n.page.size, n.response?.totalRows));
		function l(e, t) {
			s.value || n.loading || (e === "previous" ? r("previous") : e === "next" ? r("next") : t !== void 0 && r("page", t));
		}
		return (t, n) => (B(), V("nav", {
			class: j(["selecto-pagination", { "is-loading": o.value }]),
			"aria-label": "Results pagination, " + e.position,
			"aria-busy": o.value ? "true" : void 0
		}, [U("div", Xw, [
			U("strong", null, M(a("pagination.page", { number: e.page.number })), 1),
			e.response?.totalRows === void 0 ? e.response?.countDeferred ? (B(), V("span", Qw, "Counting…")) : K("", !0) : (B(), V("span", Zw, M(a("pagination.totalRows", { count: e.response.totalRows })), 1)),
			U("span", $w, M(o.value ? a("pagination.loadingPage", { number: e.pendingPage }) : ""), 1)
		]), U("div", eT, [
			U("button", {
				class: j(["selecto-button", { "is-loading": o.value && e.pendingControl === "previous" }]),
				type: "button",
				disabled: !s.value && (e.loading || !e.canPrevious),
				"aria-disabled": s.value ? "true" : void 0,
				onClick: n[0] ||= (e) => l("previous")
			}, [W(L(Vm), { "aria-hidden": "true" }), G(" " + M(a("pagination.previous")), 1)], 10, tT),
			(B(!0), V(z, null, R(c.value, (t) => (B(), V("button", {
				key: t,
				class: j(["selecto-button", { "is-loading": o.value && e.pendingControl === "page" && e.pendingPage === t }]),
				type: "button",
				"aria-label": "Page " + t,
				"aria-current": t === e.page.number ? "page" : void 0,
				disabled: !s.value && (e.loading || t === e.page.number),
				"aria-disabled": s.value ? "true" : void 0,
				onClick: (e) => l("page", t)
			}, M(t), 11, nT))), 128)),
			U("button", {
				class: j(["selecto-button", { "is-loading": o.value && e.pendingControl === "next" }]),
				type: "button",
				disabled: !s.value && (e.loading || !e.canNext),
				"aria-disabled": s.value ? "true" : void 0,
				onClick: n[1] ||= (e) => l("next")
			}, [G(M(a("pagination.next")) + " ", 1), W(L(Hm), { "aria-hidden": "true" })], 10, rT)
		])], 10, Yw));
	}
}), aT = {
	class: "selecto-promoted-filters",
	"aria-label": "View Controller quick filters"
}, oT = { class: "selecto-promoted-filters__heading" }, sT = ["disabled"], cT = { class: "selecto-promoted-filters__grid" }, lT = /* @__PURE__ */ sr({
	__name: "PromotedFilters",
	props: {
		fields: {},
		rules: {},
		loading: { type: Boolean }
	},
	emits: ["update:rule", "run"],
	setup(e) {
		return (t, n) => (B(), V("section", aT, [U("div", oT, [n[1] ||= U("div", null, [U("small", null, "View Controller"), U("strong", null, "Quick filters")], -1), U("button", {
			class: "selecto-button selecto-button--primary",
			type: "button",
			disabled: e.loading,
			onClick: n[0] ||= (e) => t.$emit("run")
		}, [W(L(Xm), { "aria-hidden": "true" }), G(" " + M(e.loading ? "Running" : "Run query"), 1)], 8, sT)]), U("div", cT, [(B(!0), V(z, null, R(e.rules, (n) => (B(), H(qh, {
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
], CT = { key: 2 }, wT = /* @__PURE__ */ sr({
	__name: "QueryLibraryPanel",
	props: {
		library: {},
		modelValue: {},
		section: { default: "all" }
	},
	emits: ["update:modelValue", "apply-view"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = q(() => n.library.views.find((e) => e.id === n.modelValue.view)), a = q(() => new Set(i.value?.segments ?? [])), o = q(() => /* @__PURE__ */ new Set([...a.value, ...n.modelValue.segments])), s = q(() => n.library.segments.filter((e) => o.value.has(e.id)).flatMap((e) => e.parameters).filter((e, t, n) => n.findIndex((t) => t.id === e.id) === t));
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
		return (t, n) => (B(), V("section", {
			class: "selecto-panel",
			"aria-label": e.section === "filters" ? "Governed filters" : "Query library"
		}, [U("div", dT, [U("h2", null, M(e.section === "filters" ? "Governed filters" : "Named views"), 1), U("span", null, M(e.section === "filters" ? o.value.size : +!!i.value), 1)]), U("div", fT, [
			e.section === "filters" ? K("", !0) : (B(), V(z, { key: 0 }, [
				n[2] ||= U("p", { class: "selecto-picker-hint" }, "Named views seed editable Detail columns and ordering once.", -1),
				U("label", pT, [n[1] ||= U("span", null, "Named view", -1), U("select", {
					value: e.modelValue.view ?? "",
					"aria-label": "Named query view",
					onChange: c
				}, [n[0] ||= U("option", { value: "" }, "Custom query", -1), (B(!0), V(z, null, R(e.library.views, (e) => (B(), V("option", {
					key: e.id,
					value: e.id
				}, M(e.label), 9, hT))), 128))], 40, mT)]),
				i.value?.description ? (B(), V("p", gT, M(i.value.description), 1)) : K("", !0)
			], 64)),
			e.section === "view" ? K("", !0) : (B(), V("p", _T, " Named segments add governed constraints alongside the visual filters. ")),
			e.section !== "view" && e.library.segments.length > 0 ? (B(), V("fieldset", vT, [n[3] ||= U("legend", null, "Segments", -1), (B(!0), V(z, null, R(e.library.segments, (e) => (B(), V("label", {
				key: e.id,
				class: "selecto-check-row"
			}, [U("input", {
				type: "checkbox",
				checked: o.value.has(e.id),
				disabled: a.value.has(e.id),
				onChange: (t) => l(e.id)
			}, null, 40, yT), U("span", null, [U("strong", null, M(e.label), 1), U("small", null, M(e.description ?? e.id), 1)])]))), 128))])) : K("", !0),
			e.section !== "view" && s.value.length > 0 ? (B(), V("div", bT, [(B(!0), V(z, null, R(s.value, (e) => (B(), V("label", {
				key: e.id,
				class: "selecto-control selecto-control--wide"
			}, [
				U("span", null, M(e.label) + M(e.required ? " *" : ""), 1),
				e.type === "boolean" ? (B(), V("select", {
					key: 0,
					value: String(f(e.id) ?? e.default ?? ""),
					"aria-label": e.label,
					onChange: (t) => u(e.id, h(t) === "true")
				}, [...n[4] ||= [
					U("option", { value: "" }, "Choose", -1),
					U("option", { value: "true" }, "True", -1),
					U("option", { value: "false" }, "False", -1)
				]], 40, xT)) : (B(), V("input", {
					key: 1,
					type: p(e.type),
					step: m(e.type),
					value: String(f(e.id) ?? e.default ?? ""),
					required: e.required,
					"aria-label": e.label,
					onInput: (t) => u(e.id, h(t))
				}, null, 40, ST)),
				e.description ? (B(), V("small", CT, M(e.description), 1)) : K("", !0)
			]))), 128))])) : K("", !0)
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
], KT = /* @__PURE__ */ sr({
	__name: "AggregateGrid",
	props: {
		response: {},
		filters: {},
		colorize: { type: Boolean },
		colorScale: {}
	},
	emits: ["drilldown"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = q(() => {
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
		}), a = /* @__PURE__ */ I([]), o = /* @__PURE__ */ I("");
		Vn(() => n.response, () => {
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
		let u = q(() => n.response.gridColor ? n.response.gridColor.maximum : i.value.grid ? MT(i.value.grid) : null);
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
		return (e, t) => i.value.grid ? (B(), V("section", PT, [
			t[1] ||= U("h2", null, "Aggregate grid", -1),
			t[2] ||= U("p", null, "Select cells or whole axes. Selections are combined as a union.", -1),
			U("button", {
				type: "button",
				disabled: !a.value.length,
				onClick: p
			}, "Drill down selected (" + M(a.value.length) + ")", 9, FT),
			U("button", {
				type: "button",
				disabled: !a.value.length,
				onClick: t[0] ||= (e) => a.value = []
			}, "Clear grid selection", 8, IT),
			o.value ? (B(), V("p", LT, M(o.value), 1)) : K("", !0),
			U("div", RT, [U("table", zT, [
				U("caption", null, M(i.value.grid.rowLabel) + " by " + M(i.value.grid.columnLabel) + ": " + M(i.value.grid.measureLabel), 1),
				U("thead", null, [U("tr", null, [U("th", BT, M(i.value.grid.rowLabel), 1), (B(!0), V(z, null, R(i.value.grid.columns, (e) => (B(), V("th", {
					key: e.key,
					scope: "col"
				}, [U("button", {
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
				}, M(e.label), 9, VT)]))), 128))])]),
				U("tbody", null, [(B(!0), V(z, null, R(i.value.grid.rows, (e) => (B(), V("tr", { key: e.key }, [U("th", HT, [U("button", {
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
				}, M(e.label), 9, UT)]), (B(!0), V(z, null, R(i.value.grid.columns, (t) => (B(), V("td", {
					key: t.key,
					style: fe(d(e.key, t.key)),
					"data-selecto-grid-heat": f(e.key, t.key)
				}, [U("button", {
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
				}, M(l(e.key, t.key)), 9, GT)], 12, WT))), 128))]))), 128))])
			])])
		])) : (B(), V("p", NT, M(i.value.error), 1));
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
}, fE = { class: "selecto-row-modal__footer" }, pE = /* @__PURE__ */ sr({
	__name: "RowDetailModal",
	props: {
		response: {},
		rowIndex: {},
		action: {},
		columnConfigs: {},
		rowActions: {}
	},
	emits: [
		"close",
		"navigate",
		"action"
	],
	setup(e, { emit: t }) {
		let n = pc(), r = hs(), i = e, a = t, o = q(() => (i.rowActions ?? []).filter((e) => {
			let t = l.value[e.selection.targetField], n = e.selection.eligibilityField;
			return (typeof t == "string" || typeof t == "number") && (!n || vg(l.value[n]));
		})), s = /* @__PURE__ */ I(null), c = `selecto-row-modal-title-${Math.random().toString(36).slice(2)}`, l = q(() => i.response.rows[i.rowIndex] ?? {}), u = q(() => i.response.columns.filter((e) => !e.hidden)), d = q(() => i.action?.payload.size ?? (i.action?.type === "iframe_modal" ? "xl" : "lg")), f = q(() => i.action?.payload.navigationEnabled !== !1), p = /* @__PURE__ */ new Set([
			"",
			"no-referrer",
			"no-referrer-when-downgrade",
			"origin",
			"origin-when-cross-origin",
			"same-origin",
			"strict-origin",
			"strict-origin-when-cross-origin",
			"unsafe-url"
		]), m = q(() => {
			let e = i.action?.payload.referrerPolicy;
			return e && p.has(e) ? e : "strict-origin-when-cross-origin";
		}), h = q(() => {
			let e = i.action?.payload.title;
			return e ? y(e, !1) : i.action?.name ?? "Record Details";
		}), g = q(() => {
			let e = i.action?.payload.subtitleField;
			if (!e) return "";
			let t = v()[e];
			return t == null ? "" : String(t);
		}), _ = q(() => {
			let e = i.action?.payload.urlTemplate;
			return e ? b(y(e, !0)) : null;
		});
		sc(s, { onEscape: () => a("close") }), Dr(() => {
			document.body.classList.add("selecto-modal-open");
		}), Ar(() => {
			document.body.classList.remove("selecto-modal-open");
		});
		function v() {
			return mg(l.value);
		}
		function y(e, t) {
			return hg(e, l.value, t);
		}
		function b(e) {
			return gg(e, window.location.href);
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
		function w(e, t, n, r) {
			if (e == null) return "";
			if (r === "decimal-string") return String(e);
			let i = n?.format;
			if (i === "yes_no" && typeof e == "boolean") return e ? "Yes" : "No";
			if (i === "plain" && typeof e != "object") return String(e);
			if (ee(t) || i === "number" || i === "percent") {
				let n = typeof e == "number" ? e : Number(e);
				if (Number.isFinite(n)) {
					let e = i === "percent" || t === "decimal" || t === "float" ? 2 : 0;
					return new Intl.NumberFormat(void 0, {
						...i === "percent" ? { style: "percent" } : {},
						minimumFractionDigits: e,
						maximumFractionDigits: e
					}).format(n);
				}
			}
			return typeof e == "object" ? JSON.stringify(e) : String(e);
		}
		function ee(e) {
			return e === "integer" || e === "decimal" || e === "float";
		}
		return (t, i) => (B(), H(nr, { to: L(n) }, [U("div", Sa({ class: "selecto-modal-backdrop" }, L(r), { onClick: i[4] ||= rs((e) => a("close"), ["self"]) }), [U("section", {
			ref_key: "dialog",
			ref: s,
			class: j(["selecto-row-modal", `selecto-row-modal--${d.value}`]),
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": c,
			tabindex: "-1"
		}, [
			U("header", qT, [U("div", null, [
				U("span", null, M(e.action?.type === "iframe_modal" ? "External page" : "Detail row"), 1),
				U("h2", { id: c }, M(h.value), 1),
				g.value ? (B(), V("p", JT, M(g.value), 1)) : K("", !0)
			]), U("button", {
				class: "selecto-modal-close",
				type: "button",
				"aria-label": "Close row details",
				onClick: i[0] ||= (e) => a("close")
			}, [W(L(th), { "aria-hidden": "true" })])]),
			f.value && e.response.rows.length > 1 ? (B(), V("nav", YT, [
				U("button", {
					type: "button",
					disabled: e.rowIndex === 0,
					onClick: i[1] ||= (t) => a("navigate", e.rowIndex - 1)
				}, [W(L(Vm), { "aria-hidden": "true" }), i[5] ||= G(" Previous ", -1)], 8, XT),
				U("span", null, "Record " + M(e.rowIndex + 1) + " of " + M(e.response.rows.length), 1),
				U("button", {
					type: "button",
					disabled: e.rowIndex >= e.response.rows.length - 1,
					onClick: i[2] ||= (t) => a("navigate", e.rowIndex + 1)
				}, [i[6] ||= G(" Next ", -1), W(L(Hm), { "aria-hidden": "true" })], 8, ZT)
			])) : K("", !0),
			o.value.length > 0 ? (B(), V("section", QT, [(B(!0), V(z, null, R(o.value, (e) => (B(), V("button", {
				key: e.id,
				class: j(["selecto-button selecto-button--small", { "selecto-button--danger": e.destructive }]),
				type: "button",
				onClick: (t) => a("action", e, l.value[e.selection.targetField])
			}, M(e.label), 11, $T))), 128))])) : K("", !0),
			U("div", eE, [e.action?.type === "iframe_modal" ? (B(), V(z, { key: 0 }, [U("div", tE, [i[8] ||= U("p", null, "This page is supplied by the domain host.", -1), _.value ? (B(), V("a", {
				key: 0,
				href: _.value,
				target: "_blank",
				rel: "noopener noreferrer"
			}, [i[7] ||= G(" Open in new tab ", -1), W(L(Wm), { "aria-hidden": "true" })], 8, nE)) : K("", !0)]), _.value ? (B(), V("iframe", {
				key: 0,
				class: "selecto-row-modal__iframe",
				src: _.value,
				title: h.value,
				sandbox: e.action.payload.sandbox ?? "allow-scripts",
				referrerpolicy: m.value,
				allow: e.action.payload.allow,
				loading: "lazy"
			}, null, 8, rE)) : (B(), V("div", iE, " This row did not produce a safe external-page URL. "))], 64)) : (B(), V("div", aE, [(B(!0), V(z, null, R(u.value, (t) => (B(), V(z, { key: t.id }, [t.type === "nested" ? (B(), V("section", oE, [U("h3", null, M(x(t)), 1), U("div", sE, [U("table", {
				class: "selecto-nested-table",
				"aria-label": `${x(t)} row details`
			}, [U("thead", null, [U("tr", null, [(B(!0), V(z, null, R(t.nestedFields ?? [], (e) => (B(), V("th", {
				key: e.id,
				class: j({ "selecto-numeric": ee(e.type) })
			}, M(S(e)), 3))), 128))])]), U("tbody", null, [(B(!0), V(z, null, R(C(t), (n, r) => (B(), V("tr", { key: r }, [(B(!0), V(z, null, R(t.nestedFields ?? [], (t) => (B(), V("td", {
				key: t.id,
				class: j({ "selecto-numeric": ee(t.type) })
			}, M(w(n[t.key], t.type, e.columnConfigs?.[t.id], t.encoding)), 3))), 128))]))), 128)), C(t).length === 0 ? (B(), V("tr", lE, [U("td", {
				colspan: t.nestedFields?.length ?? 1,
				class: "selecto-nested-empty"
			}, "No data", 8, uE)])) : K("", !0)])], 8, cE)])])) : (B(), V("div", dE, [U("dt", null, M(x(t)), 1), U("dd", { class: j({ "selecto-numeric": ee(t.type) }) }, M(w(l.value[t.id], t.type, e.columnConfigs?.[t.id], t.encoding) || "—"), 3)]))], 64))), 128))]))]),
			U("footer", fE, [U("button", {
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
}, eD = ["disabled", "onClick"], tD = "The record was reloaded with its newer values.", nD = /* @__PURE__ */ sr({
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
		let r = pc(), i = e, a = n, o = hs(), s = /* @__PURE__ */ I(null), c = `selecto-record-editor-${Math.random().toString(36).slice(2)}`, l = /* @__PURE__ */ I(null), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ Lt({}), f = /* @__PURE__ */ I({}), p = /* @__PURE__ */ I(!1), m = /* @__PURE__ */ I(!1), h = /* @__PURE__ */ I(null), g = /* @__PURE__ */ I(null), _ = /* @__PURE__ */ I("success"), v = /* @__PURE__ */ I(!1), y = /* @__PURE__ */ I({}), b = 0, x = q(() => i.title ?? l.value?.editor.title ?? "Edit record"), S = q(() => hE(l.value?.editor.fields ?? [])), C = q(() => yE({ ...d }) !== yE(f.value));
		sc(s, { onEscape: T });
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
		return Vn(() => [i.recordId, i.editorId], () => {
			w(i.notice);
		}), Dr(() => {
			w(i.notice);
		}), t({ reload: w }), (t, n) => (B(), H(nr, { to: L(r) }, [U("div", Sa({ class: "selecto-modal-backdrop" }, L(o), { onClick: rs(T, ["self"]) }), [U("section", {
			ref_key: "dialog",
			ref: s,
			class: j(["selecto-row-modal selecto-record-editor", `selecto-row-modal--${e.size}`]),
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": c,
			tabindex: "-1"
		}, [
			U("header", CE, [U("div", null, [
				n[4] ||= U("span", null, "Record editor", -1),
				U("h2", { id: c }, M(x.value), 1),
				l.value?.editor.description ? (B(), V("p", wE, M(l.value.editor.description), 1)) : K("", !0)
			]), U("button", {
				class: "selecto-modal-close",
				type: "button",
				"aria-label": "Close record editor",
				onClick: T
			}, [W(L(th), { "aria-hidden": "true" })])]),
			e.navigation && e.navigation.total > 1 ? (B(), V("nav", TE, [
				U("button", {
					type: "button",
					disabled: e.navigation.index === 0,
					onClick: n[0] ||= (e) => ne(-1)
				}, [W(L(Vm), { "aria-hidden": "true" }), n[5] ||= G(" Previous ", -1)], 8, EE),
				U("span", null, "Record " + M(e.navigation.index + 1) + " of " + M(e.navigation.total), 1),
				U("button", {
					type: "button",
					disabled: e.navigation.index >= e.navigation.total - 1,
					onClick: n[1] ||= (e) => ne(1)
				}, [n[6] ||= G(" Next ", -1), W(L(Hm), { "aria-hidden": "true" })], 8, DE)
			])) : K("", !0),
			U("div", OE, [p.value ? (B(), V("p", kE, "Loading record…")) : h.value ? (B(), V("div", AE, [G(M(h.value) + " ", 1), U("button", {
				class: "selecto-button selecto-button--small",
				type: "button",
				onClick: n[2] ||= (e) => w()
			}, "Try again")])) : l.value ? (B(), V("form", {
				key: 2,
				class: "selecto-record-editor__form",
				novalidate: "",
				onSubmit: rs(te, ["prevent"])
			}, [
				U("p", jE, [n[7] ||= U("strong", null, "Record:", -1), G(" " + M(l.value.recordId), 1)]),
				(B(!0), V(z, null, R(S.value, (e) => (B(), V("section", {
					key: e.label || "fields",
					class: "selecto-record-editor__section",
					"aria-label": e.label || void 0
				}, [e.label ? (B(), V("h3", NE, M(e.label), 1)) : K("", !0), U("div", PE, [(B(!0), V(z, null, R(e.fields, (e) => (B(), V("div", {
					key: e.field,
					class: j(["selecto-record-editor__field", { "is-readonly": !L(mE)(e) }]),
					"data-field": e.field
				}, [
					U("label", { for: re(e.field) }, [G(M(e.label), 1), e.required && L(mE)(e) ? (B(), V("span", LE, " *")) : K("", !0)], 8, IE),
					L(mE)(e) ? e.control === "textarea" ? Pn((B(), V("textarea", {
						key: 1,
						id: re(e.field),
						"onUpdate:modelValue": (t) => d[e.field] = t,
						rows: e.rows ?? 4,
						required: e.required,
						placeholder: e.placeholder,
						"aria-invalid": y.value[e.field] ? "true" : void 0,
						"aria-describedby": ie(e),
						disabled: m.value
					}, null, 8, zE)), [[Wo, d[e.field]]]) : e.control === "select" ? Pn((B(), V("select", {
						key: 2,
						id: re(e.field),
						"onUpdate:modelValue": (t) => d[e.field] = t,
						required: e.required,
						"aria-invalid": y.value[e.field] ? "true" : void 0,
						"aria-describedby": ie(e),
						disabled: m.value
					}, [(B(!0), V(z, null, R(L(bE)(e, f.value[e.field] ?? ""), (e) => (B(), V("option", {
						key: `${e.legacy ? "legacy:" : ""}${e.value}`,
						value: e.value,
						disabled: e.disabled
					}, M(e.label), 9, VE))), 128))], 8, BE)), [[Jo, d[e.field]]]) : e.control === "checkbox" ? Pn((B(), V("input", {
						key: 3,
						id: re(e.field),
						"onUpdate:modelValue": (t) => d[e.field] = t,
						type: "checkbox",
						"aria-describedby": ie(e),
						disabled: m.value
					}, null, 8, HE)), [[Go, d[e.field]]]) : Pn((B(), V("input", {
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
					}, null, 8, UE)), [[Qo, d[e.field]]]) : (B(), V("output", {
						key: 0,
						id: re(e.field),
						class: "selecto-record-editor__readonly"
					}, M(L(_E)(l.value.values[e.field])), 9, RE)),
					e.help ? (B(), V("small", {
						key: 5,
						id: `${re(e.field)}-help`,
						class: "selecto-record-editor__help"
					}, M(e.help), 9, WE)) : K("", !0),
					y.value[e.field] ? (B(), V("small", {
						key: 6,
						id: `${re(e.field)}-error`,
						class: "selecto-record-editor__error"
					}, M(y.value[e.field]), 9, GE)) : K("", !0)
				], 10, FE))), 128))])], 8, ME))), 128)),
				(B(!0), V(z, null, R(l.value.editor.collections, (e) => (B(), V("section", {
					key: e.id,
					class: "selecto-record-editor__collection",
					"aria-label": e.label
				}, [U("h3", null, M(e.label), 1), U("div", qE, [U("table", JE, [U("thead", null, [U("tr", null, [(B(!0), V(z, null, R(e.fields, (e) => (B(), V("th", {
					key: e.field,
					scope: "col"
				}, M(e.label), 1))), 128))])]), U("tbody", null, [(B(!0), V(z, null, R(l.value.collections[e.id] ?? [], (t, n) => (B(), V("tr", { key: n }, [(B(!0), V(z, null, R(e.fields, (e) => (B(), V("td", { key: e.field }, M(L(_E)(t[e.field])), 1))), 128))]))), 128)), (l.value.collections[e.id] ?? []).length === 0 ? (B(), V("tr", YE, [U("td", {
					colspan: e.fields.length,
					class: "selecto-nested-empty"
				}, M(e.emptyLabel ?? "No records."), 9, XE)])) : K("", !0)])])])], 8, KE))), 128)),
				g.value ? (B(), V("div", {
					key: 0,
					class: j(["selecto-record-editor__result", `is-${_.value}`]),
					role: "status"
				}, [G(M(g.value) + " ", 1), v.value ? (B(), V("button", {
					key: 0,
					class: "selecto-button selecto-button--small",
					type: "button",
					onClick: n[3] ||= (e) => w(tD)
				}, " Reload the record ")) : K("", !0)], 2)) : K("", !0),
				U("footer", ZE, [U("button", {
					class: "selecto-button",
					type: "button",
					onClick: T
				}, "Cancel"), U("button", {
					class: "selecto-button selecto-button--primary",
					type: "submit",
					disabled: m.value || !C.value
				}, M(m.value ? "Saving…" : l.value.editor.submitLabel ?? "Save changes"), 9, QE)])
			], 32)) : K("", !0), l.value && l.value.actions.length > 0 ? (B(), V("section", $E, [
				n[8] ||= U("h3", { id: "selecto-record-editor-actions" }, "Operational actions", -1),
				n[9] ||= U("p", null, "Choose an action to open its form. Actions run separately from profile Save.", -1),
				U("div", null, [(B(!0), V(z, null, R(l.value.actions, (e) => (B(), V("button", {
					key: e.id,
					class: "selecto-button",
					type: "button",
					disabled: m.value,
					onClick: (t) => a("action", e, l.value.recordId)
				}, M(e.label), 9, eD))), 128))])
			])) : K("", !0)])
		], 2)], 16)], 8, ["to"]));
	}
}), rD = { class: "selecto-row-modal__header" }, iD = { class: "selecto-row-modal__body" }, aD = { class: "selecto-iframe-toolbar" }, oD = ["href"], sD = ["src", "title"], cD = /* @__PURE__ */ sr({
	__name: "SelectoLinkModal",
	props: {
		href: {},
		title: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = pc(), r = t, i = hs(), a = /* @__PURE__ */ I(null), o = `selecto-link-modal-${Math.random().toString(36).slice(2)}`;
		return sc(a, { onEscape: () => r("close") }), (t, s) => (B(), H(nr, { to: L(n) }, [U("div", Sa({ class: "selecto-modal-backdrop" }, L(i), { onClick: s[1] ||= rs((e) => r("close"), ["self"]) }), [U("section", {
			ref_key: "dialog",
			ref: a,
			class: "selecto-row-modal selecto-row-modal--xl",
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": o,
			tabindex: "-1"
		}, [U("header", rD, [U("div", null, [s[2] ||= U("span", null, "Linked page", -1), U("h2", { id: o }, M(e.title), 1)]), U("button", {
			class: "selecto-modal-close",
			type: "button",
			"aria-label": "Close linked page",
			onClick: s[0] ||= (e) => r("close")
		}, [W(L(th), { "aria-hidden": "true" })])]), U("div", iD, [U("div", aD, [s[4] ||= U("p", null, "This page is supplied by the domain host.", -1), U("a", {
			href: e.href,
			target: "_blank",
			rel: "noopener noreferrer"
		}, [s[3] ||= G("Open in new tab ", -1), W(L(Wm), { "aria-hidden": "true" })], 8, oD)]), U("iframe", {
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
}, uD = ["value", "disabled"], dD = ["value"], fD = /* @__PURE__ */ sr({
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
		let n = e, r = t, i = q(() => [.../* @__PURE__ */ new Set([
			n.modelValue,
			10,
			30,
			50,
			100
		])].sort((e, t) => e - t));
		function a(e) {
			r("update:modelValue", Number(e.target.value));
		}
		return (t, n) => (B(), V("section", lD, [
			n[1] ||= U("div", { class: "selecto-panel__header" }, [U("h2", null, "Rows")], -1),
			U("label", null, [n[0] ||= U("span", null, "Rows per page", -1), U("select", {
				value: e.modelValue,
				disabled: e.loading,
				"aria-label": "Rows per page",
				onChange: a
			}, [(B(!0), V(z, null, R(i.value, (e) => (B(), V("option", {
				key: e,
				value: e
			}, M(e), 9, dD))), 128))], 40, uD)]),
			n[2] ||= U("p", null, "Changes apply when you run the query.", -1)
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
}, kD = ["disabled"], AD = ["value"], jD = { class: "selecto-control" }, MD = ["disabled"], ND = ["disabled"], PD = { key: 1 }, FD = { role: "status" }, ID = { class: "selecto-saved-query-confirm" }, LD = ["disabled"], RD = ["disabled"], zD = /* @__PURE__ */ sr({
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
		let n = e, r = t, i = $h(), a = (e, t) => i.value(e, t), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I(""), c = /* @__PURE__ */ I(!1);
		Vn(() => n.targets, (e) => {
			e.some((e) => e.id === s.value) || (s.value = e.find((e) => e.default)?.id ?? e[0]?.id ?? "");
		}, { immediate: !0 }), Vn(() => [n.loaded?.id, n.loaded?.revision], () => {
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
		return (t, n) => (B(), V("section", pD, [
			U("header", mD, [U("h2", hD, M(a("saved.title")), 1), U("button", {
				class: "selecto-saved-query-refresh",
				type: "button",
				disabled: e.busy,
				onClick: n[0] ||= (e) => t.$emit("refresh")
			}, " Refresh ", 8, gD)]),
			e.v2 && e.loaded?.readonly ? (B(), V("p", _D, M(a("saved.readOnly")), 1)) : K("", !0),
			e.error ? (B(), V("p", vD, M(e.error), 1)) : K("", !0),
			e.loading ? (B(), V("p", yD, "Loading saved queries…")) : e.savedViews.length === 0 ? (B(), V("p", bD, M(a("saved.none")), 1)) : (B(), V("ul", xD, [(B(!0), V(z, null, R(e.savedViews, (n) => (B(), V("li", {
				key: n.id,
				class: j({ "is-loaded": e.loaded?.id === n.id })
			}, [
				U("button", {
					class: "selecto-saved-query-open",
					type: "button",
					title: f(n.view),
					disabled: e.busy,
					onClick: (e) => t.$emit("apply", n)
				}, M(n.name), 9, SD),
				e.v2 ? (B(), V("span", CD, M(d(n)), 1)) : K("", !0),
				e.v2 && n.folder ? (B(), V("small", wD, M(n.folder), 1)) : K("", !0),
				n.readonly ? K("", !0) : (B(), V("div", TD, [e.v2 ? K("", !0) : (B(), V("button", {
					key: 0,
					class: "selecto-button selecto-button--small",
					type: "button",
					disabled: e.busy,
					onClick: (e) => t.$emit("save", { name: n.name })
				}, " Update ", 8, ED)), U("button", {
					class: "selecto-saved-query-delete",
					type: "button",
					disabled: e.busy,
					"aria-label": `Delete saved query ${n.name}`,
					onClick: (e) => t.$emit("delete", n)
				}, " Delete ", 8, DD)]))
			], 2))), 128))])),
			U("form", {
				class: "selecto-saved-query-form",
				onSubmit: rs(l, ["prevent"])
			}, [
				e.v2 && e.targets.length > 0 ? (B(), V("label", OD, [n[4] ||= U("span", null, "Save for", -1), Pn(U("select", {
					"onUpdate:modelValue": n[1] ||= (e) => s.value = e,
					required: "",
					disabled: e.busy
				}, [(B(!0), V(z, null, R(e.targets, (e) => (B(), V("option", {
					key: e.id,
					value: e.id
				}, M(e.label), 9, AD))), 128))], 8, kD), [[Jo, s.value]])])) : K("", !0),
				U("label", jD, [n[5] ||= U("span", null, "Name", -1), Pn(U("input", {
					"onUpdate:modelValue": n[2] ||= (e) => o.value = e,
					maxlength: "30",
					autocomplete: "off",
					placeholder: "e.g. Active catalog",
					required: "",
					disabled: e.busy
				}, null, 8, MD), [[Wo, o.value]])]),
				U("button", {
					class: "selecto-button selecto-button--primary",
					type: "submit",
					disabled: e.busy || o.value.trim() === ""
				}, M(e.busy ? "Saving…" : e.v2 ? a("saved.saveNew") : a("saved.saveCurrent")), 9, ND),
				e.v2 ? K("", !0) : (B(), V("p", PD, "Saving an existing name updates it after the host validates the complete query again."))
			], 32),
			e.v2 && e.loaded && !e.loaded.readonly && e.loaded.revision ? (B(), V("form", {
				key: 5,
				class: "selecto-saved-query-form selecto-saved-query-update",
				onSubmit: rs(u, ["prevent"])
			}, [
				U("p", FD, "Editing " + M(e.loaded.name) + " — " + M(e.dirty ? "unsaved changes" : "unchanged"), 1),
				U("label", ID, [Pn(U("input", {
					"onUpdate:modelValue": n[3] ||= (e) => c.value = e,
					type: "checkbox",
					required: "",
					disabled: e.busy
				}, null, 8, LD), [[Go, c.value]]), n[6] ||= U("span", null, "Replace this saved view with the current query", -1)]),
				U("button", {
					class: "selecto-button",
					type: "submit",
					disabled: e.busy || !c.value
				}, M(a("saved.update")), 9, RD)
			], 32)) : K("", !0)
		]));
	}
}), BD = { class: "selecto-selection-config selecto-order-direction" }, VD = [
	"value",
	"aria-label",
	"onChange"
], HD = /* @__PURE__ */ sr({
	__name: "SortBuilder",
	props: {
		fields: {},
		modelValue: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = q(() => n.modelValue.map((e) => e.field));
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
		return (t, n) => (B(), H(ew, {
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
			config: Nn(({ field: e }) => [U("label", BD, [n[1] ||= U("span", null, "Direction", -1), U("select", {
				value: s(e.id)?.direction ?? "asc",
				"aria-label": `Direction for ${e.label}`,
				onChange: (t) => o(e.id, t)
			}, [...n[0] ||= [U("option", { value: "asc" }, "Ascending", -1), U("option", { value: "desc" }, "Descending", -1)]], 40, VD)])]),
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
], _k = /* @__PURE__ */ sr({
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
		let n = e, r = t, i = Qh(() => n.messages), a = (e, t) => i.value(e, t), o = q(() => (ys(n.theme), vs(n.theme)));
		ms(o);
		let s = /* @__PURE__ */ I(null), c = cr(), l = rb(n.urlState), u = /* @__PURE__ */ I(l.raw), d = /* @__PURE__ */ I(l.error), f = /* @__PURE__ */ I(l.refusal ?? null), p = /* @__PURE__ */ I(Qy(n.urlState)), m = /* @__PURE__ */ I(l.raw === null ? p.value === null ? "basic" : "root" : "nested"), h = q({
			get: () => m.value === "root",
			set: (e) => {
				m.value = e ? "root" : "basic";
			}
		}), g = /* @__PURE__ */ I(null), _ = /* @__PURE__ */ I(null), v = /* @__PURE__ */ I(!1), y = /* @__PURE__ */ I(null), b = /* @__PURE__ */ I(null), x = 0, S = /* @__PURE__ */ I(!1), C = /* @__PURE__ */ I(null), w = /* @__PURE__ */ I(!1), ee = /* @__PURE__ */ I(null), te = 0, T = /* @__PURE__ */ I(!1), ne = /* @__PURE__ */ I(!1), re = q(() => p.value !== null || T.value), ie = q(() => u.value !== null || ne.value), E = q(() => !!N.value && !w.value && !v.value && (!!C.value || !!_.value || re.value || ie.value)), ae = pr(), D = hr(), O = /* @__PURE__ */ I(null), k = /* @__PURE__ */ I(null), oe = /* @__PURE__ */ I(null), A = /* @__PURE__ */ I(null), se = /* @__PURE__ */ I(null), ce = new Qv(), le = null, ue = !1, de = !1, pe = /* @__PURE__ */ I("view"), me = /* @__PURE__ */ I(!1), he = /* @__PURE__ */ I(null), ge = /* @__PURE__ */ I(null), _e = /* @__PURE__ */ I(null), ve = /* @__PURE__ */ I(!1), ye = /* @__PURE__ */ I(null), be = /* @__PURE__ */ I({}), xe = /* @__PURE__ */ I({}), Se = /* @__PURE__ */ I(null), Ce = /* @__PURE__ */ I(null), we = [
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
		], { domains: Te, domain: N, activeView: Ee, state: P, fields: De, filters: Oe, page: ke, canPreviousPage: Ae, canNextPage: je, result: F, loading: Me, error: Ne, savedViews: Pe, savedViewError: Fe, savedViewTargets: Ie, loadingSavedViews: Le, load: Re, selectDomain: ze, setView: Be, setColumns: Ve, setPreventDenormalization: He, setRowClickAction: Ue, setGroupBy: We, setGroupConfigs: Ge, setRollup: Ke, setAggregateGrid: qe, setGridColorize: Je, setGridColorScale: Ye, setAggregates: Xe, setFilters: Ze, setOrderBy: Qe, setQueryOption: $e, setQueryLibrary: et, setChartType: tt, setGraphSeries: nt, setGraphShowTable: rt, setGraphOption: it, setGraphMeasures: at, setPage: ot, setPageSize: st, refreshSavedViews: ct, saveCurrentView: lt, deleteSavedView: ut, applySavedView: dt, presentation: ft, setTimezone: pt, setAsOf: mt, currentRequest: ht, currentSnapshot: gt, restoreSnapshot: _t, showResult: vt, cancel: yt, execute: bt } = cy({
			adapter: n.adapter,
			domainId: n.domainId,
			pageSize: n.pageSize,
			initialSnapshot: ae
		}), xt = /* @__PURE__ */ I(!1), St = q({
			get: () => wt.value.has("graph_series") ? P.value.graph?.showTable === !0 : xt.value,
			set: (e) => {
				wt.value.has("graph_series") ? rt(e) : xt.value = e;
			}
		}), Ct = q(() => P.value.groupBy.map((e) => ({
			id: e,
			label: P.value.groupConfigs?.[e]?.alias || De.value.find((t) => t.id === e)?.label || e
		}))), wt = q(() => new Set(N.value?.protocolFeatures ?? [])), Tt = q(() => hf(N.value)), Et = q(() => N.value?.metadata?.canonical?.supports), Dt = q(() => we.filter((e) => !Et.value?.export || Et.value.export.includes(e.format))), Ot = q(() => !!(D && !ae && N.value && !gf(N.value, "service.saved_views"))), kt = q(() => Et.value?.aggregates === !1), At = q(() => {
			let e = N.value?.metadata?.canonical, t = F.value?.metadata?.canonical, n = N.value?.release;
			return Ee.value === "detail" && (e?.profile === "remote_query.v1" || e?.profile === "remote_query.explorer.v1") && !!(n?.fingerprint && n?.id) && e.fingerprint === n?.fingerprint && e.publication === n?.id && t?.fingerprint === e.fingerprint && t?.publication === e.publication;
		}), jt = q(() => Wp(P.value, wt.value.has("column_occurrences"))), Mt = q(() => {
			let e = n.headerLinks ?? [], t = Array.isArray(N.value?.metadata?.headerLinks) ? N.value?.metadata?.headerLinks : [];
			return (e.length > 0 ? e : t).filter((e) => e && typeof e.label == "string" && e.label.length > 0 && typeof e.href == "string" && /^\/(?![/\\])[^\s"'<>\\]*$/.test(e.href));
		});
		async function Nt(e, t) {
			await $e(e, t), await In();
		}
		let Pt = q(() => {
			let e = n.apiConsoleUrl ?? N.value?.artifacts?.apiConsole;
			if (m.value !== "basic" || !e || n.urlState !== "shareable" || !n.apiConsoleUrl && !wt.value.has("api_console")) return null;
			let t = ht(), r = N.value?.views.find((e) => e.kind === "detail");
			return !t || !r ? null : uy(e, {
				...t,
				view: r.id
			});
		}), Ft = q(() => F.value?.page ? {
			number: F.value.page.number,
			size: F.value.page.size
		} : ke.value), It = q(() => Pe.value.find((e) => e.id === se.value?.id) ?? null), Lt = /* @__PURE__ */ I(null), Rt = q(() => {
			let e = gt(), t = It.value;
			return !!(t && e && !Zv(Tu(t), Tu(e)));
		}), zt = q(() => {
			let e = se.value;
			if (!e) return n.title;
			let t = It.value, r = Lt.value;
			return t && r && !Zv(Tu(t), Tu(r)) ? `${t?.name ?? e.name} (modified)` : t?.name ?? e.name;
		}), Bt = q(() => N.value?.capabilities.includes("saved_views") === !0 && n.adapter.listSavedViews !== void 0 && n.adapter.saveView !== void 0 && n.adapter.deleteSavedView !== void 0), Vt = q(() => {
			let e = N.value;
			return e ? (wt.value.has("action_presentation") && e.actions ? e.actions : e.bulkActions ?? []).filter((e) => !e.inputs.some((e) => e.type === "lookup") || wt.value.has("action_lookups") && n.adapter.lookupActionInput !== void 0) : [];
		}), Ht = q(() => N.value?.capabilities.includes("bulk_actions") === !0 && n.adapter.previewAction !== void 0 && n.adapter.applyAction !== void 0), Ut = (e) => e.selection.presentation ?? "toolbar", Wt = q(() => Ht.value ? Vt.value.filter((e) => Ut(e) === "toolbar") : []), Gt = q(() => Ht.value ? Vt.value.filter((e) => Ut(e) === "row_inline") : []), Kt = q(() => Ht.value ? Vt.value.filter((e) => Ut(e) === "row_dialog") : []), qt = q(() => Wt.value.length > 0), Jt = /* @__PURE__ */ I(null), Yt = q({
			get: () => P.value.preventDenormalization !== !1,
			set: (e) => He(e)
		}), Xt = {
			id: "__default_modal__",
			name: "Built-in detail modal",
			description: "Open the clicked result in the standard row-detail modal.",
			type: "modal",
			requiredFields: [],
			payload: {
				size: "lg",
				navigationEnabled: !0
			}
		}, Zt = q(() => [Xt, ...wt.value.has("row_actions") && N.value?.rowActions ? N.value.rowActions.filter((e) => e.type !== "record_editor" || wt.value.has("record_editor") && n.adapter.loadRecordEditor !== void 0 && n.adapter.saveRecord !== void 0) : N.value?.detailActions ?? []]), Qt = q({
			get: () => P.value.rowClickAction ?? "__default_modal__",
			set: (e) => {
				_e.value = null, Ue(e);
			}
		}), $t = q(() => Zt.value.find((e) => e.id === Qt.value)), en = q(() => {
			let e = $t.value;
			if (!(Qt.value === "__default_modal__" || !e)) return e.type === "modal" || e.type === "iframe_modal" ? e : void 0;
		}), tn = q(() => $t.value?.type === "record_editor" ? $t.value : null), nn = q(() => {
			let e = tn.value?.payload.targetField, t = e && _e.value !== null ? F.value?.rows[_e.value]?.[e] : void 0;
			return typeof t == "string" || typeof t == "number" ? t : null;
		}), rn = q(() => {
			let e = tn.value?.payload.title, t = _e.value === null ? void 0 : F.value?.rows[_e.value];
			return e && t ? hg(e, t, !1) : void 0;
		}), an = /* @__PURE__ */ I(null), on = /* @__PURE__ */ I(null), sn = /* @__PURE__ */ I(/* @__PURE__ */ new Map()), cn = q(() => {
			let e = N.value?.primaryKey;
			if (e) return e.includes(".") ? e : `source.${e}`;
		}), ln = q({
			get: () => P.value.groupBy,
			set: (e) => We(e)
		}), un = q(() => P.value.groupConfigs ?? {}), dn = q({
			get: () => P.value.aggregateGrid === !0,
			set: (e) => qe(e)
		}), fn = q({
			get: () => P.value.rollup !== !1,
			set: (e) => Ke(e)
		}), pn = q({
			get: () => P.value.orderBy,
			set: (e) => Qe(e)
		}), mn = q({
			get: () => Oe.value,
			set: (e) => Ze(e)
		}), hn = q(() => De.value.filter((e) => (e.filterOperators?.length ?? 0) > 0)), gn = q(() => yn(De.value)), _n = q(() => [...De.value.filter((e) => e.aggregatable), ...(N.value?.aggregatePresets ?? []).flatMap((e) => {
			let t = De.value.find((t) => t.id === e.field);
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
		})]), vn = q(() => De.value.filter((e) => e.sortable));
		function yn(e) {
			let t = new Set(e.map((e) => e.id)), n = /* @__PURE__ */ new Set();
			return e.filter((e) => {
				if (!e.groupable) return !1;
				if (!e.dimension) return !0;
				let r = `${e.dimension.keyField}\u0000${e.dimension.displayField}`;
				return n.has(r) || t.has(e.dimension.displayField) && e.id !== e.dimension.displayField ? !1 : (n.add(r), !0);
			});
		}
		let bn = q(() => De.value.some((e) => e.relationship?.cardinality === "many")), Sn = q(() => !!(N.value?.capabilities.includes("export") && n.adapter.export)), Cn = q(() => {
			let e = N.value?.queryLibrary, t = P.value.queryLibrary;
			if (!e || !t) return /* @__PURE__ */ new Set();
			let n = e.views.find((e) => e.id === t.view)?.segments ?? [];
			return /* @__PURE__ */ new Set([...n, ...t.segments]);
		}), wn = q(() => sr(Oe.value) + Cn.value.size), Tn = q(() => ur(Oe.value)), En = q(() => {
			if (Ee.value === "detail") return {
				...P.value.fieldConfigs ?? {},
				...qp(jt.value)
			};
			let e = { ...P.value.groupConfigs ?? {} };
			return P.value.aggregates.forEach((t) => {
				let n = t.alias || `${t.function}:${t.field}`;
				e[n] = {
					...t.alias ? { alias: t.alias } : {},
					...t.format ? { format: t.format } : {}
				};
			}), e;
		}), Dn = {
			queryContract: "Query contract",
			writeContract: "Write contract",
			operationsManifest: "Operations manifest",
			subscriptionCollection: "Domain subscriptions",
			domain: "Published domain"
		}, On = q(() => Object.entries(N.value?.artifacts ?? {}).filter((e) => e[0] !== "apiConsole" && e[0] !== "websocket" && typeof e[1] == "string" && e[1].length > 0).map(([e, t]) => ({
			name: e,
			href: t,
			label: Dn[e] ?? or(e)
		})));
		function kn(e) {
			let t = e.target.value;
			m.value = "basic", p.value = null, u.value = null, d.value = null, T.value = !1, ne.value = !1, S.value = !1, pe.value = "view", se.value = null, se.value = null, de = !0, ze(t);
		}
		function An(e) {
			return e === "aggregate" ? qm : e === "graph" ? zm : e === "map" ? Ym : Qm;
		}
		async function jn(e, t) {
			await Fn(e, "page", t);
		}
		async function Mn(e) {
			await Fn(Ft.value.number - 1, "previous", e);
		}
		async function Nn(e) {
			await Fn(Ft.value.number + 1, "next", e);
		}
		async function Fn(e, t, n) {
			ot(e), k.value = ke.value.number, oe.value = t, A.value = n;
			try {
				await In({ collapseBuilder: !1 });
			} finally {
				k.value = null, oe.value = null, A.value = null;
			}
		}
		async function In(e = {}) {
			if (s.value || Ot.value) return;
			_e.value = null, sn.value = /* @__PURE__ */ new Map(), e.collapseBuilder !== !1 && (me.value = !0);
			let t = yr(e.history !== "replace", !0), n = await bt();
			n && t && le === t.selectoKey && ce.set(t.selectoKey, n);
		}
		function Ln(e, t, n) {
			let r = be.value[e] ?? [], i = Xn(t), a = r.filter((e) => Xn(e) !== i);
			n && a.push(t), be.value = {
				...be.value,
				[e]: a
			};
		}
		function Rn(e, t, n) {
			let r = Xn(t), i = { ...xe.value[e] ?? {} };
			n === null ? delete i[r] : i[r] = n, xe.value = {
				...xe.value,
				[e]: i
			};
		}
		function zn(e) {
			if (e.selection.mode === "multiple") return be.value[e.id] ?? [];
			if (!F.value) return [];
			let t = xe.value[e.id] ?? {};
			return F.value.rows.flatMap((n) => {
				let r = n[e.selection.targetField];
				return (typeof r == "string" || typeof r == "number") && t[Xn(r)] ? [r] : [];
			});
		}
		function Bn(e) {
			if (e.selection.mode !== "groups") return [];
			let t = xe.value[e.id] ?? {};
			return e.selection.palette.slice(0, e.selection.maxGroups).flatMap((n) => {
				let r = zn(e).filter((e) => t[Xn(e)] === n.id);
				return r.length > 0 ? [{
					markerId: n.id,
					selectedIds: r,
					inputs: {}
				}] : [];
			});
		}
		function Hn(e) {
			if (!F.value) return [];
			let t = new Set(zn(e).map(Xn));
			return F.value.rows.flatMap((n) => {
				let r = n[e.selection.targetField];
				return (typeof r == "string" || typeof r == "number") && t.has(Xn(r)) ? [{
					id: r,
					row: n
				}] : [];
			});
		}
		async function Un(e) {
			let t = Se.value;
			if (!t) return;
			let n = Jt.value;
			if (Ce.value = e.message || `${t.label} applied to ${e.appliedCount ?? (n ? 1 : zn(t).length)} rows.`, Se.value = null, Jt.value = null, n) {
				!await Jn([n.id]) && tn.value ? _e.value = null : an.value?.reload("The action was completed.");
				return;
			}
			be.value = {
				...be.value,
				[t.id]: []
			}, xe.value = {
				...xe.value,
				[t.id]: {}
			}, await In({ history: "replace" });
		}
		function Wn(e) {
			Jt.value = null, Se.value = e;
		}
		function Gn(e, t, n) {
			let r = F.value?.rows[n] ?? {};
			Jt.value = {
				id: t,
				row: r
			}, Se.value = e;
		}
		function Kn() {
			Se.value = null, Jt.value = null;
		}
		function qn(e, t, n) {
			let r = Vt.value.find((t) => t.id === e);
			if (!r) return;
			let i = new Set(t.map(Xn)), a = be.value[e] ?? [];
			if (!n) {
				be.value = {
					...be.value,
					[e]: a.filter((e) => !i.has(Xn(e)))
				};
				return;
			}
			let o = [...a], s = new Set(a.map(Xn));
			for (let e of t) {
				if (o.length >= r.selection.maxSelected) break;
				s.has(Xn(e)) || o.push(e);
			}
			be.value = {
				...be.value,
				[e]: o
			};
		}
		async function Jn(e, t = []) {
			let r = ht();
			if (!r || !F.value) return !1;
			if (!wt.value.has("row_refresh") || !n.adapter.refreshRows || xg(r, t) || r.view !== "detail") return await In({
				history: "replace",
				collapseBuilder: !1
			}), !0;
			try {
				let t = await n.adapter.refreshRows(bg(r, e)), i = Sg(F.value, t, sn.value);
				return vt(i.response), sn.value = i.tombstones, t.tombstones.length === 0;
			} catch {
				return await In({
					history: "replace",
					collapseBuilder: !1
				}), !0;
			}
		}
		async function Yn(e) {
			let t = _e.value, n = nn.value;
			if (t !== null && n !== null) {
				if (!e.authorized) {
					sn.value = new Map(sn.value).set(t, "unavailable"), F.value?.page?.totalRows !== void 0 && vt({
						...F.value,
						page: {
							...F.value.page,
							totalRows: Math.max(0, F.value.page.totalRows - 1)
						}
					}), _e.value = null;
					return;
				}
				e.changedFields.length !== 0 && (!await Jn([n], e.changedFields) || e.closeDialog) && (_e.value = null);
			}
		}
		function Xn(e) {
			return `${typeof e}:${String(e)}`;
		}
		function Zn(e) {
			if (Ee.value !== "detail" || Qt.value === "") return;
			let t = $t.value;
			if (t?.type === "external_link") {
				let n = F.value?.rows[e], r = n && t.payload.urlTemplate ? gg(hg(t.payload.urlTemplate, n, !0)) : null;
				r && _g(r, t.payload.target ?? "_self");
				return;
			}
			_e.value = e;
		}
		async function Qn(e) {
			ve.value = !0, ye.value = null;
			try {
				let t = e.operation === "update" && e.view ? await lt(e.name, {
					operation: "update",
					id: e.view.id,
					revision: e.view.revision
				}) : await lt(e.name, e.operation ? {
					operation: e.operation,
					target: e.target
				} : {});
				se.value = {
					id: t.id,
					name: t.name
				}, yr(!1, Yv(globalThis.history?.state)?.executed ?? !1);
			} catch (e) {
				ye.value = $n(e);
			} finally {
				ve.value = !1;
			}
		}
		function $n(e) {
			let t = e instanceof Error ? e.message : String(e);
			return e?.code === "stale_saved_view" ? (ct(), `${t} Saved queries were reloaded; review the newer version before updating.`) : t;
		}
		async function er(e) {
			ve.value = !0, ye.value = null;
			try {
				await ut(e.id, e.revision), se.value?.id === e.id && (se.value = null);
			} catch (e) {
				ye.value = $n(e);
			} finally {
				ve.value = !1;
			}
		}
		async function tr(e) {
			ye.value = null;
			try {
				dt(e), se.value = {
					id: e.id,
					name: e.name
				}, pe.value = "view", await In();
			} catch (e) {
				ye.value = e instanceof Error ? e.message : String(e);
			}
		}
		async function nr(e) {
			let t = ht(), r = t && t.state.aggregateGrid && t.view === "aggregate" && wt.value.has("grid_export") ? {
				...t,
				exportShape: "grid"
			} : t;
			if (!(!r || !n.adapter.export || Ot.value)) {
				he.value = e, ge.value = null;
				try {
					let t = await n.adapter.export(r, e), i = URL.createObjectURL(t.data), a = document.createElement("a");
					a.href = i, a.download = t.filename, a.hidden = !0, document.body.appendChild(a), a.click(), a.remove(), globalThis.setTimeout(() => URL.revokeObjectURL(i), 0);
				} catch (e) {
					ge.value = e instanceof Error ? e.message : String(e);
				} finally {
					he.value = null;
				}
			}
		}
		async function rr(e) {
			Ze(e), Be("detail"), await In();
		}
		async function ir(e) {
			let t = Oe.value, n = e.constraints.map((e, t) => ({
				id: `drilldown-${Date.now()}-${t}`,
				promoted: !0,
				field: e.field,
				operator: e.operator,
				...e.value === void 0 ? {} : { value: e.value },
				...e.groupConfig === void 0 ? {} : { groupConfig: e.groupConfig }
			})), r = t.items.length === 0 ? n : t.conjunction === "and" ? [...t.items, ...n] : [t, ...n];
			Ze({
				conjunction: "and",
				items: r
			}), Be("detail"), await In();
		}
		function ar(e) {
			return `${e.slice(0, 14)}…${e.slice(-8)}`;
		}
		function or(e) {
			return e.replace(/([a-z])([A-Z])/gu, "$1 $2").replaceAll("_", " ").toLowerCase();
		}
		function sr(e) {
			return e.items.reduce((e, t) => e + (lr(t) ? 1 : sr(t)), 0);
		}
		function lr(e) {
			return "field" in e;
		}
		function ur(e) {
			return e.items.flatMap((e) => lr(e) ? e.promoted ? [e] : [] : ur(e));
		}
		function dr(e, t) {
			Ze(fr(Oe.value, e, t));
		}
		function fr(e, t, n) {
			return {
				...e,
				items: e.items.map((e) => lr(e) ? e.id === t ? n : e : fr(e, t, n))
			};
		}
		function pr() {
			if (p.value !== null || u.value !== null) return null;
			if (n.initialState) try {
				return Tu(n.initialState);
			} catch (e) {
				return s.value = `Unresolved saved state: ${e instanceof Error ? e.message : String(e)}`, null;
			}
			if (globalThis.location === void 0) return null;
			if (n.urlState === "private") return Yv(globalThis.history?.state)?.snapshot ?? null;
			if (n.urlState !== "shareable") return null;
			try {
				return Wl(new URLSearchParams(globalThis.location.search));
			} catch (e) {
				return s.value = `Unresolved saved state: ${e instanceof Error ? e.message : String(e)}`, null;
			}
		}
		async function mr() {
			N.value && (s.value = null, await ze(N.value.id));
		}
		function hr() {
			if (globalThis.location === void 0 || n.urlState === "disabled") return null;
			let e = Yv(globalThis.history?.state);
			return e?.savedView ? e.savedView.id : n.urlState === "shareable" ? new URLSearchParams(globalThis.location.search).get(Rl) : null;
		}
		function _r() {
			return n.urlState !== "disabled" && globalThis.location !== void 0 && globalThis.history !== void 0;
		}
		function vr(e) {
			let t = new URL(globalThis.location.href);
			return t.searchParams.delete(Ll), t.searchParams.delete(eb), t.searchParams.delete(Rl), n.urlState === "shareable" && (Ul(e.snapshot, t.searchParams), e.savedView && t.searchParams.set(Rl, e.savedView.id)), t;
		}
		function yr(e, t) {
			if (m.value !== "basic") return null;
			let r = gt();
			if (!r) return null;
			Lt.value = r;
			let i = e || !_r() ? null : Yv(globalThis.history.state), a = i && Zv(i.snapshot, r) ? {
				...i,
				snapshot: r,
				executed: t || i.executed,
				savedView: se.value ?? i.savedView
			} : Jv(r, t, se.value);
			if (a.savedView || delete a.savedView, !_r()) return le = a.selectoKey, a;
			let o = vr(a), s = Xv(globalThis.history.state, a);
			try {
				e ? globalThis.history.pushState(s, "", o) : globalThis.history.replaceState(s, "", o);
			} catch {}
			return le = a.selectoKey, O.value = n.urlState === "shareable" ? o.toString() : null, a;
		}
		async function br(e) {
			if (e.state?.selectoNested === !0) {
				yt(), m.value = "nested";
				let t = nb(e.state);
				u.value = t.raw, d.value = t.error, f.value = t.refusal ?? null, await xn(), await g.value?.restoreState(t.raw, t.error, t.refusal ?? null);
				return;
			}
			if (e.state?.selectoRoot === !0 && typeof e.state.rootStateRaw == "string") {
				h.value ||= (yt(), p.value = e.state.rootStateRaw, S.value = e.state.rootExecuted === !0, !0);
				return;
			}
			m.value !== "basic" && (m.value = "basic", p.value = null, u.value = null, S.value = !1);
			let t = Yv(e.state) ?? Sr();
			if (t) {
				ue = !0;
				try {
					await xr(t);
				} finally {
					ue = !1;
				}
			}
		}
		async function xr(e) {
			if (le = e.selectoKey, _e.value = null, Se.value = null, k.value = null, oe.value = null, !await _t(e.snapshot)) return;
			se.value = e.savedView ?? null, Lt.value = e.snapshot, O.value = n.urlState === "shareable" ? globalThis.location.href : null;
			let t = ce.get(e.selectoKey);
			if (t) vt(t);
			else if (e.executed) {
				let t = await bt();
				t && le === e.selectoKey && ce.set(e.selectoKey, t);
			}
		}
		function Sr() {
			if (n.urlState !== "shareable") return null;
			try {
				let e = Wl(new URLSearchParams(globalThis.location.search));
				return e ? Jv(e, !1) : null;
			} catch {
				return null;
			}
		}
		Vn(() => N.value?.id, (e) => {
			!e || ue || Ne.value || s.value || Ot.value || (yr(de, !1), de = !1);
		}, { flush: "post" }), Vn(() => N.value?.id, async (e) => {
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
		}), Vn(() => N.value?.id, async (e) => {
			let t = ++x;
			if (_.value = null, y.value = null, b.value = null, !e || !n.adapter.getNestedDetailContext) {
				v.value = !1;
				return;
			}
			v.value = !0;
			try {
				let r = await n.adapter.getNestedDetailContext(e);
				try {
					Ed(r.features, r);
				} catch (e) {
					throw e instanceof J ? Au(e, "nested-unavailable") : e;
				}
				if (r.features.domain.id !== e) throw Au(/* @__PURE__ */ Error("Nested discovery returned a different domain."), "nested-unavailable");
				t === x && (_.value = r);
			} catch (e) {
				t === x && (y.value = e instanceof Error ? e.message : String(e), b.value = ku(e));
			} finally {
				t === x && (v.value = !1);
			}
		});
		function Cr(e) {
			if (h.value && (T.value = !0), m.value === "nested" && (ne.value = !0), yt(), m.value = e, S.value = !1, e === "basic") {
				if (_r()) {
					let e = {
						...globalThis.history.state,
						selectoRoot: !1,
						selectoNested: !1
					};
					delete e.rootStateRaw, delete e.rootExecuted, delete e.nestedStateRaw, globalThis.history.replaceState(e, "");
				}
				yr(!1, !1);
			}
		}
		return Vn(Pe, (e) => {
			if (!D || se.value) return;
			let t = e.find((e) => e.id === D);
			t && (se.value = {
				id: t.id,
				name: t.name
			}, yr(!1, Yv(globalThis.history?.state)?.executed ?? !1));
		}), Vn(zt, (e) => r("titlechange", e), { immediate: !0 }), Vn(F, () => {
			be.value = {}, xe.value = {}, Se.value = null;
		}), Dr(() => {
			let e = n.urlState !== "disabled" && _r() ? Yv(globalThis.history.state) : null;
			if (_r() && globalThis.addEventListener("popstate", br), n.urlState === "private" && globalThis.location !== void 0) {
				let e = new URL(globalThis.location.href);
				(e.searchParams.has("selecto_state") || e.searchParams.has("selecto_saved_view") || e.searchParams.has("nested_state")) && (e.searchParams.delete(Ll), e.searchParams.delete(eb), e.searchParams.delete(Rl), globalThis.history.replaceState(globalThis.history.state, "", e));
			}
			Re().then(async () => {
				if (!(m.value !== "basic" || !e?.executed || !ae || Ne.value || s.value || !Zv(e.snapshot, ae) || e.snapshot.page?.number !== ae.page?.number || e.snapshot.page?.size !== ae.page?.size)) {
					ue = !0;
					try {
						await xr(e);
					} finally {
						ue = !1;
					}
				}
			});
		}), Ar(() => {
			globalThis.removeEventListener?.("popstate", br);
		}), (t, n) => (B(), V("section", {
			class: "selecto-explorer selecto-theme-scope",
			"aria-label": "Selecto explorer",
			style: fe(o.value.style),
			"data-selecto-color-scheme": o.value.scheme
		}, [
			U("div", WD, [U("div", null, [U("span", GD, M(a("explorer.brand")), 1), U("span", KD, M(a("explorer.product")), 1)]), U("span", { class: j(["selecto-connection", { "selecto-connection--live": L(N) }]) }, M(L(N) ? a("explorer.connected") : a("explorer.connecting")), 3)]),
			U("header", qD, [U("div", JD, [U("div", null, [
				U("p", YD, M(L(N)?.name ?? a("explorer.loadingDomains")), 1),
				U("h1", null, M(zt.value), 1),
				U("p", null, M(L(N)?.description ?? a("explorer.defaultDescription")), 1),
				L(N) ? (B(), V("div", XD, [U("span", ZD, [W(L($m), { "aria-hidden": "true" }), G(" " + M(L(N).release ? `${L(N).release.id} v${L(N).release.version}` : "Unreleased descriptor"), 1)]), L(N).release ? (B(), V("code", {
					key: 0,
					title: L(N).release.fingerprint
				}, M(ar(L(N).release.fingerprint)), 9, QD)) : K("", !0)])) : K("", !0)
			])]), U("div", $D, [
				e.urlState === "private" ? (B(), V("span", eO, [W(L($m), { "aria-hidden": "true" }), G(" " + M(a("explorer.privateUrl")), 1)])) : m.value === "basic" && e.urlState === "shareable" && O.value ? (B(), V("a", {
					key: 1,
					class: "selecto-button",
					href: O.value
				}, M(a("explorer.permalink")), 9, tO)) : K("", !0),
				Sn.value ? (B(), V("div", nO, [U("span", null, [W(L(Um), { "aria-hidden": "true" }), G(" " + M(a("explorer.exportAll")), 1)]), (B(!0), V(z, null, R(Dt.value, (e) => (B(), V("button", {
					key: e.format,
					class: "selecto-button selecto-button--small",
					type: "button",
					"aria-label": `Export all matched rows as ${e.label}`,
					disabled: L(Me) || he.value !== null || Ot.value,
					onClick: (t) => nr(e.format)
				}, M(he.value === e.format ? a("explorer.preparing") : e.label), 9, rO))), 128))])) : K("", !0),
				(B(!0), V(z, null, R(Mt.value, (e) => (B(), V("a", {
					key: `${e.href}:${e.label}`,
					class: "selecto-button",
					href: e.href,
					"data-selecto-header-link": ""
				}, M(e.label), 9, iO))), 128)),
				Pt.value ? (B(), V("a", {
					key: 3,
					class: "selecto-button",
					href: Pt.value,
					target: "_blank",
					rel: "noopener",
					"data-selecto-api-console": "",
					title: "Open the current Detail query in the API Console"
				}, "API", 8, aO)) : K("", !0),
				U("label", oO, [U("span", null, M(a("explorer.domain")), 1), U("select", {
					value: L(N)?.id,
					disabled: L(Me),
					onChange: kn
				}, [(B(!0), V(z, null, R(L(Te), (e) => (B(), V("option", {
					key: e.id,
					value: e.id
				}, M(e.name), 9, cO))), 128))], 40, sO)])
			])]),
			Ot.value ? (B(), V("div", lO, "Saved views are unavailable for this canonical publication. Open a full shared query state instead.")) : K("", !0),
			ge.value || L(Ne) || s.value ? (B(), V("div", uO, [G(M(s.value ?? ge.value ?? L(Ne)) + " ", 1), L(N) && (s.value || L(Ne)?.includes("Unresolved saved state") || L(Ne)?.includes("Unknown selected field")) ? (B(), V("button", {
				key: 0,
				class: "selecto-button",
				type: "button",
				onClick: mr
			}, "Reset query")) : K("", !0)])) : K("", !0),
			Tt.value.length > 0 ? (B(), V("details", dO, [U("summary", null, "Canonical API: " + M(Tt.value.length) + " explorer features are unavailable for this publication", 1), U("ul", null, [(B(!0), V(z, null, R(Tt.value, (e) => (B(), V("li", {
				key: e.id,
				"data-selecto-unsupported-feature": e.id
			}, [U("strong", null, M(e.label), 1), G(": " + M(e.reason), 1)], 8, fO))), 128))])])) : K("", !0),
			Ce.value ? (B(), V("div", pO, M(Ce.value), 1)) : K("", !0),
			E.value ? (B(), V("div", mO, [
				U("label", null, [U("input", {
					type: "radio",
					name: L(c),
					checked: m.value === "basic",
					"aria-label": "Basic query",
					onChange: n[0] ||= (e) => Cr("basic")
				}, null, 40, hO), n[49] ||= G(" Basic ", -1)]),
				e.adapter.getRootPredicateContext || re.value ? (B(), V("label", gO, [U("input", {
					type: "radio",
					name: L(c),
					checked: h.value,
					disabled: !C.value,
					"aria-label": "Recursive predicates",
					onChange: n[1] ||= (e) => Cr("root")
				}, null, 40, _O), n[50] ||= G(" Root predicates ", -1)])) : K("", !0),
				e.adapter.getNestedDetailContext || ie.value ? (B(), V("label", vO, [U("input", {
					type: "radio",
					name: L(c),
					checked: m.value === "nested",
					disabled: !_.value,
					"aria-label": "Nested detail",
					onChange: n[2] ||= (e) => Cr("nested")
				}, null, 40, yO), n[51] ||= G(" Nested detail ", -1)])) : K("", !0),
				e.adapter.getRootPredicateContext ? (B(), V("span", bO, M(w.value ? "Checking recursive support…" : C.value ? "Recursive predicates available" : "Recursive predicates unavailable"), 1)) : K("", !0),
				e.adapter.getNestedDetailContext ? (B(), V("span", xO, M(v.value ? "Checking nested support…" : _.value ? "Nested detail available" : "Nested detail unavailable"), 1)) : K("", !0),
				re.value && !h.value ? (B(), V("button", {
					key: 4,
					type: "button",
					class: "selecto-button",
					onClick: n[3] ||= (e) => Cr("root")
				}, "Restore recursive state")) : K("", !0),
				ie.value && m.value !== "nested" ? (B(), V("button", {
					key: 5,
					type: "button",
					class: "selecto-button",
					onClick: n[4] ||= (e) => Cr("nested")
				}, "Restore nested state")) : K("", !0),
				m.value !== "basic" && !(h.value ? C.value : _.value) ? (B(), V("button", {
					key: 6,
					type: "button",
					class: "selecto-button",
					onClick: n[5] ||= (e) => Cr("basic")
				}, "Back to flat query")) : K("", !0),
				ee.value ? (B(), V("p", SO, M(ee.value), 1)) : K("", !0),
				y.value ? (B(), V("p", {
					key: 8,
					"data-selecto-refusal-reason": b.value?.reason,
					"data-selecto-refusal-family": b.value?.family
				}, M(y.value), 9, CO)) : K("", !0)
			])) : K("", !0),
			(B(), H(gr, null, [L(N) && h.value && !w.value ? (B(), H(dx, {
				key: `root:${L(N).id}`,
				adapter: e.adapter,
				"domain-id": L(N).id,
				context: C.value,
				"initial-state-raw": p.value,
				"initial-executed": S.value,
				"console-path": L(N).artifacts?.apiConsole,
				"url-state": e.urlState
			}, null, 8, [
				"adapter",
				"domain-id",
				"context",
				"initial-state-raw",
				"initial-executed",
				"console-path",
				"url-state"
			])) : L(N) && m.value === "nested" && !v.value ? (B(), H(hS, {
				key: `nested:${L(N).id}`,
				ref_key: "nestedWorkspace",
				ref: g,
				adapter: e.adapter,
				"domain-id": L(N).id,
				context: _.value,
				"initial-state-raw": u.value,
				"initial-state-error": d.value,
				"initial-state-refusal": f.value,
				"console-path": L(N).artifacts?.apiConsole,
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
			])) : K("", !0)], 1024)),
			L(N) && m.value === "basic" ? (B(), V("div", {
				key: 5,
				class: j(["selecto-explorer__workspace", { "is-builder-collapsed": me.value }])
			}, [U("aside", {
				class: j(["selecto-explorer__sidebar", { "is-builder-collapsed": me.value }]),
				"aria-label": "Query controls"
			}, [
				U("div", wO, [U("button", {
					class: "selecto-builder-toggle",
					type: "button",
					"aria-label": me.value ? a("explorer.expandBuilder") : a("explorer.collapseBuilder"),
					title: me.value ? a("explorer.expandBuilder") : a("explorer.collapseBuilder"),
					onClick: n[6] ||= (e) => me.value = !me.value
				}, [me.value ? (B(), H(L(Hm), {
					key: 0,
					"aria-hidden": "true"
				})) : (B(), H(L(Vm), {
					key: 1,
					"aria-hidden": "true"
				}))], 8, TO), me.value ? K("", !0) : (B(), V("span", EO, M(a("explorer.queryBuilder")), 1))]),
				Pn(U("nav", DO, [
					U("button", {
						id: "selecto-builder-view-tab",
						class: j(["selecto-builder-tab", { "selecto-builder-tab--active": pe.value === "view" }]),
						type: "button",
						role: "tab",
						"aria-controls": "selecto-builder-view-panel",
						"aria-selected": pe.value === "view",
						onClick: n[7] ||= (e) => pe.value = "view"
					}, M(a("explorer.tabView")), 11, OO),
					U("button", {
						id: "selecto-builder-filters-tab",
						class: j(["selecto-builder-tab", { "selecto-builder-tab--active": pe.value === "filters" }]),
						type: "button",
						role: "tab",
						"aria-controls": "selecto-builder-filters-panel",
						"aria-selected": pe.value === "filters",
						onClick: n[8] ||= (e) => pe.value = "filters"
					}, [G(M(a("explorer.tabFilters")) + " ", 1), U("span", null, M(wn.value), 1)], 10, kO),
					Bt.value ? (B(), V("button", {
						key: 0,
						id: "selecto-builder-saved-tab",
						class: j(["selecto-builder-tab", { "selecto-builder-tab--active": pe.value === "saved" }]),
						type: "button",
						role: "tab",
						"aria-controls": "selecto-builder-saved-panel",
						"aria-selected": pe.value === "saved",
						onClick: n[9] ||= (e) => pe.value = "saved"
					}, M(a("explorer.tabSaved")), 11, AO)) : K("", !0)
				], 512), [[io, !me.value]]),
				Pn(U("section", jO, [
					L(N).queryLibrary && L(P).queryLibrary ? (B(), H(wT, {
						key: 0,
						section: "view",
						library: L(N).queryLibrary,
						"model-value": L(P).queryLibrary,
						"onUpdate:modelValue": n[10] ||= (e) => L(et)(e),
						onApplyView: n[11] ||= (e) => L(et)(e, !0)
					}, null, 8, ["library", "model-value"])) : K("", !0),
					U("nav", MO, [(B(!0), V(z, null, R(L(N).views, (e) => (B(), V("button", {
						key: e.id,
						class: j(["selecto-tab", { "selecto-tab--active": L(Ee) === e.id }]),
						type: "button",
						onClick: (t) => L(Be)(e.id)
					}, [(B(), H(zr(An(e.kind)), { "aria-hidden": "true" })), U("span", null, M(e.label), 1)], 10, NO))), 128))]),
					L(Ee) === "detail" ? (B(), V(z, { key: 1 }, [
						W(hw, {
							"model-value": L(P).selected,
							occurrences: jt.value,
							repeatable: wt.value.has("column_occurrences"),
							fields: L(De),
							title: "Columns",
							"onUpdate:occurrences": L(Ve)
						}, null, 8, [
							"model-value",
							"occurrences",
							"repeatable",
							"fields",
							"onUpdate:occurrences"
						]),
						bn.value && L(gf)(L(N), "detail.denormalization") ? (B(), V("label", PO, [Pn(U("input", {
							"onUpdate:modelValue": n[12] ||= (e) => Yt.value = e,
							type: "checkbox"
						}, null, 512), [[Go, Yt.value]]), n[52] ||= U("span", null, [U("strong", null, "Prevent Denormalization"), U("small", null, "Show related to-many data in nested tables so each source record stays on one row.")], -1)])) : K("", !0),
						U("section", FO, [
							n[55] ||= U("div", null, [U("h2", { id: "selecto-row-click-heading" }, "Row click"), U("p", null, "Open one result by itself or show a domain-configured page in a modal.")], -1),
							U("label", IO, [n[54] ||= U("span", null, "Action", -1), Pn(U("select", { "onUpdate:modelValue": n[13] ||= (e) => Qt.value = e }, [n[53] ||= U("option", { value: "" }, "None", -1), (B(!0), V(z, null, R(Zt.value, (e) => (B(), V("option", {
								key: e.id,
								value: e.id
							}, M(e.name), 9, LO))), 128))], 512), [[Jo, Qt.value]])]),
							$t.value?.description ? (B(), V("p", RO, M($t.value.description), 1)) : K("", !0)
						]),
						W(HD, {
							modelValue: pn.value,
							"onUpdate:modelValue": n[14] ||= (e) => pn.value = e,
							fields: vn.value
						}, null, 8, ["modelValue", "fields"]),
						W(fD, {
							"model-value": L(ke).size,
							loading: L(Me),
							"onUpdate:modelValue": L(st)
						}, null, 8, [
							"model-value",
							"loading",
							"onUpdate:modelValue"
						])
					], 64)) : (B(), V(z, { key: 2 }, [
						W(hw, {
							modelValue: ln.value,
							"onUpdate:modelValue": n[15] ||= (e) => ln.value = e,
							kind: "group",
							configs: un.value,
							fields: gn.value,
							title: "Group by",
							"onUpdate:configs": L(Ge)
						}, null, 8, [
							"modelValue",
							"configs",
							"fields",
							"onUpdate:configs"
						]),
						W(gC, {
							"model-value": L(P).aggregates,
							fields: _n.value,
							"allow-null-zero": L(gf)(L(N), "aggregate.nulls_zero"),
							features: L(N).protocolFeatures ?? [],
							"graph-measures": L(Ee) === "graph" && wt.value.has("graph_series") ? L(P).graph?.measures ?? [] : void 0,
							"transform-catalog": L(N).graphTransformCatalog ?? [],
							title: "Measures",
							"onUpdate:modelValue": n[16] ||= (e, t) => L(Xe)(e, t),
							"onUpdate:graphMeasures": L(at)
						}, null, 8, [
							"model-value",
							"fields",
							"allow-null-zero",
							"features",
							"graph-measures",
							"transform-catalog",
							"onUpdate:graphMeasures"
						]),
						L(Ee) === "aggregate" && L(N).capabilities.includes("aggregate_grid") ? (B(), V("fieldset", zO, [
							n[60] ||= U("legend", null, "Grid display", -1),
							U("label", null, [Pn(U("input", {
								"onUpdate:modelValue": n[17] ||= (e) => dn.value = e,
								type: "checkbox",
								disabled: L(P).groupBy.length !== 2 || L(P).aggregates.length !== 1
							}, null, 8, BO), [[Go, dn.value]]), n[56] ||= G("Aggregate grid (two groups, one measure)", -1)]),
							wt.value.has("grid_colorize") ? (B(), V(z, { key: 0 }, [U("label", null, [U("input", {
								checked: L(P).aggregateGridColorize === !0,
								type: "checkbox",
								disabled: !L(P).aggregateGrid,
								onChange: n[18] ||= (e) => L(Je)(e.target.checked)
							}, null, 40, VO), n[57] ||= G("Heat map colors", -1)]), U("label", HO, [n[59] ||= U("span", null, "Color scale", -1), U("select", {
								value: L(P).aggregateGridColorScale ?? "linear",
								disabled: !L(P).aggregateGrid,
								"aria-label": "Color scale",
								onChange: n[19] ||= (e) => L(Ye)(e.target.value)
							}, [...n[58] ||= [U("option", { value: "linear" }, "Linear", -1), U("option", { value: "log" }, "Log", -1)]], 40, UO)])], 64)) : K("", !0)
						])) : K("", !0),
						L(Ee) === "aggregate" && L(gf)(L(N), "aggregate.rollup") ? (B(), V("label", WO, [Pn(U("input", {
							"onUpdate:modelValue": n[20] ||= (e) => fn.value = e,
							type: "checkbox"
						}, null, 512), [[Go, fn.value]]), n[61] ||= U("span", null, [U("strong", null, "Rollup"), U("small", null, "Include subtotals and a grand total. Group values open the matching Detail rows.")], -1)])) : K("", !0),
						L(Ee) === "graph" ? (B(), H(qw, {
							key: 2,
							"show-table": St.value,
							"onUpdate:showTable": n[21] ||= (e) => St.value = e,
							"model-value": L(P).graph?.chartType ?? "bar",
							groups: Ct.value,
							"series-group": L(P).graph?.seriesGroup,
							"value-scale": L(P).graph?.valueScale,
							"show-values": L(P).graph?.showValues,
							"relative-multiplier": L(P).graph?.relativeMultiplier ?? null,
							palettes: L(N).graphPalettes,
							palette: L(P).graph?.palette,
							"onUpdate:modelValue": L(tt),
							"onUpdate:seriesGroup": L(nt),
							"onUpdate:valueScale": n[22] ||= (e) => L(it)("valueScale", e),
							"onUpdate:showValues": n[23] ||= (e) => L(it)("showValues", e),
							"onUpdate:relativeMultiplier": n[24] ||= (e) => L(it)("relativeMultiplier", e),
							"onUpdate:palette": n[25] ||= (e) => L(it)("palette", e)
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
						])) : K("", !0)
					], 64))
				], 512), [[io, !me.value && pe.value === "view"]]),
				Bt.value ? Pn((B(), V("section", GO, [W(zD, {
					"saved-views": L(Pe),
					loading: L(Le),
					busy: ve.value,
					error: ye.value ?? L(Fe),
					v2: wt.value.has("saved_views_v2"),
					targets: L(Ie),
					loaded: It.value,
					dirty: Rt.value,
					onSave: Qn,
					onApply: tr,
					onDelete: er,
					onRefresh: L(ct)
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
				])], 512)), [[io, !me.value && pe.value === "saved"]]) : K("", !0),
				Pn(U("section", KO, [L(N).queryLibrary && L(P).queryLibrary ? (B(), H(wT, {
					key: 0,
					section: "filters",
					library: L(N).queryLibrary,
					"model-value": L(P).queryLibrary,
					"onUpdate:modelValue": n[26] ||= (e) => L(et)(e),
					onApplyView: n[27] ||= (e) => L(et)(e, !0)
				}, null, 8, ["library", "model-value"])) : K("", !0), W(Dw, {
					modelValue: mn.value,
					"onUpdate:modelValue": n[28] ||= (e) => mn.value = e,
					fields: hn.value,
					"allow-recursive": L(gf)(L(N), "filters.groups")
				}, null, 8, [
					"modelValue",
					"fields",
					"allow-recursive"
				])], 512), [[io, !me.value && pe.value === "filters"]]),
				On.value.length > 0 && !me.value ? (B(), V("nav", qO, [n[62] ||= U("h2", null, "Published artifacts", -1), (B(!0), V(z, null, R(On.value, (e) => (B(), V("a", {
					key: e.name,
					href: e.href
				}, [U("span", null, M(e.label), 1), W(L(Wm), { "aria-hidden": "true" })], 8, JO))), 128))])) : K("", !0),
				kt.value && !me.value ? (B(), V("p", YO, "This host supports Detail queries. Aggregate, Graph and optional workflows are unavailable.")) : K("", !0),
				L(N).queryOptions?.length && !me.value ? (B(), V("fieldset", XO, [n[63] ||= U("legend", null, "Query options", -1), (B(!0), V(z, null, R(L(N).queryOptions, (e) => (B(), V("div", {
					key: e.name,
					class: "selecto-query-option"
				}, [e.control === "checkbox" && e.choices.length === 2 ? (B(), V("label", ZO, [U("input", {
					type: "checkbox",
					checked: (L(P).queryOptions?.[e.name] ?? e.default) === e.choices[1].value,
					onChange: (t) => Nt(e.name, t.target.checked ? e.choices[1].value : e.choices[0].value)
				}, null, 40, QO), U("span", null, [U("strong", null, M(e.checkboxLabel || e.label), 1)])])) : (B(), V("label", $O, [U("span", null, M(e.label), 1), U("select", {
					value: L(P).queryOptions?.[e.name] ?? e.default,
					onChange: (t) => Nt(e.name, t.target.value)
				}, [(B(!0), V(z, null, R(e.choices, (e) => (B(), V("option", {
					key: e.value,
					value: e.value
				}, M(e.label), 9, tk))), 128))], 40, ek)])), e.helpLink ? (B(), V("a", {
					key: 2,
					class: "selecto-link",
					href: e.helpLink.href
				}, M(e.helpLink.label), 9, nk)) : K("", !0)]))), 128))])) : K("", !0),
				L(N).asOf?.enabled && !me.value ? (B(), V("fieldset", rk, [
					n[66] ||= U("legend", null, "As of", -1),
					U("label", ik, [n[64] ||= U("span", null, "As of", -1), U("input", {
						"aria-label": "As of",
						type: "text",
						placeholder: "YYYY-MM-DD or ISO-8601",
						value: L(ft).asOf ?? "",
						onChange: n[29] ||= (e) => L(mt)(e.target.value)
					}, null, 40, ak)]),
					U("label", ok, [n[65] ||= U("span", null, "Query timezone", -1), U("input", {
						"aria-label": "Query timezone",
						value: L(ft).timezone ?? "UTC",
						onChange: n[30] ||= (e) => L(pt)(e.target.value)
					}, null, 40, sk)])
				])) : L(N).metadata?.canonical && !me.value ? (B(), V("label", ck, [n[67] ||= U("span", null, "Query timezone", -1), U("input", {
					"aria-label": "Query timezone",
					value: L(ft).timezone ?? "UTC",
					disabled: Et.value?.timezones === "utc",
					onChange: n[31] ||= (e) => L(pt)(e.target.value)
				}, null, 40, lk)])) : K("", !0),
				Pn(U("footer", uk, [U("span", null, [U("strong", null, M(a("explorer.readyToQuery")), 1), U("small", null, M(a("explorer.applyTogether")), 1)]), U("button", {
					id: "selecto-builder-run-button",
					class: "selecto-button selecto-button--primary",
					type: "button",
					disabled: L(Me) || !L(N) || s.value !== null || Ot.value,
					onClick: n[32] ||= (e) => In()
				}, [W(L(Xm), { "aria-hidden": "true" }), U("span", null, M(L(Me) ? a("explorer.running") : a("explorer.runQuery")), 1)], 8, dk)], 512), [[io, !me.value]])
			], 2), U("main", {
				class: "selecto-explorer__main",
				"aria-label": "Results",
				"aria-busy": L(Me)
			}, [L(Me) && k.value === null ? (B(), V("section", {
				key: 0,
				class: "selecto-results selecto-query-loading",
				role: "status",
				"aria-label": a("explorer.runningQuery"),
				"aria-live": "polite"
			}, [U("div", null, [
				W(L(Jm), {
					class: "selecto-query-loading__spinner",
					"aria-hidden": "true"
				}),
				U("strong", null, M(a("explorer.runningQuery")), 1),
				U("span", null, M(a("explorer.preparingResults")), 1)
			])], 8, pk)) : (B(), V(z, { key: 1 }, [
				L(F)?.resultsNote ? (B(), V("div", mk, M(L(F).resultsNote), 1)) : K("", !0),
				Tn.value.length > 0 ? (B(), H(lT, {
					key: 1,
					fields: hn.value,
					rules: Tn.value,
					loading: L(Me),
					"onUpdate:rule": dr,
					onRun: n[33] ||= (e) => In()
				}, null, 8, [
					"fields",
					"rules",
					"loading"
				])) : K("", !0),
				qt.value && L(F) && L(Ee) === "detail" ? (B(), V("section", hk, [n[68] ||= U("div", null, [U("strong", null, "Selected-row actions"), U("span", null, "Each action keeps its own selection.")], -1), (B(!0), V(z, null, R(Wt.value, (e) => (B(), V("button", {
					key: e.id,
					class: j(["selecto-button", { "selecto-button--danger": e.destructive }]),
					type: "button",
					disabled: zn(e).length < (e.selection.minSelected ?? 1),
					title: (e.selection.minSelected ?? 1) > 1 ? `Select at least ${e.selection.minSelected} rows` : void 0,
					onClick: (t) => Wn(e)
				}, [G(M(e.label) + " ", 1), U("span", null, M(zn(e).length), 1)], 10, gk))), 128))])) : K("", !0),
				L(F)?.page && !L(P).aggregateGrid ? (B(), H(iT, {
					key: 3,
					position: "top",
					page: Ft.value,
					response: L(F).page,
					"can-previous": L(Ae),
					"can-next": L(je),
					loading: L(Me),
					"pending-page": A.value === "top" ? k.value : null,
					"pending-control": oe.value,
					locked: k.value !== null,
					onPrevious: n[34] ||= (e) => Mn("top"),
					onNext: n[35] ||= (e) => Nn("top"),
					onPage: n[36] ||= (e) => jn(e, "top")
				}, null, 8, [
					"page",
					"response",
					"can-previous",
					"can-next",
					"loading",
					"pending-page",
					"pending-control",
					"locked"
				])) : K("", !0),
				L(P).aggregateGrid && L(Ee) === "aggregate" && L(F) ? (B(), H(KT, {
					key: 4,
					response: L(F),
					filters: L(Oe),
					colorize: L(P).aggregateGridColorize === !0,
					"color-scale": L(P).aggregateGridColorScale ?? "linear",
					onDrilldown: rr
				}, null, 8, [
					"response",
					"filters",
					"colorize",
					"color-scale"
				])) : (B(), H(hv, {
					key: 5,
					response: L(F),
					"active-view": L(Ee),
					"chart-type": L(P).graph?.chartType ?? "bar",
					"column-configs": En.value,
					loading: L(Me) && k.value === null,
					"exact-scalars": At.value,
					"row-click-enabled": L(Ee) === "detail" && Qt.value !== "",
					"bulk-actions": qt.value ? Wt.value : [],
					"action-selections": be.value,
					"action-group-assignments": xe.value,
					"inline-actions": Gt.value,
					tombstones: sn.value,
					"record-id-field": cn.value,
					"group-by": L(P).groupBy,
					"series-group": L(P).graph?.seriesGroup,
					"show-graph-table": St.value,
					onDrilldown: ir,
					onRowclick: Zn,
					onToggleaction: Ln,
					onAssignaction: Rn,
					onSelectpage: qn,
					onRowaction: Gn,
					onOpenlink: n[37] ||= (e) => on.value = e,
					onRefreshresults: n[38] ||= (e) => In({
						history: "replace",
						collapseBuilder: !1
					})
				}, null, 8, [
					"response",
					"active-view",
					"chart-type",
					"column-configs",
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
				L(F)?.page && !L(P).aggregateGrid ? (B(), H(iT, {
					key: 6,
					position: "bottom",
					page: Ft.value,
					response: L(F).page,
					"can-previous": L(Ae),
					"can-next": L(je),
					loading: L(Me),
					"pending-page": A.value === "bottom" ? k.value : null,
					"pending-control": oe.value,
					locked: k.value !== null,
					onPrevious: n[39] ||= (e) => Mn("bottom"),
					onNext: n[40] ||= (e) => Nn("bottom"),
					onPage: n[41] ||= (e) => jn(e, "bottom")
				}, null, 8, [
					"page",
					"response",
					"can-previous",
					"can-next",
					"loading",
					"pending-page",
					"pending-control",
					"locked"
				])) : K("", !0)
			], 64))], 8, fk)], 2)) : K("", !0),
			_e.value !== null && L(F) && L(Ee) === "detail" && Qt.value !== "" && !tn.value ? (B(), H(pE, {
				key: 6,
				response: L(F),
				"row-index": _e.value,
				action: en.value,
				"column-configs": En.value,
				"row-actions": Kt.value,
				onClose: n[42] ||= (e) => _e.value = null,
				onNavigate: n[43] ||= (e) => _e.value = e,
				onAction: n[44] ||= (e, t) => Gn(e, t, _e.value)
			}, null, 8, [
				"response",
				"row-index",
				"action",
				"column-configs",
				"row-actions"
			])) : K("", !0),
			_e.value !== null && L(F) && tn.value && L(N) && nn.value !== null ? (B(), H(nD, {
				key: 7,
				ref_key: "recordEditor",
				ref: an,
				adapter: e.adapter,
				"domain-id": L(N).id,
				"editor-id": tn.value.payload.editor,
				"record-id": nn.value,
				title: rn.value,
				size: tn.value.payload.size ?? "lg",
				navigation: tn.value.payload.navigationEnabled === !1 ? null : {
					index: _e.value,
					total: L(F).rows.length
				},
				onClose: n[45] ||= (e) => _e.value = null,
				onNavigate: n[46] ||= (e) => _e.value = Math.max(0, Math.min(L(F).rows.length - 1, _e.value + e)),
				onSaved: Yn,
				onAction: n[47] ||= (e, t) => Gn(e, t, _e.value)
			}, null, 8, [
				"adapter",
				"domain-id",
				"editor-id",
				"record-id",
				"title",
				"size",
				"navigation"
			])) : K("", !0),
			on.value ? (B(), H(cD, {
				key: 8,
				href: on.value.href,
				title: on.value.title,
				onClose: n[48] ||= (e) => on.value = null
			}, null, 8, ["href", "title"])) : K("", !0),
			Se.value && L(N) ? (B(), H(BC, {
				key: 9,
				action: Se.value,
				adapter: e.adapter,
				"domain-id": L(N).id,
				"selected-ids": Jt.value ? [Jt.value.id] : zn(Se.value),
				groups: Jt.value ? [] : Bn(Se.value),
				"selected-rows": Jt.value ? [Jt.value] : Hn(Se.value),
				onClose: Kn,
				onApplied: Un
			}, null, 8, [
				"action",
				"adapter",
				"domain-id",
				"selected-ids",
				"groups",
				"selected-rows"
			])) : K("", !0)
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
	let n = Ro(), r = /* @__PURE__ */ I(e.adapter ?? null), i = /* @__PURE__ */ I(null), a = /* @__PURE__ */ I(!e.adapter), o = 0;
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
	return Vn(() => [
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
var Ak = /* @__PURE__ */ Fo({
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
		let t = /* @__PURE__ */ I(null);
		fc(q(() => t.value ?? "body"));
		let { host: n, resolvedAdapter: r, connectionError: i, connecting: a } = Dk(e, { supersede: "domain" }), o = q(() => Tk(e.theme, e.primary, e.secondary, e.onPrimary)), s = q(() => Ck(e.pageSize)), c = q(() => kk(e.initialState, "initial-state")), l = q(() => kk(e.headerLinks, "header-links"));
		return () => Wa("div", {
			class: "selecto-wc-root",
			part: "root"
		}, [
			Wa("slot", { name: "header" }),
			i.value ? Wa("div", {
				class: "selecto-alert",
				role: "alert"
			}, `Selecto host unavailable: ${i.value}`) : a.value || !r.value ? Wa("p", {
				class: "selecto-note",
				role: "status"
			}, "Connecting to Selecto…") : Wa(_k, {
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
			Wa("slot"),
			Wa("div", {
				ref: t,
				class: "selecto-modal-host"
			})
		]);
	}
}), jk = /* @__PURE__ */ Fo({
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
		let t = /* @__PURE__ */ I(null);
		fc(q(() => t.value ?? "body"));
		let { resolvedAdapter: n, connectionError: r, connecting: i } = Dk(e, { supersede: !1 }), a = q(() => Tk(e.theme, e.primary, e.secondary, e.onPrimary)), o = q(() => Ck(e.rowLimit)), s = q(() => Ck(e.graphLimit)), c = q(() => wk(e.savedViewIds));
		return () => Wa("div", {
			class: "selecto-wc-root",
			part: "root"
		}, [
			Wa("slot", { name: "header" }),
			r.value ? Wa("div", {
				class: "selecto-alert",
				role: "alert"
			}, `Selecto host unavailable: ${r.value}`) : e.domain ? i.value || !n.value ? Wa("p", {
				class: "selecto-note",
				role: "status"
			}, "Connecting to Selecto…") : Wa(Kv, {
				adapter: n.value,
				domainId: e.domain,
				savedViewIds: c.value,
				explorerHref: e.explorerHref,
				theme: a.value,
				title: e.heading || "Dashboard",
				rowLimit: o.value,
				graphLimit: s.value
			}) : Wa("div", {
				class: "selecto-alert",
				role: "alert"
			}, "Missing 'domain' attribute on <selecto-dashboard>."),
			Wa("slot"),
			Wa("div", {
				ref: t,
				class: "selecto-modal-host"
			})
		]);
	}
}), Mk = /* @__PURE__ */ Fo({
	styles: xk,
	props: {
		...Ok,
		pageId: {
			type: String,
			default: ""
		}
	},
	setup(e) {
		let t = /* @__PURE__ */ I(null);
		fc(q(() => t.value ?? "body"));
		let { resolvedAdapter: n, connectionError: r, connecting: i } = Dk(e, { supersede: "domain" }), a = q(() => Tk(e.theme, e.primary, e.secondary, e.onPrimary));
		return () => Wa("div", {
			class: "selecto-wc-root",
			part: "root"
		}, [
			Wa("slot", { name: "header" }),
			r.value ? Wa("div", {
				class: "selecto-alert",
				role: "alert"
			}, `Selecto host unavailable: ${r.value}`) : e.pageId ? i.value || !n.value ? Wa("p", {
				class: "selecto-note",
				role: "status"
			}, "Connecting to Selecto…") : Wa(bl, {
				adapter: n.value,
				pageId: e.pageId,
				theme: a.value,
				title: e.heading
			}) : Wa("div", {
				class: "selecto-alert",
				role: "alert"
			}, "Missing 'page-id' attribute on <selecto-canned-page>."),
			Wa("slot"),
			Wa("div", {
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
	registerCell: oh,
	unregisterCell: sh,
	registerFilter: ch,
	unregisterFilter: lh,
	clearRenderers: fh,
	SelectoExplorerElement: Ak,
	SelectoDashboardElement: jk,
	SelectoCannedPageElement: Mk
};
typeof window < "u" && (window.SelectoElements = Pk);
//#endregion
export { Mk as SelectoCannedPageElement, jk as SelectoDashboardElement, Ak as SelectoExplorerElement, fh as clearSelectoCustomRenderers, Pk as default, oh as registerSelectoCellRenderer, Nk as registerSelectoElements, ch as registerSelectoFilterRenderer, sh as unregisterSelectoCellRenderer, lh as unregisterSelectoFilterRenderer };
