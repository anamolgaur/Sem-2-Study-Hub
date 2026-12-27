/* Sem 2 hub: runs a compiled C/C++ program (WebAssembly + WASI) or a Python script, in the browser.
   A new worker is made for every run, so the page can stop a program that loops forever.

   In:  {type:'wasm', wasm, stdin, files:{name:text}}  |  {type:'py', code, stdin, files}
   Out: {type:'out', text, err} (streamed) | {type:'done', code, signal, files} | {type:'status', text} */
'use strict';
var enc = new TextEncoder(), dec = new TextDecoder(), outDec = [null, new TextDecoder(), new TextDecoder()];
var OUT_LIMIT = 200000, outBytes = 0, buf = { o: '', e: '' }, timer = null;

function flush() { timer = null; if (buf.o || buf.e) { postMessage({ type: 'out', text: buf.o, err: buf.e }); buf.o = ''; buf.e = ''; } }
function emit(text, isErr) {
  if (isErr) buf.e += text; else buf.o += text;
  outBytes += text.length;
  if (!timer) timer = setTimeout(flush, 40);
  if (outBytes > OUT_LIMIT) { flush(); throw new OutputLimit(); }
}
function OutputLimit() { this.message = 'output limit'; }
function Exit(code) { this.code = code; }

/* ---------- WASI preview1, the parts a student program uses ---------- */
var E = { SUCCESS: 0, BADF: 8, INVAL: 28, NOENT: 44, NOSYS: 52, NOTDIR: 54, SPIPE: 70, ISDIR: 31, EXIST: 20 };

function makeWasi(stdinText, fileMap) {
  var mem = null;
  var stdin = enc.encode(stdinText || ''), sp = 0;
  var files = {};                                   // name -> Uint8Array (flat folder)
  Object.keys(fileMap || {}).forEach(function (k) { files[k] = enc.encode(fileMap[k]); });
  var fds = { 3: { dir: true } }, nextFd = 4;
  var dv = function () { return new DataView(mem.buffer); };
  var u8 = function () { return new Uint8Array(mem.buffer); };
  function str(p, n) { return dec.decode(u8().subarray(p, p + n)); }
  function cleanPath(p) { return p.replace(/^\.?\//, '').replace(/^(\.\/)+/, ''); }
  function iovs(ptr, n) { var d = dv(), a = []; for (var i = 0; i < n; i++) a.push([d.getUint32(ptr + i * 8, true), d.getUint32(ptr + i * 8 + 4, true)]); return a; }
  function grow(f, size) { if (f.data.length >= size) return; var b = new Uint8Array(Math.max(size, f.data.length * 2, 64)); b.set(f.data); f.data = b; }

  var w = {
    args_sizes_get: function (c, s) { var d = dv(); d.setUint32(c, 1, true); d.setUint32(s, 5, true); return 0; },
    args_get: function (argv, b) { var d = dv(); d.setUint32(argv, b, true); u8().set(enc.encode('main\0'), b); return 0; },
    environ_sizes_get: function (c, s) { var d = dv(); d.setUint32(c, 0, true); d.setUint32(s, 0, true); return 0; },
    environ_get: function () { return 0; },
    clock_res_get: function (id, p) { dv().setBigUint64(p, 1000n, true); return 0; },
    clock_time_get: function (id, prec, p) {
      var ns = id === 0 ? BigInt(Date.now()) * 1000000n : BigInt(Math.round(performance.now() * 1e6));
      dv().setBigUint64(p, ns, true); return 0;
    },
    random_get: function (p, n) { var a = u8().subarray(p, p + n); for (var i = 0; i < n; i += 65536) crypto.getRandomValues(a.subarray(i, Math.min(n, i + 65536))); return 0; },
    sched_yield: function () { return 0; },
    proc_exit: function (code) { throw new Exit(code); },
    proc_raise: function () { throw new Exit(134); },
    poll_oneoff: function (inp, out, n, neP) {       // sleep(): returns at once
      var d = dv();
      for (var i = 0; i < n; i++) { var ud = d.getBigUint64(inp + i * 48, true); d.setBigUint64(out + i * 32, ud, true); d.setUint16(out + i * 32 + 8, 0, true); d.setUint8(out + i * 32 + 10, d.getUint8(inp + i * 48 + 8)); }
      d.setUint32(neP, n, true); return 0;
    },
    fd_write: function (fd, ip, n, wp) {
      var total = 0, parts = iovs(ip, n), m = u8();
      if (fd === 1 || fd === 2) {
        var s = ''; parts.forEach(function (v) { s += outDec[fd].decode(m.subarray(v[0], v[0] + v[1]), { stream: true }); total += v[1]; });
        dv().setUint32(wp, total, true); emit(s, fd === 2); return 0;
      }
      var f = fds[fd]; if (!f || f.dir) return E.BADF;
      parts.forEach(function (v) {
        if (f.append) f.pos = f.len;
        grow(f, f.pos + v[1]); f.data.set(m.subarray(v[0], v[0] + v[1]), f.pos); f.pos += v[1]; if (f.pos > f.len) f.len = f.pos; total += v[1];
      });
      files[f.name] = f.data.subarray(0, f.len);
      dv().setUint32(wp, total, true); return 0;
    },
    fd_read: function (fd, ip, n, rp) {
      var total = 0, parts = iovs(ip, n), m = u8();
      if (fd === 0) {
        parts.forEach(function (v) { var k = Math.min(v[1], stdin.length - sp); if (k > 0) { m.set(stdin.subarray(sp, sp + k), v[0]); sp += k; total += k; } });
        dv().setUint32(rp, total, true); return 0;
      }
      var f = fds[fd]; if (!f || f.dir) return E.BADF;
      parts.forEach(function (v) { var k = Math.min(v[1], f.len - f.pos); if (k > 0) { m.set(f.data.subarray(f.pos, f.pos + k), v[0]); f.pos += k; total += k; } });
      dv().setUint32(rp, total, true); return 0;
    },
    fd_pread: function () { return E.NOSYS; }, fd_pwrite: function () { return E.NOSYS; },
    fd_seek: function (fd, off, whence, np) {
      var f = fds[fd]; if (fd < 3 || !f || f.dir) return E.SPIPE;
      var o = Number(off), base = whence === 0 ? 0 : whence === 1 ? f.pos : f.len, p = base + o;
      if (p < 0) return E.INVAL; f.pos = p; dv().setBigUint64(np, BigInt(p), true); return 0;
    },
    fd_tell: function (fd, np) { var f = fds[fd]; if (!f || f.dir) return E.SPIPE; dv().setBigUint64(np, BigInt(f.pos), true); return 0; },
    fd_close: function (fd) { if (fds[fd] && fd > 3) delete fds[fd]; return 0; },
    fd_sync: function () { return 0; }, fd_datasync: function () { return 0; },
    fd_advise: function () { return 0; }, fd_allocate: function () { return 0; },
    fd_fdstat_get: function (fd, p) {
      var d = dv(), type = fd <= 2 ? 2 : (fds[fd] ? (fds[fd].dir ? 3 : 4) : -1);
      if (type < 0) return E.BADF;
      d.setUint8(p, type); d.setUint16(p + 2, 0, true); d.setBigUint64(p + 8, 0xffffffffn, true); d.setBigUint64(p + 16, 0xffffffffn, true); return 0;
    },
    fd_fdstat_set_flags: function () { return 0; },
    fd_filestat_get: function (fd, p) {
      var d = dv(), f = fds[fd]; for (var i = 0; i < 64; i++) d.setUint8(p + i, 0);
      if (fd <= 2) { d.setUint8(p + 16, 2); return 0; }
      if (!f) return E.BADF; d.setUint8(p + 16, f.dir ? 3 : 4); if (!f.dir) d.setBigUint64(p + 32, BigInt(f.len), true); return 0;
    },
    fd_filestat_set_size: function (fd, size) { var f = fds[fd]; if (!f || f.dir) return E.BADF; grow(f, Number(size)); f.len = Number(size); files[f.name] = f.data.subarray(0, f.len); return 0; },
    fd_filestat_set_times: function () { return 0; },
    fd_prestat_get: function (fd, p) { if (fd !== 3) return E.BADF; var d = dv(); d.setUint8(p, 0); d.setUint32(p + 4, 1, true); return 0; },
    fd_prestat_dir_name: function (fd, p, n) { if (fd !== 3) return E.BADF; u8()[p] = 46; return 0; },   // "."
    fd_readdir: function (fd, b, n, c, used) { dv().setUint32(used, 0, true); return 0; },
    fd_renumber: function () { return E.NOSYS; },
    path_open: function (dirfd, dflags, pp, pl, oflags, rb, ri, fdflags, fdp) {
      var name = cleanPath(str(pp, pl));
      if (name === '' || name === '.') { var dfd = nextFd++; fds[dfd] = { dir: true }; dv().setUint32(fdp, dfd, true); return 0; }
      var exists = Object.prototype.hasOwnProperty.call(files, name);
      var creat = oflags & 1, excl = oflags & 4, trunc = oflags & 8, dirOnly = oflags & 2;
      if (dirOnly) return E.NOTDIR;
      if (!exists && !creat) return E.NOENT;
      if (exists && creat && excl) return E.EXIST;
      if (!exists || trunc) files[name] = new Uint8Array(0);
      var data = new Uint8Array(Math.max(64, files[name].length)); data.set(files[name]);
      var fd = nextFd++; fds[fd] = { name: name, data: data, len: files[name].length, pos: 0, append: !!(fdflags & 1) };
      dv().setUint32(fdp, fd, true); return 0;
    },
    path_filestat_get: function (dirfd, flags, pp, pl, p) {
      var name = cleanPath(str(pp, pl)), d = dv(); for (var i = 0; i < 64; i++) d.setUint8(p + i, 0);
      if (name === '' || name === '.') { d.setUint8(p + 16, 3); return 0; }
      if (!Object.prototype.hasOwnProperty.call(files, name)) return E.NOENT;
      d.setUint8(p + 16, 4); d.setBigUint64(p + 32, BigInt(files[name].length), true); return 0;
    },
    path_filestat_set_times: function () { return 0; },
    path_unlink_file: function (dirfd, pp, pl) { var name = cleanPath(str(pp, pl)); if (!(name in files)) return E.NOENT; delete files[name]; return 0; },
    path_rename: function (a, op, ol, b, np, nl) { var o = cleanPath(str(op, ol)), n = cleanPath(str(np, nl)); if (!(o in files)) return E.NOENT; files[n] = files[o]; delete files[o]; return 0; },
    path_create_directory: function () { return E.NOSYS; }, path_remove_directory: function () { return E.NOSYS; },
    path_readlink: function () { return E.NOENT; }, path_symlink: function () { return E.NOSYS; }, path_link: function () { return E.NOSYS; },
    sock_accept: function () { return E.NOSYS; }, sock_recv: function () { return E.NOSYS; }, sock_send: function () { return E.NOSYS; }, sock_shutdown: function () { return E.NOSYS; }
  };
  return {
    imports: w,
    setMemory: function (m) { mem = m; },
    files: function (orig) { var o = {}; Object.keys(files).forEach(function (k) { var t = dec.decode(files[k]); if (!orig || orig[k] !== t) o[k] = t; }); return o; }
  };
}

function trapSignal(e) {
  if (typeof WebAssembly.Exception === 'function' && e instanceof WebAssembly.Exception) return 'terminate called: an exception was thrown but never caught (add a try { } catch block around the code that throws)';
  var m = String(e && e.message || e);
  if (/out of bounds|memory access/i.test(m)) return 'Segmentation fault (memory access out of bounds)';
  if (/divide by zero|remainder by zero/i.test(m)) return 'Floating point exception (division by zero)';
  if (/call stack|stack size|too much recursion/i.test(m)) return 'Stack overflow (recursion too deep)';
  if (/unreachable/i.test(m)) return 'Stopped: the program used a NULL pointer, went past the end of an array, failed an assert, or threw an exception nobody caught';
  if (/integer overflow/i.test(m)) return 'Arithmetic error (integer overflow)';
  return 'Runtime error: ' + m;
}

function runWasm(m) {
  var wasi = makeWasi(m.stdin, m.files), code = 0, signal = '';
  try {
    var mod = new WebAssembly.Module(m.wasm);
    var inst = new WebAssembly.Instance(mod, { wasi_snapshot_preview1: wasi.imports });
    wasi.setMemory(inst.exports.memory);
    inst.exports._start();
  } catch (e) {
    if (e instanceof Exit) code = e.code;
    else if (e instanceof OutputLimit) { signal = 'Output limit: the program printed more than 200 KB, so it was stopped.'; code = 1; }
    else { signal = trapSignal(e); code = 139; }
  }
  if (timer) { clearTimeout(timer); }
  flush();
  postMessage({ type: 'done', code: code, signal: signal, files: wasi.files(m.files) });
}

/* ---------- Python (Pyodide, downloaded once from jsDelivr, then runs locally) ---------- */
var PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.29.5/full/';
function runPy(m) {
  postMessage({ type: 'status', text: 'Loading Python (about 10 MB the first time)…' });
  try { importScripts(PYODIDE + 'pyodide.js'); } catch (e) { postMessage({ type: 'done', code: 1, signal: 'Could not load Python. Check your internet connection the first time you run Python.' }); return; }
  loadPyodide({ indexURL: PYODIDE }).then(function (py) {
    var lines = String(m.stdin || '').split('\n'), li = 0;
    py.setStdin({ stdin: function () { return li < lines.length ? lines[li++] : null; } });
    py.setStdout({ batched: function (s) { emit(s + '\n', false); } });
    py.setStderr({ batched: function (s) { emit(s + '\n', true); } });
    Object.keys(m.files || {}).forEach(function (k) { if (!/\.py$/.test(k) || k !== m.main) { try { py.FS.writeFile(k, m.files[k]); } catch (e) {} } });
    postMessage({ type: 'status', text: '' });
    var code = 0, signal = '';
    try { py.runPython(m.code, { filename: m.main || 'main.py' }); }
    catch (e) {
      if (e instanceof OutputLimit) { signal = 'Output limit reached.'; code = 1; }
      else { var msg = String(e.message || e); var tb = msg.split('\n'); var start = tb.findIndex(function (l) { return /File "(main|<exec>|[\w-]+\.py)"/.test(l); }); emit((start > 0 ? 'Traceback (most recent call last):\n' + tb.slice(start).join('\n') : msg) + '\n', true); code = 1; }
    }
    flush();
    postMessage({ type: 'done', code: code, signal: signal, files: {} });
  });
}

onmessage = function (ev) {
  var m = ev.data;
  if (m.type === 'wasm') runWasm(m);
  else if (m.type === 'py') runPy(m);
};
