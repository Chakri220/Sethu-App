import React, { useState, useEffect } from "react";
import { supabase } from "./supabase";
import {
  UtensilsCrossed, Shirt, Gift, Package, Stethoscope, HeartHandshake,
  ArrowLeft, Check, Loader2, LogOut, ShoppingBag, User,
} from "lucide-react";

const SERIF = "'Fraunces', Georgia, serif";
const SANS = "'Karla', system-ui, sans-serif";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Karla:wght@400;500;600;700&display=swap');
:root{
  --bg:#F7F1E7; --surface:#FFFFFF; --surface-soft:#FCF7EE;
  --ink:#141B34; --body:#474E60; --muted:#7D7868; --line:#EADFC9;
  --navy:#141B34; --gold:#E8A33D; --gold-deep:#CE8B28; --rose:#B23A48; --leaf:#5B8C6E;
  --btn-bg:#141B34; --btn-fg:#F7F1E7;
  --shadow:0 18px 50px -24px rgba(20,27,52,.35);
}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--body);font-family:${SANS};line-height:1.6;-webkit-font-smoothing:antialiased}
.wrap{max-width:1040px;margin-inline:auto;padding-inline:20px}
.narrow{max-width:620px}
h1,h2,h3{font-family:${SERIF};color:var(--ink);margin:0;letter-spacing:-.01em}
.ey{font-size:.76rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--gold-deep)}
.t-gold{background:color-mix(in srgb,var(--gold) 16%,transparent);color:var(--gold-deep)}
.t-rose{background:color-mix(in srgb,var(--rose) 16%,transparent);color:var(--rose)}
.t-leaf{background:color-mix(in srgb,var(--leaf) 16%,transparent);color:var(--leaf)}
.t-navy{background:color-mix(in srgb,var(--navy) 12%,transparent);color:var(--navy)}

/* buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font-family:${SANS};font-weight:700;font-size:1rem;border-radius:999px;padding:13px 24px;border:1px solid transparent;cursor:pointer;transition:transform .15s,box-shadow .15s;text-decoration:none}
.btn-primary{background:var(--btn-bg);color:var(--btn-fg)}
.btn-primary:hover{transform:translateY(-2px);box-shadow:var(--shadow)}
.btn:disabled{opacity:.6;cursor:wait}
.ghost{background:none;border:none;color:var(--muted);font-weight:700;cursor:pointer;font-family:${SANS};font-size:.95rem;text-decoration:underline}

/* splash */
.splash{min-height:100vh;display:grid;place-items:center;color:var(--muted)}
.spin{animation:sp 1s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}

/* auth */
.auth{min-height:100vh;display:grid;place-items:center;padding:24px}
.auth-card{background:var(--surface);border:1px solid var(--line);border-radius:24px;max-width:420px;width:100%;padding:32px;box-shadow:var(--shadow)}
.logo{display:flex;flex-direction:column;align-items:center;gap:4px;margin-bottom:18px}
.logo svg{width:52px;height:auto}
.logo .w{font-family:${SERIF};font-weight:600;font-size:1.6rem;color:var(--ink);line-height:1}
.auth-card h2{text-align:center;font-size:1.5rem;font-weight:600}
.auth-card .sub{text-align:center;color:var(--body);font-size:.95rem;margin:4px 0 20px}
.gbtn{width:100%;display:flex;align-items:center;justify-content:center;gap:10px;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:12px;font-weight:700;font-family:${SANS};font-size:1rem;color:var(--ink);cursor:pointer}
.gbtn:hover{border-color:var(--gold)}
.orline{display:flex;align-items:center;gap:12px;color:var(--muted);font-size:.84rem;margin:18px 0}
.orline::before,.orline::after{content:"";height:1px;background:var(--line);flex:1}
.field{display:grid;gap:6px;margin-bottom:14px}
.field label{font-size:.85rem;font-weight:700;color:var(--ink)}
.field input,.field textarea,.field select{border:1px solid var(--line);border-radius:11px;padding:12px 13px;font-size:1rem;font-family:${SANS};background:var(--surface-soft);color:var(--ink);width:100%}
.field textarea{min-height:80px;resize:vertical}
.field input:focus,.field textarea:focus,.field select:focus{outline:2px solid var(--gold);outline-offset:1px;border-color:transparent}
.auth-sub{text-align:center;margin-top:16px;font-size:.92rem;color:var(--body)}
.auth-sub a{color:var(--gold-deep);font-weight:700;text-decoration:none;cursor:pointer}
.guest{display:block;text-align:center;margin-top:14px;color:var(--muted);font-weight:600;text-decoration:underline;cursor:pointer;font-size:.92rem;background:none;border:none;width:100%;font-family:${SANS}}
.msg{border-radius:11px;padding:11px 13px;font-size:.88rem;margin-bottom:14px}
.msg.err{background:color-mix(in srgb,var(--rose) 12%,transparent);color:var(--rose);border:1px solid color-mix(in srgb,var(--rose) 35%,transparent)}
.msg.ok{background:color-mix(in srgb,var(--leaf) 14%,transparent);color:var(--leaf);border:1px solid color-mix(in srgb,var(--leaf) 35%,transparent)}

/* app bar */
.bar{position:sticky;top:0;z-index:50;background:var(--surface);border-bottom:1px solid var(--line)}
.bar-in{display:flex;align-items:center;justify-content:space-between;gap:14px;padding-block:11px}
.brand{display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:none;cursor:pointer;line-height:1}
.brand svg{width:44px;height:auto}
.brand .w{font-family:${SERIF};font-weight:600;font-size:1.18rem;color:var(--ink);line-height:1}
.bar-right{display:flex;align-items:center;gap:10px}
.chip{display:inline-flex;align-items:center;gap:7px;background:var(--surface-soft);border:1px solid var(--line);border-radius:999px;padding:8px 14px;font-weight:700;font-size:.9rem;color:var(--ink);cursor:pointer}
.chip .badge{background:var(--rose);color:#fff;border-radius:999px;font-size:.72rem;padding:1px 7px}
.iconbtn{background:var(--surface-soft);border:1px solid var(--line);border-radius:999px;width:38px;height:38px;display:grid;place-items:center;cursor:pointer;color:var(--ink)}
@media (max-width:520px){.chip .lbl{display:none}}

/* greeting + grid */
.hello{padding-block:34px 10px}
.hello h1{font-size:clamp(1.9rem,5vw,2.6rem);font-weight:600;margin-top:8px}
.hello p{color:var(--body);font-size:1.05rem;margin-top:6px}
.sec{padding-block:20px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
@media (max-width:860px){.grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:560px){.grid{grid-template-columns:1fr}}
.svc{text-align:left;background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:24px;display:grid;gap:12px;align-content:start;cursor:pointer;font-family:${SANS};transition:transform .16s,box-shadow .16s,border-color .16s}
.svc:hover{transform:translateY(-4px);box-shadow:var(--shadow);border-color:color-mix(in srgb,var(--gold) 45%,var(--line))}
.svc .ic{width:50px;height:50px;border-radius:14px;display:grid;place-items:center}
.svc h3{font-size:1.22rem;font-weight:600}
.svc .d{color:var(--body);font-size:.95rem}
.svc .row{display:flex;align-items:center;justify-content:space-between;margin-top:2px}
.svc .tag{font-size:.8rem;font-weight:700;color:var(--leaf);display:inline-flex;align-items:center;gap:6px}
.svc .arrow{color:var(--muted);font-weight:700}

/* recent / orders */
.panel{margin-top:14px;background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:22px 24px}
.panel h2{font-size:1.2rem;font-weight:600;margin-bottom:4px}
.panel .note{color:var(--muted);font-size:.86rem;margin-bottom:12px}
.ord{display:flex;align-items:center;gap:14px;padding:13px 0;border-top:1px solid var(--line)}
.ord .oi{flex:none;width:40px;height:40px;border-radius:11px;display:grid;place-items:center}
.ord .ot{flex:1;min-width:0}
.ord .ot b{color:var(--ink);font-weight:700;font-size:.97rem;display:block}
.ord .ot span{color:var(--muted);font-size:.86rem}
.pill{flex:none;font-size:.78rem;font-weight:700;padding:4px 11px;border-radius:999px;text-transform:capitalize}
.pill.requested{color:var(--gold-deep);background:color-mix(in srgb,var(--gold) 18%,transparent)}
.pill.delivered,.pill.done,.pill.completed{color:var(--leaf);background:color-mix(in srgb,var(--leaf) 16%,transparent)}
.empty{color:var(--muted);text-align:center;padding:26px 0;font-size:.95rem}

/* modal */
.modal{position:fixed;inset:0;z-index:100;display:grid;place-items:end center;background:rgba(12,17,34,.5)}
.sheet{background:var(--surface);border:1px solid var(--line);border-radius:26px 26px 0 0;max-width:560px;width:100%;padding:28px;box-shadow:var(--shadow);max-height:92vh;overflow:auto}
@media (min-width:600px){.modal{place-items:center}.sheet{border-radius:26px}}
.sheet .top{display:flex;align-items:flex-start;gap:16px}
.sheet .mic{flex:none;width:58px;height:58px;border-radius:16px;display:grid;place-items:center}
.sheet .x{margin-left:auto;background:none;border:none;color:var(--muted);font-size:1.6rem;line-height:1;cursor:pointer}
.sheet h3{font-size:1.55rem;font-weight:600;margin-top:2px}
.sheet .lead{color:var(--body);font-size:1.01rem;margin:14px 0 18px}
.mtag{display:inline-flex;align-items:center;gap:7px;font-size:.88rem;font-weight:700;color:var(--leaf);background:color-mix(in srgb,var(--leaf) 14%,transparent);padding:7px 13px;border-radius:999px;margin-bottom:18px}
.sheet h4{font-family:${SANS};font-size:.8rem;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin:0 0 12px;font-weight:700}
.sheet ul{list-style:none;margin:0 0 22px;padding:0;display:grid;gap:11px}
.sheet ul li{display:flex;gap:11px;align-items:flex-start;color:var(--body);font-size:.97rem}
.sheet ul li .ck{flex:none;width:22px;height:22px;border-radius:7px;background:color-mix(in srgb,var(--gold) 16%,transparent);color:var(--gold-deep);display:grid;place-items:center;margin-top:1px}
.sheet .act{display:flex;flex-wrap:wrap;gap:12px;align-items:center}

/* form */
.backbar{display:flex;align-items:center;padding-block:22px 6px}
.back{display:inline-flex;align-items:center;gap:7px;background:none;border:none;color:var(--ink);font-weight:700;font-size:.96rem;cursor:pointer;font-family:${SANS}}
.fhead{display:flex;align-items:center;gap:14px;margin:8px 0 6px}
.fhead .fic{flex:none;width:52px;height:52px;border-radius:14px;display:grid;place-items:center}
.fhead h2{font-size:1.7rem;font-weight:600}
.fintro{color:var(--body);font-size:1.01rem;margin-bottom:24px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:26px;margin-bottom:24px}
.divider{height:1px;background:var(--line);margin:6px 0 20px}
.subhead{font-family:${SANS};font-size:.8rem;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);font-weight:700;margin-bottom:16px}
.fine{color:var(--muted);font-size:.86rem;margin-top:12px;text-align:center}

/* done */
.done{max-width:560px;margin-inline:auto;text-align:center;padding-block:60px 40px;display:grid;justify-items:center;gap:14px}
.done-ic{width:70px;height:70px;border-radius:50%;background:color-mix(in srgb,var(--leaf) 16%,transparent);color:var(--leaf);display:grid;place-items:center}
.done h2{font-size:1.9rem;font-weight:600}
.done p{color:var(--body);font-size:1.04rem;max-width:30rem}
.done .sum{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px 20px;text-align:left;width:100%;font-size:.95rem;color:var(--body)}
.done .sum b{color:var(--ink)}
footer{padding:34px 0 46px;text-align:center;color:var(--muted);font-size:.85rem}
`;

const Arc = ({ w = 46 }) => (
  <svg viewBox="0 0 120 40" width={w} aria-hidden="true">
    <path d="M14 27 Q60 7 106 27" fill="none" stroke="#E8A33D" strokeWidth="5" strokeLinecap="round" />
    <circle cx="14" cy="27" r="7.5" fill="#B23A48" />
    <circle cx="106" cy="27" r="7.5" fill="#E8A33D" />
  </svg>
);

const SVC = {
  food: { title: "Order Food", kind: "food", dir: "to_india", form: "send", icon: UtensilsCrossed, tint: "t-gold", d: "A meal to their door in India.",
    lead: "Order a fresh meal or restaurant favorites for your family in India. Tell us who it's for, what they'd like, and your budget — we place it and get it delivered, often the same day.",
    list: ["Restaurant & home-kitchen orders", "Same-day delivery across major cities", "Special diets and requests honored"],
    itemLabel: "What meal would you like to send?", itemPh: "e.g., dinner for 4 from Paradise Biryani", window: true },
  clothing: { title: "Order Clothing", kind: "clothing", dir: "to_india", form: "send", icon: Shirt, tint: "t-rose", d: "An outfit for the occasion.",
    lead: "Send an outfit for a birthday, wedding, or festival. Share the occasion, sizes, and a budget — we shop for it and deliver it to them across India.",
    list: ["Festival, wedding & everyday wear", "Sizes and preferences confirmed with you", "Gift-wrapped on request"],
    itemLabel: "What would you like to send?", itemPh: "e.g., silk saree, size M, for a wedding" },
  gifts: { title: "Order Gifts", kind: "gift", dir: "to_india", form: "send", icon: Gift, tint: "t-leaf", d: "Sweets, flowers, surprises.",
    lead: "Flowers, sweets, cakes, and little surprises for the moments that matter — chosen by you and hand-delivered to your family in India.",
    list: ["Flowers, sweets, cakes & hampers", "Delivery timed for the occasion", "A photo on delivery, so you see the smile"],
    itemLabel: "What gift would you like to send?", itemPh: "e.g., a birthday cake and a dozen roses" },
  import: { title: "Order from India", kind: "import", dir: "from_india", form: "import", icon: Package, tint: "t-navy", d: "Shipped to you in the US.",
    lead: "Sarees, handicrafts, spices, and the things you miss — we source them in India and ship them to your door in the US.",
    list: ["Authentic goods sourced in India", "Consolidated, tracked shipping to the US", "Photos and confirmation before it ships"] },
  medical: { title: "Medical Tourism", kind: "medical", dir: "service", form: "service", icon: Stethoscope, tint: "t-rose", d: "Coordinated care in India.",
    lead: "World-class treatment in India, coordinated end to end. Tell us who the care is for and what they need — a coordinator plans it and sends you a quote.",
    tag: "We work only with NABH-accredited hospitals",
    list: ["Hospital & doctor matching, with second opinions", "Appointments, travel, stay & visa support", "A coordinator on the ground, start to finish", "Sethu coordinates care — we never give medical advice"] },
  elder: { title: "Elder Care", kind: "eldercare", dir: "service", form: "service", icon: HeartHandshake, tint: "t-leaf", d: "Looking after your parents.",
    lead: "On-the-ground help for your parents in India — regular visits, doctor appointments, groceries, and errands, with a trusted local coordinator who keeps you updated.",
    list: ["Scheduled check-in visits", "Doctor appointment escort", "Groceries, bills & everyday errands", "Regular updates sent to you"] },
};
const ORDER = ["food", "clothing", "gifts", "import", "medical", "elder"];
const byKind = (kind, dir) => Object.values(SVC).find((s) => s.kind === kind && (dir ? s.dir === dir : true)) || SVC.food;

export default function App() {
  const [session, setSession] = useState(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let mounted = true;
    const wantsGuest = new URLSearchParams(window.location.search).get("guest") === "1";
    supabase.auth.getSession().then(async ({ data }) => {
      if (!mounted) return;
      if (!data.session && wantsGuest) {
        window.history.replaceState({}, "", window.location.pathname);
        const { error } = await supabase.auth.signInAnonymously();
        if (error) setReady(true); // couldn't start a guest session — show the login screen
        return; // success: onAuthStateChange sets the session and marks ready
      }
      setSession(data.session);
      setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => { setSession(s); setReady(true); });
    return () => { mounted = false; sub.subscription.unsubscribe(); };
  }, []);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {!ready ? (
        <div className="splash"><Loader2 size={30} className="spin" /></div>
      ) : session ? (
        <Home session={session} />
      ) : (
        <Auth />
      )}
    </>
  );
}

function Auth() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState(""); const [pass, setPass] = useState(""); const [name, setName] = useState("");
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [ok, setOk] = useState("");
  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr(""); setOk("");
    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({ email, password: pass, options: { data: { full_name: name } } });
      setBusy(false);
      if (error) return setErr(error.message);
      if (!data.session) { setOk("Account created — check your email to confirm, then log in."); setMode("login"); }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password: pass });
      setBusy(false);
      if (error) setErr(error.message);
    }
  }
  async function guest() { setBusy(true); setErr(""); const { error } = await supabase.auth.signInAnonymously(); setBusy(false); if (error) setErr(error.message); }
  async function google() { setErr(""); const { error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: window.location.origin } }); if (error) setErr("Google sign-in isn't set up yet — use email or guest for now."); }
  return (
    <div className="auth">
      <div className="auth-card">
        <div className="logo"><Arc w={54} /><span className="w">Sethu</span></div>
        <h2>{mode === "signup" ? "Create your account" : "Welcome back"}</h2>
        <p className="sub">{mode === "signup" ? "Join Sethu and start helping family in India." : "Log in to pick up where you left off."}</p>
        {err && <div className="msg err">{err}</div>}
        {ok && <div className="msg ok">{ok}</div>}
        <button className="gbtn" type="button" onClick={google}>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z"/></svg>
          Continue with Google
        </button>
        <div className="orline">or</div>
        <form onSubmit={submit}>
          {mode === "signup" && (
            <div className="field"><label>Your name</label><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" /></div>
          )}
          <div className="field"><label>Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" required /></div>
          <div className="field"><label>Password</label><input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="••••••••" required /></div>
          <button className="btn btn-primary" type="submit" disabled={busy} style={{ width: "100%" }}>
            {busy ? <><Loader2 size={16} className="spin" /> Please wait…</> : mode === "signup" ? "Create account" : "Log in"}
          </button>
        </form>
        <p className="auth-sub">
          {mode === "signup" ? "Already have an account? " : "New to Sethu? "}
          <a onClick={() => { setMode(mode === "signup" ? "login" : "signup"); setErr(""); setOk(""); }}>{mode === "signup" ? "Log in" : "Create an account"}</a>
        </p>
        <button className="guest" type="button" onClick={guest} disabled={busy}>Continue as guest</button>
      </div>
    </div>
  );
}

function Home({ session }) {
  const [view, setView] = useState("home");
  const [cur, setCur] = useState(null);
  const [detail, setDetail] = useState(false);
  const [orders, setOrders] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [last, setLast] = useState(null);
  async function load() {
    const { data } = await supabase.from("orders").select("*").eq("user_id", session.user.id).order("id", { ascending: false });
    setOrders(data || []);
  }
  useEffect(() => { load(); }, []);

  async function submitOrder(order) {
    setSubmitting(true);
    const { error } = await supabase.from("orders").insert([{ ...order, user_id: session.user.id, status: "requested" }]);
    setSubmitting(false);
    if (error) { alert("Something went wrong saving your request. Please try again."); return; }
    setLast(order); setView("done"); load();
  }
  function openService(key) { setCur(key); setDetail(true); }
  function startRequest() { setDetail(false); setView("form"); }
  async function signOut() { await supabase.auth.signOut(); }

  return (
    <>
      <header className="bar">
        <div className="wrap bar-in">
          <button className="brand" onClick={() => setView("home")}><Arc w={44} /><span className="w">Sethu</span></button>
          <div className="bar-right">
            <button className="chip" onClick={() => setView("orders")}><ShoppingBag size={16} /><span className="lbl">Orders</span>{orders.length > 0 && <span className="badge">{orders.length}</span>}</button>
            <button className="iconbtn" title="Sign out" onClick={signOut}><LogOut size={17} /></button>
          </div>
        </div>
      </header>

      {view === "home" && (
        <main>
          <div className="wrap hello">
            <span className="ey">Home</span>
            <h1>Welcome back.</h1>
            <p>What can we take care of for your family today?</p>
          </div>
          <div className="sec"><div className="wrap">
            <div className="grid">
              {ORDER.map((key) => { const s = SVC[key]; const Icon = s.icon; return (
                <button className="svc" key={key} onClick={() => openService(key)}>
                  <div className={"ic " + s.tint}><Icon size={25} /></div>
                  <h3>{s.title}</h3><p className="d">{s.d}</p>
                  <div className="row">{s.tag ? <span className="tag"><Check size={14} /> NABH only</span> : <span />}<span className="arrow">→</span></div>
                </button>
              ); })}
            </div>
          </div></div>
          <div className="sec"><div className="wrap">
            <div className="panel">
              <h2>Your recent requests</h2>
              {orders.length === 0
                ? <div className="empty">No requests yet — pick a service above to get started.</div>
                : orders.slice(0, 5).map((o) => <OrderRow key={o.id} o={o} />)}
            </div>
          </div></div>
          <footer>Your bridge home · hello@trysethu.com</footer>
        </main>
      )}

      {view === "orders" && (
        <main><div className="wrap narrow">
          <div className="backbar"><button className="back" onClick={() => setView("home")}><ArrowLeft size={18} /> Home</button></div>
          <div className="fhead"><h2>Your requests</h2></div>
          <div className="panel" style={{ marginTop: 10 }}>
            {orders.length === 0 ? <div className="empty">No requests yet.</div> : orders.map((o) => <OrderRow key={o.id} o={o} />)}
          </div>
        </div></main>
      )}

      {view === "form" && <RequestForm sKey={cur} onBack={() => setView("home")} onSubmit={submitOrder} submitting={submitting} />}

      {view === "done" && last && <Done order={last} onHome={() => setView("home")} />}

      {detail && cur && <Detail sKey={cur} onClose={() => setDetail(false)} onStart={startRequest} />}
    </>
  );
}

function OrderRow({ o }) {
  const s = byKind(o.kind, o.direction); const Icon = s.icon;
  const sub = o.direction === "service" ? s.title : `${s.title}${o.recipient_name ? " · " + o.recipient_name : ""}`;
  return (
    <div className="ord">
      <div className={"oi " + s.tint}><Icon size={19} /></div>
      <div className="ot"><b>{o.title || s.title}</b><span>{sub}</span></div>
      <span className={"pill " + (o.status || "requested")}>{o.status || "requested"}</span>
    </div>
  );
}

function Detail({ sKey, onClose, onStart }) {
  const s = SVC[sKey]; const Icon = s.icon;
  return (
    <div className="modal" onClick={(e) => { if (e.target.classList.contains("modal")) onClose(); }}>
      <div className="sheet" role="dialog" aria-modal="true">
        <div className="top"><div className={"mic " + s.tint}><Icon size={28} /></div><button className="x" onClick={onClose}>×</button></div>
        <h3>{s.title}</h3>
        <p className="lead">{s.lead}</p>
        {s.tag && <span className="mtag"><Check size={14} /> {s.tag}</span>}
        <h4>What we handle</h4>
        <ul>{s.list.map((x, i) => <li key={i}><span className="ck"><Check size={13} /></span>{x}</li>)}</ul>
        <div className="act"><button className="btn btn-primary" onClick={onStart}>Start your request</button><button className="ghost" onClick={onClose}>Not now</button></div>
      </div>
    </div>
  );
}

function Field({ label, children }) { return <div className="field"><label>{label}</label>{children}</div>; }

function RequestForm({ sKey, onBack, onSubmit, submitting }) {
  const s = SVC[sKey]; const Icon = s.icon; const kind = s.form;
  const [f, setF] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const [err, setErr] = useState("");

  function go(e) {
    e.preventDefault(); setErr("");
    if (kind === "send") {
      if (!f.rname || !f.raddr) return setErr("Add who it's for and a delivery address.");
      onSubmit({ direction: "to_india", kind: s.kind, title: `${s.title} — ${f.rname}`,
        recipient_name: f.rname, recipient_address: `${f.raddr}${f.rcity ? ", " + f.rcity : ""}`, recipient_phone: f.rphone || null,
        notes: f.item || null, delivery_window: f.window || null, budget: Number(f.budget) || 0 });
    } else if (kind === "import") {
      if (!f.item || !f.uaddr) return setErr("Tell us what to find and your US address.");
      onSubmit({ direction: "from_india", kind: "import", title: "Order from India",
        recipient_name: "You", recipient_address: `${f.uaddr}${f.ucity ? ", " + f.ucity : ""}`, recipient_phone: f.uphone || null,
        notes: f.item, budget: Number(f.budget) || 0 });
    } else {
      if (!f.sfor || !f.need) return setErr("Tell us who the care is for and what they need.");
      if (!f.cname || !f.cphone) return setErr("Add your name and phone so a coordinator can reach you.");
      onSubmit({ direction: "service", kind: s.kind, title: `${s.title} — ${f.sfor}`,
        recipient_name: f.sfor, occasion: f.need, recipient_address: f.scity || null, delivery_window: f.swhen || null,
        recipient_phone: f.cphone, notes: `Requested by ${f.cname}${f.cemail ? " · " + f.cemail : ""}`, budget: 0 });
    }
  }

  return (
    <main><div className="wrap narrow">
      <div className="backbar"><button className="back" onClick={onBack}><ArrowLeft size={18} /> Back</button></div>
      <div className="fhead"><div className={"fic " + s.tint}><Icon size={26} /></div><h2>{s.title}</h2></div>
      <p className="fintro">
        {kind === "send" && "Tell us what to send and where — we'll handle it on the ground in India."}
        {kind === "import" && "Tell us what to find in India — we'll source it and ship it to you in the US."}
        {kind === "service" && (sKey === "medical" ? "Tell us about the care needed. A coordinator will plan it and send you a quote." : "Tell us what your parent needs. A coordinator will set up care on the ground.")}
      </p>
      <form onSubmit={go}>
        <div className="card">
          {kind === "send" && <>
            <Field label="Who is it for?"><input value={f.rname || ""} onChange={set("rname")} placeholder="Recipient's name" /></Field>
            <Field label="Delivery address in India"><input value={f.raddr || ""} onChange={set("raddr")} placeholder="House no., street, area" /></Field>
            <Field label="City"><input value={f.rcity || ""} onChange={set("rcity")} placeholder="e.g., Hyderabad" /></Field>
            <Field label="Their phone"><input value={f.rphone || ""} onChange={set("rphone")} placeholder="+91 ..." /></Field>
            <Field label={s.itemLabel}><textarea value={f.item || ""} onChange={set("item")} placeholder={s.itemPh} /></Field>
            {s.window && <Field label="Delivery window"><select value={f.window || ""} onChange={set("window")}><option value="">No preference</option><option>Lunch · 12–2pm IST</option><option>Dinner · 7–10pm IST</option></select></Field>}
            <Field label="Your budget (USD)"><input type="number" value={f.budget || ""} onChange={set("budget")} placeholder="e.g., 30" /></Field>
          </>}
          {kind === "import" && <>
            <Field label="What would you like us to find?"><textarea value={f.item || ""} onChange={set("item")} placeholder="e.g., 2 Banarasi sarees, MTR spice mixes" /></Field>
            <Field label="Your US delivery address"><input value={f.uaddr || ""} onChange={set("uaddr")} placeholder="Street address" /></Field>
            <Field label="City, State, ZIP"><input value={f.ucity || ""} onChange={set("ucity")} placeholder="e.g., Dallas, TX 75201" /></Field>
            <Field label="Your phone"><input value={f.uphone || ""} onChange={set("uphone")} placeholder="+1 ..." /></Field>
            <Field label="Your budget (USD)"><input type="number" value={f.budget || ""} onChange={set("budget")} placeholder="e.g., 120" /></Field>
          </>}
          {kind === "service" && <>
            <Field label={sKey === "medical" ? "Who is the care for?" : "Who needs care?"}><input value={f.sfor || ""} onChange={set("sfor")} placeholder={sKey === "medical" ? "Patient's name" : "Parent's name"} /></Field>
            <Field label={sKey === "medical" ? "What care do they need?" : "What do they need?"}><textarea value={f.need || ""} onChange={set("need")} placeholder={sKey === "medical" ? "e.g., knee replacement, full check-up" : "e.g., weekly visits, doctor escort"} /></Field>
            <Field label={sKey === "medical" ? "Preferred city or hospital (optional)" : "Their city in India"}><input value={f.scity || ""} onChange={set("scity")} placeholder="City in India" /></Field>
            <Field label={sKey === "medical" ? "Rough timeframe" : "How often?"}><input value={f.swhen || ""} onChange={set("swhen")} placeholder={sKey === "medical" ? "e.g., next 2–3 months" : "e.g., weekly"} /></Field>
            <div className="divider" /><div className="subhead">Your contact</div>
            <Field label="Your name"><input value={f.cname || ""} onChange={set("cname")} placeholder="Your name" /></Field>
            <Field label="Your phone"><input value={f.cphone || ""} onChange={set("cphone")} placeholder="+1 ..." /></Field>
            <Field label="Your email"><input type="email" value={f.cemail || ""} onChange={set("cemail")} placeholder="you@email.com" /></Field>
          </>}
        </div>
        {err && <p style={{ color: "#B23A48", fontWeight: 600, textAlign: "center", marginBottom: 12 }}>{err}</p>}
        <button className="btn btn-primary" type="submit" disabled={submitting} style={{ width: "100%" }}>
          {submitting ? <><Loader2 size={16} className="spin" /> Sending…</> : kind === "service" ? "Request a callback" : "Submit order"}
        </button>
        <p className="fine">{kind === "service" ? "A Sethu coordinator will reach out within one business day." : "Your request goes straight to our team on the ground."}</p>
      </form>
    </div></main>
  );
}

function Done({ order, onHome }) {
  const service = order.direction === "service";
  return (
    <main><div className="wrap">
      <div className="done">
        <div className="done-ic"><Check size={34} /></div>
        <h2>{service ? "Request received." : "Request sent."}</h2>
        <p>{service ? "A Sethu coordinator will reach out within one business day to plan it and share a quote." : "We're on it. You'll get updates as your request is handled on the ground."}</p>
        <div className="sum">
          <b>{order.title}</b><br />
          {service ? <>For: {order.recipient_name}<br />We'll call {order.recipient_phone}</> : <>To: {order.recipient_name}{order.recipient_address ? " · " + order.recipient_address.split(",").slice(-1)[0].trim() : ""}<br />Budget: ${order.budget}</>}
        </div>
        <button className="btn btn-primary" onClick={onHome} style={{ marginTop: 8 }}>Back to home</button>
      </div>
    </div></main>
  );
}
