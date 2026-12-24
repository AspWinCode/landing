"""Regression: the student document cannot be served by the site."""
from playwright.sync_api import sync_playwright, expect
from urllib.parse import urlencode

base = "http://127.0.0.1:4179"
asset = "/images/license.png"

with sync_playwright() as p:
    browser = p.chromium.launch()
    context = browser.new_context()
    context.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base + "/") else route.abort())
    page = context.new_page()
    for width in (320, 768, 1366):
        page.set_viewport_size({"width": width, "height": 900})
        response = page.goto(base + "/", wait_until="domcontentloaded")
        assert response.status == 200
        trust = page.locator("section").filter(has=page.get_by_role("heading", name="Надёжность и удобство"))
        expect(trust).to_have_count(1)
        expect(trust.get_by_role("heading", name="Образовательная лицензия")).to_be_visible()
        expect(trust.get_by_role("heading", name="Материнский капитал")).to_be_visible()
        assert "license.png" not in trust.inner_html()
        expect(trust.get_by_text("Наш сертификат", exact=True)).to_have_count(0)
        dimensions = trust.evaluate("(el) => ({scroll: el.scrollWidth, client: el.clientWidth})")
        assert dimensions["scroll"] <= dimensions["client"] + 1, (width, dimensions)
        print(f"{width}px: trust section intact, obsolete document absent")

    assert context.request.get(base + asset).status == 404
    for width in (640, 750, 828, 1080, 1200, 1920):
        url = base + "/_next/image?" + urlencode({"url": asset, "w": width, "q": 75})
        response = context.request.get(url, headers={"Accept": "image/webp"})
        assert response.status in (400, 404, 410), (width, response.status)
    print("Old direct and optimized asset URLs inaccessible")
    browser.close()
