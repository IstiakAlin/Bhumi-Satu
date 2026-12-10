import asyncio
from playwright.async_api import async_playwright

BASE = "http://localhost:3000"
PAGES = ["index", "map", "land", "buy-sell", "plots", "companies", "contact"]

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        ctx = await browser.new_context(viewport={"width": 1440, "height": 900})
        page = await ctx.new_page()
        for pg in PAGES:
            await page.goto(f"{BASE}/{pg}.html", wait_until="networkidle")
            # scroll through the page slowly to trigger reveal animations
            h = await page.evaluate("document.body.scrollHeight")
            y = 0
            while y < h:
                await page.evaluate(f"window.scrollTo(0, {y})")
                await page.wait_for_timeout(220)
                y += 700
            await page.evaluate("window.scrollTo(0, 0)")
            await page.wait_for_timeout(500)
            await page.screenshot(path=f"shots/qa-{pg}.png", full_page=True)
            print("captured", pg)
        await browser.close()

asyncio.run(main())
