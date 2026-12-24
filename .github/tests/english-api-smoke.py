"""Validate the real Next lead proxy against the isolated fixture, not production."""
import os
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

base=os.getenv("LANDING_TEST_CONSENT_URL","http://127.0.0.1:4182").rstrip("/")
assert urlparse(base).hostname in {"127.0.0.1","localhost"}
with sync_playwright() as p:
    req=p.request.new_context()
    # Prove this app is using our isolated fixture before any POST. A local
    # app could otherwise still proxy to a live CRM.
    html=req.get(base+"/en").text()
    assert "G-EXAMPLE000" in html and "123456789" in html, "fixture markers absent; do not submit"
    # The fixture returns 201 only if every forwarded API field exactly matches.
    payload={
        "name":" Synthetic English QA parent ", "contact":" parent@example.com ", "track":"programmist",
        "message":" Synthetic QA · English · America/Los_Angeles · +1 202 555 0123 ",
        "utm_source":"qa", "utm_medium":"test", "utm_campaign":"english", "_hp":"",
    }
    res=req.post(base+"/api/leads",data=payload)
    assert res.status==200 and res.json()=={"ok":True},res.text()
    assert req.post(base+"/api/leads",data={**payload,"contact":""}).status==422
    assert req.post(base+"/api/leads",data={**payload,"_hp":"bot"}).json()=={"ok":True}
    assert req.post(base+"/api/leads",data={**payload,"message":"Intentional fixture mismatch"}).status==502
    print("Lead API contract: validated, trimmed, preserved foreign number, forwarded correct track and UTM to fixture; intentional rejection handled.")
    req.dispose()
