/**
 * Air Paint 3D — optional Google Apps Script launcher.
 * IMPORTANT: Apps Script HTML Service blocks getUserMedia camera access.
 * Host index.html on a separate HTTPS domain (e.g. GitHub Pages), then paste
 * that published URL below. This launcher opens the standalone camera app.
 */
const CAMERA_APP_URL = 'PASTE_YOUR_HTTPS_GITHUB_PAGES_URL_HERE';

function doGet() {
  const configured = /^https:\/\//i.test(CAMERA_APP_URL) && !CAMERA_APP_URL.includes('PASTE_YOUR_');
  const safeUrl = configured ? CAMERA_APP_URL : '';
  const button = configured
    ? `<a class="button" href="${safeUrl}" target="_top" rel="noopener">Air Paint 3D сайтын ашу</a>`
    : `<p class="notice">Алдымен index.html файлын HTTPS хостингке жариялап, Code.gs ішіндегі CAMERA_APP_URL айнымалысына сол сілтемені қойыңыз.</p>`;

  const html = `<!doctype html><html lang="kk"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Air Paint 3D — Болат Алдияр</title>
    <style>
      *{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;
      font-family:Arial,sans-serif;color:#eef2ff;background:radial-gradient(circle at 20% 20%,#25235a,#0b1020 65%)}
      main{width:min(520px,100%);padding:32px;border:1px solid #ffffff25;border-radius:24px;background:#161b2ecc;text-align:center;box-shadow:0 24px 70px #0008}
      h1{font-size:clamp(26px,7vw,38px);margin:0 0 12px}p{color:#cbd5e1;line-height:1.6}.button{display:inline-block;margin-top:12px;padding:16px 22px;border-radius:14px;
      color:white;text-decoration:none;font-weight:bold;background:linear-gradient(90deg,#4f46e5,#9333ea)}.notice{padding:14px;border-radius:12px;background:#854d0e33;color:#fde68a}
      footer{margin-top:28px;color:#94a3b8;font-size:12px}
    </style></head><body><main><h1>Air Paint 3D</h1>
    <p>Телефон камерасы жұмыс істеуі үшін сайт бөлек HTTPS бетінде ашылады.</p>
    ${button}<footer>Creator: <strong>Болат Алдияр</strong></footer></main></body></html>`;

  return HtmlService.createHtmlOutput(html).setTitle('Air Paint 3D | Creator: Болат Алдияр');
}
