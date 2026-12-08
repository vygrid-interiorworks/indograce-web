// verify-all.mjs
import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';

const outDir = path.resolve('public/screenshots');
fs.mkdirSync(outDir, { recursive: true });

async function run() {
  const baseUrl = 'http://localhost:3005';

  // 1. Check 301 Redirects
  const redirectChecks = [
    ['/categories', '/services'],
    ['/categories/commercial-buildings', '/services/commercial-buildings'],
    ['/product-categories/warehouses', '/services/industrial-buildings'],
    ['/product-categories/commercial', '/services/commercial-buildings'],
    ['/products/kollam-auditorium', '/projects/kollam-auditorium'],
    ['/services/roofing', '/services/residential-roofing'],
  ];

  for (const [fromPath, expectedTo] of redirectChecks) {
    const res = await fetch(`${baseUrl}${fromPath}`, { redirect: 'manual' });
    const loc = res.headers.get('location');
    console.log(`REDIRECT ${fromPath} -> status=${res.status}, location=${loc}`);
    if (res.status !== 308 && res.status !== 301) {
      throw new Error(`Expected permanent redirect for ${fromPath}, got ${res.status}`);
    }
    if (!loc?.endsWith(expectedTo)) {
      throw new Error(`Expected redirect to ${expectedTo}, got ${loc}`);
    }
  }

  // 2. Check all pages + viewports in Chromium
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader'],
  });

  const consoleErrors = [];

  // Test 6 breakpoints on Homepage
  const viewports = [
    { name: '390x844', width: 390, height: 844 },
    { name: '768x1024', width: 768, height: 1024 },
    { name: '1024x768', width: 1024, height: 768 },
    { name: '1280x720', width: 1280, height: 720 },
    { name: '1440x900', width: 1440, height: 900 },
    { name: '1920x1080', width: 1920, height: 1080 },
  ];

  for (const vp of viewports) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    page.on('pageerror', (err) => consoleErrors.push(`${vp.name}: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`${vp.name}: ${msg.text()}`);
    });

    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1400);

    if (vp.name === '390x844') {
      await page.screenshot({ path: path.join(outDir, 'final-home-390.png') });
    }
    if (vp.name === '1440x900') {
      await page.screenshot({ path: path.join(outDir, 'final-home-1440.png') });
    }

    // Scroll down so all links/sections render & prefetch
    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y <= h; y += 900) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(150);
    }

    if (vp.name === '1440x900') {
      await page.locator('#categories-editorial-heading').scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollBy(0, 320));
      await page.waitForTimeout(350);
      await page.screenshot({ path: path.join(outDir, 'final-home-categories-1440.png') });

      await page.evaluate((pos) => window.scrollTo(0, pos), Math.max(0, h - 1350));
      await page.waitForTimeout(350);
      await page.screenshot({ path: path.join(outDir, 'final-home-cta-1440.png') });
    }

    await page.evaluate(() => window.scrollTo(0, 0));

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    }));

    console.log(`VIEWPORT ${vp.name}:`, JSON.stringify(overflow));
    if (overflow.hasOverflow) {
      throw new Error(`Horizontal overflow detected at ${vp.name}`);
    }

    await page.close();
  }

  // 3. Test inner pages & capture screenshots at 1440x900
  const innerRoutes = [
    ['/services', 'final-services.png'],
    ['/services/commercial-buildings', 'final-service-detail.png'],
    ['/projects', 'final-projects.png'],
    ['/projects/kollam-auditorium', 'final-project-detail.png'],
    ['/blog/peb-vs-rcc-construction-kerala', 'final-blog.png'],
    ['/about', 'final-about.png'],
    ['/faq', 'final-faq.png'],
    ['/contact', 'final-contact.png'],
  ];

  const desktopPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  desktopPage.on('pageerror', (err) => consoleErrors.push(`inner: ${err.message}`));
  desktopPage.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(`inner: ${msg.text()}`);
  });

  for (const [route, shotName] of innerRoutes) {
    const res = await desktopPage.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
    if (!res || res.status() >= 400) {
      throw new Error(`Route ${route} returned status ${res?.status()}`);
    }
    await desktopPage.waitForTimeout(450);
    await desktopPage.screenshot({ path: path.join(outDir, shotName) });
    if (route === '/projects') {
      await desktopPage.evaluate(() => window.scrollTo(0, 620));
      await desktopPage.waitForTimeout(300);
      await desktopPage.screenshot({ path: path.join(outDir, 'final-projects-grid.png') });
    }
    console.log(`ROUTE ${route} -> status=${res.status()}, saved ${shotName}`);
  }

  // 4. Test Quote Form validation + submission + WhatsApp link on /contact
  await desktopPage.goto(`${baseUrl}/contact`, { waitUntil: 'networkidle' });
  await desktopPage.fill('#quote-name', 'Arun Kumar');
  await desktopPage.fill('#quote-phone', '+91 97447 18000');
  await desktopPage.selectOption('#quote-category', 'industrial-buildings');
  await desktopPage.fill('#quote-location', 'Trivandrum');
  await desktopPage.fill('#quote-size', '12,000 sq ft');
  await desktopPage.click('form button[type="submit"]');
  await desktopPage.waitForSelector('text=Continue on WhatsApp', { timeout: 8000 });
  const waHref = await desktopPage.getAttribute('a:has-text("Continue on WhatsApp")', 'href');
  console.log('QUOTE FORM SUCCESS -> WhatsApp href:', waHref);
  if (!waHref?.includes('Arun%20Kumar') || !waHref?.includes('Trivandrum')) {
    throw new Error('WhatsApp deeplink did not contain prefilled form details');
  }

  // 5. Test prefers-reduced-motion: reduce
  const rmContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  const rmPage = await rmContext.newPage();
  await rmPage.goto(baseUrl, { waitUntil: 'networkidle' });
  await rmPage.waitForTimeout(400);
  const h1Opacity = await rmPage.evaluate(() => getComputedStyle(document.querySelector('h1')).opacity);
  console.log('REDUCED MOTION H1 opacity:', h1Opacity);
  if (h1Opacity !== '1') {
    throw new Error(`Expected H1 opacity 1 in reduced motion, got ${h1Opacity}`);
  }
  await rmContext.close();

  await browser.close();

  if (consoleErrors.length > 0) {
    throw new Error(`Console errors detected:\n${consoleErrors.join('\n')}`);
  }
  console.log('ALL END-TO-END CHECKS PASSED WITH ZERO CONSOLE ERRORS!');
}

run().catch((err) => {
  console.error('VERIFICATION FAILED:', err);
  process.exit(1);
});

