const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ],
  );
// error: true (wrong password or code) or a reason from the licence check.
const messages = {
  wrong:
    'Heslo nebo kód není správný. Zkus to znovu.<br>Incorrect password or access code. Please try again.',
  expired:
    'Platnost licence skončila. Obrať se na poskytovatele kurzu.<br>This licence has ended. Please contact your course provider.',
  seats:
    'Všechna místa této licence jsou obsazena. Obrať se na poskytovatele kurzu.<br>All seats of this licence are in use. Please contact your course provider.',
};
export function loginPage(next = '/', error = false) {
  return `<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Canine Atlas · Přihlášení</title><style>
:root{color-scheme:dark;font:16px/1.6 system-ui,sans-serif;color:#e8eff1;background:#101a23}*{box-sizing:border-box}body{margin:0;min-height:100dvh;display:grid;place-items:center;padding:24px;background:radial-gradient(ellipse at 20% 10%,#334149 0,transparent 55%),radial-gradient(ellipse at 90% 100%,#463749 0,transparent 50%),#101a23}main{width:min(100%,440px);padding:38px;border:1px solid #50616c;border-radius:24px;background:#182630ee;box-shadow:0 24px 80px #0005}.mark{display:grid;place-items:center;width:52px;height:52px;border:1px solid #77c8b9;border-radius:16px;color:#8fe5d4;background:#243f40;font-size:1.6rem}.eyebrow{font-size:.68rem;letter-spacing:.18em;color:#a8c5cc;margin-top:28px}h1{font-size:1.9rem;line-height:1.25;margin:12px 0}p{color:#b4c7d1;font-size:.88rem;margin:12px 0 25px}label{display:block;font-size:.85rem;margin-bottom:8px}input{width:100%;font:inherit;padding:13px 15px;color:#f3f5f6;background:#101c25;border:1px solid #788996;border-radius:10px}input:focus-visible,button:focus-visible{outline:3px solid #a2e5d7;outline-offset:3px}button{width:100%;font:600 .92rem system-ui;cursor:pointer;border:0;border-radius:10px;padding:15px;margin-top:20px;background:#93d6c8;color:#142d2d}.error{border-left:3px solid #e7aa9c;padding-left:12px;color:#f6c9bf;font-size:.85rem;margin:20px 0}small{display:block;color:#9fb4bf;font-size:.72rem;margin-top:26px}.divider{height:1px;background:#445763;margin-top:26px}@media(max-width:480px){main{padding:28px 24px}h1{font-size:1.65rem}}</style></head><body><main><div class="mark" aria-hidden="true">♧</div><div class="eyebrow">CANINE ATLAS · SOUKROMÉ STUDIUM</div><h1>Vítej zpátky.<br>Welcome back.</h1><p>Přihlas se a otevři atlas a studijní materiály.<br>Sign in to open your study space.</p>${error ? `<p class="error" role="alert">${messages[error] ?? messages.wrong}</p>` : ''}<form method="post" action="/_auth/login"><input type="hidden" name="next" value="${escape(next)}"><label for="password">Heslo nebo přístupový kód / Password or access code</label><input id="password" name="password" type="password" required autocomplete="current-password" maxlength="256" autofocus><button type="submit">Otevřít atlas · Unlock atlas →</button></form><div class="divider"></div><small>Atlas a soubory se načtou až po přihlášení.<br>Atlas content and files load after sign-in.</small></main></body></html>`;
}
