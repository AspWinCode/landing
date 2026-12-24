"""Regression: the student document cannot be served by the site."""
from playwright.sync_api import sync_playwright, expect
from urllib.parse import urlencode
import os

base = "http://127.0.0.1:4179"
asset = "/images/license.png"

with sync_playwright() as p:
    browser = p.chromium.launch(**({"executable_path": os.environ["LANDING_TEST_CHROME"]} if os.getenv("LANDING_TEST_CHROME") else {}))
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
        expect(trust.get_by_text("№ Л035-01220-38/01046753", exact=True)).to_be_visible()
        expect(trust.get_by_text("ИП Тирских Кирилл Сергеевич", exact=False)).to_be_visible()
        expect(trust.get_by_role("link", name="Проверить в реестре Рособрнадзора", exact=False)).to_have_attribute("href", "https://islod.obrnadzor.gov.ru/rlic/details/248be10f-bccc-4089-46da-90db986ac6f7/")
        expect(trust.get_by_role("link", name="Открыть копию выписки", exact=False)).to_have_attribute("href", "/documents/license-extract-public.pdf")
        expect(trust.get_by_text("Актуальный статус проверяйте в реестре", exact=False)).to_be_visible()
        dimensions = trust.evaluate("(el) => ({scroll: el.scrollWidth, client: el.clientWidth})")
        assert dimensions["scroll"] <= dimensions["client"] + 1, (width, dimensions)
        print(f"{width}px: trust section intact, obsolete document absent")

    document = context.request.get(base + "/documents/license-extract-public.pdf")
    assert document.status == 200 and document.headers["content-type"].startswith("application/pdf")
    assert document.body().startswith(b"%PDF-")
    assert context.request.get(base + asset).status == 404
    for width in (640, 750, 828, 1080, 1200, 1920):
        url = base + "/_next/image?" + urlencode({"url": asset, "w": width, "q": 75})
        response = context.request.get(url, headers={"Accept": "image/webp"})
        assert response.status in (400, 404, 410), (width, response.status)
    print("Old direct and optimized asset URLs inaccessible")
    browser.close()
