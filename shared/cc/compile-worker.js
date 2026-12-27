/* Sem 2 hub: C/C++ compiler worker.
   Runs Clang + LLD (LLVM 22, compiled to WebAssembly by YoWASP) inside the browser.
   Your code never leaves the device: the compiler is downloaded once (about 27 MB,
   kept in the browser cache) and every compile happens here.

   Messages in:  {type:'warm'} | {type:'compile', id, lang:'c'|'cpp', files:{name:text}, sources:[names]}
   Messages out: {type:'progress', done, total, phase} | {type:'ready'} |
                 {type:'compiled', id, ok, wasm?, log, ms} | {type:'error', id?, message} */
import { runClang } from './clang.js';

const BASE = new URL('./', import.meta.url);
const CACHE = 'sem2-cc-v1';
let manifest = null, ready = null, libeh = null;

function post(m, t) { self.postMessage(m, t || []); }

async function getManifest() {
  if (!manifest) manifest = await (await fetch(new URL('manifest.json', BASE), { cache: 'no-cache' })).json();
  return manifest;
}

/* Downloads one part, from the Cache API when it is there already. */
async function part(name, onBytes) {
  const url = new URL(name, BASE).href + '?v=' + encodeURIComponent(manifest.version);
  let cache = null;
  try { cache = await caches.open(CACHE); } catch (e) { cache = null; }
  if (cache) {
    try { const hit = await cache.match(url); if (hit) { const b = await hit.arrayBuffer(); onBytes(b.byteLength); return b; } } catch (e) {}
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error('Could not download the compiler (' + res.status + ' for ' + name + ').');
  const reader = res.body.getReader(), chunks = []; let got = 0;
  for (;;) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); got += value.length; onBytes(value.length); }
  const buf = new Uint8Array(got); let o = 0; for (const c of chunks) { buf.set(c, o); o += c.length; }
  if (cache) { try { await cache.put(url, new Response(buf.slice().buffer)); } catch (e) {} }
  return buf.buffer;
}

function gunzip(buffers, type) {
  const stream = new ReadableStream({
    start(c) { for (const b of buffers) c.enqueue(new Uint8Array(b)); c.close(); }
  }).pipeThrough(new DecompressionStream('gzip'));
  return new Response(stream, { headers: { 'content-type': type } });
}

/* Old copies of the compiler are removed when the version changes. */
async function tidyCache() {
  try {
    const c = await caches.open(CACHE);
    for (const req of await c.keys()) if (!req.url.includes('v=' + encodeURIComponent(manifest.version))) await c.delete(req);
  } catch (e) {}
}

let fetched = null;
async function fetchAll() {
  if (fetched) return fetched;
  fetched = (async () => {
    await getManifest();
    const total = manifest.coreSize + manifest.resSize; let done = 0;
    const tick = (n) => { done += n; post({ type: 'progress', done, total, phase: 'download' }); };
    post({ type: 'progress', done: 0, total, phase: 'download' });
    const [core, res, eh] = await Promise.all([
      Promise.all(manifest.core.map((n) => part(n, tick))),
      part(manifest.res, tick),
      fetch(new URL('libeh.a', BASE) + '?v=' + encodeURIComponent(manifest.version)).then((r) => r.arrayBuffer())
    ]);
    libeh = new Uint8Array(eh);
    tidyCache();
    return { core, res };
  })();
  fetched.catch(() => { fetched = null; });
  return fetched;
}

self.SEM2_FETCH = async (url, opts) => {
  const href = String(url);
  if (/llvm\.core\.wasm$/.test(href)) { const f = await fetchAll(); post({ type: 'progress', phase: 'prepare' }); return gunzip(f.core, 'application/wasm'); }
  if (/llvm-resources\.tar$/.test(href)) { const f = await fetchAll(); return gunzip([f.res], 'application/x-tar'); }
  return fetch(url, opts);
};

const quiet = () => {};
function warm() {
  if (!ready) {
    ready = (async () => {
      await runClang(null, {}, { fetchProgress: quiet });        // download + compile the compiler itself
      post({ type: 'progress', phase: 'warm' });
      try { await runClang(['clang', 'w.c', '-c', '-o', 'w.o'], { 'w.c': 'int f(int x){return x+1;}' }, { fetchProgress: quiet, stdout: quiet, stderr: quiet }); } catch (e) {}
      post({ type: 'ready' });
    })();
    ready.catch((e) => { ready = null; post({ type: 'error', message: String(e && e.message || e) }); });
  }
  return ready;
}

async function compile(m) {
  const t0 = performance.now();
  await warm();
  let log = '';
  const dec = new TextDecoder();
  const sink = (b) => { if (b) log += dec.decode(b, { stream: true }); };
  const files = Object.assign({}, m.files);
  const cpp = m.lang === 'cpp';
  const args = [cpp ? 'clang++' : 'clang'];
  if (cpp) args.push('-std=c++17', '-fwasm-exceptions'); else args.push('-std=gnu17');
  args.push('-O1', '-fno-color-diagnostics', '-Wformat', '-Wreturn-type', '-Wuninitialized',
    // NULL pointers and array indexes out of range stop the program, like a segmentation fault would
    '-fsanitize=null,bounds', '-fsanitize-trap=all');
  m.sources.forEach((s) => args.push(s));
  if (cpp) { files['__eh.a'] = libeh; args.push('__eh.a'); }
  args.push('-lm', '-Wl,-z,stack-size=8388608', '-Wl,--stack-first', '-o', '__prog.wasm');
  try {
    const out = await runClang(args, files, { fetchProgress: quiet, stdout: sink, stderr: sink, decodeASCII: false });
    const wasm = out['__prog.wasm'];
    const bytes = wasm instanceof Uint8Array ? wasm : new TextEncoder().encode(wasm);
    post({ type: 'compiled', id: m.id, ok: true, wasm: bytes.buffer, log: tidy(log, m.sources), ms: performance.now() - t0 }, [bytes.buffer]);
  } catch (e) {
    if (!log) log = String(e && e.message || e);
    post({ type: 'compiled', id: m.id, ok: false, log: tidy(log, m.sources), ms: performance.now() - t0 });
  }
}

/* Removes temporary-file noise from linker messages so they read like normal errors. */
function tidy(s, sources) {
  var byBase = {}; (sources || []).forEach(function (f) { byBase[f.replace(/\.\w+$/, '')] = f; });
  return s.replace(/\/tmp\/([\w.-]+)-[0-9a-f]+\.o/g, function (_, b) { return byBase[b] || b; })
          .replace(/^clang(\+\+)?: error: linker command failed.*$/gm, '')
          .replace(/^wasm-ld: error: /gm, 'linker error: ')
          .replace(/\n{3,}/g, '\n\n').trim();
}

self.onmessage = (ev) => {
  const m = ev.data;
  if (m.type === 'warm') warm();
  else if (m.type === 'compile') compile(m).catch((e) => post({ type: 'compiled', id: m.id, ok: false, log: String(e && e.message || e) }));
};
