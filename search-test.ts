// Types sample queries into the docs search in a headless browser and checks that the
// expected page comes first, in each language; then checks that a right-click on the
// header's logo opens the brand page and a left click goes home.   node search-test.ts
//
// It reads the built site in dist/ (DIST_DIR for another folder) for the address it was
// built for (SITE_URL and DOCS_URL, as for the build), and answers every request from
// those files, so nothing goes to the network. With LIVE=1 it uses the site at that
// address instead, such as https://docs.neopbx.org after a deploy. It needs Playwright with Chromium, like
// shots.ts: PLAYWRIGHT_MODULE, or the playwright package installed next to this file.
import { browser, finish, report, serveDist, urls } from './browser-test.ts';

// What a reader types, and the page (with its heading) that must come first
const CASES: Record<string, [string, string][]> = {
	'/docs/': [
		['licence', '/docs/project/license/'],
		['asterisk', '/docs/server/asterisk/'],
		['neodesk and asterisk', '/docs/project/neodesk-and-asterisk/'],
		['hear about new releases', '/docs/project/follow-the-work/#hear-about-the-first-release'],
		// Whole words, a number from a table, a typo, another form of the word
		['ports', '/docs/development/ports/'],
		['emergency calls', '/docs/phone-system/emergency/'],
		['contacts and phonebooks', '/docs/web-caller/contacts/'],
		['api reference', '/docs/development/api-reference/'],
		['5061', '/docs/development/ports/'],
		['tokns', '/docs/administration/api-tokens/'],
		['design tokns', '/docs/development/design/tokens/'],
		['dialog', '/docs/development/design/layout/'],
		// A setting a table names in its first column
		['--control-h', '/docs/development/design/tokens/#controls-and-rows'],
		['glossary', '/docs/development/design/writing/#glossary'],
		['screen reader', '/docs/development/design/accessibility/#screen-reader-checklist'],
		['fax problems', '/docs/phone-system/fax/problems/'],
		['mail to fax', '/docs/phone-system/fax/mail-to-fax/'],
		['send a fax', '/docs/web-caller/fax/'],
		['printouts waiting', '/docs/web-caller/desktop-app/#when-the-sender-did-not-open']
	],
	'/de/docs/': [
		['Lizenz', '/de/docs/project/license/'],
		['Mehrfirmenbetrieb', '/de/docs/administration/departments/#multi-company-mode'],
		['API-Referenz', '/de/docs/development/api-reference/'],
		['Ports', '/de/docs/development/ports/'],
		['Bürozeiten und Feiertage', '/de/docs/phone-system/office-hours/'],
		['Web-Telefon installieren und Audio einstellen', '/de/docs/web-caller/settings/'],
		['Barrierefreiheit', '/de/docs/development/design/accessibility/'],
		['Glossar', '/de/docs/development/design/writing/#glossary'],
		['neue Versionen erfahren', '/de/docs/project/follow-the-work/#hear-about-the-first-release'],
		['Release', '/de/docs/server/updates/'],
		['Faxerkennung', '/de/docs/phone-system/fax/detection/'],
		['Faxe senden', '/de/docs/web-caller/fax/']
	]
};

interface Page {
	goto(url: string): Promise<unknown>;
	keyboard: { press(key: string): Promise<void>; type(text: string): Promise<void> };
	fill(selector: string, text: string): Promise<void>;
	waitForFunction(fn: () => boolean, arg: undefined, options: { timeout: number }): Promise<unknown>;
	evaluate<T>(fn: () => T): Promise<T>;
	click(selector: string, options?: { button?: 'right' | 'left' }): Promise<void>;
	focus(selector: string): Promise<void>;
	waitForURL(url: string, options: { timeout: number }): Promise<void>;
	url(): string;
}

for (const [start, cases] of Object.entries(CASES)) {
	const page: Page = await browser.newPage();
	// LIVE=1 searches the site where it is served instead of the files in dist/
	if (!process.env.LIVE) await serveDist(page);
	await page.goto(urls.url(start));
	for (const [query, want] of cases) {
		await page.keyboard.press('Control+K');
		await page.fill('#search-input', query);
		try {
			await page.waitForFunction(() => !!document.querySelector('#search-results [role="option"]'), undefined, { timeout: 8000 });
		} catch {
			/* nothing found: reported below */
		}
		const top = await page.evaluate(() => Array.from(document.querySelectorAll('#search-results [role="option"]')).slice(0, 3).map((o) => new URL(o.getAttribute('data-href')!, location.href).href));
		report(top[0] === urls.url(want), `${start.startsWith('/de') ? 'de' : 'en'} "${query}" -> ${top[0] ?? 'nothing'}`, `want ${urls.url(want)}\nthen ${top.slice(1).join(', ')}`);
		await page.fill('#search-input', '');
		await page.keyboard.press('Escape');
	}
	// The logo: a right-click opens the brand page in the page's language; a left click goes home
	const brand = urls.url(start.startsWith('/de') ? '/de/brand/' : '/brand/');
	const home = urls.url(start.startsWith('/de') ? '/de/' : '/');
	const ways: [string, () => Promise<void>, string][] = [
		['right-click', () => page.click('header .logo', { button: 'right' }), brand],
		['left click', () => page.click('header .logo'), home]
	];
	for (const [way, act, want] of ways) {
		await page.goto(urls.url(start));
		await act();
		try {
			await page.waitForURL(want, { timeout: 5000 });
		} catch {
			/* reported below */
		}
		report(page.url() === want, `${start.startsWith('/de') ? 'de' : 'en'} logo ${way} -> ${page.url()}`, `want ${want}`);
	}
}
await finish();
