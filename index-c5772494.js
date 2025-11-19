var en = Object.defineProperty;
var tn = (l, e, t) => e in l ? en(l, e, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: t
}) : l[e] = t;
var Tt = (l, e, t) => (tn(l, typeof e != "symbol" ? e + "" : e, t),
t);
(function() {
    const e = document.createElement("link").relList;
    if (e && e.supports && e.supports("modulepreload"))
        return;
    for (const o of document.querySelectorAll('link[rel="modulepreload"]'))
        s(o);
    new MutationObserver(o => {
        for (const a of o)
            if (a.type === "childList")
                for (const r of a.addedNodes)
                    r.tagName === "LINK" && r.rel === "modulepreload" && s(r)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function t(o) {
        const a = {};
        return o.integrity && (a.integrity = o.integrity),
        o.referrerPolicy && (a.referrerPolicy = o.referrerPolicy),
        o.crossOrigin === "use-credentials" ? a.credentials = "include" : o.crossOrigin === "anonymous" ? a.credentials = "omit" : a.credentials = "same-origin",
        a
    }
    function s(o) {
        if (o.ep)
            return;
        o.ep = !0;
        const a = t(o);
        fetch(o.href, a)
    }
}
)();
function we() {}
const gt = l => l;
function ul(l) {
    return l()
}
function Vt() {
    return Object.create(null)
}
function Le(l) {
    l.forEach(ul)
}
function at(l) {
    return typeof l == "function"
}
function ln(l, e) {
    return l != l ? e == e : l !== e || l && typeof l == "object" || typeof l == "function"
}
let dt;
function ot(l, e) {
    return l === e ? !0 : (dt || (dt = document.createElement("a")),
    dt.href = e,
    l === dt.href)
}
function nn(l) {
    return Object.keys(l).length === 0
}
function ht(l) {
    return l ?? ""
}
const dl = typeof window < "u";
let Lt = dl ? () => window.performance.now() : () => Date.now()
  , Nt = dl ? l => requestAnimationFrame(l) : we;
const tt = new Set;
function pl(l) {
    tt.forEach(e => {
        e.c(l) || (tt.delete(e),
        e.f())
    }
    ),
    tt.size !== 0 && Nt(pl)
}
function Et(l) {
    let e;
    return tt.size === 0 && Nt(pl),
    {
        promise: new Promise(t => {
            tt.add(e = {
                c: l,
                f: t
            })
        }
        ),
        abort() {
            tt.delete(e)
        }
    }
}
const sn = typeof window < "u" ? window : typeof globalThis < "u" ? globalThis : global;
function i(l, e) {
    l.appendChild(e)
}
function hl(l) {
    if (!l)
        return document;
    const e = l.getRootNode ? l.getRootNode() : l.ownerDocument;
    return e && e.host ? e : l.ownerDocument
}
function on(l) {
    const e = b("style");
    return e.textContent = "/* empty */",
    rn(hl(l), e),
    e.sheet
}
function rn(l, e) {
    return i(l.head || l, e),
    e.sheet
}
function z(l, e, t) {
    l.insertBefore(e, t || null)
}
function H(l) {
    l.parentNode && l.parentNode.removeChild(l)
}
function bl(l, e) {
    for (let t = 0; t < l.length; t += 1)
        l[t] && l[t].d(e)
}
function b(l) {
    return document.createElement(l)
}
function L(l) {
    return document.createTextNode(l)
}
function T() {
    return L(" ")
}
function vl() {
    return L("")
}
function Ye(l, e, t, s) {
    return l.addEventListener(e, t, s),
    () => l.removeEventListener(e, t, s)
}
function c(l, e, t) {
    t == null ? l.removeAttribute(e) : l.getAttribute(e) !== t && l.setAttribute(e, t)
}
function an(l) {
    return l === "" ? null : +l
}
function cn(l) {
    return Array.from(l.childNodes)
}
function R(l, e) {
    e = "" + e,
    l.data !== e && (l.data = e)
}
function Ut(l, e) {
    l.value = e ?? ""
}
function n(l, e, t, s) {
    t == null ? l.style.removeProperty(e) : l.style.setProperty(e, t, s ? "important" : "")
}
function fn(l, e, {bubbles: t=!1, cancelable: s=!1}={}) {
    return new CustomEvent(l,{
        detail: e,
        bubbles: t,
        cancelable: s
    })
}
const bt = new Map;
let vt = 0;
function un(l) {
    let e = 5381
      , t = l.length;
    for (; t--; )
        e = (e << 5) - e ^ l.charCodeAt(t);
    return e >>> 0
}
function dn(l, e) {
    const t = {
        stylesheet: on(e),
        rules: {}
    };
    return bt.set(l, t),
    t
}
function _t(l, e, t, s, o, a, r, f=0) {
    const v = 16.666 / s;
    let u = `{
`;
    for (let y = 0; y <= 1; y += v) {
        const K = e + (t - e) * a(y);
        u += y * 100 + `%{${r(K, 1 - K)}}
`
    }
    const g = u + `100% {${r(t, 1 - t)}}
}`
      , d = `__svelte_${un(g)}_${f}`
      , p = hl(l)
      , {stylesheet: m, rules: S} = bt.get(p) || dn(p, l);
    S[d] || (S[d] = !0,
    m.insertRule(`@keyframes ${d} ${g}`, m.cssRules.length));
    const w = l.style.animation || "";
    return l.style.animation = `${w ? `${w}, ` : ""}${d} ${s}ms linear ${o}ms 1 both`,
    vt += 1,
    d
}
function mt(l, e) {
    const t = (l.style.animation || "").split(", ")
      , s = t.filter(e ? a => a.indexOf(e) < 0 : a => a.indexOf("__svelte") === -1)
      , o = t.length - s.length;
    o && (l.style.animation = s.join(", "),
    vt -= o,
    vt || pn())
}
function pn() {
    Nt( () => {
        vt || (bt.forEach(l => {
            const {ownerNode: e} = l.stylesheet;
            e && H(e)
        }
        ),
        bt.clear())
    }
    )
}
let rt;
function st(l) {
    rt = l
}
function hn() {
    if (!rt)
        throw new Error("Function called outside component initialization");
    return rt
}
function bn(l) {
    hn().$$.on_mount.push(l)
}
const et = []
  , it = [];
let lt = [];
const Bt = []
  , _l = Promise.resolve();
let Ft = !1;
function ml() {
    Ft || (Ft = !0,
    _l.then(gl))
}
function vn() {
    return ml(),
    _l
}
function ve(l) {
    lt.push(l)
}
const It = new Set;
let $e = 0;
function gl() {
    if ($e !== 0)
        return;
    const l = rt;
    do {
        try {
            for (; $e < et.length; ) {
                const e = et[$e];
                $e++,
                st(e),
                _n(e.$$)
            }
        } catch (e) {
            throw et.length = 0,
            $e = 0,
            e
        }
        for (st(null),
        et.length = 0,
        $e = 0; it.length; )
            it.pop()();
        for (let e = 0; e < lt.length; e += 1) {
            const t = lt[e];
            It.has(t) || (It.add(t),
            t())
        }
        lt.length = 0
    } while (et.length);
    for (; Bt.length; )
        Bt.pop()();
    Ft = !1,
    It.clear(),
    st(l)
}
function _n(l) {
    if (l.fragment !== null) {
        l.update(),
        Le(l.before_update);
        const e = l.dirty;
        l.dirty = [-1],
        l.fragment && l.fragment.p(l.ctx, e),
        l.after_update.forEach(ve)
    }
}
function mn(l) {
    const e = []
      , t = [];
    lt.forEach(s => l.indexOf(s) === -1 ? e.push(s) : t.push(s)),
    t.forEach(s => s()),
    lt = e
}
let nt;
function Pt() {
    return nt || (nt = Promise.resolve(),
    nt.then( () => {
        nt = null
    }
    )),
    nt
}
function We(l, e, t) {
    l.dispatchEvent(fn(`${e ? "intro" : "outro"}${t}`))
}
const pt = new Set;
let Fe;
function Te() {
    Fe = {
        r: 0,
        c: [],
        p: Fe
    }
}
function Ie() {
    Fe.r || Le(Fe.c),
    Fe = Fe.p
}
function G(l, e) {
    l && l.i && (pt.delete(l),
    l.i(e))
}
function ce(l, e, t, s) {
    if (l && l.o) {
        if (pt.has(l))
            return;
        pt.add(l),
        Fe.c.push( () => {
            pt.delete(l),
            s && (t && l.d(1),
            s())
        }
        ),
        l.o(e)
    } else
        s && s()
}
const Mt = {
    duration: 0
};
function Dt(l, e, t) {
    const s = {
        direction: "in"
    };
    let o = e(l, t, s), a = !1, r, f, v = 0;
    function u() {
        r && mt(l, r)
    }
    function g() {
        const {delay: p=0, duration: m=300, easing: S=gt, tick: w=we, css: y} = o || Mt;
        y && (r = _t(l, 0, 1, m, p, S, y, v++)),
        w(0, 1);
        const K = Lt() + p
          , C = K + m;
        f && f.abort(),
        a = !0,
        ve( () => We(l, !0, "start")),
        f = Et(F => {
            if (a) {
                if (F >= C)
                    return w(1, 0),
                    We(l, !0, "end"),
                    u(),
                    a = !1;
                if (F >= K) {
                    const j = S((F - K) / m);
                    w(j, 1 - j)
                }
            }
            return a
        }
        )
    }
    let d = !1;
    return {
        start() {
            d || (d = !0,
            mt(l),
            at(o) ? (o = o(s),
            Pt().then(g)) : g())
        },
        invalidate() {
            d = !1
        },
        end() {
            a && (u(),
            a = !1)
        }
    }
}
function Ht(l, e, t) {
    const s = {
        direction: "out"
    };
    let o = e(l, t, s), a = !0, r;
    const f = Fe;
    f.r += 1;
    let v;
    function u() {
        const {delay: g=0, duration: d=300, easing: p=gt, tick: m=we, css: S} = o || Mt;
        S && (r = _t(l, 1, 0, d, g, p, S));
        const w = Lt() + g
          , y = w + d;
        ve( () => We(l, !1, "start")),
        "inert"in l && (v = l.inert,
        l.inert = !0),
        Et(K => {
            if (a) {
                if (K >= y)
                    return m(0, 1),
                    We(l, !1, "end"),
                    --f.r || Le(f.c),
                    !1;
                if (K >= w) {
                    const C = p((K - w) / d);
                    m(1 - C, C)
                }
            }
            return a
        }
        )
    }
    return at(o) ? Pt().then( () => {
        o = o(s),
        u()
    }
    ) : u(),
    {
        end(g) {
            g && "inert"in l && (l.inert = v),
            g && o.tick && o.tick(1, 0),
            a && (r && mt(l, r),
            a = !1)
        }
    }
}
function me(l, e, t, s) {
    let a = e(l, t, {
        direction: "both"
    }), r = s ? 0 : 1, f = null, v = null, u = null, g;
    function d() {
        u && mt(l, u)
    }
    function p(S, w) {
        const y = S.b - r;
        return w *= Math.abs(y),
        {
            a: r,
            b: S.b,
            d: y,
            duration: w,
            start: S.start,
            end: S.start + w,
            group: S.group
        }
    }
    function m(S) {
        const {delay: w=0, duration: y=300, easing: K=gt, tick: C=we, css: F} = a || Mt
          , j = {
            start: Lt() + w,
            b: S
        };
        S || (j.group = Fe,
        Fe.r += 1),
        "inert"in l && (S ? g !== void 0 && (l.inert = g) : (g = l.inert,
        l.inert = !0)),
        f || v ? v = j : (F && (d(),
        u = _t(l, r, S, y, w, K, F)),
        S && C(0, 1),
        f = p(j, y),
        ve( () => We(l, S, "start")),
        Et(P => {
            if (v && P > v.start && (f = p(v, y),
            v = null,
            We(l, f.b, "start"),
            F && (d(),
            u = _t(l, r, f.b, f.duration, 0, K, a.css))),
            f) {
                if (P >= f.end)
                    C(r = f.b, 1 - r),
                    We(l, f.b, "end"),
                    v || (f.b ? d() : --f.group.r || Le(f.group.c)),
                    f = null;
                else if (P >= f.start) {
                    const N = P - f.start;
                    r = f.a + f.d * K(N / f.duration),
                    C(r, 1 - r)
                }
            }
            return !!(f || v)
        }
        ))
    }
    return {
        run(S) {
            at(a) ? Pt().then( () => {
                a = a({
                    direction: S ? "in" : "out"
                }),
                m(S)
            }
            ) : m(S)
        },
        end() {
            d(),
            f = v = null
        }
    }
}
function Re(l) {
    return (l == null ? void 0 : l.length) !== void 0 ? l : Array.from(l)
}
function gn(l, e) {
    l.d(1),
    e.delete(l.key)
}
function kn(l, e) {
    ce(l, 1, 1, () => {
        e.delete(l.key)
    }
    )
}
function kl(l, e, t, s, o, a, r, f, v, u, g, d) {
    let p = l.length
      , m = a.length
      , S = p;
    const w = {};
    for (; S--; )
        w[l[S].key] = S;
    const y = []
      , K = new Map
      , C = new Map
      , F = [];
    for (S = m; S--; ) {
        const q = d(o, a, S)
          , M = t(q);
        let D = r.get(M);
        D ? s && F.push( () => D.p(q, e)) : (D = u(M, q),
        D.c()),
        K.set(M, y[S] = D),
        M in w && C.set(M, Math.abs(S - w[M]))
    }
    const j = new Set
      , P = new Set;
    function N(q) {
        G(q, 1),
        q.m(f, g),
        r.set(q.key, q),
        g = q.first,
        m--
    }
    for (; p && m; ) {
        const q = y[m - 1]
          , M = l[p - 1]
          , D = q.key
          , U = M.key;
        q === M ? (g = q.first,
        p--,
        m--) : K.has(U) ? !r.has(D) || j.has(D) ? N(q) : P.has(U) ? p-- : C.get(D) > C.get(U) ? (P.add(D),
        N(q)) : (j.add(U),
        p--) : (v(M, r),
        p--)
    }
    for (; p--; ) {
        const q = l[p];
        K.has(q.key) || v(q, r)
    }
    for (; m; )
        N(y[m - 1]);
    return Le(F),
    y
}
function yn(l, e, t) {
    const {fragment: s, after_update: o} = l.$$;
    s && s.m(e, t),
    ve( () => {
        const a = l.$$.on_mount.map(ul).filter(at);
        l.$$.on_destroy ? l.$$.on_destroy.push(...a) : Le(a),
        l.$$.on_mount = []
    }
    ),
    o.forEach(ve)
}
function wn(l, e) {
    const t = l.$$;
    t.fragment !== null && (mn(t.after_update),
    Le(t.on_destroy),
    t.fragment && t.fragment.d(e),
    t.on_destroy = t.fragment = null,
    t.ctx = [])
}
function qn(l, e) {
    l.$$.dirty[0] === -1 && (et.push(l),
    ml(),
    l.$$.dirty.fill(0)),
    l.$$.dirty[e / 31 | 0] |= 1 << e % 31
}
function Sn(l, e, t, s, o, a, r=null, f=[-1]) {
    const v = rt;
    st(l);
    const u = l.$$ = {
        fragment: null,
        ctx: [],
        props: a,
        update: we,
        not_equal: o,
        bound: Vt(),
        on_mount: [],
        on_destroy: [],
        on_disconnect: [],
        before_update: [],
        after_update: [],
        context: new Map(e.context || (v ? v.$$.context : [])),
        callbacks: Vt(),
        dirty: f,
        skip_bound: !1,
        root: e.target || v.$$.root
    };
    r && r(u.root);
    let g = !1;
    if (u.ctx = t ? t(l, e.props || {}, (d, p, ...m) => {
        const S = m.length ? m[0] : p;
        return u.ctx && o(u.ctx[d], u.ctx[d] = S) && (!u.skip_bound && u.bound[d] && u.bound[d](S),
        g && qn(l, d)),
        p
    }
    ) : [],
    u.update(),
    g = !0,
    Le(u.before_update),
    u.fragment = s ? s(u.ctx) : !1,
    e.target) {
        if (e.hydrate) {
            const d = cn(e.target);
            u.fragment && u.fragment.l(d),
            d.forEach(H)
        } else
            u.fragment && u.fragment.c();
        e.intro && G(l.$$.fragment),
        yn(l, e.target, e.anchor),
        gl()
    }
    st(v)
}
class Cn {
    constructor() {
        Tt(this, "$$");
        Tt(this, "$$set")
    }
    $destroy() {
        wn(this, 1),
        this.$destroy = we
    }
    $on(e, t) {
        if (!at(t))
            return we;
        const s = this.$$.callbacks[e] || (this.$$.callbacks[e] = []);
        return s.push(t),
        () => {
            const o = s.indexOf(t);
            o !== -1 && s.splice(o, 1)
        }
    }
    $set(e) {
        this.$$set && !nn(e) && (this.$$.skip_bound = !0,
        this.$$set(e),
        this.$$.skip_bound = !1)
    }
}
const Kn = "4";
typeof window < "u" && (window.__svelte || (window.__svelte = {
    v: new Set
})).v.add(Kn);
function fe(l, {delay: e=0, duration: t=400, easing: s=gt}={}) {
    const o = +getComputedStyle(l).opacity;
    return {
        delay: e,
        duration: t,
        easing: s,
        css: a => `opacity: ${a * o}`
    }
}
const {document: Tn} = sn;
function Wt(l, e, t) {
    const s = l.slice();
    return s[130] = e[t],
    s[131] = e,
    s[132] = t,
    s
}
function Yt(l, e, t) {
    const s = l.slice();
    return s[133] = e[t],
    s[135] = t,
    s
}
function Xt(l, e, t) {
    const s = l.slice();
    return s[130] = e[t],
    s[135] = t,
    s
}
function Qt(l, e, t) {
    const s = l.slice();
    return s[137] = e[t].id,
    s[138] = e[t].message,
    s[139] = e[t].type,
    s
}
function Gt(l) {
    let e, t, s, o, a, r, f, v, u, g, d, p, m = l[44] + 1 + "", S, w, y, K;
    return {
        c() {
            e = b("div"),
            t = b("div"),
            s = b("div"),
            o = T(),
            a = b("div"),
            a.textContent = `${es}`,
            r = T(),
            f = b("div"),
            v = b("div"),
            u = T(),
            g = b("div"),
            g.textContent = `${Math.round(fl)}%`,
            d = T(),
            p = b("div"),
            S = L(m),
            w = L("/4"),
            c(s, "class", "loading-icon svelte-qt4o2a"),
            c(a, "class", "loading-message svelte-qt4o2a"),
            c(v, "class", "loading-progress-bar svelte-qt4o2a"),
            n(v, "width", fl + "%"),
            c(f, "class", "loading-progress-container svelte-qt4o2a"),
            c(g, "class", "loading-percentage svelte-qt4o2a"),
            c(p, "class", "loading-stage-indicator svelte-qt4o2a"),
            c(t, "class", "loading-box svelte-qt4o2a"),
            c(e, "class", "loading-screen-container svelte-qt4o2a"),
            n(e, "--accent-color", l[12])
        },
        m(C, F) {
            z(C, e, F),
            i(e, t),
            i(t, s),
            i(t, o),
            i(t, a),
            i(t, r),
            i(t, f),
            i(f, v),
            i(t, u),
            i(t, g),
            i(t, d),
            i(t, p),
            i(p, S),
            i(p, w),
            K = !0
        },
        p(C, F) {
            (!K || F[1] & 8192) && m !== (m = C[44] + 1 + "") && R(S, m),
            (!K || F[0] & 4096) && n(e, "--accent-color", C[12])
        },
        i(C) {
            K || (C && ve( () => {
                K && (y || (y = me(e, fe, {
                    duration: 300
                }, !0)),
                y.run(1))
            }
            ),
            K = !0)
        },
        o(C) {
            C && (y || (y = me(e, fe, {
                duration: 300
            }, !1)),
            y.run(0)),
            K = !1
        },
        d(C) {
            C && H(e),
            C && y && y.end()
        }
    }
}
function Zt(l, e) {
    let t, s, o, a, r = e[138] + "", f, v, u, g, d, p, m;
    function S() {
        return e[62](e[137])
    }
    function w(...y) {
        return e[63](e[137], ...y)
    }
    return {
        key: l,
        first: null,
        c() {
            t = b("div"),
            s = b("div"),
            o = T(),
            a = b("div"),
            f = L(r),
            v = T(),
            c(s, "class", "notification-progress svelte-qt4o2a"),
            c(a, "class", "notification-text svelte-qt4o2a"),
            c(t, "class", u = "notification " + e[139] + " svelte-qt4o2a"),
            n(t, "--accent-color", e[12]),
            c(t, "role", "button"),
            c(t, "tabindex", "0"),
            this.first = t
        },
        m(y, K) {
            z(y, t, K),
            i(t, s),
            i(t, o),
            i(t, a),
            i(a, f),
            i(t, v),
            d = !0,
            p || (m = [Ye(t, "click", S), Ye(t, "keydown", w)],
            p = !0)
        },
        p(y, K) {
            e = y,
            (!d || K[1] & 16777216) && r !== (r = e[138] + "") && R(f, r),
            (!d || K[1] & 16777216 && u !== (u = "notification " + e[139] + " svelte-qt4o2a")) && c(t, "class", u),
            (!d || K[0] & 4096) && n(t, "--accent-color", e[12])
        },
        i(y) {
            d || (y && ve( () => {
                d && (g || (g = me(t, fe, {
                    duration: 300
                }, !0)),
                g.run(1))
            }
            ),
            d = !0)
        },
        o(y) {
            y && (g || (g = me(t, fe, {
                duration: 300
            }, !1)),
            g.run(0)),
            d = !1
        },
        d(y) {
            y && H(t),
            y && g && g.end(),
            p = !1,
            Le(m)
        }
    }
}
function Jt(l) {
    let e, t, s, o, a, r, f = Re(l[25]), v = [];
    for (let u = 0; u < f.length; u += 1)
        v[u] = xt(Xt(l, f, u));
    return {
        c() {
            e = b("div");
            for (let u = 0; u < v.length; u += 1)
                v[u].c();
            o = T(),
            a = b("div"),
            a.innerHTML = '<img src="https://files.catbox.moe/cm9g47.png" alt="" class="svelte-qt4o2a"/>',
            n(e, "position", "absolute"),
            n(e, "display", "flex"),
            n(e, "flex-direction", "column"),
            n(e, "justify-content", "center"),
            n(e, "align-items", "center"),
            n(e, "left", "50%"),
            n(e, "bottom", "4vw"),
            n(e, "transform", "translateX(-50%)"),
            n(e, "font-family", "'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"),
            n(e, "gap", "0.4vw"),
            n(e, "text-shadow", "-0.1042vw 0.2083vw 0.2083vw #000000a2"),
            c(e, "class", "svelte-qt4o2a"),
            n(a, "position", "absolute"),
            n(a, "display", "flex"),
            n(a, "left", "50%"),
            n(a, "top", "50%"),
            n(a, "width", "1.1vw"),
            n(a, "transform", "translate(-50%, -50%)"),
            n(a, "pointer-events", "none"),
            n(a, "opacity", "0.9"),
            c(a, "class", "svelte-qt4o2a")
        },
        m(u, g) {
            z(u, e, g);
            for (let d = 0; d < v.length; d += 1)
                v[d] && v[d].m(e, null);
            z(u, o, g),
            z(u, a, g),
            r = !0
        },
        p(u, g) {
            if (g[0] & 67043328) {
                f = Re(u[25]);
                let d;
                for (d = 0; d < f.length; d += 1) {
                    const p = Xt(u, f, d);
                    v[d] ? v[d].p(p, g) : (v[d] = xt(p),
                    v[d].c(),
                    v[d].m(e, null))
                }
                for (; d < v.length; d += 1)
                    v[d].d(1);
                v.length = f.length
            }
        },
        i(u) {
            r || (u && ve( () => {
                r && (s && s.end(1),
                t = Dt(e, fe, {
                    duration: 200
                }),
                t.start())
            }
            ),
            r = !0)
        },
        o(u) {
            t && t.invalidate(),
            u && (s = Ht(e, fe, {
                duration: 200
            })),
            r = !1
        },
        d(u) {
            u && (H(e),
            H(o),
            H(a)),
            bl(v, u),
            u && s && s.end()
        }
    }
}
function In(l) {
    let e, t = l[130].label + "", s;
    return {
        c() {
            e = b("span"),
            s = L(t),
            c(e, "class", "svelte-qt4o2a")
        },
        m(o, a) {
            z(o, e, a),
            i(e, s)
        },
        p(o, a) {
            a[0] & 33554432 && t !== (t = o[130].label + "") && R(s, t)
        },
        d(o) {
            o && H(e)
        }
    }
}
function Fn(l) {
    let e, t, s, o = l[130].label + "", a, r, f;
    return {
        c() {
            e = b("span"),
            t = b("i"),
            s = T(),
            a = L(o),
            r = T(),
            f = b("i"),
            n(t, "color", "white"),
            n(t, "font-size", "0.5vw"),
            c(t, "class", "ph ph-caret-double-left svelte-qt4o2a"),
            n(f, "color", "white"),
            n(f, "font-size", "0.5vw"),
            c(f, "class", "ph ph-caret-double-right svelte-qt4o2a"),
            c(e, "class", "svelte-qt4o2a")
        },
        m(v, u) {
            z(v, e, u),
            i(e, t),
            i(e, s),
            i(e, a),
            i(e, r),
            i(e, f)
        },
        p(v, u) {
            u[0] & 33554432 && o !== (o = v[130].label + "") && R(a, o)
        },
        d(v) {
            v && H(e)
        }
    }
}
function Ln(l) {
    let e, t, s, o = l[130].label + "", a, r, f, v = l[24][l[19]] + "", u, g, d;
    return {
        c() {
            e = b("span"),
            t = b("span"),
            t.innerHTML = '<i class="ph ph-caret-double-left svelte-qt4o2a"></i>',
            s = T(),
            a = L(o),
            r = L(" ("),
            f = b("span"),
            u = L(v),
            g = L(`)\r
            `),
            d = b("span"),
            d.innerHTML = '<i class="ph ph-caret-double-right svelte-qt4o2a"></i>',
            n(t, "color", "white"),
            n(t, "font-size", "0.5vw"),
            c(t, "class", "svelte-qt4o2a"),
            n(f, "color", "#FF0000"),
            c(f, "class", "svelte-qt4o2a"),
            n(d, "color", "white"),
            c(d, "class", "svelte-qt4o2a"),
            n(e, "color", "white"),
            c(e, "class", "svelte-qt4o2a")
        },
        m(p, m) {
            z(p, e, m),
            i(e, t),
            i(e, s),
            i(e, a),
            i(e, r),
            i(e, f),
            i(f, u),
            i(e, g),
            i(e, d)
        },
        p(p, m) {
            m[0] & 33554432 && o !== (o = p[130].label + "") && R(a, o),
            m[0] & 17301504 && v !== (v = p[24][p[19]] + "") && R(u, v)
        },
        d(p) {
            p && H(e)
        }
    }
}
function Nn(l) {
    let e, t, s, o = l[130].label + "", a, r, f, v = l[23][l[18]] + "", u, g, d;
    return {
        c() {
            e = b("span"),
            t = b("span"),
            t.innerHTML = '<i class="ph ph-caret-double-left svelte-qt4o2a"></i>',
            s = T(),
            a = L(o),
            r = L(" ("),
            f = b("span"),
            u = L(v),
            g = L(`)\r
            `),
            d = b("span"),
            d.innerHTML = '<i class="ph ph-caret-double-right svelte-qt4o2a"></i>',
            n(t, "color", "white"),
            n(t, "font-size", "0.5vw"),
            c(t, "class", "svelte-qt4o2a"),
            n(f, "color", "#FF0000"),
            c(f, "class", "svelte-qt4o2a"),
            n(d, "color", "white"),
            c(d, "class", "svelte-qt4o2a"),
            n(e, "color", "white"),
            c(e, "class", "svelte-qt4o2a")
        },
        m(p, m) {
            z(p, e, m),
            i(e, t),
            i(e, s),
            i(e, a),
            i(e, r),
            i(e, f),
            i(f, u),
            i(e, g),
            i(e, d)
        },
        p(p, m) {
            m[0] & 33554432 && o !== (o = p[130].label + "") && R(a, o),
            m[0] & 8650752 && v !== (v = p[23][p[18]] + "") && R(u, v)
        },
        d(p) {
            p && H(e)
        }
    }
}
function En(l) {
    let e, t, s, o = l[130].label + "", a, r, f, v = l[21][l[16]] + "", u, g, d;
    return {
        c() {
            e = b("span"),
            t = b("span"),
            t.innerHTML = '<i class="ph ph-caret-double-left svelte-qt4o2a"></i>',
            s = T(),
            a = L(o),
            r = L(" ("),
            f = b("span"),
            u = L(v),
            g = L(`)\r
            `),
            d = b("span"),
            d.innerHTML = '<i class="ph ph-caret-double-right svelte-qt4o2a"></i>',
            n(t, "color", "white"),
            n(t, "font-size", "0.5vw"),
            c(t, "class", "svelte-qt4o2a"),
            n(f, "color", "#FF0000"),
            c(f, "class", "svelte-qt4o2a"),
            n(d, "color", "white"),
            c(d, "class", "svelte-qt4o2a"),
            n(e, "color", "white"),
            c(e, "class", "svelte-qt4o2a")
        },
        m(p, m) {
            z(p, e, m),
            i(e, t),
            i(e, s),
            i(e, a),
            i(e, r),
            i(e, f),
            i(f, u),
            i(e, g),
            i(e, d)
        },
        p(p, m) {
            m[0] & 33554432 && o !== (o = p[130].label + "") && R(a, o),
            m[0] & 2162688 && v !== (v = p[21][p[16]] + "") && R(u, v)
        },
        d(p) {
            p && H(e)
        }
    }
}
function Pn(l) {
    let e, t, s, o = l[130].label + "", a, r, f, v = l[22][l[17]] + "", u, g, d;
    return {
        c() {
            e = b("span"),
            t = b("span"),
            t.innerHTML = '<i class="ph ph-caret-double-left svelte-qt4o2a"></i>',
            s = T(),
            a = L(o),
            r = L(" ("),
            f = b("span"),
            u = L(v),
            g = L(`)\r
            `),
            d = b("span"),
            d.innerHTML = '<i class="ph ph-caret-double-right svelte-qt4o2a"></i>',
            n(t, "color", "white"),
            n(t, "font-size", "0.5vw"),
            c(t, "class", "svelte-qt4o2a"),
            n(f, "color", "#FF0000"),
            c(f, "class", "svelte-qt4o2a"),
            n(d, "color", "white"),
            c(d, "class", "svelte-qt4o2a"),
            n(e, "color", "white"),
            c(e, "class", "svelte-qt4o2a")
        },
        m(p, m) {
            z(p, e, m),
            i(e, t),
            i(e, s),
            i(e, a),
            i(e, r),
            i(e, f),
            i(f, u),
            i(e, g),
            i(e, d)
        },
        p(p, m) {
            m[0] & 33554432 && o !== (o = p[130].label + "") && R(a, o),
            m[0] & 4325376 && v !== (v = p[22][p[17]] + "") && R(u, v)
        },
        d(p) {
            p && H(e)
        }
    }
}
function Mn(l) {
    let e, t, s, o = l[130].label + "", a, r, f, v = l[22][l[17]] + "", u, g, d;
    return {
        c() {
            e = b("span"),
            t = b("span"),
            t.innerHTML = '<i class="ph ph-caret-double-left svelte-qt4o2a"></i>',
            s = T(),
            a = L(o),
            r = L(" ("),
            f = b("span"),
            u = L(v),
            g = L(`)\r
            `),
            d = b("span"),
            d.innerHTML = '<i class="ph ph-caret-double-right svelte-qt4o2a"></i>',
            n(t, "color", "white"),
            n(t, "font-size", "0.5vw"),
            c(t, "class", "svelte-qt4o2a"),
            n(f, "color", "#FF0000"),
            c(f, "class", "svelte-qt4o2a"),
            n(d, "color", "white"),
            c(d, "class", "svelte-qt4o2a"),
            n(e, "color", "white"),
            c(e, "class", "svelte-qt4o2a")
        },
        m(p, m) {
            z(p, e, m),
            i(e, t),
            i(e, s),
            i(e, a),
            i(e, r),
            i(e, f),
            i(f, u),
            i(e, g),
            i(e, d)
        },
        p(p, m) {
            m[0] & 33554432 && o !== (o = p[130].label + "") && R(a, o),
            m[0] & 4325376 && v !== (v = p[22][p[17]] + "") && R(u, v)
        },
        d(p) {
            p && H(e)
        }
    }
}
function xt(l) {
    let e, t;
    function s(r, f) {
        return r[20] === r[135] && r[130].label === "Spawn Car" ? Mn : r[20] === r[135] && r[130].label === "Shoot Vehicle" ? Pn : r[20] === r[135] && r[130].label === "Shoot Weapon" ? En : r[20] === r[135] && r[130].label === "Spawn Object" ? Nn : r[20] === r[135] && r[130].label === "Spawn Ped" ? Ln : r[20] === r[135] ? Fn : In
    }
    let o = s(l)
      , a = o(l);
    return {
        c() {
            e = b("span"),
            a.c(),
            t = T(),
            n(e, "position", "relative"),
            n(e, "display", "flex"),
            n(e, "font-size", "0.75vw"),
            n(e, "font-weight", "525"),
            n(e, "color", l[135] === l[20] ? "#FF0000" : "white"),
            c(e, "class", "svelte-qt4o2a")
        },
        m(r, f) {
            z(r, e, f),
            a.m(e, null),
            i(e, t)
        },
        p(r, f) {
            o === (o = s(r)) && a ? a.p(r, f) : (a.d(1),
            a = o(r),
            a && (a.c(),
            a.m(e, t))),
            f[0] & 1048576 && n(e, "color", r[135] === r[20] ? "#FF0000" : "white")
        },
        d(r) {
            r && H(e),
            a.d()
        }
    }
}
function $t(l) {
    let e, t, s, o, a, r, f, v, u, g, d, p;
    function m(y, K) {
        return y[50] === "weapon" ? An : y[50] === "model" || y[50] === "ped" ? Hn : Dn
    }
    let S = m(l)
      , w = S(l);
    return {
        c() {
            e = b("div"),
            t = b("div"),
            w.c(),
            s = T(),
            o = b("img"),
            r = T(),
            f = b("div"),
            v = L(l[49]),
            c(t, "class", "image-display-title svelte-qt4o2a"),
            ot(o.src, a = l[48]) || c(o, "src", a),
            c(o, "alt", l[49]),
            c(o, "class", "image-display-img svelte-qt4o2a"),
            c(f, "class", "image-display-label svelte-qt4o2a"),
            c(e, "class", "image-display-container svelte-qt4o2a"),
            n(e, "--accent-color", l[12])
        },
        m(y, K) {
            z(y, e, K),
            i(e, t),
            w.m(t, null),
            i(e, s),
            i(e, o),
            i(e, r),
            i(e, f),
            i(f, v),
            g = !0,
            d || (p = Ye(o, "error", l[64]),
            d = !0)
        },
        p(y, K) {
            S !== (S = m(y)) && (w.d(1),
            w = S(y),
            w && (w.c(),
            w.m(t, null))),
            (!g || K[1] & 131072 && !ot(o.src, a = y[48])) && c(o, "src", a),
            (!g || K[1] & 262144) && c(o, "alt", y[49]),
            (!g || K[1] & 262144) && R(v, y[49]),
            (!g || K[0] & 4096) && n(e, "--accent-color", y[12])
        },
        i(y) {
            g || (y && ve( () => {
                g && (u || (u = me(e, fe, {
                    duration: 200
                }, !0)),
                u.run(1))
            }
            ),
            g = !0)
        },
        o(y) {
            y && (u || (u = me(e, fe, {
                duration: 200
            }, !1)),
            u.run(0)),
            g = !1
        },
        d(y) {
            y && H(e),
            w.d(),
            y && u && u.end(),
            d = !1,
            p()
        }
    }
}
function Dn(l) {
    let e;
    return {
        c() {
            e = L("Preview")
        },
        m(t, s) {
            z(t, e, s)
        },
        d(t) {
            t && H(e)
        }
    }
}
function Hn(l) {
    let e;
    return {
        c() {
            e = L("Model Preview")
        },
        m(t, s) {
            z(t, e, s)
        },
        d(t) {
            t && H(e)
        }
    }
}
function An(l) {
    let e;
    return {
        c() {
            e = L("Weapon Preview")
        },
        m(t, s) {
            z(t, e, s)
        },
        d(t) {
            t && H(e)
        }
    }
}
function el(l) {
    let e, t, s, o, a, r, f, v, u, g, d, p, m, S, w, y;
    function K(q, M) {
        return q[42] ? zn : jn
    }
    let C = K(l)
      , F = C(l);
    function j(q, M) {
        return q[42] ? Rn : On
    }
    let P = j(l)
      , N = P(l);
    return {
        c() {
            e = b("div"),
            t = b("div"),
            s = b("div"),
            o = b("div"),
            a = T(),
            r = b("div"),
            f = L(l[40]),
            v = T(),
            u = b("div"),
            u.textContent = "Press a key",
            g = T(),
            d = b("div"),
            p = b("div"),
            F.c(),
            m = T(),
            S = b("div"),
            N.c(),
            c(o, "class", "keybind-setup-icon svelte-qt4o2a"),
            c(r, "class", "keybind-setup-title svelte-qt4o2a"),
            c(u, "class", "keybind-setup-subtitle svelte-qt4o2a"),
            c(s, "class", "keybind-setup-title-row svelte-qt4o2a"),
            c(p, "class", "keybind-setup-display svelte-qt4o2a"),
            c(d, "class", "keybind-setup-field svelte-qt4o2a"),
            c(S, "class", "keybind-setup-hint svelte-qt4o2a"),
            c(t, "class", "keybind-setup-box svelte-qt4o2a"),
            c(e, "class", "keybind-setup-container svelte-qt4o2a")
        },
        m(q, M) {
            z(q, e, M),
            i(e, t),
            i(t, s),
            i(s, o),
            i(s, a),
            i(s, r),
            i(r, f),
            i(s, v),
            i(s, u),
            i(t, g),
            i(t, d),
            i(d, p),
            F.m(p, null),
            i(t, m),
            i(t, S),
            N.m(S, null),
            y = !0
        },
        p(q, M) {
            (!y || M[1] & 512) && R(f, q[40]),
            C === (C = K(q)) && F ? F.p(q, M) : (F.d(1),
            F = C(q),
            F && (F.c(),
            F.m(p, null))),
            P === (P = j(q)) && N ? N.p(q, M) : (N.d(1),
            N = P(q),
            N && (N.c(),
            N.m(S, null)))
        },
        i(q) {
            y || (q && ve( () => {
                y && (w || (w = me(e, fe, {
                    duration: 200
                }, !0)),
                w.run(1))
            }
            ),
            y = !0)
        },
        o(q) {
            q && (w || (w = me(e, fe, {
                duration: 200
            }, !1)),
            w.run(0)),
            y = !1
        },
        d(q) {
            q && H(e),
            F.d(),
            N.d(),
            q && w && w.end()
        }
    }
}
function jn(l) {
    let e;
    return {
        c() {
            e = b("span"),
            e.textContent = "Waiting for key press...",
            c(e, "class", "keybind-waiting-text svelte-qt4o2a")
        },
        m(t, s) {
            z(t, e, s)
        },
        p: we,
        d(t) {
            t && H(e)
        }
    }
}
function zn(l) {
    let e, t;
    return {
        c() {
            e = b("span"),
            t = L(l[42]),
            c(e, "class", "keybind-selected-key svelte-qt4o2a")
        },
        m(s, o) {
            z(s, e, o),
            i(e, t)
        },
        p(s, o) {
            o[1] & 2048 && R(t, s[42])
        },
        d(s) {
            s && H(e)
        }
    }
}
function On(l) {
    let e;
    return {
        c() {
            e = L(l[41])
        },
        m(t, s) {
            z(t, e, s)
        },
        p(t, s) {
            s[1] & 1024 && R(e, t[41])
        },
        d(t) {
            t && H(e)
        }
    }
}
function Rn(l) {
    let e;
    return {
        c() {
            e = L("Press ENTER to confirm or ESC to cancel")
        },
        m(t, s) {
            z(t, e, s)
        },
        p: we,
        d(t) {
            t && H(e)
        }
    }
}
function tl(l) {
    let e, t, s, o, a, r, f, v, u, g, d, p, m, S, w, y;
    function K(q, M) {
        return q[39] ? Un : Vn
    }
    let C = K(l)
      , F = C(l);
    function j(q, M) {
        return q[39] ? Wn : Bn
    }
    let P = j(l)
      , N = P(l);
    return {
        c() {
            e = b("div"),
            t = b("div"),
            s = b("div"),
            o = b("div"),
            a = T(),
            r = b("div"),
            f = L(l[37]),
            v = T(),
            u = b("div"),
            u.textContent = "Press a key",
            g = T(),
            d = b("div"),
            p = b("div"),
            F.c(),
            m = T(),
            S = b("div"),
            N.c(),
            c(o, "class", "key-selection-icon svelte-qt4o2a"),
            c(r, "class", "key-selection-title svelte-qt4o2a"),
            c(u, "class", "key-selection-subtitle svelte-qt4o2a"),
            c(s, "class", "key-selection-title-row svelte-qt4o2a"),
            c(p, "class", "key-selection-display svelte-qt4o2a"),
            c(d, "class", "key-selection-field svelte-qt4o2a"),
            c(S, "class", "key-selection-hint svelte-qt4o2a"),
            c(t, "class", "key-selection-box svelte-qt4o2a"),
            c(e, "class", "key-selection-container svelte-qt4o2a")
        },
        m(q, M) {
            z(q, e, M),
            i(e, t),
            i(t, s),
            i(s, o),
            i(s, a),
            i(s, r),
            i(r, f),
            i(s, v),
            i(s, u),
            i(t, g),
            i(t, d),
            i(d, p),
            F.m(p, null),
            i(t, m),
            i(t, S),
            N.m(S, null),
            y = !0
        },
        p(q, M) {
            (!y || M[1] & 64) && R(f, q[37]),
            C === (C = K(q)) && F ? F.p(q, M) : (F.d(1),
            F = C(q),
            F && (F.c(),
            F.m(p, null))),
            P === (P = j(q)) && N ? N.p(q, M) : (N.d(1),
            N = P(q),
            N && (N.c(),
            N.m(S, null)))
        },
        i(q) {
            y || (q && ve( () => {
                y && (w || (w = me(e, fe, {
                    duration: 200
                }, !0)),
                w.run(1))
            }
            ),
            y = !0)
        },
        o(q) {
            q && (w || (w = me(e, fe, {
                duration: 200
            }, !1)),
            w.run(0)),
            y = !1
        },
        d(q) {
            q && H(e),
            F.d(),
            N.d(),
            q && w && w.end()
        }
    }
}
function Vn(l) {
    let e;
    return {
        c() {
            e = b("span"),
            e.textContent = "Waiting for key press...",
            c(e, "class", "waiting-text svelte-qt4o2a")
        },
        m(t, s) {
            z(t, e, s)
        },
        p: we,
        d(t) {
            t && H(e)
        }
    }
}
function Un(l) {
    let e, t;
    return {
        c() {
            e = b("span"),
            t = L(l[39]),
            c(e, "class", "selected-key svelte-qt4o2a")
        },
        m(s, o) {
            z(s, e, o),
            i(e, t)
        },
        p(s, o) {
            o[1] & 256 && R(t, s[39])
        },
        d(s) {
            s && H(e)
        }
    }
}
function Bn(l) {
    let e;
    return {
        c() {
            e = L(l[38])
        },
        m(t, s) {
            z(t, e, s)
        },
        p(t, s) {
            s[1] & 128 && R(e, t[38])
        },
        d(t) {
            t && H(e)
        }
    }
}
function Wn(l) {
    let e;
    return {
        c() {
            e = L("Press ENTER to confirm or ESC to cancel")
        },
        m(t, s) {
            z(t, e, s)
        },
        p: we,
        d(t) {
            t && H(e)
        }
    }
}
function ll(l) {
    let e, t, s, o, a, r, f, v, u, g, d, p, m, S, w, y, K, C, F, j, P, N = l[33].length + "", q, M, D, U, Y, O, k, I, ee, Z, se, de, x;
    return {
        c() {
            e = b("div"),
            t = b("div"),
            s = b("div"),
            o = b("div"),
            a = T(),
            r = b("div"),
            f = L(l[34]),
            v = T(),
            u = b("div"),
            u.textContent = "Press a key or type",
            g = T(),
            d = b("div"),
            p = b("div"),
            m = b("span"),
            S = L(l[33]),
            w = T(),
            y = b("span"),
            y.textContent = "|",
            K = T(),
            C = b("button"),
            C.textContent = "✕",
            F = T(),
            j = b("div"),
            P = b("span"),
            q = L(N),
            M = L("/"),
            D = L(l[35]),
            U = T(),
            Y = b("span"),
            O = L("Type: "),
            k = L(l[36]),
            I = T(),
            ee = b("div"),
            ee.textContent = "Tip: focus the box and press a single key to capture it. Press Enter to submit.",
            c(o, "class", "text-input-icon svelte-qt4o2a"),
            c(r, "class", "text-input-title svelte-qt4o2a"),
            c(u, "class", "text-input-subtitle svelte-qt4o2a"),
            c(s, "class", "text-input-title-row svelte-qt4o2a"),
            c(m, "class", "text-content svelte-qt4o2a"),
            c(y, "class", "cursor svelte-qt4o2a"),
            c(p, "class", "text-input-display svelte-qt4o2a"),
            c(C, "class", "text-input-clear svelte-qt4o2a"),
            c(d, "class", "text-input-field svelte-qt4o2a"),
            c(P, "class", "svelte-qt4o2a"),
            c(Y, "class", "svelte-qt4o2a"),
            c(j, "class", "text-input-info svelte-qt4o2a"),
            c(ee, "class", "text-input-hint svelte-qt4o2a"),
            c(t, "class", "text-input-box svelte-qt4o2a"),
            n(t, "--accent-color", l[12]),
            c(e, "class", "text-input-container svelte-qt4o2a")
        },
        m(W, oe) {
            z(W, e, oe),
            i(e, t),
            i(t, s),
            i(s, o),
            i(s, a),
            i(s, r),
            i(r, f),
            i(s, v),
            i(s, u),
            i(t, g),
            i(t, d),
            i(d, p),
            i(p, m),
            i(m, S),
            i(p, w),
            i(p, y),
            i(d, K),
            i(d, C),
            i(t, F),
            i(t, j),
            i(j, P),
            i(P, q),
            i(P, M),
            i(P, D),
            i(j, U),
            i(j, Y),
            i(Y, O),
            i(Y, k),
            i(t, I),
            i(t, ee),
            se = !0,
            de || (x = Ye(C, "click", l[65]),
            de = !0)
        },
        p(W, oe) {
            (!se || oe[1] & 8) && R(f, W[34]),
            (!se || oe[1] & 4) && R(S, W[33]),
            (!se || oe[1] & 4) && N !== (N = W[33].length + "") && R(q, N),
            (!se || oe[1] & 16) && R(D, W[35]),
            (!se || oe[1] & 32) && R(k, W[36]),
            (!se || oe[0] & 4096) && n(t, "--accent-color", W[12])
        },
        i(W) {
            se || (W && ve( () => {
                se && (Z || (Z = me(e, fe, {
                    duration: 200
                }, !0)),
                Z.run(1))
            }
            ),
            se = !0)
        },
        o(W) {
            W && (Z || (Z = me(e, fe, {
                duration: 200
            }, !1)),
            Z.run(0)),
            se = !1
        },
        d(W) {
            W && H(e),
            W && Z && Z.end(),
            de = !1,
            x()
        }
    }
}
function nl(l) {
    let e, t, s, o, a, r, f, v, u, g, d, p;
    return {
        c() {
            e = b("div"),
            t = b("div"),
            s = b("div"),
            s.innerHTML = '<div class="feature-description-icon svelte-qt4o2a"></div> <div class="feature-description-title svelte-qt4o2a">Feature Info</div> <div class="feature-description-subtitle svelte-qt4o2a">Description</div>',
            o = T(),
            a = b("div"),
            r = b("div"),
            f = L(l[54]),
            v = T(),
            u = b("div"),
            g = L(l[53]),
            c(s, "class", "feature-description-title-row svelte-qt4o2a"),
            c(r, "class", "feature-description-name svelte-qt4o2a"),
            c(u, "class", "feature-description-text svelte-qt4o2a"),
            c(a, "class", "feature-description-content svelte-qt4o2a"),
            c(t, "class", "feature-description-box svelte-qt4o2a"),
            n(t, "--accent-color", l[12]),
            c(e, "class", "feature-description-container svelte-qt4o2a")
        },
        m(m, S) {
            z(m, e, S),
            i(e, t),
            i(t, s),
            i(t, o),
            i(t, a),
            i(a, r),
            i(r, f),
            i(a, v),
            i(a, u),
            i(u, g),
            p = !0
        },
        p(m, S) {
            (!p || S[1] & 8388608) && R(f, m[54]),
            (!p || S[1] & 4194304) && R(g, m[53]),
            (!p || S[0] & 4096) && n(t, "--accent-color", m[12])
        },
        i(m) {
            p || (m && ve( () => {
                p && (d || (d = me(e, fe, {
                    duration: 200
                }, !0)),
                d.run(1))
            }
            ),
            p = !0)
        },
        o(m) {
            m && (d || (d = me(e, fe, {
                duration: 200
            }, !1)),
            d.run(0)),
            p = !1
        },
        d(m) {
            m && H(e),
            m && d && d.end()
        }
    }
}
function sl(l) {
    let e, t, s, o, a, r = l[46].name + "", f, v, u, g, d, p = l[46].id + "", m, S, w, y, K, C = (l[46].distance || "0.0 m") + "", F, j, P, N, q, M = (l[46].speed || "0 km/h") + "", D, U, Y, O, k, I, ee = (l[46].health || 100) + "", Z, se, de, x, W, oe, ge, qe, ne, re, Q = (l[46].armor || 0) + "", Ce, Ne, le, ie, $, ue, pe, Ee, E, V = (l[46].weapon || "None") + "", ae, Xe, Pe, Se, Ae, Qe = (l[46].vehicleName || "None") + "", Ge, Me, ke, Ze, Ke, je = l[46].isAlive ? "No" : "Yes", Ve, ze, De, J;
    return {
        c() {
            e = b("aside"),
            t = b("div"),
            s = b("span"),
            s.textContent = "Name",
            o = T(),
            a = b("span"),
            f = L(r),
            v = T(),
            u = b("span"),
            u.textContent = "ID",
            g = T(),
            d = b("span"),
            m = L(p),
            S = T(),
            w = b("span"),
            w.textContent = "Distance",
            y = T(),
            K = b("span"),
            F = L(C),
            j = T(),
            P = b("span"),
            P.textContent = "Speed",
            N = T(),
            q = b("span"),
            D = L(M),
            U = T(),
            Y = b("span"),
            Y.textContent = "Health",
            O = T(),
            k = b("div"),
            I = b("span"),
            Z = L(ee),
            se = L("%"),
            de = T(),
            x = b("div"),
            W = b("i"),
            oe = T(),
            ge = b("div"),
            ge.textContent = "Armor",
            qe = T(),
            ne = b("div"),
            re = b("span"),
            Ce = L(Q),
            Ne = L("%"),
            le = T(),
            ie = b("div"),
            $ = b("i"),
            ue = T(),
            pe = b("span"),
            pe.textContent = "Weapon",
            Ee = T(),
            E = b("span"),
            ae = L(V),
            Xe = T(),
            Pe = b("span"),
            Pe.textContent = "Vehicle",
            Se = T(),
            Ae = b("span"),
            Ge = L(Qe),
            Me = T(),
            ke = b("span"),
            ke.textContent = "Dead",
            Ze = T(),
            Ke = b("span"),
            Ve = L(je),
            n(s, "color", "#cfd3d7"),
            n(s, "opacity", "0.9"),
            c(s, "class", "svelte-qt4o2a"),
            n(a, "color", "#fff"),
            n(a, "justify-self", "end"),
            n(a, "font-weight", "700"),
            n(a, "letter-spacing", "0.5px"),
            c(a, "class", "svelte-qt4o2a"),
            n(u, "color", "#cfd3d7"),
            n(u, "opacity", "0.9"),
            c(u, "class", "svelte-qt4o2a"),
            n(d, "color", "#fff"),
            n(d, "justify-self", "end"),
            c(d, "class", "svelte-qt4o2a"),
            n(w, "color", "#cfd3d7"),
            n(w, "opacity", "0.9"),
            c(w, "class", "svelte-qt4o2a"),
            n(K, "color", "#fff"),
            n(K, "justify-self", "end"),
            c(K, "class", "svelte-qt4o2a"),
            n(P, "color", "#cfd3d7"),
            n(P, "opacity", "0.9"),
            c(P, "class", "svelte-qt4o2a"),
            n(q, "color", "#fff"),
            n(q, "justify-self", "end"),
            c(q, "class", "svelte-qt4o2a"),
            n(Y, "color", "#cfd3d7"),
            n(Y, "opacity", "0.9"),
            c(Y, "class", "svelte-qt4o2a"),
            c(I, "class", "svelte-qt4o2a"),
            n(W, "position", "absolute"),
            n(W, "bottom", "0"),
            n(W, "left", "0"),
            n(W, "right", "0"),
            n(W, "display", "block"),
            n(W, "border-radius", "999px"),
            n(W, "background", "currentColor"),
            n(W, "height", (l[46].health || 100) + "%"),
            c(W, "class", "svelte-qt4o2a"),
            n(x, "width", "6px"),
            n(x, "height", "32px"),
            n(x, "border-radius", "999px"),
            n(x, "background", "rgba(255,255,255,0.08)"),
            n(x, "overflow", "hidden"),
            n(x, "position", "relative"),
            n(x, "color", "#ff3b30"),
            c(x, "class", "svelte-qt4o2a"),
            n(k, "color", "#fff"),
            n(k, "justify-self", "end"),
            n(k, "display", "grid"),
            n(k, "grid-auto-flow", "column"),
            n(k, "align-items", "center"),
            n(k, "gap", "0.5rem"),
            c(k, "class", "svelte-qt4o2a"),
            n(ge, "color", "#cfd3d7"),
            n(ge, "opacity", "0.9"),
            c(ge, "class", "svelte-qt4o2a"),
            c(re, "class", "svelte-qt4o2a"),
            n($, "position", "absolute"),
            n($, "bottom", "0"),
            n($, "left", "0"),
            n($, "right", "0"),
            n($, "display", "block"),
            n($, "border-radius", "999px"),
            n($, "background", "currentColor"),
            n($, "height", (l[46].armor || 0) + "%"),
            c($, "class", "svelte-qt4o2a"),
            n(ie, "width", "6px"),
            n(ie, "height", "32px"),
            n(ie, "border-radius", "999px"),
            n(ie, "background", "rgba(255,255,255,0.08)"),
            n(ie, "overflow", "hidden"),
            n(ie, "position", "relative"),
            n(ie, "color", "#2d95ff"),
            c(ie, "class", "svelte-qt4o2a"),
            n(ne, "color", "#fff"),
            n(ne, "justify-self", "end"),
            n(ne, "display", "grid"),
            n(ne, "grid-auto-flow", "column"),
            n(ne, "align-items", "center"),
            n(ne, "gap", "0.5rem"),
            c(ne, "class", "svelte-qt4o2a"),
            n(pe, "color", "#cfd3d7"),
            n(pe, "opacity", "0.9"),
            c(pe, "class", "svelte-qt4o2a"),
            n(E, "color", "#fff"),
            n(E, "justify-self", "end"),
            c(E, "class", "svelte-qt4o2a"),
            n(Pe, "color", "#cfd3d7"),
            n(Pe, "opacity", "0.9"),
            c(Pe, "class", "svelte-qt4o2a"),
            n(Ae, "color", "#fff"),
            n(Ae, "justify-self", "end"),
            c(Ae, "class", "svelte-qt4o2a"),
            n(ke, "color", "#cfd3d7"),
            n(ke, "opacity", "0.9"),
            c(ke, "class", "svelte-qt4o2a"),
            n(Ke, "color", "#fff"),
            n(Ke, "justify-self", "end"),
            c(Ke, "class", "svelte-qt4o2a"),
            n(t, "display", "grid"),
            n(t, "grid-template-columns", "1fr 1fr"),
            n(t, "gap", "0.3rem 0.8rem"),
            n(t, "align-items", "center"),
            n(t, "font-size", "12px"),
            c(t, "class", "svelte-qt4o2a"),
            n(e, "position", "absolute"),
            n(e, "top", "50%"),
            n(e, "transform", "translateY(-50%)"),
            n(e, "left", "42vh"),
            n(e, "width", "230px"),
            n(e, "padding", "10px 12px 14px"),
            n(e, "border-radius", "0.3vh"),
            n(e, "background", "#0f0f0fe6"),
            n(e, "box-shadow", "0 10px 24px #00000059"),
            n(e, "color", "#fff"),
            n(e, "font-family", "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, 'Helvetica Neue', Arial"),
            c(e, "class", "svelte-qt4o2a")
        },
        m(te, he) {
            z(te, e, he),
            i(e, t),
            i(t, s),
            i(t, o),
            i(t, a),
            i(a, f),
            i(t, v),
            i(t, u),
            i(t, g),
            i(t, d),
            i(d, m),
            i(t, S),
            i(t, w),
            i(t, y),
            i(t, K),
            i(K, F),
            i(t, j),
            i(t, P),
            i(t, N),
            i(t, q),
            i(q, D),
            i(t, U),
            i(t, Y),
            i(t, O),
            i(t, k),
            i(k, I),
            i(I, Z),
            i(I, se),
            i(k, de),
            i(k, x),
            i(x, W),
            i(t, oe),
            i(t, ge),
            i(t, qe),
            i(t, ne),
            i(ne, re),
            i(re, Ce),
            i(re, Ne),
            i(ne, le),
            i(ne, ie),
            i(ie, $),
            i(t, ue),
            i(t, pe),
            i(t, Ee),
            i(t, E),
            i(E, ae),
            i(t, Xe),
            i(t, Pe),
            i(t, Se),
            i(t, Ae),
            i(Ae, Ge),
            i(t, Me),
            i(t, ke),
            i(t, Ze),
            i(t, Ke),
            i(Ke, Ve),
            J = !0
        },
        p(te, he) {
            (!J || he[1] & 32768) && r !== (r = te[46].name + "") && R(f, r),
            (!J || he[1] & 32768) && p !== (p = te[46].id + "") && R(m, p),
            (!J || he[1] & 32768) && C !== (C = (te[46].distance || "0.0 m") + "") && R(F, C),
            (!J || he[1] & 32768) && M !== (M = (te[46].speed || "0 km/h") + "") && R(D, M),
            (!J || he[1] & 32768) && ee !== (ee = (te[46].health || 100) + "") && R(Z, ee),
            (!J || he[1] & 32768) && n(W, "height", (te[46].health || 100) + "%"),
            (!J || he[1] & 32768) && Q !== (Q = (te[46].armor || 0) + "") && R(Ce, Q),
            (!J || he[1] & 32768) && n($, "height", (te[46].armor || 0) + "%"),
            (!J || he[1] & 32768) && V !== (V = (te[46].weapon || "None") + "") && R(ae, V),
            (!J || he[1] & 32768) && Qe !== (Qe = (te[46].vehicleName || "None") + "") && R(Ge, Qe),
            (!J || he[1] & 32768) && je !== (je = te[46].isAlive ? "No" : "Yes") && R(Ve, je)
        },
        i(te) {
            J || (te && ve( () => {
                J && (De && De.end(1),
                ze = Dt(e, fe, {
                    duration: 200
                }),
                ze.start())
            }
            ),
            J = !0)
        },
        o(te) {
            ze && ze.invalidate(),
            te && (De = Ht(e, fe, {
                duration: 200
            })),
            J = !1
        },
        d(te) {
            te && H(e),
            te && De && De.end()
        }
    }
}
function il(l) {
    let e, t, s, o, a, r, f, v, u, g, d, p, m, S, w, y, K, C, F, j, P, N = [], q = new Map, M, D, U, Y, O = (l[45] || "Nexus Private") + "", k, I, ee, Z, se, de = (l[32].length ? l[59]() : 0) + "", x, W, oe = l[32].length + "", ge, qe, ne, re, Q, Ce, Ne, le = l[13] > 0 && ol(l);
    function ie(E, V) {
        return E[7].length === 1 ? Xn : Yn
    }
    let $ = ie(l)
      , ue = $(l)
      , pe = Re(l[1]);
    const Ee = E => E[130].label;
    for (let E = 0; E < pe.length; E += 1) {
        let V = Wt(l, pe, E)
          , ae = Ee(V);
        q.set(ae, N[E] = cl(ae, V))
    }
    return {
        c() {
            e = b("div"),
            t = b("div"),
            s = b("div"),
            a = T(),
            r = b("div"),
            f = b("img"),
            u = T(),
            le && le.c(),
            g = T(),
            d = b("div"),
            p = b("span"),
            m = L(l[14]),
            S = T(),
            w = b("div"),
            ue.c(),
            y = T(),
            K = b("div"),
            C = b("div"),
            F = b("div"),
            j = b("div"),
            P = T();
            for (let E = 0; E < N.length; E += 1)
                N[E].c();
            M = T(),
            D = b("div"),
            U = b("span"),
            Y = L("Beta 1.3 [ "),
            k = L(O),
            I = L(" ]"),
            ee = T(),
            Z = b("span"),
            se = L("("),
            x = L(de),
            W = L("/"),
            ge = L(oe),
            qe = L(")"),
            c(s, "class", "scrollbar-fill svelte-qt4o2a"),
            n(s, "height", l[30] + "px"),
            n(s, "background", "linear-gradient(180deg, " + l[12] + " 0%, rgba(231, 76, 60, 0.8) 100%)"),
            c(t, "class", o = "scrollbar-container " + (l[31] ? "is-hidden" : "") + " svelte-qt4o2a"),
            n(t, "top", l[28] + "px"),
            n(t, "height", l[29] + "px"),
            ot(f.src, v = l[11] || l[10]) || c(f, "src", v),
            c(f, "alt", "Menu banner"),
            n(f, "display", "block"),
            n(f, "width", "100%"),
            n(f, "height", "9.5vh"),
            n(f, "object-fit", "cover"),
            n(f, "margin", "0"),
            n(f, "padding", "0"),
            n(f, "border", "0"),
            c(f, "class", "svelte-qt4o2a"),
            n(p, "color", l[12]),
            n(p, "font-weight", "500"),
            c(p, "class", "svelte-qt4o2a"),
            n(d, "background", "rgba(0, 0, 0, 0.9)"),
            n(d, "color", "white"),
            n(d, "font-size", "1vh"),
            n(d, "padding", "0.8vh 1.2vh"),
            n(d, "text-align", "center"),
            n(d, "border-bottom", "0.05vh solid rgba(255, 255, 255, 0.1)"),
            n(d, "font-family", "'Segoe UI', sans-serif"),
            n(d, "font-weight", "400"),
            c(d, "class", "svelte-qt4o2a"),
            n(w, "display", "flex"),
            n(w, "background", "#000"),
            n(w, "border-radius", "0.2vh"),
            n(w, "margin-top", "-0.2vh"),
            c(w, "class", "svelte-qt4o2a"),
            n(r, "transform", "translateY(-0.6vh)"),
            n(r, "margin-left", "1.75vh"),
            n(r, "width", "95%"),
            n(r, "border-radius", "0.2vh"),
            n(r, "overflow", "hidden"),
            n(r, "line-height", "0"),
            c(r, "class", "svelte-qt4o2a"),
            n(j, "overflow", "hidden"),
            n(j, "position", "absolute"),
            n(j, "left", "0"),
            n(j, "right", "0"),
            n(j, "border-radius", "0.2vh"),
            n(j, "transform", "translateY(" + l[56] + "px)"),
            n(j, "height", l[57] + "px"),
            n(j, "background", l[12]),
            n(j, "opacity", "0.2"),
            n(j, "z-index", "0"),
            n(j, "transition", "transform 120ms ease, height 120ms ease"),
            n(j, "will-change", "transform, height"),
            n(j, "pointer-events", "none"),
            n(j, "box-shadow", "inset 0 0 0 0.1vh " + l[12]),
            c(j, "class", "svelte-qt4o2a"),
            n(F, "display", "flex"),
            n(F, "flex-direction", "column"),
            n(F, "gap", "0.0vh"),
            n(F, "position", "relative"),
            c(F, "class", "svelte-qt4o2a"),
            c(C, "class", "hide-scrollbar svelte-qt4o2a"),
            n(C, "max-height", "33.6vh"),
            n(K, "position", "absolute"),
            n(K, "margin-left", "1.75vh"),
            n(K, "width", "33.5vh"),
            n(K, "background", "rgb(0, 0, 0, 0.8)"),
            n(K, "border-radius", "0.3vh"),
            n(K, "display", "flex"),
            n(K, "flex-direction", "column"),
            n(K, "overflow", "hidden"),
            n(K, "position", "relative"),
            c(K, "class", "svelte-qt4o2a"),
            n(U, "color", "#ffffff"),
            n(U, "font-weight", "500"),
            c(U, "class", "svelte-qt4o2a"),
            n(Z, "color", l[12]),
            n(Z, "font-weight", "500"),
            c(Z, "class", "svelte-qt4o2a"),
            n(D, "margin-top", "0.5vh"),
            n(D, "margin-left", "1.75vh"),
            n(D, "width", "90%"),
            n(D, "background", "#000000"),
            n(D, "border-radius", "0.3vh"),
            n(D, "padding", "0.8vh 0.9vh"),
            n(D, "font-size", "1.1vh"),
            n(D, "color", "#ffffff"),
            n(D, "display", "flex"),
            n(D, "justify-content", "space-between"),
            n(D, "align-items", "center"),
            c(D, "class", "svelte-qt4o2a"),
            n(e, "position", "absolute"),
            n(e, "top", "50%"),
            n(e, "transform", "translateY(-50%)"),
            n(e, "left", l[9] == "left" && "6.5vh" || l[9] == "right" && "calc(100% - 41vh)"),
            n(e, "transition", "0.5s"),
            n(e, "font-family", "Arial, sans-serif"),
            n(e, "--accent-color", l[12]),
            c(e, "class", "svelte-qt4o2a")
        },
        m(E, V) {
            z(E, e, V),
            i(e, t),
            i(t, s),
            i(e, a),
            i(e, r),
            i(r, f),
            i(r, u),
            le && le.m(r, null),
            i(r, g),
            i(r, d),
            i(d, p),
            i(p, m),
            i(r, S),
            i(r, w),
            ue.m(w, null),
            i(e, y),
            i(e, K),
            i(K, C),
            i(C, F),
            i(F, j),
            i(F, P);
            for (let ae = 0; ae < N.length; ae += 1)
                N[ae] && N[ae].m(F, null);
            l[68](C),
            i(e, M),
            i(e, D),
            i(D, U),
            i(U, Y),
            i(U, k),
            i(U, I),
            i(D, ee),
            i(D, Z),
            i(Z, se),
            i(Z, x),
            i(Z, W),
            i(Z, ge),
            i(Z, qe),
            l[69](e),
            Q = !0,
            Ce || (Ne = Ye(C, "scroll", l[60]),
            Ce = !0)
        },
        p(E, V) {
            (!Q || V[0] & 1073741824) && n(s, "height", E[30] + "px"),
            (!Q || V[0] & 4096) && n(s, "background", "linear-gradient(180deg, " + E[12] + " 0%, rgba(231, 76, 60, 0.8) 100%)"),
            (!Q || V[1] & 1 && o !== (o = "scrollbar-container " + (E[31] ? "is-hidden" : "") + " svelte-qt4o2a")) && c(t, "class", o),
            (!Q || V[0] & 268435456) && n(t, "top", E[28] + "px"),
            (!Q || V[0] & 536870912) && n(t, "height", E[29] + "px"),
            (!Q || V[0] & 3072 && !ot(f.src, v = E[11] || E[10])) && c(f, "src", v),
            E[13] > 0 ? le ? le.p(E, V) : (le = ol(E),
            le.c(),
            le.m(r, g)) : le && (le.d(1),
            le = null),
            (!Q || V[0] & 16384) && R(m, E[14]),
            (!Q || V[0] & 4096) && n(p, "color", E[12]),
            $ === ($ = ie(E)) && ue ? ue.p(E, V) : (ue.d(1),
            ue = $(E),
            ue && (ue.c(),
            ue.m(w, null))),
            (!Q || V[1] & 33554432) && n(j, "transform", "translateY(" + E[56] + "px)"),
            (!Q || V[1] & 67108864) && n(j, "height", E[57] + "px"),
            (!Q || V[0] & 4096) && n(j, "background", E[12]),
            (!Q || V[0] & 4096) && n(j, "box-shadow", "inset 0 0 0 0.1vh " + E[12]),
            V[0] & 4107 && (pe = Re(E[1]),
            N = kl(N, V, Ee, 1, E, pe, q, F, gn, cl, null, Wt)),
            (!Q || V[1] & 16384) && O !== (O = (E[45] || "Nexus Private") + "") && R(k, O),
            (!Q || V[1] & 2) && de !== (de = (E[32].length ? E[59]() : 0) + "") && R(x, de),
            (!Q || V[1] & 2) && oe !== (oe = E[32].length + "") && R(ge, oe),
            (!Q || V[0] & 4096) && n(Z, "color", E[12]),
            (!Q || V[0] & 512) && n(e, "left", E[9] == "left" && "6.5vh" || E[9] == "right" && "calc(100% - 41vh)"),
            (!Q || V[0] & 4096) && n(e, "--accent-color", E[12])
        },
        i(E) {
            Q || (E && ve( () => {
                Q && (re && re.end(1),
                ne = Dt(e, fe, {
                    duration: 200
                }),
                ne.start())
            }
            ),
            Q = !0)
        },
        o(E) {
            ne && ne.invalidate(),
            E && (re = Ht(e, fe, {
                duration: 200
            })),
            Q = !1
        },
        d(E) {
            E && H(e),
            le && le.d(),
            ue.d();
            for (let V = 0; V < N.length; V += 1)
                N[V].d();
            l[68](null),
            l[69](null),
            E && re && re.end(),
            Ce = !1,
            Ne()
        }
    }
}
function ol(l) {
    let e;
    return {
        c() {
            e = b("div"),
            n(e, "height", l[13] + "px"),
            n(e, "background", "transparent"),
            c(e, "class", "svelte-qt4o2a")
        },
        m(t, s) {
            z(t, e, s)
        },
        p(t, s) {
            s[0] & 8192 && n(e, "height", t[13] + "px")
        },
        d(t) {
            t && H(e)
        }
    }
}
function Yn(l) {
    let e, t = Re(l[7]), s = [];
    for (let o = 0; o < t.length; o += 1)
        s[o] = rl(Yt(l, t, o));
    return {
        c() {
            for (let o = 0; o < s.length; o += 1)
                s[o].c();
            e = vl()
        },
        m(o, a) {
            for (let r = 0; r < s.length; r += 1)
                s[r] && s[r].m(o, a);
            z(o, e, a)
        },
        p(o, a) {
            if (a[0] & 4480) {
                t = Re(o[7]);
                let r;
                for (r = 0; r < t.length; r += 1) {
                    const f = Yt(o, t, r);
                    s[r] ? s[r].p(f, a) : (s[r] = rl(f),
                    s[r].c(),
                    s[r].m(e.parentNode, e))
                }
                for (; r < s.length; r += 1)
                    s[r].d(1);
                s.length = t.length
            }
        },
        d(o) {
            o && H(e),
            bl(s, o)
        }
    }
}
function Xn(l) {
    let e, t = l[7][0] + "", s;
    return {
        c() {
            e = b("div"),
            s = L(t),
            n(e, "text-align", "center"),
            n(e, "padding", "1.5vh 1.5vh"),
            n(e, "font-size", "1.15vh"),
            n(e, "font-weight", "500"),
            n(e, "background", "linear-gradient(0deg, " + l[12] + " 0%, transparent 100%)"),
            n(e, "color", "white"),
            n(e, "white-space", "nowrap"),
            c(e, "class", "svelte-qt4o2a")
        },
        m(o, a) {
            z(o, e, a),
            i(e, s)
        },
        p(o, a) {
            a[0] & 128 && t !== (t = o[7][0] + "") && R(s, t),
            a[0] & 4096 && n(e, "background", "linear-gradient(0deg, " + o[12] + " 0%, transparent 100%)")
        },
        d(o) {
            o && H(e)
        }
    }
}
function rl(l) {
    let e, t = l[133] + "", s, o;
    return {
        c() {
            e = b("div"),
            s = L(t),
            o = T(),
            n(e, "flex", "1"),
            n(e, "text-align", "center"),
            n(e, "padding", "1.5vh 1.5vh"),
            n(e, "font-size", "1.15vh"),
            n(e, "font-weight", "500"),
            n(e, "cursor", "pointer"),
            n(e, "transition", "all 0.15s ease"),
            n(e, "background", l[135] === l[8] ? `linear-gradient(0deg, ${l[12]} 0%, transparent 100%)` : "transparent"),
            n(e, "color", "white"),
            c(e, "class", "svelte-qt4o2a")
        },
        m(a, r) {
            z(a, e, r),
            i(e, s),
            i(e, o)
        },
        p(a, r) {
            r[0] & 128 && t !== (t = a[133] + "") && R(s, t),
            r[0] & 4352 && n(e, "background", a[135] === a[8] ? `linear-gradient(0deg, ${a[12]} 0%, transparent 100%)` : "transparent")
        },
        d(a) {
            a && H(e)
        }
    }
}
function al(l) {
    let e;
    return {
        c() {
            e = b("i"),
            c(e, "class", "ph ph-keyboard keybind-indicator svelte-qt4o2a"),
            c(e, "title", "This feature can be bound to a key (Press F9)"),
            n(e, "color", l[12])
        },
        m(t, s) {
            z(t, e, s)
        },
        p(t, s) {
            s[0] & 4096 && n(e, "color", t[12])
        },
        d(t) {
            t && H(e)
        }
    }
}
function Qn(l) {
    let e, t, s, o, a = (l[130].value || l[130].placeholder || "Enter text...") + "", r, f;
    return {
        c() {
            e = b("div"),
            t = b("i"),
            s = T(),
            o = b("span"),
            r = L(a),
            c(t, "class", "ph ph-keyboard input-icon svelte-qt4o2a"),
            n(t, "color", l[12]),
            c(o, "class", f = ht(l[130].value ? "input-text" : "input-placeholder") + " svelte-qt4o2a"),
            c(e, "class", "input-display svelte-qt4o2a")
        },
        m(v, u) {
            z(v, e, u),
            i(e, t),
            i(e, s),
            i(e, o),
            i(o, r)
        },
        p(v, u) {
            u[0] & 4096 && n(t, "color", v[12]),
            u[0] & 2 && a !== (a = (v[130].value || v[130].placeholder || "Enter text...") + "") && R(r, a),
            u[0] & 2 && f !== (f = ht(v[130].value ? "input-text" : "input-placeholder") + " svelte-qt4o2a") && c(o, "class", f)
        },
        d(v) {
            v && H(e)
        }
    }
}
function Gn(l) {
    var d;
    let e, t, s, o, a, r = ((d = l[130].options[l[130].selected]) == null ? void 0 : d.label) + "", f, v, u, g;
    return {
        c() {
            e = b("div"),
            t = b("span"),
            s = L("‹"),
            o = T(),
            a = b("span"),
            f = L(r),
            v = T(),
            u = b("span"),
            g = L("›"),
            n(t, "font-size", "1.2vh"),
            n(t, "line-height", "1"),
            n(t, "color", l[12]),
            c(t, "class", "svelte-qt4o2a"),
            n(a, "font-size", "1.2vh"),
            n(a, "line-height", "1"),
            c(a, "class", "svelte-qt4o2a"),
            n(u, "font-size", "1.2vh"),
            n(u, "line-height", "1"),
            n(u, "color", l[12]),
            c(u, "class", "svelte-qt4o2a"),
            n(e, "position", "relative"),
            n(e, "display", "flex"),
            n(e, "align-items", "center"),
            n(e, "justify-content", "center"),
            n(e, "width", "auto"),
            n(e, "height", "100%"),
            n(e, "gap", "0.4vh"),
            c(e, "class", "svelte-qt4o2a")
        },
        m(p, m) {
            z(p, e, m),
            i(e, t),
            i(t, s),
            i(e, o),
            i(e, a),
            i(a, f),
            i(e, v),
            i(e, u),
            i(u, g)
        },
        p(p, m) {
            var S;
            m[0] & 4096 && n(t, "color", p[12]),
            m[0] & 2 && r !== (r = ((S = p[130].options[p[130].selected]) == null ? void 0 : S.label) + "") && R(f, r),
            m[0] & 4096 && n(u, "color", p[12])
        },
        d(p) {
            p && H(e)
        }
    }
}
function Zn(l) {
    let e, t, s, o, a, r;
    function f() {
        l[66].call(e, l[131], l[132])
    }
    return {
        c() {
            e = b("input"),
            c(e, "type", "range"),
            c(e, "class", "range svelte-qt4o2a"),
            c(e, "min", t = l[130].min),
            c(e, "max", s = l[130].max),
            c(e, "step", o = l[130].step),
            n(e, "--pct", l[130].value / l[130].max * 100 + "%")
        },
        m(v, u) {
            z(v, e, u),
            Ut(e, l[130].value),
            a || (r = [Ye(e, "change", f), Ye(e, "input", f)],
            a = !0)
        },
        p(v, u) {
            l = v,
            u[0] & 2 && t !== (t = l[130].min) && c(e, "min", t),
            u[0] & 2 && s !== (s = l[130].max) && c(e, "max", s),
            u[0] & 2 && o !== (o = l[130].step) && c(e, "step", o),
            u[0] & 2 && n(e, "--pct", l[130].value / l[130].max * 100 + "%"),
            u[0] & 2 && Ut(e, l[130].value)
        },
        d(v) {
            v && H(e),
            a = !1,
            Le(r)
        }
    }
}
function Jn(l) {
    let e, t, s, o;
    return {
        c() {
            e = b("div"),
            t = b("div"),
            n(t, "width", "1.1vh"),
            n(t, "height", "1.1vh"),
            n(t, "border-radius", "50%"),
            n(t, "background", "white"),
            n(t, "position", "absolute"),
            n(t, "top", "0.2vh"),
            n(t, "left", "0.2vh"),
            n(t, "transition", "transform 0.2s ease-in-out"),
            n(t, "transform", l[130].checked ? "translateX(1.65vh)" : "translateX(0)"),
            c(t, "class", "svelte-qt4o2a"),
            c(e, "class", s = "toggle " + (l[130].checked ? "on" : "") + " svelte-qt4o2a"),
            c(e, "style", o = l[130].checked ? `background-color: ${l[12]};` : "background-color: #222;")
        },
        m(a, r) {
            z(a, e, r),
            i(e, t)
        },
        p(a, r) {
            r[0] & 2 && n(t, "transform", a[130].checked ? "translateX(1.65vh)" : "translateX(0)"),
            r[0] & 2 && s !== (s = "toggle " + (a[130].checked ? "on" : "") + " svelte-qt4o2a") && c(e, "class", s),
            r[0] & 4098 && o !== (o = a[130].checked ? `background-color: ${a[12]};` : "background-color: #222;") && c(e, "style", o)
        },
        d(a) {
            a && H(e)
        }
    }
}
function xn(l) {
    let e;
    return {
        c() {
            e = b("i"),
            c(e, "class", "ph ph-caret-right svelte-qt4o2a"),
            n(e, "color", "white"),
            n(e, "font-size", "1.2vh")
        },
        m(t, s) {
            z(t, e, s)
        },
        p: we,
        d(t) {
            t && H(e)
        }
    }
}
function cl(l, e) {
    let t, s, o = e[130].label + "", a, r, f, v, u, g, d = e[132], p = e[130].canBind && al(e);
    function m(C, F) {
        if (C[130].type == "submenu")
            return xn;
        if (C[130].type == "checkbox")
            return Jn;
        if (C[130].type == "slider")
            return Zn;
        if (C[130].type == "scroll")
            return Gn;
        if (C[130].type == "input")
            return Qn
    }
    let S = m(e)
      , w = S && S(e);
    const y = () => e[67](t, d)
      , K = () => e[67](null, d);
    return {
        key: l,
        first: null,
        c() {
            t = b("div"),
            s = b("span"),
            a = L(o),
            r = T(),
            p && p.c(),
            f = T(),
            w && w.c(),
            v = T(),
            n(s, "flex-grow", "1"),
            n(s, "text-align", "left"),
            n(s, "font-size", "1.2vh"),
            n(s, "height", "100%"),
            c(s, "class", "svelte-qt4o2a"),
            c(t, "class", u = ht(e[132] == e[0] ? "active" : "") + " svelte-qt4o2a"),
            c(t, "style", g = "padding: 0.7vh 1.0vh; color: white; justify-content: space-between; display: flex; align-items: center; font-family: 'Segoe UI', sans-serif; font-size: 1.4vh; gap: 1vh; font-weight: 400; cursor: pointer; z-index: 1; " + (e[132] == e[0] ? `border-left: 0.3vh solid ${e[12]};` : "")),
            this.first = t
        },
        m(C, F) {
            z(C, t, F),
            i(t, s),
            i(s, a),
            i(t, r),
            p && p.m(t, null),
            i(t, f),
            w && w.m(t, null),
            i(t, v),
            y()
        },
        p(C, F) {
            e = C,
            F[0] & 2 && o !== (o = e[130].label + "") && R(a, o),
            e[130].canBind ? p ? p.p(e, F) : (p = al(e),
            p.c(),
            p.m(t, f)) : p && (p.d(1),
            p = null),
            S === (S = m(e)) && w ? w.p(e, F) : (w && w.d(1),
            w = S && S(e),
            w && (w.c(),
            w.m(t, v))),
            F[0] & 3 && u !== (u = ht(e[132] == e[0] ? "active" : "") + " svelte-qt4o2a") && c(t, "class", u),
            F[0] & 4099 && g !== (g = "padding: 0.7vh 1.0vh; color: white; justify-content: space-between; display: flex; align-items: center; font-family: 'Segoe UI', sans-serif; font-size: 1.4vh; gap: 1vh; font-weight: 400; cursor: pointer; z-index: 1; " + (e[132] == e[0] ? `border-left: 0.3vh solid ${e[12]};` : "")) && c(t, "style", g),
            d !== e[132] && (K(),
            d = e[132],
            y())
        },
        d(C) {
            C && H(t),
            p && p.d(),
            w && w.d(),
            K()
        }
    }
}
function $n(l) {
    let e, t, s, o, a, r = [], f = new Map, v, u, g, d, p, m, S, w, y, K, C = l[43] && Gt(l), F = Re(l[55]);
    const j = k => k[137];
    for (let k = 0; k < F.length; k += 1) {
        let I = Qt(l, F, k)
          , ee = j(I);
        f.set(ee, r[k] = Zt(ee, I))
    }
    let P = l[15] && Jt(l)
      , N = l[47] && $t(l)
      , q = l[6] && el(l)
      , M = l[5] && tl(l)
      , D = l[4] && ll(l)
      , U = l[52] && !l[51] && nl(l)
      , Y = l[46] && l[2] && sl(l)
      , O = l[2] && !l[51] && il(l);
    return {
        c() {
            e = b("script"),
            e.innerHTML = "",
            s = T(),
            C && C.c(),
            o = T(),
            a = b("div");
            for (let k = 0; k < r.length; k += 1)
                r[k].c();
            v = T(),
            P && P.c(),
            u = T(),
            N && N.c(),
            g = T(),
            q && q.c(),
            d = T(),
            M && M.c(),
            p = T(),
            D && D.c(),
            m = T(),
            U && U.c(),
            S = T(),
            Y && Y.c(),
            w = T(),
            O && O.c(),
            y = vl(),
            ot(e.src, t = "https://unpkg.com/@phosphor-icons/web") || c(e, "src", t),
            c(e, "class", "svelte-qt4o2a"),
            c(a, "class", "notification-container svelte-qt4o2a")
        },
        m(k, I) {
            i(Tn.head, e),
            z(k, s, I),
            C && C.m(k, I),
            z(k, o, I),
            z(k, a, I);
            for (let ee = 0; ee < r.length; ee += 1)
                r[ee] && r[ee].m(a, null);
            z(k, v, I),
            P && P.m(k, I),
            z(k, u, I),
            N && N.m(k, I),
            z(k, g, I),
            q && q.m(k, I),
            z(k, d, I),
            M && M.m(k, I),
            z(k, p, I),
            D && D.m(k, I),
            z(k, m, I),
            U && U.m(k, I),
            z(k, S, I),
            Y && Y.m(k, I),
            z(k, w, I),
            O && O.m(k, I),
            z(k, y, I),
            K = !0
        },
        p(k, I) {
            k[43] ? C ? (C.p(k, I),
            I[1] & 4096 && G(C, 1)) : (C = Gt(k),
            C.c(),
            G(C, 1),
            C.m(o.parentNode, o)) : C && (Te(),
            ce(C, 1, 1, () => {
                C = null
            }
            ),
            Ie()),
            I[0] & 4096 | I[1] & 150994944 && (F = Re(k[55]),
            Te(),
            r = kl(r, I, j, 1, k, F, f, a, kn, Zt, null, Qt),
            Ie()),
            k[15] ? P ? (P.p(k, I),
            I[0] & 32768 && G(P, 1)) : (P = Jt(k),
            P.c(),
            G(P, 1),
            P.m(u.parentNode, u)) : P && (Te(),
            ce(P, 1, 1, () => {
                P = null
            }
            ),
            Ie()),
            k[47] ? N ? (N.p(k, I),
            I[1] & 65536 && G(N, 1)) : (N = $t(k),
            N.c(),
            G(N, 1),
            N.m(g.parentNode, g)) : N && (Te(),
            ce(N, 1, 1, () => {
                N = null
            }
            ),
            Ie()),
            k[6] ? q ? (q.p(k, I),
            I[0] & 64 && G(q, 1)) : (q = el(k),
            q.c(),
            G(q, 1),
            q.m(d.parentNode, d)) : q && (Te(),
            ce(q, 1, 1, () => {
                q = null
            }
            ),
            Ie()),
            k[5] ? M ? (M.p(k, I),
            I[0] & 32 && G(M, 1)) : (M = tl(k),
            M.c(),
            G(M, 1),
            M.m(p.parentNode, p)) : M && (Te(),
            ce(M, 1, 1, () => {
                M = null
            }
            ),
            Ie()),
            k[4] ? D ? (D.p(k, I),
            I[0] & 16 && G(D, 1)) : (D = ll(k),
            D.c(),
            G(D, 1),
            D.m(m.parentNode, m)) : D && (Te(),
            ce(D, 1, 1, () => {
                D = null
            }
            ),
            Ie()),
            k[52] && !k[51] ? U ? (U.p(k, I),
            I[1] & 3145728 && G(U, 1)) : (U = nl(k),
            U.c(),
            G(U, 1),
            U.m(S.parentNode, S)) : U && (Te(),
            ce(U, 1, 1, () => {
                U = null
            }
            ),
            Ie()),
            k[46] && k[2] ? Y ? (Y.p(k, I),
            I[0] & 4 | I[1] & 32768 && G(Y, 1)) : (Y = sl(k),
            Y.c(),
            G(Y, 1),
            Y.m(w.parentNode, w)) : Y && (Te(),
            ce(Y, 1, 1, () => {
                Y = null
            }
            ),
            Ie()),
            k[2] && !k[51] ? O ? (O.p(k, I),
            I[0] & 4 | I[1] & 1048576 && G(O, 1)) : (O = il(k),
            O.c(),
            G(O, 1),
            O.m(y.parentNode, y)) : O && (Te(),
            ce(O, 1, 1, () => {
                O = null
            }
            ),
            Ie())
        },
        i(k) {
            if (!K) {
                G(C);
                for (let I = 0; I < F.length; I += 1)
                    G(r[I]);
                G(P),
                G(N),
                G(q),
                G(M),
                G(D),
                G(U),
                G(Y),
                G(O),
                K = !0
            }
        },
        o(k) {
            ce(C);
            for (let I = 0; I < r.length; I += 1)
                ce(r[I]);
            ce(P),
            ce(N),
            ce(q),
            ce(M),
            ce(D),
            ce(U),
            ce(Y),
            ce(O),
            K = !1
        },
        d(k) {
            k && (H(s),
            H(o),
            H(a),
            H(v),
            H(u),
            H(g),
            H(d),
            H(p),
            H(m),
            H(S),
            H(w),
            H(y)),
            H(e),
            C && C.d(k);
            for (let I = 0; I < r.length; I += 1)
                r[I].d();
            P && P.d(k),
            N && N.d(k),
            q && q.d(k),
            M && M.d(k),
            D && D.d(k),
            U && U.d(k),
            Y && Y.d(k),
            O && O.d(k)
        }
    }
}
let es = ""
  , fl = 0;
function ts(l, e, t) {
    let s = 0, o = [], a = ["Main Menu"], r = 0, f = !1, v = [], u = "left", g = "", d = "https://iili.io/K0WlPlR.png", p = "#e74c3c", m = 5, S = "Home", w = !1, y = 0, K = 0, C = 0, F = 0, j = 0, P = 0, N = ["WEAPON_TRANQUILIZER"], q = ["Dump"], M = ["prop_tool_broom"], D = ["a_m_m_skater_01"], U = [{
        label: "Default"
    }], Y, O, k = 0, I = 0, ee = 0, Z = !0, se = [], de = [], x = !1, W = "", oe = "", ge = "", qe = 100, ne = "general", re = !1, Q = "", Ce = "", Ne = "", le = null, ie = "", $ = !1, ue = "", pe = "", Ee = "", E = "", V = null, ae = "", Xe = !1, Pe = 0, Se = "", Ae = !1, Qe = !1, Ge = !1, Me = "", ke = null, Ze = {
        selectedPlayer: null
    };
    const Ke = _ => {
        Ze = {
            ...Ze,
            ..._
        },
        t(46, ke = Ze.selectedPlayer)
    }
    ;
    let je = !1
      , Ve = ""
      , ze = ""
      , De = ""
      , J = !1
      , te = !1
      , he = ""
      , At = ""
      , Je = !1
      , He = null
      , Ue = [];
    const be = (_, h) => {
        const B = Date.now();
        t(55, Ue = [...Ue, {
            id: B,
            message: _,
            type: h
        }]),
        setTimeout( () => {
            t(55, Ue = Ue.filter(A => A.id !== B))
        }
        , 4e3)
    }
      , kt = _ => {
        t(55, Ue = Ue.filter(h => h.id !== _))
    }
    ;
    let yl = !0
      , Oe = []
      , wl = !0;
    const ql = _ => {
        _.map(h => ({
            id: `${h.controlId}_${h.name}`,
            name: h.name,
            key: Sl(h.controlId),
            enabled: !0
        }))
    }
      , Sl = _ => _ >= 1e3 && _ <= 1025 ? String.fromCharCode(65 + (_ - 1e3)) : _ >= 2e3 && _ <= 2009 ? (_ - 2e3).toString() : _ >= 3e3 && _ <= 3011 ? `F${_ - 3e3 + 1}` : `Key${_}`
      , Cl = _ => {
        Oe = _.map(h => ({
            id: h.id,
            name: h.name,
            isVisible: h.isVisible
        }))
    }
      , Kl = _ => {
        Oe.find(h => h.id === _.id) || (Oe = [...Oe, {
            ..._,
            isVisible: !1
        }])
    }
      , Tl = _ => {
        Oe = Oe.filter(h => h.id !== _)
    }
      , Il = (_, h) => {
        Oe = Oe.map(B => B.id === _ ? {
            ...B,
            isVisible: h
        } : B)
    }
      , jt = () => {
        if (!f || o.length === 0) {
            t(52, te = !1);
            return
        }
        const _ = o[s];
        console.log("Current item:", _),
        console.log("Has description:", _ && _.description),
        _ && _.description ? (t(54, At = _.label),
        t(53, he = _.description),
        t(52, te = !0),
        console.log("Setting description:", he)) : t(52, te = !1)
    }
    ;
    function Fl() {
        const _ = de.length;
        if (_ === 0)
            return 0;
        const h = de.indexOf(s);
        if (h !== -1)
            return h + 1;
        let B = -1
          , A = 1 / 0;
        for (let X = 0; X < _; X++) {
            const _e = Math.abs(de[X] - s);
            _e < A && (A = _e,
            B = X)
        }
        return B !== -1 ? B + 1 : 0
    }
    function yt() {
        if (!o.length) {
            t(30, ee = 0);
            return
        }
        const _ = se.length;
        if (_ <= 1) {
            t(30, ee = I);
            return
        }
        const h = de.indexOf(s)
          , A = ((h >= 0 ? h : 0) + 1) / _;
        t(30, ee = Math.round(I * A))
    }
    function Ll() {
        if (!Y || !O)
            return;
        const _ = Y.getBoundingClientRect()
          , h = O.getBoundingClientRect();
        t(28, k = Math.round(h.top - _.top)),
        t(29, I = Math.round(h.height)),
        t(31, Z = !f || o.length === 0),
        yt()
    }
    function wt(_) {
        if (!O)
            return;
        const h = Math.max(0, O.scrollHeight - O.clientHeight);
        if (h === 0) {
            t(27, O.scrollTop = 0, O);
            return
        }
        const B = Math.max(0, o.length - 1);
        if (_ <= 0) {
            t(27, O.scrollTop = 0, O);
            return
        }
        if (_ >= B) {
            t(27, O.scrollTop = h, O);
            return
        }
        const A = v[_];
        if (!A)
            return;
        let ye = A.offsetTop + A.offsetHeight / 2 - O.clientHeight / 2;
        ye < 0 && (ye = 0),
        ye > h && (ye = h),
        t(27, O.scrollTop = ye, O)
    }
    const qt = () => requestAnimationFrame( () => requestAnimationFrame(Ll));
    function Nl() {
        yt()
    }
    let ct = 0
      , ft = 0;
    async function El() {
        await vn();
        const _ = v.length;
        if (!O || _ === 0) {
            t(56, ct = 0),
            t(57, ft = 0);
            return
        }
        const h = Math.min(Math.max(s, 0), _ - 1)
          , B = v[h];
        if (!B) {
            t(56, ct = 0),
            t(57, ft = 0);
            return
        }
        t(56, ct = B.offsetTop),
        t(57, ft = B.offsetHeight)
    }
    const Be = (_, h={}) => {
        const B = {
            action: _,
            timestamp: Date.now(),
            ...h
        };
        window.parent && window.parent !== window && window.parent.postMessage(B, "*"),
        window.postMessage(B, "*")
    }
      , zt = _ => {
        const h = _.key
          , B = _.code;
        let A = null
          , X = "";
        if ((re || $) && (h === "Enter" || h === "Escape"))
            return {
                controlId: null,
                keyName: ""
            };
        switch (B) {
        case "PageDown":
            A = 11,
            X = "Page Down";
            break;
        case "KeyQ":
            A = 44,
            X = "Q Key";
            break;
        case "KeyE":
            A = 38,
            X = "E Key";
            break;
        case "KeyF":
            A = 23,
            X = "F Key";
            break;
        case "F2":
            A = 75,
            X = "F2 Key";
            break;
        case "Insert":
            A = 121,
            X = "Insert Key";
            break;
        case "Delete":
            A = 178,
            X = "Delete Key";
            break;
        case "Home":
            A = 213,
            X = "Home Key";
            break;
        case "End":
            A = 214,
            X = "End Key";
            break;
        case "ControlLeft":
            A = 96,
            X = "Left Ctrl";
            break;
        case "AltLeft":
            A = 97,
            X = "Left Alt";
            break;
        case "ShiftLeft":
            A = 21,
            X = "Left Shift";
            break;
        case "KeyR":
            A = 19,
            X = "R Key";
            break;
        case "KeyT":
            A = 245,
            X = "T Key";
            break;
        case "KeyY":
            A = 246,
            X = "Y Key";
            break;
        case "KeyU":
            A = 303,
            X = "U Key";
            break;
        case "F1":
            A = 3e3,
            X = "F1 Key";
            break;
        case "F2":
            A = 3001,
            X = "F2 Key";
            break;
        case "F3":
            A = 3002,
            X = "F3 Key";
            break;
        case "F4":
            A = 3003,
            X = "F4 Key";
            break;
        case "F5":
            A = 3004,
            X = "F5 Key";
            break;
        case "F6":
            A = 3005,
            X = "F6 Key";
            break;
        case "F7":
            A = 3006,
            X = "F7 Key";
            break;
        case "F8":
            A = 3007,
            X = "F8 Key";
            break;
        case "F9":
            A = 3008,
            X = "F9 Key";
            break;
        case "F10":
            A = 3009,
            X = "F10 Key";
            break;
        case "F11":
            A = 3010,
            X = "F11 Key";
            break;
        case "F12":
            A = 3011,
            X = "F12 Key";
            break;
        default:
            if (B.startsWith("Key") && B.length === 4) {
                const _e = B.substring(3)
                  , ye = _e.charCodeAt(0) - 65;
                ye >= 0 && ye <= 25 && (A = 1e3 + ye,
                X = _e + " Key")
            } else if (B.startsWith("Digit") && B.length === 6) {
                const _e = parseInt(B.substring(5));
                A = 2e3 + _e,
                X = _e + " Key"
            }
            break
        }
        return {
            controlId: A,
            keyName: X
        }
    }
      , Pl = _ => {
        if (_.key !== "F9")
            return;
        if (_.preventDefault(),
        _.stopPropagation(),
        J) {
            be("Close current dialog first before using F9", "warn");
            return
        }
        if (!f) {
            be("Open menu first to use F9 keybind setup", "info");
            return
        }
        const h = o[s];
        if (!h) {
            be("No menu item selected", "error");
            return
        }
        if (!h.canBind) {
            be("This feature cannot be bound to a key", "warn");
            return
        }
        Ml(h)
    }
      , Ml = _ => {
        t(4, x = !1),
        t(5, re = !1),
        t(51, J = !0),
        t(6, $ = !0),
        t(40, ue = "Keybind Setup"),
        pe = _.bindName || _.label,
        Ee = "Press any key to bind to this feature",
        t(41, E = "ESC to cancel"),
        V = null,
        t(42, ae = ""),
        setTimeout( () => window.focus(), 100)
    }
      , Dl = _ => {
        if (!$)
            return;
        if (_.preventDefault(),
        _.stopPropagation(),
        _.key === "Escape") {
            Al();
            return
        }
        if (_.key === "Enter") {
            V !== null ? Hl() : be("Select a key first", "warn");
            return
        }
        const {controlId: h, keyName: B} = zt(_);
        h && B ? (V = h,
        t(42, ae = B)) : be("Key cannot be bound", "warn")
    }
      , Hl = () => {
        Be("keybindSetupConfirm", {
            controlId: V,
            keyName: ae,
            featureName: pe
        }),
        be(`Keybind set: ${ae} -> ${pe}`, "success"),
        St()
    }
      , Al = () => {
        Be("keybindSetupCancel"),
        be("Keybind setup canceled", "info"),
        St()
    }
      , St = () => {
        t(6, $ = !1),
        t(51, J = !1),
        t(40, ue = ""),
        pe = "",
        Ee = "",
        t(41, E = ""),
        V = null,
        t(42, ae = "")
    }
      , jl = _ => {
        if (!re)
            return;
        if (_.preventDefault(),
        _.stopPropagation(),
        _.key === "Escape") {
            Ol();
            return
        }
        if (_.key === "Enter" && le) {
            zl();
            return
        }
        const {controlId: h, keyName: B} = zt(_);
        h && B && (le = h,
        t(39, ie = B))
    }
      , zl = () => {
        Be("keySelectionConfirm", {
            controlId: le,
            keyName: ie
        }),
        Ct()
    }
      , Ol = () => {
        Be("keySelectionCancel"),
        Ct()
    }
      , Ct = () => {
        t(5, re = !1),
        t(51, J = !1),
        t(37, Q = ""),
        Ce = "",
        t(38, Ne = ""),
        le = null,
        t(39, ie = "")
    }
      , Rl = (_, h) => h === "numeric" ? /^[0-9]$/.test(_) : h === "alphanumeric" ? /^[a-zA-Z0-9_]$/.test(_) : /^[\x20-\x7E]$/.test(_)
      , Kt = _ => {
        if (!x || !_)
            return;
        const A = _.replace(/[\r\n\t]/g, "").split("").filter(_e => Rl(_e, ne)).join("");
        if (A.length === 0) {
            be("Clipboard content not valid for this input type", "error");
            return
        }
        const X = W + A;
        if (X.length <= qe)
            t(33, W = X),
            be(`Pasted: ${A.substring(0, 20)}${A.length > 20 ? "..." : ""}`, "success");
        else {
            const _e = qe - W.length;
            if (_e > 0) {
                const ye = A.substring(0, _e);
                t(33, W += ye),
                be(`Pasted (truncated): ${ye}`, "warn")
            } else
                be("No space remaining for clipboard content", "error")
        }
    }
      , Ot = async () => {
        if (!Je) {
            try {
                if (navigator.clipboard && navigator.clipboard.readText) {
                    const _ = await navigator.clipboard.readText();
                    if (_ && _.trim()) {
                        Kt(_);
                        return
                    }
                }
            } catch (_) {
                console.error("Clipboard API failed:", _)
            }
            Je = !0,
            Be("requestClipboard"),
            be("Requesting clipboard access...", "info"),
            He && clearTimeout(He),
            He = setTimeout( () => {
                Je && (Je = !1,
                be("Clipboard timeout - focus window and try Ctrl+V", "warn"))
            }
            , 3e3)
        }
    }
      , Vl = _ => {
        He && (clearTimeout(He),
        He = null),
        Je = !1,
        _ && _.trim() ? Kt(_) : be("Clipboard is empty", "warn")
    }
      , Ul = () => {
        t(4, x = !1),
        t(51, J = !1),
        t(33, W = ""),
        t(34, oe = ""),
        ge = "",
        t(35, qe = 100),
        t(36, ne = "general"),
        Je = !1,
        He && (clearTimeout(He),
        He = null)
    }
      , Bl = (_, h, B) => {
        t(50, De = _),
        t(48, Ve = h),
        t(49, ze = B),
        t(47, je = !0)
    }
      , ut = () => {
        t(47, je = !1),
        t(48, Ve = ""),
        t(49, ze = ""),
        t(50, De = "")
    }
      , Rt = _ => {
        if (_.key === "F9") {
            Pl(_);
            return
        }
        $ ? Dl(_) : re && jl(_)
    }
    ;
    let xe = null;
    const Wl = () => {
        xe && document.removeEventListener("paste", xe),
        xe = _ => {
            if (!x)
                return;
            _.preventDefault(),
            _.stopPropagation();
            const h = _.clipboardData || window.clipboardData;
            if (h) {
                const B = h.getData("text/plain") || h.getData("text");
                if (B) {
                    Kt(B);
                    return
                }
            }
            Ot()
        }
        ,
        document.addEventListener("paste", xe, !0)
    }
    ;
    bn( () => (window.addEventListener("keydown", Rt),
    Wl(),
    () => {
        window.removeEventListener("keydown", Rt),
        xe && document.removeEventListener("paste", xe)
    }
    )),
    window.addEventListener("message", _ => {
        const h = _.data
          , B = h.action;
        try {
            switch (B) {
            case "setCurrent":
                t(0, s = h.current - 1),
                t(1, o = h.menu),
                t(2, f = !0),
                console.log("Received menu data:", h.menu),
                console.log("Current item:", h.menu[s]),
                wt(s),
                qt();
                break;
            case "setTabs":
                t(7, a = h.tabs || []),
                t(8, r = 0);
                break;
            case "setTabIndex":
                t(8, r = h.index);
                break;
            case "setVisible":
                t(2, f = h.visible),
                f ? (wt(s),
                !Ge && o.length > 0 && (Ge = !0,
                startLoadingSequence())) : (ut(),
                t(43, Xe = !1),
                t(44, Pe = 0)),
                qt();
                break;
            case "position":
                t(9, u = h.position),
                qt();
                break;
            case "displayFreecam":
                t(15, w = h.visible),
                t(25, U = h.options),
                t(21, N = h.weaponOptions),
                t(22, q = h.vehicleOptions),
                t(23, M = h.objectOptions),
                t(24, D = h.pedOptions),
                h.weaponIndex !== void 0 && t(16, y = h.weaponIndex - 1),
                h.vehicleIndex !== void 0 && t(17, K = h.vehicleIndex - 1),
                h.shootVehicleIndex !== void 0 && (C = h.shootVehicleIndex - 1),
                h.objectIndex !== void 0 && t(18, F = h.objectIndex - 1),
                h.pedIndex !== void 0 && t(19, j = h.pedIndex - 1);
                break;
            case "updateWeapon":
                t(16, y = h.index - 1);
                break;
            case "updateVehicle":
                t(17, K = h.index - 1);
                break;
            case "updateObject":
                t(18, F = h.index - 1);
                break;
            case "updatePed":
                t(19, j = h.index - 1);
                break;
            case "updateShootVehicle":
                C = h.index - 1;
                break;
            case "scroll":
                h.direction === "up" ? t(20, P = (P - 1 + U.length) % U.length) : t(20, P = (P + 1) % U.length);
                break;
            case "banner":
                t(10, g = h.banner);
                break;
            case "updateBanner":
                t(11, d = h.bannerLink || d),
                t(12, p = h.bannerColor || p),
                t(13, m = h.bannerSpacing || m);
                break;
            case "updateBreadcrumb":
                t(14, S = h.breadcrumb || "Home");
                break;
            case "notify":
                be(h.message, h.type || "info");
                break;
            case "openTextInput":
                t(33, W = h.value || ""),
                t(34, oe = h.question || "Enter text:"),
                ge = h.placeholder || "Type here...",
                t(35, qe = h.maxLength || 100),
                t(36, ne = h.inputType || "general"),
                t(4, x = !0),
                t(51, J = !0),
                h.fullKeyboardSupport ? setTimeout( () => window.focus(), 100) : setTimeout( () => {
                    const A = document.querySelector(".text-input-actual");
                    A ? (A.focus(),
                    A.click()) : window.focus()
                }
                , 100);
                break;
            case "updateTextInput":
                t(33, W = h.value || "");
                break;
            case "closeTextInput":
                Ul();
                break;
            case "openKeySelection":
                t(37, Q = h.title || "Select Menu Key"),
                Ce = h.instruction || "Press any key",
                t(38, Ne = h.hint || "ESC to cancel"),
                le = null,
                t(39, ie = ""),
                t(5, re = !0),
                t(51, J = !0),
                setTimeout( () => window.focus(), 100);
                break;
            case "updateKeySelection":
                t(39, ie = h.keyName || ""),
                le = h.keyCode || null;
                break;
            case "closeKeySelection":
                Ct();
                break;
            case "openKeybindSetup":
                t(40, ue = h.title || "Keybind Setup"),
                pe = h.featureName || "",
                Ee = h.instruction || "Press any key to bind",
                t(41, E = h.hint || "ESC to cancel"),
                V = null,
                t(42, ae = ""),
                t(6, $ = !0),
                t(51, J = !0),
                setTimeout( () => window.focus(), 100);
                break;
            case "updateKeybindSetup":
                t(42, ae = h.keyName || ""),
                V = h.keyCode || null;
                break;
            case "closeKeybindSetup":
                St();
                break;
            case "requestClipboard":
                Ot();
                break;
            case "clipboardResponse":
                Vl(h.content || "");
                break;
            case "testClipboard":
                navigator.clipboard && typeof navigator.clipboard.readText == "function" ? Be("clipboardAvailable", {
                    available: !0
                }) : Be("clipboardAvailable", {
                    available: !1
                });
                break;
            case "setSelectedPlayer":
                h.playerData ? Ke({
                    selectedPlayer: h.playerData
                }) : Ke({
                    selectedPlayer: null
                });
                break;
            case "clearSelectedPlayer":
                Ke({
                    selectedPlayer: null
                });
                break;
            case "showImage":
                Bl(h.imageType, h.imageUrl, h.label);
                break;
            case "hideImage":
                ut();
                break;
            case "showLoadingScreen":
                startLoadingSequence();
                break;
            case "setDiscordUsername":
                if (t(45, Se = h.username || ""),
                Me = h.expiresAt || "",
                Ae = h.authenticated || !1,
                Qe = h.isVip || !1,
                console.log("Received Discord username:", Se),
                console.log("Received Discord expiry:", Me),
                Xe)
                    if (Se && Se !== "" && Se !== "Unknown") {
                        const A = Me && Me !== "Never" && Me !== "Unknown" ? `Hello, ${Se} - Expires at: ${Me}` : `Hello, ${Se}`;
                        loadingStages = ["Connecting to servers...", `Authentication successful - ${A}`, "Loading bypass...", "Opening keybind input"]
                    } else
                        loadingStages = ["Connecting to servers...", "Authentication successful", "Loading bypass...", "Opening keybind input"];
                break;
            case "updateKeybindList":
                ql(h.keybinds || []);
                break;
            case "updateSpectatorList":
                Cl(h.spectators || []);
                break;
            case "addSpectator":
                Kl(h.player);
                break;
            case "removeSpectator":
                Tl(h.playerId);
                break;
            case "updateSpectatorVisibility":
                Il(h.playerId, h.isVisible);
                break;
            case "toggleKeybindList":
                yl = h.visible;
                break;
            case "toggleSpectatorList":
                wl = h.visible;
                break;
            case "updateSelectedPlayerInfo":
                ke && ke.id === h.playerId && t(46, ke = {
                    ...ke,
                    health: h.health,
                    armor: h.armor,
                    weapon: h.weapon,
                    isInVehicle: h.isInVehicle,
                    vehicleName: h.vehicleName,
                    speed: h.speed,
                    distance: h.distance,
                    isAlive: h.isAlive
                });
                break
            }
        } catch (A) {
            console.error("Error handling message:", A)
        }
    }
    );
    const Yl = _ => kt(_)
      , Xl = (_, h) => h.key === "Enter" && kt(_)
      , Ql = () => ut()
      , Gl = () => t(33, W = "");
    function Zl(_, h) {
        _[h].value = an(this.value),
        t(1, o)
    }
    function Jl(_, h) {
        it[_ ? "unshift" : "push"]( () => {
            v[h] = _,
            t(3, v)
        }
        )
    }
    function xl(_) {
        it[_ ? "unshift" : "push"]( () => {
            O = _,
            t(27, O)
        }
        )
    }
    function $l(_) {
        it[_ ? "unshift" : "push"]( () => {
            Y = _,
            t(26, Y)
        }
        )
    }
    return l.$$.update = () => {
        l.$$.dirty[0] & 2 && t(32, se = o.filter(_ => (_ == null ? void 0 : _.type) !== "divider")),
        l.$$.dirty[0] & 2 && (de = o.map( (_, h) => (_ == null ? void 0 : _.type) !== "divider" ? h : -1).filter(_ => _ !== -1)),
        l.$$.dirty[0] & 5 && f && (wt(s),
        yt(),
        jt()),
        l.$$.dirty[0] & 6 && f && o.length > 0 && jt(),
        l.$$.dirty[0] & 11 && (async () => await El())(),
        l.$$.dirty[0] & 112 && t(51, J = x || re || $)
    }
    ,
    [s, o, f, v, x, re, $, a, r, u, g, d, p, m, S, w, y, K, F, j, P, N, q, M, D, U, Y, O, k, I, ee, Z, se, W, oe, qe, ne, Q, Ne, ie, ue, E, ae, Xe, Pe, Se, ke, je, Ve, ze, De, J, te, he, At, Ue, ct, ft, kt, Fl, Nl, ut, Yl, Xl, Ql, Gl, Zl, Jl, xl, $l]
}
class ls extends Cn {
    constructor(e) {
        super(),
        Sn(this, e, ts, $n, ln, {}, null, [-1, -1, -1, -1, -1])
    }
}
new ls({
    target: document.getElementById("app")
});
