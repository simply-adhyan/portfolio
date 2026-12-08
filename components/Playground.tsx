"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw, Lock, Unlock } from "lucide-react";
const ease = [0.22, 1, 0.36, 1] as const;
const Card = ({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) => (
  <section className="mt-8 rounded-xl border border-line bg-panel p-5">
    <h2 className="text-lg font-semibold">{title}</h2><p className="mb-4 text-sm text-mute">{desc}</p>{children}
  </section>);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function Idempotency() {
  const store = useRef(new Map<string, string>());
  const [key, setKey] = useState("RRN-100234");
  const [log, setLog] = useState<{ s: number; k: string; n: string }[]>([]);
  const [debits, setDebits] = useState(0);
  const [busy, setBusy] = useState(false);
  const send = async (k: string) => {
    setBusy(true); await sleep(200);
    if (store.current.has(k)) setLog((l) => [{ s: 200, k, n: `Replayed stored response ${store.current.get(k)}. No new debit.` }, ...l]);
    else { const id = "TXN" + Math.floor(Math.random() * 1e6); store.current.set(k, id); setDebits((d) => d + 1); setLog((l) => [{ s: 201, k, n: `Created ${id}. Amount debited once.` }, ...l]); }
    setBusy(false);
  };
  const fresh = () => { const k = "RRN-" + Math.floor(100000 + Math.random() * 900000); setKey(k); send(k); };
  return (
    <Card title="Idempotent payment request" desc="Send the same Idempotency-Key twice and the second call returns the stored result instead of charging again.">
      <label className="text-sm" htmlFor="ik">Idempotency-Key</label>
      <input id="ik" value={key} onChange={(e) => setKey(e.target.value)} className="mt-1 block w-full rounded-lg border border-line bg-bg px-3 py-2 font-mono text-sm" />
      <div className="mt-3 flex flex-wrap gap-3">
        <button className="btn btn-primary" disabled={busy} onClick={() => send(key)}>Send with this key</button>
        <button className="btn" disabled={busy} onClick={fresh}>Send with new key</button>
        <button className="btn" onClick={() => { store.current.clear(); setLog([]); setDebits(0); }}><RotateCcw size={14} />Reset</button>
      </div>
      <p className="mt-3 font-mono text-sm">Debits applied: <span className="text-sig">{debits}</span></p>
      <ul className="mt-2 min-h-[120px] space-y-1 font-mono text-xs" aria-live="polite">
        {log.map((r, i) => (<motion.li key={log.length - i} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease }}
          className={r.s === 201 ? "text-ok" : "text-sig"}>{r.s} {r.k}: {r.n}</motion.li>))}
      </ul>
    </Card>);
}

const STATES = ["INITIATED", "PUSH_RESPONSE", "DOUBLE_VERIFICATION", "SETTLED"] as const;
function Lifecycle() {
  const [i, setI] = useState(0);
  const [mode, setMode] = useState<"ok" | "retry" | "fail">("ok");
  const [tries, setTries] = useState(0);
  const [failed, setFailed] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const add = (m: string) => setLog((l) => [m, ...l].slice(0, 8));
  const step = async () => {
    if (busy || failed || i === 3) return; setBusy(true);
    await sleep(250 + Math.random() * 250);
    if (STATES[i] === "DOUBLE_VERIFICATION") {
      const needed = mode === "ok" ? 0 : mode === "retry" ? 2 : 99;
      if (tries < needed && tries < 3) { const t = tries + 1; setTries(t); add(`Verification timeout. Retry ${t}/3 after ${100 * 2 ** t}ms backoff.`); setBusy(false); return; }
      if (tries >= 3) { setFailed(true); add("Retries exhausted. Marked FAILED."); setBusy(false); return; }
    }
    add(`${STATES[i]} → ${STATES[i + 1]}`); setI(i + 1); setBusy(false);
  };
  const run = async () => { reset(); for (let n = 0; n < 12; n++) { document.getElementById("next-step")?.click(); await sleep(900); } };
  const reset = () => { setI(0); setTries(0); setFailed(false); setLog([]); };
  return (
    <Card title="Payment lifecycle with double verification" desc="Step through the flow. Choose how the backend re-verification behaves.">
      <div className="flex flex-wrap items-center gap-2" role="list">
        {[...STATES.slice(0, 3), failed ? "FAILED" : "SETTLED"].map((s, n) => {
          const active = failed ? n === 3 : n === i; const done = n < i;
          return (<motion.div role="listitem" key={s} animate={{ scale: active ? 1.06 : 1 }} transition={{ duration: 0.2, ease }}
            className={`rounded-lg border px-3 py-2 font-mono text-xs ${active ? (failed ? "border-bad text-bad" : "border-sig text-sig") : done ? "border-ok text-ok" : "border-line text-mute"}`}>{s}</motion.div>);
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button id="next-step" className="btn btn-primary" disabled={busy || failed || i === 3} onClick={step}>Next step</button>
        <button className="btn" onClick={run}><Play size={14} />Auto-run</button>
        <button className="btn" onClick={reset}><RotateCcw size={14} />Reset</button>
        <label className="text-sm">Verification <select value={mode} onChange={(e) => { setMode(e.target.value as any); reset(); }} className="ml-1 min-h-[44px] rounded-lg border border-line bg-bg px-2">
          <option value="ok">succeeds first try</option><option value="retry">succeeds after 2 retries</option><option value="fail">always fails</option></select></label>
      </div>
      <ul className="mt-3 min-h-[120px] space-y-1 font-mono text-xs text-mute" aria-live="polite">{log.map((l, n) => <li key={n}>{l}</li>)}</ul>
    </Card>);
}

const b64 = (u: Uint8Array) => btoa(String.fromCharCode(...u));
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function deriveKey(pass: string, salt: Uint8Array) {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt as BufferSource, iterations: 100000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
function Crypto() {
  const [pass, setPass] = useState("demo-secret");
  const [plain, setPlain] = useState('{\n  "rrn": "100234",\n  "amount": 1499.5,\n  "currency": "INR"\n}');
  const [cipher, setCipher] = useState("");
  const [err, setErr] = useState("");
  const enc = async () => { try { setErr("");
    JSON.parse(plain);
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await deriveKey(pass, salt), new TextEncoder().encode(JSON.stringify(JSON.parse(plain)))));
    setCipher(b64(new Uint8Array([...salt, ...iv, ...ct]))); } catch { setErr("Payload is not valid JSON. Fix it and encrypt again."); } };
  const dec = async () => { try { setErr(""); const all = unb64(cipher.trim());
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: all.slice(16, 28) }, await deriveKey(pass, all.slice(0, 16)), all.slice(28));
    setPlain(JSON.stringify(JSON.parse(new TextDecoder().decode(pt)), null, 2)); } catch { setErr("Decryption failed. Check the passphrase and ciphertext."); } };
  const ta = "mt-1 block w-full rounded-lg border border-line bg-bg p-3 font-mono text-xs";
  return (
    <Card title="JSON payload encryptor / decryptor" desc="AES-256-GCM with a PBKDF2-derived key, run in your browser. A teaching demo of payload transformation, not my production scheme.">
      <label className="text-sm" htmlFor="pp">Passphrase</label>
      <input id="pp" value={pass} onChange={(e) => setPass(e.target.value)} className={`${ta} !py-2`} />
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <div><label className="text-sm" htmlFor="pl">Request payload (JSON)</label><textarea id="pl" rows={7} value={plain} onChange={(e) => setPlain(e.target.value)} className={ta} /></div>
        <div><label className="text-sm" htmlFor="ci">Encrypted payload (base64)</label><textarea id="ci" rows={7} value={cipher} onChange={(e) => setCipher(e.target.value)} className={ta} /></div>
      </div>
      <div className="mt-3 flex flex-wrap gap-3">
        <button className="btn btn-primary" onClick={enc}><Lock size={14} />Encrypt</button>
        <button className="btn" onClick={dec}><Unlock size={14} />Decrypt</button>
      </div>
      {err && <motion.p initial={{ x: -6 }} animate={{ x: [-6, 6, -3, 0] }} transition={{ duration: 0.3 }} role="alert" className="mt-3 text-sm text-bad">{err}</motion.p>}
    </Card>);
}
export default function Playground() { return (<><Idempotency /><Lifecycle /><Crypto /></>); }
