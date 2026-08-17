const puppeteer = require('puppeteer');

const urls = [
    { url: 'https://real-xx28.vercel.app/', name: 'real-estate' },
    { url: 'https://aurora-real-estate-rouge.vercel.app/', name: 'aurora-real-estate' },
    { url: 'https://salon-wez9.vercel.app/', name: 'salon' },
    { url: 'https://health-care-lj42.vercel.app/', name: 'health-care' }
];

(async () => {
    const browser = await puppeteer.launch();
    for (const item of urls) {
        const page = await browser.newPage();
        await page.setViewport({ width: 1280, height: 800 });
        await page.goto(item.url, { waitUntil: 'networkidle2' });
        await page.screenshot({ path: `public/images/${item.name}.png` });
        console.log(`Saved screenshot for ${item.name}`);
        await page.close();
    }
    await browser.close();
})();
