// take-screenshots.mjs
import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';

const outDir = path.resolve('public/screenshots');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function capture() {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader'],
  });

  const viewports = [
    { name: 'mobile-390', width: 390, height: 844 },
    { name: 'tablet-768', width: 768, height: 1024 },
    { name: 'desktop-1440', width: 1440, height: 900 },
  ];

  const allErrors = [];

  for (const vp of viewports) {
    const page = await browser.newPage({
      viewport: { width: vp.width, height: vp.height },
    });

    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        pageErrors.push(`console.error: ${msg.text()}`);
      }
    });

    await page.goto('http://localhost:3005', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1600);

    // Capture above-the-fold hero + marquee hint
    await page.screenshot({
      path: path.join(outDir, `phase2-${vp.name}-top.png`),
      fullPage: false,
    });

    // Smoothly scroll down so all ScrollTrigger reveals trigger cleanly
    const totalH = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y <= totalH; y += 650) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(180);
    }
    await page.waitForTimeout(450);

    // Scroll back to 0 and check overflow
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);

    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      scrollHeight: document.body.scrollHeight,
    }));

    console.log(`${vp.name}:`, JSON.stringify({ ...metrics, errors: pageErrors.length }));

    if (pageErrors.length > 0) {
      allErrors.push({ viewport: vp.name, errors: pageErrors });
    }

    // Full-page capture
    await page.screenshot({
      path: path.join(outDir, `phase2-${vp.name}-full.png`),
      fullPage: true,
    });

    // Also capture targeted desktop section views (Categories, Projects, CTA)
    if (vp.name === 'desktop-1440') {
      await page.locator('#categories-editorial-heading').scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(outDir, 'phase2-desktop-categories.png') });

      await page.locator('#featured-projects-heading').scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(outDir, 'phase2-desktop-projects.png') });

      await page.locator('#cta-build-heading').scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(outDir, 'phase2-desktop-cta.png') });
    }

    await page.close();
  }

  await browser.close();

  if (allErrors.length > 0) {
    console.error('Console/Page errors found:', JSON.stringify(allErrors, null, 2));
  } else {
    console.log('Zero console errors across all Phase 2 viewports!');
  }
}

capture().catch((err) => {
  console.error('Error capturing screenshots:', err);
  process.exit(1);
});
