const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 375, height: 812 }); // iPhone X
  await page.goto('http://localhost:8000');
  await page.waitForTimeout(2000); // Wait for animations

  // Scroll through to trigger IntersectionObserver
  await page.evaluate(async () => {
    const sections = document.querySelectorAll('section, header');
    for (const section of sections) {
      section.scrollIntoView();
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  });

  await page.screenshot({ path: 'verification/mobile_full.png', fullPage: true });

  const sections = ['hero', 'sobre', 'localizacao', 'contato'];
  for (const id of sections) {
    const el = await page.$('#' + id);
    if (el) await el.screenshot({ path: `verification/mobile_${id}.png` });
  }

  await browser.close();
})();
