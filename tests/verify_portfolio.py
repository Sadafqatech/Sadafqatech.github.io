import http.server
import pathlib
import socketserver
import threading
import sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent


def assert_no_banned_strings(text: str):
    lower = text.lower()
    banned = ["telegram", "t.me/", "+992", "университет", "кемгу", "формат работы", "github.com"]
    for word in banned:
        assert word not in lower, f"Banned content found on page: {word}"


def run_checks():
    assert (ROOT / "index.html").is_file()
    assert (ROOT / "css" / "style.css").is_file()
    assert (ROOT / "js" / "data.js").is_file()
    assert (ROOT / "js" / "main.js").is_file()
    assert (ROOT / "assets" / "resume.pdf").is_file()
    assert (ROOT / "assets" / "resume.pdf").stat().st_size > 20000

    html_raw = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'lang="ru"' in html_raw
    assert 'name="color-scheme"' in html_raw
    assert 'type="module"' not in html_raw
    assert "fetch(" not in (ROOT / "js" / "main.js").read_text(encoding="utf-8")

    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(ROOT), **kwargs)

        def log_message(self, format, *args):
            pass

    server = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()

            # 1. Verify file:// URL works cleanly with zero errors
            file_page = browser.new_page(viewport={"width": 1280, "height": 850})
            file_errors = []
            file_page.on("pageerror", lambda e: file_errors.append(str(e)))
            file_page.goto((ROOT / "index.html").as_uri(), wait_until="load")
            assert not file_errors, f"file:// page errors: {file_errors}"
            assert file_page.locator(".case-card").count() == 4
            assert file_page.locator(".cert-card").count() == 7
            file_page.close()

            # 2. Verify http://localhost desktop interactions & styles
            page = browser.new_page(viewport={"width": 1366, "height": 900}, color_scheme="light")
            errors = []
            failed_requests = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("response", lambda r: failed_requests.append((r.status, r.url)) if r.status >= 400 else None)

            page.goto(f"http://127.0.0.1:{port}/index.html", wait_until="load")
            body_text = page.locator("body").inner_text()
            assert_no_banned_strings(body_text)
            assert "Middle QA Engineer · 3 года в финтехе (ОАО «Банк Эсхата»)" in body_text
            assert "развиваюсь в автоматизации" not in page.locator(".hero-lead").inner_text().lower()

            # Smoke runner interaction
            page.click("#run-smoke-btn")
            page.wait_for_function(
                "() => document.getElementById('runner-badge').textContent.includes('ALL PASSED')",
                timeout=6000,
            )

            # Theme toggle check
            initial_bg = page.evaluate("getComputedStyle(document.body).backgroundColor")
            page.click("#theme-toggle")
            dark_bg = page.evaluate("getComputedStyle(document.body).backgroundColor")
            assert initial_bg != dark_bg, "Theme toggle did not change background color"
            page.click("#theme-toggle")

            # Skill filter & reset check
            postman_btn = page.locator('.skill-pill[data-skill="Postman (REST API)"]')
            postman_btn.click()
            assert postman_btn.get_attribute("aria-pressed") == "true"
            visible_cases = page.locator(".case-card:not([hidden])").count()
            assert visible_cases == 1, f"Expected 1 case for Postman, got {visible_cases}"
            page.click("#clear-filter-btn")
            assert page.locator(".case-card:not([hidden])").count() == 4

            # Tabs + keyboard navigation check
            tab2 = page.locator("#tab-bugreport")
            tab1 = page.locator("#tab-checklist")
            tab1.focus()
            page.keyboard.press("ArrowRight")
            assert tab2.get_attribute("aria-selected") == "true"
            assert not page.locator("#panel-bugreport").evaluate("el => el.hidden")

            # Postman simulator check
            page.click("#tab-postman")
            page.click('.api-btn[data-code="422"]')
            assert "422 Unprocessable Entity" in page.locator("#api-status-pill").inner_text()

            # Checklist interactive toggle check
            page.click("#tab-checklist")
            first_cb = page.locator("#checklist-list input[type='checkbox']").nth(3)
            first_cb.check()
            assert "5 / 6 PASSED" in page.locator("#checklist-counter").inner_text()

            # Certificate filter check
            page.click('.cert-filter-chip[data-cat="qa"]')
            assert page.locator(".cert-card:not([hidden])").count() == 3
            page.click('.cert-filter-chip[data-cat="all"]')
            assert page.locator(".cert-card:not([hidden])").count() == 7

            # Native modal dialog open & close
            page.locator(".open-case-btn").first.click()
            assert page.locator("#case-dialog").evaluate("el => el.open")
            page.keyboard.press("Escape")
            assert not page.locator("#case-dialog").evaluate("el => el.open")

            # Layout no horizontal overflow on desktop
            overflow_desktop = page.evaluate("document.documentElement.scrollWidth > window.innerWidth")
            assert not overflow_desktop, "Horizontal overflow on desktop"

            # Save screenshots in scratch dir for visual check if requested via env var
            import os
            shot_dir = os.environ.get("PORTFOLIO_SCREENSHOT_DIR")
            if shot_dir:
                out = pathlib.Path(shot_dir)
                out.mkdir(parents=True, exist_ok=True)
                page.evaluate("window.scrollTo(0, 0)")
                page.screenshot(path=str(out / "sadaf_desktop_light.png"), full_page=True)
                page.click("#theme-toggle")
                page.screenshot(path=str(out / "sadaf_desktop_dark.png"), full_page=True)
                page.click("#theme-toggle")

            for w in (375, 360):
                page.set_viewport_size({"width": w, "height": 780})
                overflow_mobile = page.evaluate("document.documentElement.scrollWidth > window.innerWidth")
                assert not overflow_mobile, f"Horizontal overflow on mobile {w}px"
                brand_clipped = page.evaluate(
                    "() => { const el = document.querySelector('.brand-text strong'); return el.scrollWidth > el.clientWidth; }"
                )
                assert not brand_clipped, f"Brand name clipped on mobile {w}px"
            if shot_dir:
                page.evaluate("window.scrollTo(0, 0)")
                page.screenshot(path=str(pathlib.Path(shot_dir) / "sadaf_mobile_360.png"))

            assert not errors, f"JS console errors: {errors}"
            assert not failed_requests, f"HTTP errors: {failed_requests}"
            browser.close()
    finally:
        server.shutdown()

    print("PASS: ALL E2E & ACCESSIBILITY CHECKS PASSED")


if __name__ == "__main__":
    run_checks()
