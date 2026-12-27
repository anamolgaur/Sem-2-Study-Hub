/* AI code helper worker.
   Runs Qwen2.5-Coder-0.5B-Instruct (from Hugging Face, ONNX build) in the browser with transformers.js.
   No account or API key: the model files download once from huggingface.co and the browser caches them. */
import { pipeline, TextStreamer, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';

env.allowLocalModels = false;
env.useBrowserCache = true;
const MODEL = 'onnx-community/Qwen2.5-Coder-0.5B-Instruct';
let gen = null, loading = null, device = 'wasm';

async function hasWebGPU() {
  try { if (!navigator.gpu) return false; const a = await navigator.gpu.requestAdapter(); return !!a; } catch (e) { return false; }
}
async function load() {
  if (gen) return gen;
  if (loading) return loading;
  loading = (async () => {
    device = (await hasWebGPU()) ? 'webgpu' : 'wasm';
    const files = {};
    const opts = {
      device,
      dtype: device === 'webgpu' ? 'q4f16' : 'q8',
      progress_callback: (p) => {
        if (p.status === 'progress' && p.file) {
          files[p.file] = [p.loaded || 0, p.total || 0];
          let l = 0, t = 0; for (const k in files) { l += files[k][0]; t += files[k][1]; }
          postMessage({ type: 'progress', loaded: l, total: t, file: p.file });
        }
      }
    };
    try { gen = await pipeline('text-generation', MODEL, opts); }
    catch (e) {
      if (device === 'webgpu') { device = 'wasm'; opts.device = 'wasm'; opts.dtype = 'q8'; gen = await pipeline('text-generation', MODEL, opts); }
      else throw e;
    }
    postMessage({ type: 'ready', device });
    return gen;
  })();
  return loading;
}

self.onmessage = async (e) => {
  const { type, id, messages, max } = e.data;
  try {
    if (type === 'load') { await load(); return; }
    if (type === 'gen') {
      const g = await load();
      const streamer = new TextStreamer(g.tokenizer, {
        skip_prompt: true, skip_special_tokens: true,
        callback_function: (t) => postMessage({ type: 'tok', id, t })
      });
      const raw = typeof messages === 'string';
      const out = await g(messages, { max_new_tokens: max || 256, do_sample: false, repetition_penalty: raw ? 1.0 : 1.05, return_full_text: raw ? false : undefined, streamer: raw ? undefined : streamer });
      const last = out[0].generated_text;
      const text = Array.isArray(last) ? last[last.length - 1].content : String(last);
      postMessage({ type: 'done', id, text });
    }
  } catch (err) {
    postMessage({ type: 'error', id, message: String(err && err.message || err) });
  }
};
