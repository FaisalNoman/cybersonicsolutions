import { test, expect } from '@playwright/test';

test('Verify font and color theme', async ({ page }) => {
  await page.goto('http://localhost:62267');
  
  // Verify Font Family
  const bodyFont = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
  expect(bodyFont).toContain('Barlow Condensed');
  
  // Verify CSS Variables (Theme Colors)
  const colors = await page.evaluate(() => {
    const root = document.querySelector(':root');
    const style = getComputedStyle(root);
    return {
      primary: style.getPropertyValue('--mfn-primary').trim(),
      secondary: style.getPropertyValue('--mfn-secondary').trim(),
      bg: style.getPropertyValue('--mfn-bg').trim(),
      heading: style.getPropertyValue('--mfn-heading').trim(),
    };
  });
  
  expect(colors.primary.toLowerCase()).toBe('#00c1cf');
  expect(colors.secondary.toLowerCase()).toBe('#1d2b4f');
  expect(colors.bg.toLowerCase()).toBe('#f9fbfc');
  expect(colors.heading.toLowerCase()).toBe('#1d2b4f');

  // Verify elements use these colors
  const h1Color = await page.evaluate(() => {
    const h1 = document.querySelector('h1');
    return getComputedStyle(h1).color;
  });
  // #1d2b4f is rgb(29, 43, 79)
  expect(h1Color).toBe('rgb(29, 43, 79)');
});
