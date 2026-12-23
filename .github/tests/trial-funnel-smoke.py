"""Local-only analytics checks. No request or goal reaches a real service."""
import json
import os
import re
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

BASE = os.getenv('LANDING_TEST_URL', 'http://127.0.0.1:4179').rstrip('/')
assert urlparse(BASE).hostname in {'localhost', '127.0.0.1'}
TRIAL = '/besplatnyj-probnyj-urok'
STUB = """() => {
  window.__testEvents = [];
  window.__YM_ID__ = '111805212';
  window.ym = (id, method, event, params) => {if(method === 'reachGoal') window.__testEvents.push([event, params]);};
  window.gtag = () => {};
}"""

with sync_playwright() as pw:
    options = {'executable_path': os.environ['LANDING_TEST_CHROME']} if os.getenv('LANDING_TEST_CHROME') else {}
    browser = pw.chromium.launch(**options)
    context = browser.new_context(viewport={'width': 390, 'height': 850})
    context.add_init_script('(' + STUB + ')()')
    posts = []
    mode = {'status': 200, 'json': {'ok': True}}

    def intercept(route):
        request = route.request
        if request.url == BASE + '/api/leads' and request.method == 'POST':
            posts.append(request.post_data_json)
            route.fulfill(status=mode['status'], content_type='application/json', body=json.dumps(mode['json']))
        elif request.method in {'GET', 'HEAD'} and request.url.startswith(BASE + '/'):
            route.continue_()
        else:
            route.abort()

    context.route('**/*', intercept)
    page = context.new_page()
    def events(name):
        return page.evaluate('(name) => window.__testEvents.filter(e => e[0] === name).map(e => e[1])', name)
    def wait_event(name):
        page.wait_for_function('(name) => window.__testEvents.some(e => e[0] === name)', arg=name)
    def open_form(path=TRIAL):
        page.goto(BASE + path, wait_until='networkidle')
        form = page.locator('#trial-form form' if not path.startswith('/programmirovanie-na-russkom') else '#trial form')
        form.scroll_into_view_if_needed()
        wait_event('trial_form_view')
        assert len(events('trial_form_view')) == 1
        return form
    def fill(form):
        form.locator('input[autocomplete=name]').fill('Synthetic Parent')
        form.locator('input[autocomplete=tel],input[autocomplete=email]').fill('parent@example.invalid')
        form.locator('textarea').fill('Sensitive synthetic comment')
        form.get_by_role('checkbox').focus()
        page.keyboard.press('Space')
        expect(form.get_by_role('checkbox')).to_be_checked()

    form = open_form()
    assert events('trial_form_view')[0]['surface'] == 'page'
    assert not events('trial_form_start')
    form.locator('button[type=submit]').click()
    wait_event('trial_form_validation_error')
    error = events('trial_form_validation_error')[0]
    assert error['invalid_name'] and error['invalid_contact'] and error['invalid_consent']
    assert not posts
    fill(form)
    assert len(events('trial_form_start')) == 1
    assert len(events('trial_form_view')) == 1
    expect(form.locator('input[autocomplete=name]')).to_have_class(re.compile('ym-disable-keys'))
    expect(form.locator('input[autocomplete=tel]')).to_have_class(re.compile('ym-disable-keys'))
    expect(form.locator('textarea')).to_have_class(re.compile('ym-disable-keys'))
    mode.update(status=502, json={'error':'Mock server failure'})
    form.locator('button[type=submit]').click()
    wait_event('trial_lead_submit_error')
    assert not events('trial_lead_submit') and len(posts) == 1
    mode.update(status=200, json={'ok':False})
    form.locator('button[type=submit]').click()
    page.wait_for_function("window.__testEvents.filter(e => e[0]==='trial_lead_submit_error').length === 2")
    assert not events('trial_lead_submit')
    mode.update(status=200, json={'ok':True})
    form.locator('button[type=submit]').click()
    expect(page.get_by_text('Заявка отправлена!', exact=True)).to_be_visible()
    wait_event('trial_lead_submit')
    assert len(events('trial_lead_submit')) == len(events('lead_submit')) == 1
    payloads = json.dumps(page.evaluate('window.__testEvents'), ensure_ascii=False)
    for private in ['Synthetic Parent', 'parent@example.invalid', 'Sensitive synthetic comment']:
        assert private not in payloads, private
    assert len(posts) == 3
    print('Direct form: one view, one start, field flags, HTTP error, false-success, retry, no personal data.')

    # A modal must emit a view only when it is actually opened.
    page.goto(BASE + '/shkola-programmirovaniya-irkutsk', wait_until='networkidle')
    assert not events('trial_form_view')
    page.locator('main a[href="/besplatnyj-probnyj-urok#trial-form"]').first.click()
    dialog = page.get_by_role('dialog')
    expect(dialog).to_be_visible()
    wait_event('trial_form_view')
    assert events('trial_form_view')[0]['surface'] == 'modal'
    page.keyboard.press('Escape')
    expect(dialog).to_have_count(0)
    page.locator('main a[href="/besplatnyj-probnyj-urok#trial-form"]').first.click()
    page.wait_for_function("window.__testEvents.filter(e => e[0]==='trial_form_view').length === 2")
    page.keyboard.press('Escape')
    print('Modal: two intentional openings, no phantom view before first opening.')

    form = open_form(TRIAL + '?track=roblox&lesson=moon')
    fill(form)
    form.locator('input[name=_hp]').evaluate("el => el.value = 'bot'")
    form.locator('button[type=submit]').click()
    expect(page.get_by_text('Заявка отправлена!', exact=True)).to_be_visible()
    assert posts[-1]['_hp'] == 'bot'
    assert not events('trial_lead_submit') and not events('lead_submit')
    assert not page.evaluate("(window._tmr || []).some(e => e.type === 'reachGoal')")
    form = open_form(TRIAL + '?track=roblox&lesson=moon')
    fill(form)
    form.locator('button[type=submit]').click()
    wait_event('trial_lead_submit')
    assert page.evaluate("(window._tmr || []).filter(e => e.goal === 'robloxMoonLead').length") == 1
    print('Moon: honeypot does not convert; legitimate mocked success preserves VK conversion.')

    # A contact-form submission cannot inflate the trial-specific goals.
    page.goto(BASE + '/kontakty', wait_until='networkidle')
    form = page.locator('main form')
    form.locator('input[autocomplete=name]').fill('Synthetic Parent')
    form.locator('input[autocomplete=tel]').fill('parent@example.invalid')
    form.locator('button[type=submit]').click()
    expect(page.get_by_text('Сообщение отправлено!', exact=True)).to_be_visible()
    wait_event('lead_submit')
    assert events('lead_submit')[0]['form'] == 'contact'
    assert not events('trial_lead_submit')
    print('Contact success remains in general events only.')
    browser.close()
