// Render a Botany motion-graphics episode.
//   node render.js episodes/ep01-second-dubai.html out.mp4             full video, silent, 30 fps
//   node render.js episodes/ep01-second-dubai.html out.mp4 --vo vo/    re-time cues to voice-over files and add the audio
//   node render.js episodes/ep01-second-dubai.html stills/ --stills 2.5,8,14   PNG stills at those seconds (or "mid" for one per cue)
// Voice-over folder: one file per cue, named by cue order, e.g. 01.m4a, 02.m4a ... (any format ffmpeg reads).
// Needs: playwright (global), ffmpeg/ffprobe on PATH.
const fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const page_ = path.resolve(args[0]), outPath = path.resolve(args[1]);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const fps = +(opt('--fps') || 30), stills = opt('--stills'), voDir = opt('--vo');
const PAD = 0.35; // seconds of air after each voice-over line

function voFiles() {
  if (!voDir) return null;
  const files = fs.readdirSync(voDir).filter((f) => /^\d+\.(m4a|mp3|wav|aac|ogg|webm|mp4|mov)$/i.test(f)).sort((a, b) => parseInt(a) - parseInt(b));
  return files.map((f) => {
    const p = path.join(voDir, f);
    const d = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).toString().trim();
    return { n: parseInt(f), p, d };
  });
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('file://' + page_ + '?render=1');
  await page.evaluate(() => document.fonts.ready);
  const vo = voFiles();
  if (vo) {
    const cues = await page.evaluate(() => MG.cues().map((c) => c.d));
    const ds = cues.map((d, i) => { const f = vo.find((v) => v.n === i + 1); return f ? Math.max(f.d + PAD, 1.2) : d; });
    await page.evaluate((ds) => MG.setDurations(ds), ds);
  }
  const total = await page.evaluate(() => MG.total());
  const starts = await page.evaluate(() => MG.cues().map((c) => ({ id: c.id, t: c.t, d: c.d })));
  const frame = await page.$('#frame');

  if (stills) {
    fs.mkdirSync(outPath, { recursive: true });
    const times = stills === 'mid' ? starts.map((c) => c.t + c.d * .8) : stills.split(',').map(Number);
    for (const t of times) { await page.evaluate((t) => MG.renderAt(t), t); await frame.screenshot({ path: path.join(outPath, `t${t.toFixed(2).padStart(6, '0')}.png`) }); }
    console.log(`stills: ${times.length} -> ${outPath}`, errors.length ? 'ERRORS ' + JSON.stringify(errors) : '');
    await browser.close(); return;
  }

  // audio track: each voice-over file placed at its cue start
  let audioArgs = [], filter = [];
  if (vo) {
    vo.forEach((v) => { audioArgs.push('-i', v.p); });
    vo.forEach((v, i) => { const st = starts[v.n - 1]; if (st) filter.push(`[${i + 1}:a]adelay=${Math.round(st.t * 1000)}|${Math.round(st.t * 1000)}[a${i}]`); });
    filter.push(`${vo.map((_, i) => `[a${i}]`).join('')}amix=inputs=${vo.length}:normalize=0[aout]`);
  }
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', ...audioArgs,
    ...(vo ? ['-filter_complex', filter.join(';'), '-map', '0:v', '-map', '[aout]', '-c:a', 'aac', '-b:a', '192k'] : []),
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '20', '-movflags', '+faststart', '-t', total.toFixed(3), outPath], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.ceil(total * fps);
  for (let i = 0; i < n; i++) {
    await page.evaluate((t) => MG.renderAt(t), i / fps);
    const buf = await frame.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % (fps * 10) === 0) process.stdout.write(`frame ${i}/${n}\n`);
  }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('written', outPath, `${total.toFixed(1)}s`, errors.length ? 'ERRORS ' + JSON.stringify(errors) : '');
  await browser.close();
})();
