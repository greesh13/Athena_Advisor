// Captures interface screenshots into docs/screenshots/ using Playwright.
// Requires the dev server running (npm run dev) on http://localhost:5174.
// Run: node scripts/capture-screenshots.mjs
import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

const BASE = process.env.BASE_URL || 'http://localhost:5174';
const OUT = 'docs/screenshots';
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
page.setDefaultTimeout(15000);

async function scrollMain(y) {
  await page.evaluate((yy) => {
    const el = document.querySelector('main')?.querySelector('.overflow-y-auto') || document.querySelector('main');
    if (el) el.scrollTo(0, yy);
  }, y);
  await page.waitForTimeout(400);
}

async function clickByText(selector, text) {
  await page.evaluate(({ selector, text }) => {
    const el = [...document.querySelectorAll(selector)].find((e) => e.textContent.trim().includes(text));
    if (!el) throw new Error('not found: ' + text);
    el.click();
  }, { selector, text });
}

try {
  // 1. Home — advisor grid
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/01-home.png` });
  console.log('captured 01-home');

  // 2. Advisor hub (Liquidity) — hero, KPIs, quarterly trend
  await page.setViewportSize({ width: 1440, height: 1320 });
  await page.goto(`${BASE}/advisor/liquidity`, { waitUntil: 'load' });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/02-advisor-hub.png` });
  console.log('captured 02-advisor-hub');
  await page.setViewportSize({ width: 1440, height: 1000 });

  // 3. Ask-the-Advisor chat — Q4 quarterly answer
  await page.goto(`${BASE}/advisor/aml-kyc`, { waitUntil: 'load' });
  await page.waitForTimeout(600);
  await page.fill('input[placeholder^="Ask AML"]', 'give me Q4 results');
  await page.click('form button[type="submit"]');
  await page.waitForTimeout(1300);
  await scrollMain(99999);
  await page.screenshot({ path: `${OUT}/03-quarterly-q4-chat.png` });
  console.log('captured 03-quarterly-q4-chat');

  // 4 + 5. Denial modal + populated audit trail (one session preserves state)
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForTimeout(600);
  await clickByText('main button', 'Portfolio Analytics');          // NAVIGATE allow
  await page.waitForTimeout(600);
  await page.fill('input[placeholder^="Ask Portfolio"]', 'Show me all key metrics'); // QUERY allow
  await page.click('form button[type="submit"]');
  await page.waitForTimeout(900);
  await clickByText('a', 'Advisors');                                // back home
  await page.waitForTimeout(400);
  await page.click('button[aria-haspopup="listbox"]');              // open entitlement menu
  await page.waitForTimeout(200);
  await clickByText('ul[role="listbox"] button', 'Junior');         // step down to Junior
  await page.waitForTimeout(300);
  await clickByText('main button', 'AML / KYC');                    // DENY + modal
  await page.waitForSelector('[role="dialog"]');
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/04-entitlement-denial.png` });
  console.log('captured 04-entitlement-denial');

  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  await clickByText('a', 'Audit');                                  // populated audit trail
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/05-audit-trail.png` });
  console.log('captured 05-audit-trail');

  console.log('All screenshots written to', OUT);
} catch (err) {
  console.error('Capture failed:', err.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
