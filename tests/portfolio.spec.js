import { test, expect } from '@playwright/test';

async function noHorizontalOverflow(page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
}

async function assertNavigationFits(page) {
  const nav = page.getByRole('navigation', { name: 'Portfolio navigation' });
  await expect(nav).toBeVisible();
  const bounds = await nav.boundingBox();
  expect(bounds.x).toBeGreaterThanOrEqual(-1);
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(page.viewportSize().width + 1);
}

// Observe real triangle draw calls rather than inferring geometry from page names.
// Runs only in Playwright; no production debugging hooks or extra bundles.
async function observePrismDraws(page) {
  await page.addInitScript(() => {
    window.__prismDrawCounts = new Set();
    for (const Context of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) {
      if (!Context) continue;
      for (const [method, countIndex] of [['drawArrays', 2], ['drawElements', 1]]) {
        const original = Context.prototype[method];
        Context.prototype[method] = function (...args) {
          if (args[0] === this.TRIANGLES) window.__prismDrawCounts.add(args[countIndex]);
          return original.apply(this, args);
        };
      }
    }
  });
}

async function assertPrismGeometry(page, route) {
  // Three.js non-indexed polyhedra: octahedron = 8 triangles, icosahedron = 20.
  // Torus knot = tubular × radial × 2; accept the adaptive GPU tiers.
  const expected = {
    works: [24],
    projects: [60],
    interests: [64 * 16 * 6, 96 * 24 * 6, 128 * 32 * 6],
  }[route];
  await expect.poll(() => page.evaluate(counts => counts.some(count => window.__prismDrawCounts.has(count)), expected), {
    timeout: 20000,
    message: 'Original ' + route + ' geometry must actually be drawn by WebGL',
  }).toBe(true);
}

// Verify intermediate frames, not just the final URL or scroll position.
async function assertReversePlayback(page) {
  const scene = page.locator('.immersive-landing');
  await expect(scene).toBeVisible({ timeout: 30000 });
  await expect.poll(async () => Number(await scene.getAttribute('data-cinematic-progress')), { timeout: 15000 }).toBeGreaterThan(.85);
  await expect.poll(async () => {
    const p = Number(await scene.getAttribute('data-cinematic-progress'));
    return p > .12 && p < .85;
  }, { timeout: 25000, intervals: [100, 200, 300] }).toBe(true);
  await expect(page.locator('canvas')).toBeVisible();
  await expect(scene).toHaveAttribute('data-cinematic-progress', '0.000', { timeout: 25000 });
  await expect.poll(() => page.evaluate(() => scrollY), { timeout: 10000 }).toBeLessThan(10);
}

test('home introduction, actual WebGL and primary navigation', async ({ page }, testInfo) => {
  test.setTimeout(90000);
  const failures = [];
  page.on('pageerror', err => failures.push(err.message));
  const hdr = page.waitForResponse(r => r.url().endsWith('.hdr') && r.ok());
  await page.goto('/');
  if (testInfo.project.name === 'mobile') {
    await expect(page.getByRole('button', { name: 'Enter Experience' })).toHaveCount(0);
    await expect(page.getByRole('link', { name: /play full 3d experience/i })).toHaveCount(0);
    await expect(page.locator('.mobile-landing')).toHaveCount(0);
  } else {
    await page.getByRole('button', { name: 'Enter Experience' }).click();
  }
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Sumit', { timeout: 35000 });
  await hdr;
  await expect(page.locator('canvas')).toBeVisible();
  await expect(page.locator('.scene-fallback:not(canvas *)')).toHaveCount(0);
  await assertNavigationFits(page);
  await noHorizontalOverflow(page);
  await expect(page.getByRole('heading', { level: 1 }).locator('..')).toHaveCSS('opacity', '1');
  await page.screenshot({ path: testInfo.outputPath('home.png'), animations: 'disabled' });
  if (testInfo.project.name === 'desktop') {
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await expect(page).toHaveURL(/\/home\/info$/);
    await page.getByRole('button', { name: /return to/i }).click();
    await expect(page).toHaveURL(/\/$/);
    await assertReversePlayback(page);
  }
  await page.getByRole('navigation', { name: 'Portfolio navigation' }).getByRole('link', { name: 'Projects' }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(failures).toEqual([]);
});

for (const route of ['works', 'projects', 'interests']) {
  test(route + ': 3D loads, scroll-to-detail and reverse return', async ({ page }, testInfo) => {
    test.setTimeout(90000);
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    await observePrismDraws(page);
    const hdr = page.waitForResponse(r => r.url().endsWith('.hdr') && r.ok());
    await page.goto('/' + route);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await hdr;
    await expect(page.locator('canvas')).toBeVisible();
    await expect(page.locator('.scene-fallback:not(canvas *)')).toHaveCount(0);
    await assertPrismGeometry(page, route);
    await assertNavigationFits(page);
    await noHorizontalOverflow(page);
    await expect(page.getByRole('heading', { level: 1 }).locator('..')).toHaveCSS('opacity', '1');
    await page.screenshot({ path: testInfo.outputPath(route + '.png'), animations: 'disabled' });
    if (testInfo.project.name === 'mobile') {
      await page.setViewportSize({ width: 320, height: 640 });
      await noHorizontalOverflow(page);
      await assertNavigationFits(page);
      const slot = page.locator('.landing-prism-slot');
      await expect.poll(async () => (await slot.boundingBox()).height).toBeGreaterThan(100);
      await page.screenshot({ path: testInfo.outputPath(route + '-320.png'), animations: 'disabled' });
      await page.setViewportSize({ width: 390, height: 844 });
    }
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await expect(page).toHaveURL(new RegExp('/' + route + '/info$'));
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await noHorizontalOverflow(page);
    await page.evaluate(() => window.__prismDrawCounts.clear());
    await page.getByRole('button', { name: /return to/i }).click();
    await expect(page).toHaveURL(new RegExp('/' + route + '$'));
    await assertReversePlayback(page);
    await assertPrismGeometry(page, route);
    await page.waitForTimeout(650);
    await expect(page).toHaveURL(new RegExp('/' + route + '$'));
    expect(errors).toEqual([]);
  });
}

test('detail layout, CV and private document access', async ({ page }, testInfo) => {
  for (const route of ['home', 'works', 'projects', 'interests']) {
    await page.goto('/' + route + '/info');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await noHorizontalOverflow(page);
    const overlap = await page.locator('h2').evaluateAll(headings => headings.filter(h => h.previousElementSibling?.classList.contains('font-mono')).some(h => h.previousElementSibling.getBoundingClientRect().bottom > h.getBoundingClientRect().top + 1));
    expect(overlap).toBe(false);
    if (route === 'home') {
      await page.screenshot({ path: testInfo.outputPath('home-info.png'), animations: 'disabled' });
      await page.getByRole('button', { name: /view_cv/i }).click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await expect(page.getByRole('link', { name: 'Download PDF' })).toHaveAttribute('href', /\.pdf$/);
      await page.getByRole('button', { name: /close/i }).click();
      await expect(page.getByRole('dialog')).not.toBeVisible();
      await page.getByRole('button', { name: 'Request Marksheet' }).first().click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await expect(page.getByRole('link', { name: 'Request verification' })).toHaveAttribute('href', /^mailto:/);
      await page.getByRole('button', { name: /close/i }).click();
    }
    if (route === 'works') {
      await page.getByRole('button', { name: /request certificate/i }).first().click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.getByRole('button', { name: /close/i }).click();
    }
  }
});

test('contact validation, keyboard editing and mock delivery outcomes', async ({ page }, testInfo) => {
  let submitted = 0;
  let success = 'false';
  await page.route('https://formsubmit.co/ajax/**', async route => {
    submitted++;
    expect(route.request().postDataJSON().email).toBe('qa@example.com');
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success }) });
  });
  await page.goto('/contact');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await noHorizontalOverflow(page);
  await expect(page.getByRole('link', { name: 'GitHub' })).toBeVisible();
  const name = page.getByLabel('Your Name');
  await name.fill('Old');
  await name.press('ControlOrMeta+a');
  await name.press('Backspace');
  await expect(name).toHaveValue('');
  await page.getByRole('button', { name: 'Send Message' }).click();
  expect(submitted).toBe(0);
  await name.fill('QA Test');
  await page.getByLabel('Your Email').fill('qa@example.com');
  await page.getByLabel('Service or Project Type').fill('Portfolio testing');
  await page.getByLabel('Your message', { exact: true }).fill('Automated test; no email is sent.');
  await page.getByRole('button', { name: 'Send Message' }).click();
  await expect(page.getByRole('alert')).toContainText('Failed to send');
  success = 'true';
  await page.getByRole('button', { name: 'Send Message' }).click();
  await expect(page.getByRole('status')).toContainText('sent successfully');
  await expect(name).toHaveValue('');
  expect(submitted).toBe(2);
  await page.screenshot({ path: testInfo.outputPath('contact.png'), fullPage: true, animations: 'disabled' });
});

test('failed environment asset leaves a usable page', async ({ page }) => {
  await page.route('**/*.hdr', route => route.abort());
  await page.goto('/projects');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('.scene-fallback:not(canvas *)')).toBeVisible();
  await expect(page.locator('.scene-fallback:not(canvas *)')).toHaveAttribute('data-prism-shape', 'icosahedron');
  await page.getByRole('link', { name: /contact us/i }).click();
  await expect(page).toHaveURL(/\/contact$/);
});

test('compact widths keep navigation inside viewport', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/works');
  for (const width of [320, 360, 390, 430, 768]) {
    await page.setViewportSize({ width, height: 844 });
    await assertNavigationFits(page);
    await noHorizontalOverflow(page);
  }
  await page.goto('/not-a-route');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});


test('mobile landing starts full 3D directly and preserves touch navigation', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Mobile journey only');
  const response = await page.request.get('/');
  const html = await response.text();
  expect(html).not.toContain('Play full 3D experience');
  expect(html).not.toContain('data-mobile-section');
  const hdr = page.waitForResponse(r => r.url().endsWith('.hdr') && r.ok());
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Sumit');
  await hdr;
  await expect(page.locator('canvas')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Enter Experience' })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Exit 3D' })).toHaveCount(0);
  await expect(page.locator('.mobile-landing')).toHaveCount(0);
  for (const width of [320, 360, 390, 430, 768]) {
    await page.setViewportSize({ width, height: 844 });
    await assertNavigationFits(page);
    await noHorizontalOverflow(page);
    const targets = await page.getByRole('navigation', { name: 'Portfolio navigation' }).locator('a,button').evaluateAll(links => links.map(link => link.getBoundingClientRect().height));
    expect(targets.every(height => height >= 44)).toBe(true);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await expect(page).toHaveURL(/\/home\/info$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.getByRole('button', { name: /return to/i }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('canvas')).toBeVisible();
  await assertReversePlayback(page);
  await page.waitForTimeout(650);
  await expect(page).toHaveURL(/\/$/);
});

test('direct detail return waits for HDR and plays reverse without a gate', async ({ page }, testInfo) => {
  test.setTimeout(90000);
  const path = testInfo.project.name === 'mobile' ? '/interests' : '/';
  await page.goto(path === '/' ? '/home/info' : path + '/info');
  await expect(page.locator('[data-mobile-detail]')).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
  let release;
  const hold = new Promise(resolve => { release = resolve; });
  await page.route('**/*.hdr', async route => { await hold; await route.continue(); });
  const hdr = page.waitForResponse(r => r.url().endsWith('.hdr') && r.ok());
  try {
    await page.locator('.detail-return').click();
    await expect(page).toHaveURL(new RegExp(path + '$'));
    await expect(page.locator('canvas')).toBeVisible();
    await expect(page.locator('.immersive-landing')).toHaveAttribute('data-cinematic-progress', '1.000');
    await page.waitForTimeout(1200);
    await expect(page.locator('.immersive-landing')).toHaveAttribute('data-cinematic-progress', '1.000');
  } finally {
    release();
  }
  await hdr;
  await assertReversePlayback(page);
  await expect(page.getByRole('button', { name: 'Enter Experience' })).toHaveCount(0);
  await expect(page.getByRole('link', { name: /play full 3d experience|exit 3d/i })).toHaveCount(0);
  await expect(page.locator('.mobile-landing')).toHaveCount(0);
});

test('reduced motion returns without the reverse animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/works/info');
  await page.locator('.detail-return').click();
  await expect(page).toHaveURL(/\/works$/);
  await expect(page.locator('.immersive-landing')).toHaveAttribute('data-cinematic-progress', '0.000');
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(10);
});

test('direct detail pages are prerendered, light, and retain their interactive controls', async ({ page }, testInfo) => {
  const requests = [];
  page.on('request', req => requests.push(req.url()));
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const route of ['/home/info', '/works/info', '/projects/info', '/interests/info', '/contact']) {
    requests.length = 0;
    await page.goto(route);
    await expect(page.locator('[data-mobile-detail]')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await noHorizontalOverflow(page);
    await page.evaluate(() => document.fonts.ready);
    expect(requests.some(url => /\/assets\/(?:main-|useLandingScroll-|usePrismPlacement-|gsap-|proxy-|LenisContext-)[^/]+\.js(?:$|\?)|\.hdr(?:$|\?)/.test(url))).toBe(false);
    if (route === '/interests/info') {
      const gallery = page.locator('[data-gallery-images]').first();
      await gallery.scrollIntoViewIfNeeded();
      const image = gallery.locator('img');
      const source = await image.getAttribute('src');
      await gallery.getByRole('button', { name: /Next image:/ }).click();
      await expect(image).not.toHaveAttribute('src', source);
      await expect.poll(() => image.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
    }
    await page.screenshot({ path: testInfo.outputPath(route.replaceAll('/', '-') + '.png'), animations: 'disabled' });
  }
  expect(errors).toEqual([]);
});
