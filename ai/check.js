// AI photo hint (6 Dec 2026): does the photo show something that fits the project?
// Runs fully on the phone, no server and no API key. Uses the image part of MobileCLIP S0
// (about 23 MB, downloaded once from Hugging Face, then kept in the browser cache) and compares
// the photo with the descriptions in ai/labels.js. It is only a hint, not a proof: it can be wrong
// and it cannot tell whether a photo was staged.
const AI_MODEL = 'Xenova/mobileclip_s0';
let aiParts = null;

async function aiLoad() {
  if (aiParts) return aiParts;
  const T = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.5');
  const processor = await T.AutoProcessor.from_pretrained(AI_MODEL);
  let model;
  try { model = await T.CLIPVisionModelWithProjection.from_pretrained(AI_MODEL, { dtype: 'fp16' }); }
  catch (e) { model = await T.CLIPVisionModelWithProjection.from_pretrained(AI_MODEL, { dtype: 'fp32' }); }   // fallback, 45 MB
  aiParts = { T, processor, model };
  return aiParts;
}

// Returns { sees, p, verdict, projectP } or throws if the model cannot be loaded.
// sees = best matching description, p = its probability in %,
// verdict = 'fits' | 'not' | 'unclear' (best match below 40 %) | 'none' (test project, nothing expected).
const AI_MIN_P = 40;
async function aiCheck(photoDataUrl, projectName) {
  const { T, processor, model } = await aiLoad();
  const image = await T.RawImage.read(photoDataUrl);
  const { image_embeds } = await model(await processor(image));
  const img = image_embeds.normalize().tolist()[0];
  const sims = AI_EMB.map(t => {
    let dot = 0, n = 0;
    for (let i = 0; i < t.length; i++) { dot += img[i] * t[i]; n += t[i] * t[i]; }
    return 100 * dot / Math.sqrt(n);
  });
  const max = Math.max(...sims);
  const ex = sims.map(s => Math.exp(s - max)), sum = ex.reduce((a, b) => a + b, 0);
  const probs = ex.map(x => x / sum);
  const best = probs.indexOf(Math.max(...probs));
  const own = AI_PROJECT_LABELS[projectName] || null;
  return {
    sees: AI_SHORT[best],
    p: Math.round(probs[best] * 100),
    verdict: !own ? 'none' : probs[best] * 100 < AI_MIN_P ? 'unclear' : own.includes(best) ? 'fits' : 'not',
    projectP: own ? Math.round(own.reduce((s, i) => s + probs[i], 0) * 100) : null
  };
}
