/* Sem 2 hub: in-browser C, C++ and Python for the Code lab.
   SEM2CC.run({lang, files, sources, main, stdin, timeout}) resolves to
   {status, compiler_error, program_output, program_error, signal, files, compileMs, runMs}
   (the same shape the page used before, so the rest of the Code lab is unchanged).
   SEM2CC.compile(...) and SEM2CC.exec(wasm, ...) split the two steps, so Submit compiles once
   and then runs every test case. Nothing is sent to a server. */
(function () {
  var base = (document.currentScript && document.currentScript.src) ? new URL('./', document.currentScript.src).href : 'shared/cc/';
  var cw = null, seq = 0, waits = {}, listeners = [], state = { phase: 'idle', done: 0, total: 0, error: '' };
  var cacheKey = null, cacheWasm = null;

  function setState(p) { Object.assign(state, p); listeners.forEach(function (f) { try { f(state); } catch (e) {} }); }
  function worker() {
    if (cw) return cw;
    try { cw = new Worker(base + 'compile-worker.js', { type: 'module' }); }
    catch (e) { setState({ phase: 'error', error: 'This browser cannot run the compiler (module workers are not supported).' }); throw e; }
    cw.onmessage = function (ev) {
      var m = ev.data;
      if (m.type === 'progress') setState({ phase: m.phase, done: m.done != null ? m.done : state.done, total: m.total || state.total });
      else if (m.type === 'ready') setState({ phase: 'ready', error: '' });
      else if (m.type === 'error') { setState({ phase: 'error', error: m.message }); Object.keys(waits).forEach(function (k) { waits[k]({ ok: false, log: m.message }); delete waits[k]; }); }
      else if (m.type === 'compiled') { var w = waits[m.id]; delete waits[m.id]; if (w) w(m); }
    };
    cw.onerror = function (e) {
      setState({ phase: 'error', error: 'The compiler stopped unexpectedly' + (e && e.message ? ': ' + e.message : '') + '. Reload the page to try again.' });
      Object.keys(waits).forEach(function (k) { waits[k]({ ok: false, log: state.error }); delete waits[k]; });
      cw = null;
    };
    return cw;
  }
  function warm() { if (state.phase === 'idle' || state.phase === 'error') { setState({ phase: 'starting', error: '' }); worker().postMessage({ type: 'warm' }); } }

  function key(o) { return o.lang + '\u0001' + o.sources.join(',') + '\u0001' + Object.keys(o.files).sort().map(function (k) { return k + '\u0002' + o.files[k]; }).join('\u0003'); }

  function compile(o) {
    if (o.lang === 'py') return Promise.resolve({ ok: true, py: true });
    var k = key(o);
    if (k === cacheKey && cacheWasm) return Promise.resolve({ ok: true, wasm: cacheWasm, log: '', ms: 0, cached: true });
    warm();
    return new Promise(function (res) {
      var id = ++seq; waits[id] = function (m) { if (m.ok) { cacheKey = k; cacheWasm = m.wasm; } res(m); };
      worker().postMessage({ type: 'compile', id: id, lang: o.lang, files: o.files, sources: o.sources });
    });
  }

  /* Runs one compiled program in a fresh worker; stops it after `timeout` ms. */
  function exec(comp, o, onOut) {
    return new Promise(function (res) {
      var rw = new Worker(base + 'run-worker.js'), out = '', err = '', t0 = performance.now(), done = false;
      var limit = o.timeout || 5000;
      var kill = null;
      function arm(ms, msg) {
        clearTimeout(kill);
        kill = setTimeout(function () {
          if (done) return; done = true; rw.terminate();
          res({ code: 124, out: out, err: err, signal: msg, ms: ms, files: {} });
        }, ms);
      }
      var tl = 'Time limit: the program ran for more than ' + (limit / 1000) + ' seconds and was stopped. Look for a loop that never ends, recursion that never reaches its base case, or input it is waiting for.';
      if (comp.py) arm(90000, 'Python took too long to load. Check your connection and try again.'); else arm(limit, tl);
      rw.onmessage = function (ev) {
        var m = ev.data;
        if (m.type === 'out') { out += m.text; err += m.err; if (onOut) onOut(m.text, m.err); }
        else if (m.type === 'status') { if (o.onStatus) o.onStatus(m.text); if (comp.py && !m.text) { t0 = performance.now(); arm(limit, tl); } }
        else if (m.type === 'done') { if (done) return; done = true; clearTimeout(kill); rw.terminate(); res({ code: m.code, out: out, err: err, signal: m.signal, ms: performance.now() - t0, files: m.files || {} }); }
      };
      rw.onerror = function (e) { if (done) return; done = true; clearTimeout(kill); rw.terminate(); res({ code: 1, out: out, err: err, signal: 'Runtime error: ' + (e.message || 'the program crashed'), ms: performance.now() - t0, files: {} }); };
      if (comp.py) rw.postMessage({ type: 'py', code: o.files[o.main], main: o.main, stdin: o.stdin || '', files: o.files });
      else rw.postMessage({ type: 'wasm', wasm: comp.wasm, stdin: o.stdin || '', files: o.files });
    });
  }

  function hasErrors(log) { return /(^|\n)[^\n]*\b(error|fatal error)\b:/.test(log || ''); }

  function run(o, onOut) {
    if (o.lang !== 'py' && !o.sources.some(function (f) { return /\bmain\s*\(/.test(String(o.files[f]).replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '')); }))
      return Promise.resolve({ status: '1', compiler_error: (o.main || 'main.c') + ': error: there is no main() function, so the program has nowhere to start. Add int main(void) { ... } to one source file.', program_output: '', program_error: '', signal: '' });
    return compile(o).then(function (c) {
      if (!c.ok) return { status: '1', compiler_error: c.log || 'Compilation failed.', program_output: '', program_error: '', signal: '', compileMs: c.ms || 0 };
      return exec(c, o, onOut).then(function (r) {
        return { status: String(r.code), compiler_error: c.log || '', program_output: r.out, program_error: r.err, signal: r.signal || '', files: r.files, compileMs: c.ms || 0, runMs: r.ms, cached: !!c.cached };
      });
    });
  }

  window.SEM2CC = {
    run: run, compile: compile, exec: exec, warm: warm, hasErrors: hasErrors,
    state: function () { return state; },
    onState: function (f) { listeners.push(f); f(state); }
  };
})();
