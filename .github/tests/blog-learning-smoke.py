import json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os
import re

base = os.environ.get("BLOG_TEST_BASE", "http://127.0.0.1:4182")
fixtures = json.loads(Path(__file__).with_name("blog-fixtures.json").read_text())
with sync_playwright() as p:
    browser = p.chromium.launch(**({"executable_path": os.environ['CHROMIUM_PATH'], "args": ["--no-sandbox"]} if 'CHROMIUM_PATH' in os.environ else {}))
    context = browser.new_context()
    context.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base + "/") else route.abort())
    page = context.new_page()
    page.set_default_timeout(20000)
    for article in fixtures:
        slug = article['slug']
        url = f"/blog/{slug}"
        assert page.goto(base + url, wait_until="domcontentloaded", timeout=90000).status == 200
        expect(page.locator("main h1")).to_have_count(1)
        expect(page.locator("link[rel=canonical]")).to_have_attribute("href", "https://tirskix-academy.com" + url)
        expect(page.locator('[itemprop="articleBody"]')).to_contain_text("Учебная теория")
        if slug == 'bez-praktiki-test':
            expect(page.locator('#article-practice')).to_have_count(0)
            continue
        practice = page.locator('#article-practice')
        expect(practice).to_have_count(1)
        expect(practice.locator('details')).not_to_have_attribute('open', '')
        practice.locator('summary').click()
        expect(practice.locator('details p')).to_be_visible()
        practice.locator('summary').click()
        expect(practice.locator('details p')).not_to_be_visible()
        path = page.locator('#article-learning')
        expect(path).to_have_count(1)
        for width in [320, 390, 768, 1366]:
            page.set_viewport_size({"width": width, "height": 900})
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (slug, width)
        for href in path.locator('a[href]').evaluate_all('(links) => links.map(a => a.getAttribute("href"))'):
            assert href.startswith('/') and href != url, (slug, href)
            assert page.request.get(base + href.split('#')[0], timeout=90000).status == 200, (slug, href)
    # Actual entry paths: OGE preselected on direct page; other trials open a working modal.
    page.goto(base + '/blog/' + fixtures[0]['slug'])
    page.locator('#article-practice a[href*="track=oge"]').click()
    expect(page).to_have_url(re.compile(r'track=oge'))
    expect(page.locator('main select')).to_have_value('oge')
    page.goto(base + '/blog/kak-sozdat-svoyu-pervuyu-igr-u-na-python-poshagovyy-gayd-2026', wait_until='networkidle')
    page.locator('#article-practice a[href*="trial-form"]').click()
    # The ordinary trial link is intercepted after hydration. Before hydration,
    # native navigation must still open the same usable form on its own page.
    forms = page.locator('[role="dialog"] form, #trial-form form')
    expect(forms).to_have_count(1, timeout=15000)
    expect(forms).to_be_visible(timeout=15000)
    if '/besplatnyj-probnyj-urok' in page.url:
        expect(page.locator('#trial-form form')).to_be_visible()
    else:
        expect(page.get_by_role('dialog').locator('form')).to_be_visible()
    # Reciprocal links from the corresponding course pages.
    for course in ('/programmist','/ekspert','/game-studio','/podgotovka-k-oge-po-informatike'):
        assert page.goto(base + course, wait_until='domcontentloaded').status == 200
        assert page.locator('main a[href*="/blog/"][href*="#article-practice"]').count() >= 1
    browser.close()
print('Blog practice, related routes, responsive layout and trial entry paths verified')
