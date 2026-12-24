"""The analytics fixture uses non-real counter IDs. All outside requests blocked."""
import os
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

BASE=os.getenv("LANDING_TEST_CONSENT_URL","http://127.0.0.1:4182").rstrip("/")
assert urlparse(BASE).hostname in {"127.0.0.1","localhost"}
with sync_playwright() as p:
    browser=p.chromium.launch(**({"executable_path":os.environ["LANDING_TEST_CHROME"]} if os.getenv("LANDING_TEST_CHROME") else {}))
    context=browser.new_context()
    external=[]
    def intercept(route):
        url=route.request.url
        if url.startswith(BASE+"/") and route.request.method in {"GET","HEAD"}:
            route.continue_()
        else:
            external.append(url)
            route.abort()
    context.route("**/*",intercept)
    page=context.new_page()
    page.goto(BASE+"/en",wait_until="networkidle")
    expect(page.get_by_role("button",name="Decline analytics")).to_be_visible()
    assert not any("googletagmanager.com" in u or "mc.yandex.ru" in u or "vk.com/js" in u for u in external)
    page.get_by_role("button",name="Decline analytics").click()
    page.goto(BASE+"/en/trial",wait_until="networkidle")
    expect(page.get_by_role("button",name="Analytics preferences (declined)")).to_be_visible()
    expect(page.get_by_role("button",name="Request a free lesson")).to_be_enabled()
    assert not any("googletagmanager.com" in u or "mc.yandex.ru" in u or "vk.com/js" in u for u in external)
    page.get_by_role("button",name="Analytics preferences (declined)").click()
    page.get_by_role("button",name="Allow analytics").click()
    expect(page.get_by_role("button",name="Analytics preferences (accepted)")).to_be_visible()
    page.wait_for_function("() => !!document.getElementById('en-ym-init') && !!document.getElementById('en-ga-init')")
    assert "webvisor:false" in page.locator("#en-ym-init").text_content()
    assert not any("vk.com/js" in u for u in external)
    page.get_by_role("button",name="Analytics preferences (accepted)").click()
    page.get_by_role("button",name="Decline analytics").click()
    expect(page.get_by_role("button",name="Analytics preferences (declined)")).to_be_visible()
    expect(page.locator("#en-ym-init")).to_have_count(0)
    expect(page.locator("#en-ga-init")).to_have_count(0)
    print("Optional EN analytics: default off, decline persists, explicit opt-in, no VK/Webvisor, revoke reloads without scripts")
    browser.close()
