"""Isolated browser smoke test for the Russian-language international landing.

Every lead POST is intercepted and fulfilled in the browser. The script refuses
non-loopback URLs so no real lead or analytics event can reach production.
"""
import json
import os
from urllib.parse import urlparse
import xml.etree.ElementTree as ET

from playwright.sync_api import sync_playwright, expect

BASE = os.getenv("LANDING_TEST_URL", "http://127.0.0.1:4179").rstrip("/")
assert urlparse(BASE).hostname in {"127.0.0.1", "localhost"}, "test target must be local"
PATH = "/programmirovanie-na-russkom-za-rubezhom"
CANONICAL = "https://tirskix-academy.com" + PATH
COMMENT = "Тест: Сиэтл, America/Los_Angeles, суббота 17:00, класс 5; телефон +1 202 555 0123."
mock_posts = []

with sync_playwright() as playwright:
    browser_options = {}
    if os.getenv("LANDING_TEST_CHROME"):
        browser_options["executable_path"] = os.environ["LANDING_TEST_CHROME"]
    browser = playwright.chromium.launch(**browser_options)
    context = browser.new_context()

    def intercept(route):
        request = route.request
        if request.url == BASE + "/api/leads" and request.method == "POST":
            mock_posts.append(request.post_data_json)
            route.fulfill(status=200, content_type="application/json", body=json.dumps({"ok": True}))
        elif request.method in {"GET", "HEAD"} and request.url.startswith(BASE + "/"):
            route.continue_()
        else:
            route.abort()

    context.route("**/*", intercept)
    page = context.new_page()

    for width in [320, 768, 1366]:
        page.set_viewport_size({"width": width, "height": 900})
        response = page.goto(BASE + PATH, wait_until="networkidle")
        assert response.status == 200
        expect(page.locator("main h1")).to_have_count(1)
        expect(page.locator("main h1")).to_contain_text("за рубежом")
        expect(page.locator("link[rel=canonical]")).to_have_count(1)
        expect(page.locator("link[rel=canonical]")).to_have_attribute("href", CANONICAL)
        expect(page.locator('link[hreflang]')).to_have_count(0)
        expect(page.locator('meta[name=description]')).to_have_count(1)
        expect(page.locator("#tracks article")).to_have_count(4)
        expect(page.get_by_label("E-mail родителя")).to_have_count(1)
        expect(page.locator("#trial")).not_to_contain_text("в течение часа")
        page.evaluate("document.fonts.ready")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), f"horizontal overflow at {width}px"
        assert page.locator("#tracks article").evaluate_all("""cards => {
            const rs = cards.map(c => c.getBoundingClientRect());
            return rs.every((r,i) => rs.slice(i+1).every(s => Math.min(r.right,s.right) <= Math.max(r.left,s.left) + 1 || Math.min(r.bottom,s.bottom) <= Math.max(r.top,s.top) + 1));
        }"""), f"card overlap at {width}px"
        page.locator('main a[href="#trial"]').first.click()
        expect(page).to_have_url(BASE + PATH + "#trial")
        assert page.locator("#trial form input:not([name=_hp]), #trial form select, #trial form textarea").evaluate_all(
            """fields => fields.every(e => {
              const r=e.getBoundingClientRect();return r.width <= 1 || (r.left>=-1 && r.right<=innerWidth+1);
            })"""
        ), f"form overflow at {width}px"
        if os.getenv("LANDING_TEST_SCREENSHOTS"):
            page.locator("#trial form").screenshot(path=os.path.join(os.environ["LANDING_TEST_SCREENSHOTS"], f"abroad-form-{width}.png"))
        print(f"{width}px: responsive cards, form controls and CTA OK", flush=True)

    for href in ["/game-studio", "/programmist", "/ekspert", "/programmirovanie-dlya-detej", "/napravleniya-razrabotki",
                 "/podgotovka-k-oge-po-informatike", "/podgotovka-k-ege-po-informatike", "/dostizheniya-uchenikov", "/kontakty"]:
        assert context.request.get(BASE + href).status == 200, href

    sitemap = ET.fromstring(context.request.get(BASE + "/sitemap.xml").text())
    assert [element.text for element in sitemap.findall("{*}url/{*}loc")].count(CANONICAL) == 1
    page.goto(BASE + "/programmirovanie-dlya-detej", wait_until="networkidle")
    expect(page.locator(f'main a[href="{PATH}"]')).to_have_count(1)
    expect(page.locator(f'footer a[href="{PATH}"]')).to_have_count(1)

    # Reserved example contact; routed request never reaches the API.
    # An unsafe country code must not be submitted as the normalized CRM contact.
    page.goto(BASE + PATH, wait_until="networkidle")
    form = page.locator("#trial form")
    form.get_by_label("Имя родителя").fill("Тестовый родитель")
    form.get_by_label("E-mail родителя").fill("+81 3 1234 5678")
    checkbox = form.get_by_role("checkbox")
    expect(checkbox).not_to_be_checked()
    with page.expect_popup() as opened_policy:
        form.get_by_role("link", name="Политикой конфиденциальности").click()
    policy = opened_policy.value
    expect(policy).to_have_url(BASE + "/legal/privacy")
    policy.close()
    expect(checkbox).not_to_be_checked()
    form.locator('label:has(input[type="checkbox"]) > div.relative').click()
    expect(checkbox).to_be_checked()
    form.get_by_role("button", name="Записаться на пробный урок").click()
    expect(form).to_contain_text("Укажите e-mail")
    assert not mock_posts, "phone-only contact must not reach CRM"
    for contact in ["parent@example.com"]:
        page.set_viewport_size({"width": 320, "height": 900})
        page.goto(BASE + PATH, wait_until="networkidle")
        form = page.locator("#trial form")
        form.get_by_label("Имя родителя").fill("Тестовый родитель")
        form.get_by_label("E-mail родителя").fill(contact)
        form.get_by_label("Какой трек интересует?").select_option("programmist")
        form.get_by_label("Комментарий (необязательно)").fill(COMMENT)
        form.get_by_role("checkbox").focus()
        page.keyboard.press("Space")
        expect(form.get_by_role("checkbox")).to_be_checked()
        form.get_by_role("button", name="Записаться на пробный урок").click()
        expect(page.locator("#trial")).to_contain_text("Заявка отправлена!")
        expect(page.locator("#trial")).not_to_contain_text("в течение часа")
        payload = mock_posts[-1]
        assert payload["contact"] == contact
        assert payload["track"] == "programmist"
        assert payload["message"] == "Запрос: обучение на русском за рубежом\n" + COMMENT
        assert payload["_hp"] == ""
        print(f"intercepted {'email' if '@' in contact else 'international phone'} payload: contact and time-zone comment preserved", flush=True)

    page.goto(BASE + "/besplatnyj-probnyj-urok?track=roblox", wait_until="networkidle")
    ordinary = page.locator("#trial-form form")
    expect(ordinary.get_by_label("Телефон или e-mail")).to_have_count(1)
    expect(ordinary).to_contain_text("Ответим в течение часа")
    ordinary.get_by_label("Ваше имя").fill("Тестовый родитель")
    ordinary.get_by_label("Телефон или e-mail").fill("parent@example.com")
    ordinary.get_by_label("Комментарий (необязательно)").fill("Тест обычной формы")
    ordinary.get_by_role("checkbox").focus()
    page.keyboard.press("Space")
    expect(ordinary.get_by_role("checkbox")).to_be_checked()
    ordinary.get_by_role("button", name="Записаться на урок Roblox").click()
    expect(page.locator("#trial-form")).to_contain_text("Заявка отправлена!")
    assert mock_posts[-1]["track"] == "game-studio"
    assert mock_posts[-1]["message"] == "Направление: Roblox Studio\nТест обычной формы"
    assert len(mock_posts) == 2
    print("Default Roblox form unchanged; all 2 POST requests intercepted; no network submission", flush=True)
    browser.close()
