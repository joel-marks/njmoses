/*
 * Dev-only. Puts the contact form through every state of OpenSendForm's osf.js
 * (CLAUDE.md D55, D58) at 390 and 1440px, checks each one, and saves a picture of it
 * in docs/screens/form-states/.
 *
 * The real osf.js is loaded, but its token and submit calls are answered here:
 * nothing reaches the live service. The form connects only when it is used. Turnstile runs with Cloudflare's public
 * test key.
 *
 * Run: npm run build && npm run verify-form
 * Without pictures: npm run verify-form -- --no-pictures
 */
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const out = path.join(root, 'docs/screens/form-states');
const pictures = !process.argv.includes('--no-pictures');
if (pictures) mkdirSync(out, { recursive: true });

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.avif': 'image/avif', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let file = path.join(dist, decodeURIComponent(req.url.split('?')[0]));
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});
await new Promise((done) => server.listen(0, done));
const base = `http://localhost:${server.address().port}`;

const TEST_KEY = '1x00000000000000000000AA';
const SENT = { status: 200, json: { ok: true } };
const FAILED = (status, code, message) => ({ status, json: { ok: false, error: { code, message } } });

const problems = [];
let pairs = 0;

/** Every visible text in the form's section, and each field's edge, against what is behind it. */
function contrast() {
  const rgba = (value) => {
    const context = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d');
    context.fillStyle = value;
    context.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
    return { rgb: [r, g, b], a: a / 255 };
  };
  const luminance = (rgb) => {
    const [r, g, b] = rgb.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  const ground = (el) => {
    for (let node = el; node; node = node.parentElement) {
      const { rgb, a } = rgba(getComputedStyle(node).backgroundColor);
      if (a === 1) return rgb;
      if (a > 0) throw new Error('translucent background');
    }
    return [255, 255, 255];
  };
  const results = [];
  const add = (what, colour, el, minimum) => results.push({ what, minimum, ratio: ratio(rgba(colour).rgb, ground(el)) });
  for (const el of document.querySelectorAll('#contact *')) {
    if (!el.checkVisibility() || el.closest('[role=status], .osf-cf')) continue;
    const style = getComputedStyle(el);
    if ([...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim())) add(`"${el.innerText.trim().slice(0, 40)}"`, style.color, el, 4.5);
    const after = getComputedStyle(el, '::after');
    if (!['none', 'normal'].includes(after.content)) add(after.content, after.color, el, 4.5);
    if (el.matches('input, textarea')) {
      add(`${el.name} value`, style.webkitTextFillColor, el, 4.5);
      // Gone on focus (D59).
      if (el.placeholder && el !== document.activeElement) add(`${el.name} placeholder`, getComputedStyle(el, '::placeholder').color, el, 4.5);
      add(`${el.name} border`, style.borderTopColor, el.parentElement, 3);
    }
    if (el === document.activeElement && el.matches(':focus-visible')) add(`${el.name || el.innerText} focus ring`, style.outlineColor, el.parentElement, 3);
  }
  return results;
}

const browser = await chromium.launch();
const queue = [];
for (const width of [390, 1440]) {
  /** One state: load the page, put the form in it, check it, take its picture. */
  const run = async (name, { answer = SENT, turnstile = false, hold = false, blocked = false, use = !blocked, scheme = 'light' } = {}, act) => {
    const where = `${name} at ${width}px`;
    const expect = (ok, what) => ok || problems.push(`${where}: ${what}`);
    const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
    let release;
    const held = new Promise((done) => (release = done));
    let posts = 0;
    const outside = [];
    page.on('request', (request) => /opensendform|cloudflare/.test(new URL(request.url()).host) && outside.push(request.url()));
    page.on('pageerror', (error) => problems.push(`${where}: ${error.message}`));
    await page.route('https://app.opensendform.com/**', async (route) => {
      const url = route.request().url();
      if (url.includes('/embed/osf.js')) {
        if (!blocked) return route.continue();
        if (hold) await held;
        return route.abort();
      }
      const headers = { 'access-control-allow-origin': '*' };
      if (url.endsWith('/token')) return route.fulfill({ headers, json: { ok: true, token: 'test', ...(turnstile && { turnstile: { sitekey: TEST_KEY } }) } });
      posts += 1;
      if (hold) await held;
      if (answer === 'offline') return route.abort();
      return route.fulfill({ headers, ...answer });
    });
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('#contact').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
    await page.waitForTimeout(300);
    expect(outside.length === 0, `requested before the form is used: ${outside}`);
    const start = await page.locator('#contact form').evaluate((el) => ({
      ready: !el.querySelector('[data-osf-note]') && !el.querySelector('[type=submit]').disabled,
      box: !!el.querySelector('.osf-bar .osf-cf')?.offsetHeight,
      theme: el.dataset.osfTheme,
    }));
    expect(start.ready && start.box && start.theme === 'dark', `not ready for use: ${JSON.stringify(start)}`);
    // The form connects once it is used.
    if (use) {
      const ready = page.evaluate(() => new Promise((done) => addEventListener('osf:ready', () => done(), { once: true })));
      await page.locator('#contact [name=email]').focus();
      await ready;
      await page.locator('#contact [name=email]').blur();
    }
    if (turnstile) await page.locator('.osf-cf input[name="cf-turnstile-response"][value]').waitFor({ state: 'attached' });
    await page.locator('#contact').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));

    const form = page.locator('#contact form');
    const send = form.locator('[type=submit]');
    // Its place on the page, so that scrolling to it does not count as a move.
    const box = () => send.evaluate((el) => {
      const { x, y, width, height } = el.getBoundingClientRect();
      return { x, y: y + scrollY, width, height };
    });
    const fill = async (email = 'visitor@example.com') => {
      await form.locator('[name=email]').fill(email);
      await form.locator('[name=message]').fill('I would like to know more about coaching.');
    };
    const submit = async () => {
      await fill();
      await send.click();
    };
    await act?.({ page, form, send, box, fill, submit, expect, release, posts: () => posts });

    await page.waitForTimeout(turnstile ? 2500 : 300);
    for (const { what, minimum, ratio } of await page.evaluate(contrast)) {
      pairs += 1;
      expect(ratio >= minimum, `${what} has contrast ${ratio.toFixed(2)}, needs ${minimum}`);
    }
    // No white surface anywhere in the section.
    const pale = await page.evaluate(() =>
      [...document.querySelectorAll('#contact *')].filter((el) => el.checkVisibility() && /^rgba?\(2[0-9]{2}, 2[0-9]{2}, 2[0-9]{2}/.test(getComputedStyle(el).backgroundColor)).map((el) => el.className || el.tagName));
    expect(pale.length === 0, `pale background on ${pale}`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow <= 0, `scrolls sideways by ${overflow}px`);
    // Taller than the section, or its foot is left out of the picture.
    if (pictures) {
      await page.setViewportSize({ width, height: 1200 });
      await page.locator('#contact').screenshot({ path: path.join(out, `${name}-${width}.png`), animations: 'disabled' });
    }
    release();
    await page.close();
  };
  const state = (...args) => queue.push(() => run(...args));

  state('01-idle', { use: false });
  state('02-idle-turnstile-light-system', { turnstile: true });
  state('03-idle-turnstile-dark-system', { turnstile: true, scheme: 'dark' });
  state('04-focus-field', {}, ({ form }) => form.locator('[name=email]').focus());
  state('05-focus-button', {}, async ({ page, form }) => {
    await form.locator('[name=message]').focus();
    await page.keyboard.press('Tab');
  });
  state('06-hover-button', {}, ({ send }) => send.hover());
  state('07-active-button', {}, async ({ page, send }) => {
    await send.hover();
    await page.mouse.down();
  });
  state('08-invalid-empty', {}, async ({ page, form, send, box, expect, posts }) => {
    const before = await box();
    await send.click();
    await page.waitForTimeout(300);
    const after = await box();
    expect(after.height === before.height && after.width === before.width, 'the button changed size');
    expect(posts() === 0, 'an empty form was sent');
    expect((await form.locator(':user-invalid').count()) === 2, 'the empty fields are not marked');
  });
  state('09-invalid-email', {}, async ({ page, form, box, expect }) => {
    await form.locator('[name=email]').pressSequentially('visitor@');
    const before = await box();
    await page.keyboard.press('Tab');
    expect((await box()).y === before.y, 'the button moved when the message appeared');
    expect((await form.locator('[name=email]:user-invalid').count()) === 1, 'the wrong address is not marked');
  });
  state('10-loading', { hold: true }, async ({ page, form, fill, send, box, expect }) => {
    await fill();
    const before = await box();
    await send.click();
    await form.locator('[aria-busy=true] .osf-spinner').waitFor();
    expect(JSON.stringify(await box()) === JSON.stringify(before), 'the button moved or changed size');
    expect((await page.locator('.osf-root + [role=status]').textContent()) === 'Sending…', 'sending is not announced');
  });

  const failed = (selector, message) => async ({ page, submit, send, expect }) => {
    await submit();
    await page.locator(selector).waitFor();
    expect((await page.locator(selector).textContent()) === message, 'the message is not shown');
    expect((await page.locator('.osf-root + [role=status]').textContent()) === message, 'the message is not announced');
    expect(await send.isEnabled(), 'the form cannot be sent again');
    expect((await page.locator(selector).boundingBox()).y < (await send.boundingBox()).y, 'the message is below the button');
  };
  /** No answer came back: a panel by the button, and the text is still there. */
  const lost = async ({ page, form, submit, send, expect }) => {
    await submit();
    const panel = page.locator('.osf-over');
    await panel.waitFor();
    expect((await panel.locator('strong').textContent()) === 'We could not confirm that your message was sent', 'the message is not shown');
    expect((await form.locator('[name=message]').inputValue()) !== '', 'the text is gone');
    expect(await send.evaluate((el) => !!el.closest('[inert]')), 'the form under the message can still be used');
  };
  const field = 'Please enter a valid email address.';
  const limit = 'Too many messages. Please try again later.';
  state('11-error-email-422', { answer: FAILED(422, 'invalid_email', field) }, failed('.osf-field-error', field));
  state('12-error-429', { answer: FAILED(429, 'rate_limited', limit) }, failed('.osf-form-error[role=alert]', limit));
  state('13-error-500', { answer: { status: 500, body: 'Internal Server Error' }, turnstile: true }, lost);
  state('14-error-offline', { answer: 'offline' }, lost);

  const sent = async ({ page, form, submit, expect }) => {
    await submit();
    const message = page.getByRole('group', { name: 'Message sent' });
    await message.waitFor();
    expect(!(await form.locator('[name=email]').isVisible()), 'the form is still behind the confirmation');
    // Read out because it has the focus.
    expect(await message.evaluate((el) => el === document.activeElement), 'the confirmation does not have the focus');
    const visible = await message.locator('> div').evaluate((el) => {
      const { top, bottom } = el.getBoundingClientRect();
      return top >= document.querySelector('header').getBoundingClientRect().bottom && bottom <= innerHeight;
    });
    expect(visible, 'the confirmation is not wholly in view');
  };
  state('15-success', {}, sent);
  state('16-back-to-form', { answer: 'offline' }, async (tools) => {
    await lost(tools);
    await tools.page.getByRole('button', { name: 'Back to form' }).click();
    await tools.page.locator('.osf-over').waitFor({ state: 'detached' });
    tools.expect((await tools.form.locator('[name=message]').inputValue()) !== '', 'the text is gone');
    tools.expect(await tools.send.isEnabled(), 'the form cannot be sent again');
  });
  state('17-send-another', {}, async (tools) => {
    await sent(tools);
    await tools.page.getByRole('button', { name: 'Send another' }).click();
    tools.expect(await tools.form.locator('[name=email]').isVisible(), 'the form does not come back');
    tools.expect((await tools.form.locator('[name=email]').inputValue()) === '', 'the form is not empty');
    tools.expect((await tools.form.locator(':user-invalid').count()) === 0, 'the empty form is marked as wrong');
  });
  // A browser cannot be made to autofill from here, so its rule is put on a class.
  state('18-autofill', {}, async ({ page, fill, expect }) => {
    await fill();
    const rules = await page.evaluate(() => {
      let found = 0;
      for (const sheet of document.styleSheets)
        for (const rule of [...sheet.cssRules])
          if (rule.selectorText?.includes('autofill')) {
            sheet.insertRule(rule.cssText.replace(/:(-webkit-)?autofill/g, '.filled'), sheet.cssRules.length);
            found += 1;
          }
      for (const el of document.querySelectorAll('.form input, .form textarea')) el.classList.add('filled');
      return found;
    });
    expect(rules > 0, 'no autofill rule');
    const shadow = await page.locator('.form [name=email]').evaluate((el) => getComputedStyle(el).boxShadow);
    expect(shadow.includes('inset') && shadow.startsWith('rgb(56, 56, 56)'), `autofill is painted ${shadow}`);
  });
  state('19-blocked-empty', { blocked: true }, async ({ page, form, expect }) => {
    await form.locator('[name=email]').click();
    await page.locator('.osf-over strong', { hasText: 'This form is not available right now' }).waitFor();
    expect(await form.locator('[name=email]').evaluate((el) => !!el.closest('[inert]')), 'the empty form can still be used');
  });
  state('20-blocked-typed', { blocked: true, hold: true }, async ({ page, form, submit, release, expect, posts }) => {
    await submit();
    release();
    await page.locator('.osf-over strong', { hasText: 'Your message has not been sent' }).waitFor();
    expect((await form.locator('[name=message]').inputValue()) !== '', 'the text is gone');
    expect(posts() === 0, 'a message was sent');
  });
}
// Each state has a browser context of its own, so five run at a time.
await Promise.all(
  Array.from({ length: 5 }, async () => {
    while (queue.length) await queue.shift()();
  }),
);
await browser.close();
server.close();

for (const problem of problems) console.log(`✗ ${problem}`);
console.log(problems.length ? `\n${problems.length} problem(s).` : `✓ 20 states at 2 widths, ${pairs} colour pairs: all in order.${pictures ? ' Pictures in docs/screens/form-states/.' : ''}`);
process.exit(problems.length ? 1 : 0);
