import asyncio, json
from playwright.async_api import async_playwright

BASE = "http://localhost:3000"
PAGES = ["index.html", "map.html", "land.html", "buy-sell.html", "plots.html", "companies.html", "contact.html"]

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        ctx = await browser.new_context(viewport={"width": 1440, "height": 900})
        page = await ctx.new_page()
        errors = []
        page.on("console", lambda m: errors.append(f"{page.url} :: {m.text}") if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(f"{page.url} :: PAGEERROR {e}"))

        report = {}

        # --- 1. Console errors on every page (with scroll to trigger reveals) ---
        for pg in PAGES:
            await page.goto(f"{BASE}/{pg}", wait_until="networkidle")
            await page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
            await page.wait_for_timeout(600)
            await page.evaluate("window.scrollTo(0, 0)")
            await page.wait_for_timeout(300)
        report["console_errors"] = errors

        # --- 2. Map page: plot board + click interaction ---
        await page.goto(f"{BASE}/map.html", wait_until="networkidle")
        await page.wait_for_timeout(800)
        cells = await page.locator(".rs-cell").count()
        report["map_rs_cells"] = cells
        await page.locator(".rs-cell").first.click()
        await page.wait_for_timeout(500)
        detail = await page.locator(".detail-panel").count()
        detail_text = await page.locator(".detail-panel h4").first.inner_text() if detail else "NONE"
        report["map_detail_after_click"] = detail_text
        rows = await page.locator("#cityLandTable tbody tr").count()
        report["map_table_rows"] = rows
        # switch city via dropdown
        await page.select_option("#citySelect", "chattogram")
        await page.wait_for_timeout(600)
        cells2 = await page.locator(".rs-cell").count()
        report["map_cells_chattogram"] = cells2
        # click city node on SVG
        await page.locator('.city-node[data-city="sylhet"]').click()
        await page.wait_for_timeout(600)
        sel = await page.locator("#citySelect").input_value()
        report["map_svg_city_click"] = sel
        await page.screenshot(path="shots/test-map-interact.png")

        # --- 3. Language toggle on home ---
        await page.goto(f"{BASE}/index.html", wait_until="networkidle")
        await page.wait_for_timeout(600)
        hero_bn = await page.locator("h1 span").first.inner_text()
        await page.click("#langToggle")
        await page.wait_for_timeout(600)
        hero_en = await page.locator("h1 span").first.inner_text()
        nav_en = await page.locator(".nav a").first.inner_text()
        report["lang_bn_hero"] = hero_bn
        report["lang_en_hero"] = hero_en
        report["lang_en_nav"] = nav_en
        await page.screenshot(path="shots/test-home-english.png")
        await page.click("#langToggle")
        await page.wait_for_timeout(400)
        hero_back = await page.locator("h1 span").first.inner_text()
        report["lang_back_bn_hero"] = hero_back

        # --- 4. Language toggle on map (dynamic content) ---
        await page.goto(f"{BASE}/map.html", wait_until="networkidle")
        await page.wait_for_timeout(700)
        await page.click("#langToggle")
        await page.wait_for_timeout(700)
        rs_label = await page.locator(".rs-label").first.text_content()
        board_h = await page.locator(".plot-board-head h3").text_content()
        report["map_en_rs_label"] = rs_label
        report["map_en_board_title"] = board_h
        await page.locator(".rs-cell").first.click()
        await page.wait_for_timeout(400)
        owner_label = await page.locator(".detail-item small").first.text_content()
        report["map_en_detail_label"] = owner_label
        await page.screenshot(path="shots/test-map-english.png")

        # --- 5. Land page filters ---
        await page.goto(f"{BASE}/land.html", wait_until="networkidle")
        await page.wait_for_timeout(600)
        total = await page.locator("#landGrid .land-card").count()
        await page.click('#landFilters .chip[data-filter="commercial"]')
        await page.wait_for_timeout(400)
        comm = await page.locator("#landGrid .land-card").count()
        report["land_filter_all_vs_commercial"] = [total, comm]
        table_rows = await page.locator("#landTableBody tr").count()
        report["land_table_rows"] = table_rows

        # --- 6. Buy/Sell cards + form ---
        await page.goto(f"{BASE}/buy-sell.html", wait_until="networkidle")
        await page.wait_for_timeout(700)
        sale = await page.locator("#saleGrid .land-card").count()
        notsale = await page.locator("#notsaleGrid .land-card").count()
        report["trade_sale_cards"] = sale
        report["trade_notsale_cards"] = notsale
        await page.fill('#tradeForm input[type="text"]', "Test User")
        await page.fill('#tradeForm input[type="tel"]', "01711000000")
        await page.click('#tradeForm button[type="submit"]')
        await page.wait_for_timeout(500)
        success_visible = await page.locator("#tradeForm .form-success.show").count()
        report["trade_form_success"] = success_visible == 1

        # --- 7. Plots page (commercial only) ---
        await page.goto(f"{BASE}/plots.html", wait_until="networkidle")
        await page.wait_for_timeout(700)
        plot_cards = await page.locator("#plotsGrid .land-card").count()
        report["plots_commercial_cards"] = plot_cards

        # --- 8. Companies rankings tab switch ---
        await page.goto(f"{BASE}/companies.html", wait_until="networkidle")
        await page.wait_for_timeout(700)
        first_best = await page.locator("#companyGrid .company-card h3").first.inner_text()
        await page.click('.rank-tab[data-rank="affordable"]')
        await page.wait_for_timeout(500)
        first_aff = await page.locator("#companyGrid .company-card h3").first.inner_text()
        report["comp_rank_best_first"] = first_best
        report["comp_rank_affordable_first"] = first_aff
        report["comp_rank_switched"] = first_best != first_aff

        # --- 9. Contact form ---
        await page.goto(f"{BASE}/contact.html", wait_until="networkidle")
        await page.wait_for_timeout(600)
        await page.fill('.form-card input[type="text"]', "Test")
        await page.fill('.form-card input[type="tel"]', "01711000000")
        await page.fill('.form-card textarea', "Hello")
        await page.click('.form-card button[type="submit"]')
        await page.wait_for_timeout(500)
        report["contact_form_success"] = (await page.locator(".form-card .form-success.show").count()) == 1

        # --- 10. Counter animation on home ---
        await page.goto(f"{BASE}/index.html", wait_until="networkidle")
        await page.wait_for_timeout(2200)
        stat = await page.locator(".hero-stats b").first.inner_text()
        report["hero_counter_value"] = stat

        print(json.dumps(report, ensure_ascii=False, indent=1))
        await browser.close()

asyncio.run(main())
