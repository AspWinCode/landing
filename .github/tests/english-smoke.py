"""Browser acceptance for the English public site; all mutations intercepted."""
import json
import os
import re
import xml.etree.ElementTree as ET
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

BASE = os.getenv("LANDING_TEST_URL", "http://127.0.0.1:4179").rstrip("/")
assert urlparse(BASE).hostname in {"127.0.0.1", "localhost"}
PUBLIC = "https://tirskix-academy.com"
PAIRS = [
    ("/", "/en"), ("/programmirovanie-dlya-detej", "/en/courses"),
    ("/game-studio", "/en/beginner"), ("/programmist", "/en/programmer"),
    ("/ekspert", "/en/advanced"), ("/napravleniya-razrabotki", "/en/development"),
    ("/frontend-razrabotka", "/en/frontend"), ("/backend-razrabotka", "/en/backend"),
    ("/individualnye-zanyatiya", "/en/individual"), ("/besplatnyj-probnyj-urok", "/en/trial"),
    ("/o-nas", "/en/about"), ("/dostizheniya-uchenikov", "/en/results"),
    ("/faq", "/en/faq"), ("/kontakty", "/en/contact"),
]
POSTS = []
COMMENT = "US, America/Los_Angeles, 17:00, Grade 5, English; +1 202 555 0123; or +81 3 1234 5678."

def goto_ready(page, url):
    response=page.goto(url, wait_until="domcontentloaded")
    # Waiting for the actual client theme is more reliable than networkidle:
    # Next Link prefetch can continue as desktop navigation comes into view.
    expect(page.locator("html")).to_have_attribute("data-theme",re.compile("light|dark"),timeout=15000)
    page.evaluate("document.fonts.ready")
    return response

def check_metadata(page, ru, en, locale):
    here = en if locale == "en" else ru
    result = page.goto(BASE + here, wait_until="domcontentloaded")
    assert result.status == 200, here
    expect(page.locator("html")).to_have_attribute("lang", locale)
    expect(page.locator("main h1")).to_have_count(1)
    expect(page.locator('link[rel="canonical"]')).to_have_count(1)
    expect(page.locator('link[rel="canonical"]')).to_have_attribute("href", re.compile("^"+re.escape(PUBLIC)+"/?$") if here=="/" else PUBLIC + here)
    for code, path in [("en", en), ("ru", ru), ("x-default", ru)]:
        expect(page.locator(f'link[rel=alternate][hreflang="{code}"]')).to_have_count(1)
        expect(page.locator(f'link[rel=alternate][hreflang="{code}"]')).to_have_attribute("href", re.compile("^"+re.escape(PUBLIC)+"/?$") if path=="/" else PUBLIC + path)
    if locale == "en":
        expect(page.locator('meta[property="og:image"]').first).to_have_attribute("content", re.compile("^"+re.escape(PUBLIC+"/en/opengraph-image")))
    else:
        expect(page.locator('meta[property="og:image"]').first).to_have_attribute("content", re.compile(r"^https://(?!localhost)"))
    if locale == "en":
        expect(page.locator('meta[property="og:locale"]')).to_have_attribute("content","en_US")
        expect(page.locator('meta[name=description]')).to_have_count(1)
        expect(page.locator("main")).not_to_contain_text("Бесплатный пробный урок")
    switch = page.get_by_role("link", name="Русская версия" if locale == "en" else "English version")
    expect(switch).to_have_attribute("href", ru if locale == "en" else en)

with sync_playwright() as p:
    browser = p.chromium.launch(**({"executable_path": os.environ["LANDING_TEST_CHROME"]} if os.getenv("LANDING_TEST_CHROME") else {}))
    context = browser.new_context()
    response_mode = ["success"]
    def route_handler(route):
        req = route.request
        if req.url == BASE + "/api/leads" and req.method == "POST":
            POSTS.append(req.post_data_json)
            if response_mode[0] == "error":
                route.fulfill(status=502, content_type="application/json", body=json.dumps({"error": "RU server error fixture"}))
            else:
                route.fulfill(status=200, content_type="application/json", body=json.dumps({"ok": True}))
        elif req.method in {"GET", "HEAD"} and req.url.startswith(BASE + "/"):
            route.continue_()
        else:
            route.abort()
    context.route("**/*",route_handler)
    page = context.new_page()
    for ru,en in PAIRS:
        check_metadata(page,ru,en,"en")
        check_metadata(page,ru,en,"ru")
    print("All 14 EN/RU pairs: server language, self canonical, reciprocal hreflang, switch links", flush=True)
    en_accept = context.request.get(BASE+"/", headers={"Accept-Language":"en-US,en;q=0.9"})
    ru_accept = context.request.get(BASE+"/en", headers={"Accept-Language":"ru-RU,ru;q=0.9"})
    assert en_accept.status == 200 and '<html lang="ru"' in en_accept.text()
    assert ru_accept.status == 200 and '<html lang="en"' in ru_accept.text()
    assert context.request.get(BASE+"/en-manifest.webmanifest").json()["lang"]=="en"

    # Every linked English page remains in English, with only explicit
    # Russian-language resources or the language switch leaving this locale.
    for width in [320, 390, 768, 1024, 1280, 1366]:
        page.set_viewport_size({"width":width,"height":900})
        for path in ["/en","/en/courses","/en/beginner","/en/trial","/en/contact","/en/about"]:
            resp=goto_ready(page,BASE+path)
            assert resp.status==200,path
            page.evaluate("document.fonts.ready")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), f"{path} overflow {width}"
            if path == "/en/trial" and width <= 390:
                assert page.locator("#trial-form").evaluate("(e) => e.getBoundingClientRect().top + scrollY") < 750, "mobile trial form too far down the page"
            assert page.locator("header a:visible, header button:visible, main article, main form input:not([name=_hp]), main form select, main form textarea, main button").evaluate_all("""elements => elements.every(e => {
              const r=e.getBoundingClientRect();return r.width <= 1 || (r.left>=-1 && r.right<=innerWidth+1);
            })"""),f"{path} clipped field/link/card at {width}"
            assert page.locator("main article").evaluate_all("""cards => {
              const rs=cards.map(c=>c.getBoundingClientRect());
              return rs.every((r,i)=>rs.slice(i+1).every(s=>Math.min(r.right,s.right)<=Math.max(r.left,s.left)+1||Math.min(r.bottom,s.bottom)<=Math.max(r.top,s.top)+1))
            }"""),f"{path} overlapping cards {width}"
            if os.getenv("LANDING_TEST_SCREENSHOTS") and path in ("/en","/en/trial"):
                page.screenshot(path=os.path.join(os.environ["LANDING_TEST_SCREENSHOTS"],f"en-{width}-{'home' if path=='/en' else 'trial'}.png"),full_page=True)
        # Adding a language switch must not cause the existing Russian header
        # to wrap over its controls or push them outside of the viewport.
        goto_ready(page,BASE+"/")
        assert page.locator("header a:visible, header button:visible").evaluate_all("""elements => elements.every(e => {const r=e.getBoundingClientRect();return r.left>=-1 && r.right<=innerWidth+1})"""),f"RU header clipped at {width}"
        print(f"{width}px: 6 representative EN pages and Russian header fit",flush=True)

    page.set_viewport_size({"width":320,"height":900})
    goto_ready(page,BASE+"/en")
    # Theme toggle and keyboard focus should work on mobile, too.
    theme = page.locator("html").get_attribute("data-theme")
    page.get_by_role("button",name="Use dark theme" if theme=="light" else "Use light theme").click()
    expect(page.locator("html")).to_have_attribute("data-theme", "dark" if theme=="light" else "light")
    page.get_by_role("button",name="Use light theme" if theme=="light" else "Use dark theme").click()
    page.get_by_role("button",name="Open menu").click()
    expect(page.get_by_role("navigation",name="Mobile navigation")).to_be_visible()
    page.get_by_role("navigation",name="Mobile navigation").get_by_role("link",name="Courses",exact=True).click()
    expect(page).to_have_url(BASE+"/en/courses")
    expect(page.get_by_role("navigation",name="Mobile navigation")).to_have_count(0)
    page.get_by_role("link",name="Русская версия").click()
    expect(page).to_have_url(BASE+"/programmirovanie-dlya-detej")
    expect(page.locator("html")).to_have_attribute("lang","ru")
    page.get_by_role("link",name="English version").click()
    expect(page).to_have_url(BASE+"/en/courses")
    expect(page.locator("html")).to_have_attribute("lang","en")
    goto_ready(page,BASE+"/en/trial")
    expect(page.get_by_role("dialog")).to_have_count(0)
    form=page.locator("#trial-form form")
    checkbox=form.get_by_role("checkbox")
    expect(checkbox).not_to_be_checked()
    with page.expect_popup() as popup:
        form.get_by_role("link",name="privacy information").click()
    privacy=popup.value
    expect(privacy).to_have_url(BASE+"/en/privacy")
    expect(privacy.locator("html")).to_have_attribute("lang","en")
    privacy.close()
    expect(checkbox).not_to_be_checked()
    submit=form.get_by_role("button",name="Request a free lesson")
    submit.click()
    expect(form).to_contain_text("Enter your name")
    expect(form).to_contain_text("Enter a valid email address")
    expect(form).to_contain_text("Please consent")
    assert not POSTS

    form.get_by_label("Parent or guardian name").fill("Test Parent")
    form.get_by_label("Parent or guardian email").fill("+81 3 1234 5678")
    form.get_by_label("Which course are you interested in?").select_option("frontend")
    form.get_by_label("Country, time zone and comments (optional)").fill(COMMENT)
    checkbox.focus()
    page.keyboard.press("Space")
    expect(checkbox).to_be_checked()
    submit.click()
    expect(form).to_contain_text("Enter a valid email address")
    assert not POSTS
    form.get_by_label("Parent or guardian email").fill("parent@example.com")
    response_mode[0]="error"
    submit.click()
    expect(form).to_contain_text("We could not submit your request")
    assert len(POSTS)==1
    response_mode[0]="success"
    submit.click()
    expect(page.locator("#trial-form")).to_contain_text("Request received!")
    assert len(POSTS)==2
    assert POSTS[-1]["name"]=="Test Parent"
    assert POSTS[-1]["contact"]=="parent@example.com"
    assert POSTS[-1]["track"]=="frontend"
    assert "англоязычная версия" in POSTS[-1]["message"]
    assert POSTS[-1]["message"].endswith(COMMENT)
    assert POSTS[-1]["_hp"]==""
    print("Form: required fields, consent, international phone retained, English API error and success; both POSTs mocked.",flush=True)
    sm=ET.fromstring(context.request.get(BASE+"/sitemap.xml").text())
    rows={r.find("{*}loc").text:r for r in sm.findall("{*}url")}
    for ru,en in PAIRS:
        for path in (ru,en):
            assert PUBLIC+path in rows
            alts={e.attrib["hreflang"]:e.attrib["href"] for e in rows[PUBLIC+path].findall("{*}link")}
            assert alts.get("ru")==PUBLIC+ru and alts.get("en")==PUBLIC+en, path
    assert PUBLIC+"/en/privacy" not in rows
    print("Sitemap: all paired locale URLs and hreflang; English privacy excluded.",flush=True)
    browser.close()
