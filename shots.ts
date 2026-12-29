// Retakes the console screenshots of the docs from shots.json, in light and dark.
//
//   NP_ADMIN_PASSWORD_FILE=<file> node shots.ts               every shot
//   NP_ADMIN_PASSWORD_FILE=<file> node shots.ts extensions    only the named ones
//
// It signs in to a running NeoPBX console (NP_URL, default the "base" in shots.json)
// as NP_ADMIN_USER (default e2e_owner) with the password from NP_ADMIN_PASSWORD_FILE
// or NP_ADMIN_PASSWORD, and writes content/screenshots/<name>-<theme>.png.
// A run of every shot also deletes the screenshots shots.json no longer names.
// Playwright comes from PLAYWRIGHT_MODULE, or the playwright package installed next to this file.

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

// Playwright may be loaded from a separate installation.
type Browser = any;
type Context = any;
type PwPage = any;

interface Box {
	x: number;
	y: number;
	width: number;
	height: number;
}
type Step = Record<string, any>;
interface Shot {
	name: string;
	path: string;
	signedIn?: boolean;
	steps?: Step[];
	/** A viewport for this shot instead of the one of shots.json */
	viewport?: { width: number; height: number };
	/** A device scale for this shot instead of the one of shots.json */
	scale?: number;
	/** A finger instead of a mouse, for the web caller at phone width */
	touch?: boolean;
	/** The field keeps the focus, for a picture of what opens while one types */
	keepFocus?: boolean;
	/** API requests made as the signed-in account before the page opens: [method, path, body?] */
	api?: [string, string, unknown?][];
	/** API requests after the picture, so the other theme starts from the same state */
	after?: [string, string, unknown?][];
	/** Only this element goes into the picture, with pad CSS pixels around it, or this box of the page */
	clip?: string | Box;
	pad?: number;
}
interface ShotsConfig {
	base: string;
	/** Host name and port to the address the browser reaches it at, such as a console behind its own HTTPS proxy */
	resolve?: Record<string, string>;
	viewport: { width: number; height: number };
	scale: number;
	shots: Shot[];
}

const root = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);

const config = JSON.parse(fs.readFileSync(path.join(root, 'shots.json'), 'utf8')) as ShotsConfig;
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright') as { chromium: { launch(o?: object): Promise<Browser> } };
const OUT = path.join(root, 'content/screenshots');
const BASE = (process.env.NP_URL || config.base).replace(/\/$/, '');
const USER = process.env.NP_ADMIN_USER || 'e2e_owner';
const passwordFile = process.env.NP_ADMIN_PASSWORD_FILE;
const PASSWORD = passwordFile ? fs.readFileSync(passwordFile, 'utf8').trim() : process.env.NP_ADMIN_PASSWORD;
if (!PASSWORD) {
	console.error('Set NP_ADMIN_PASSWORD_FILE to the console password file for ' + USER);
	process.exit(2);
}
fs.mkdirSync(OUT, { recursive: true });

const only = process.argv.slice(2);
const shots = only.length ? config.shots.filter((s) => only.includes(s.name)) : config.shots;
for (const name of only) if (!config.shots.some((s) => s.name === name)) console.warn(`no shot named ${name}`);

async function signIn(context: Context) {
	const page = await context.newPage();
	try {
		await page.goto(BASE + '/login');
		await page.locator('#username').fill(USER);
		await page.locator('input[type=password]').first().fill(PASSWORD);
		await page.locator('button[type=submit]').first().click();
		await page.waitForURL((url: URL) => !url.pathname.startsWith('/login'), { timeout: 15000 });
	} catch {
		throw new Error(`Could not sign in as ${USER}.`);
	} finally {
		await page.close();
	}
}

// A fill value "env:NAME" is the environment variable NAME, so a password
// for a shot never goes into shots.json
function fromEnv(value: string): string {
	if (!value.startsWith('env:')) return value;
	const name = value.slice(4);
	const v = process.env[name];
	if (!v) throw new Error(`set ${name} for this shot`);
	return v;
}

async function runStep(page: PwPage, step: Step) {
	const [kind] = Object.keys(step);
	const arg = step[kind];
	const at = (sel: string) => page.locator(sel).first();
	switch (kind) {
		case 'click': return at(arg).click();
		case 'fill': return at(arg[0]).fill(fromEnv(arg[1]));
		case 'select': return at(arg[0]).selectOption({ label: arg[1] });
		case 'press': return at(arg[0]).press(arg[1]);
		// A file from the website folder, such as a CSV to import
		case 'upload': return at(arg[0]).setInputFiles(path.join(root, arg[1]));
		case 'hover': return at(arg).hover();
		// [target, right, down]: drags the target that many pixels, such as a step of a call flow
		case 'drag': {
			const box = (await at(arg[0]).boundingBox()) as Box;
			const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
			await page.mouse.move(x, y);
			await page.mouse.down();
			await page.mouse.move(x + arg[1] / 2, y + arg[2] / 2, { steps: 5 });
			await page.mouse.move(x + arg[1], y + arg[2], { steps: 5 });
			return page.mouse.up();
		}
		case 'scroll': return at(arg).evaluate((el: Element) => el.scrollIntoView({ block: 'start' }));
		case 'waitFor': return at(arg).waitFor({ state: 'visible', timeout: 15000 });
		case 'wait': return page.waitForTimeout(arg);
		// Clicks the target only when it is there, for a state a shot before may have left
		case 'clickIf': return (await page.locator(arg).count()) ? at(arg).click() : undefined;
		case 'reload': return page.reload();
		// [pattern, replacement]: replaces a secret in every text and field of the page, such as a provisioning link
		case 'replaceText':
			return page.evaluate(([pattern, to]: [string, string]) => {
				const re = new RegExp(pattern, 'g');
				const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
				for (let n = walk.nextNode(); n; n = walk.nextNode()) if (re.test(n.nodeValue ?? '')) n.nodeValue = (n.nodeValue ?? '').replace(re, to);
				for (const el of Array.from(document.querySelectorAll("input, textarea"))) {
					const f = el as HTMLInputElement;
					if (re.test(f.value)) f.value = f.value.replace(re, to);
				}
			}, arg);
		default: throw new Error(`unknown step ${kind}`);
	}
}

// Send requests from the browser so they share the console's session and host resolver.
// They run from a console page: an API answer's own CSP (default-src 'none') blocks fetch.
async function callApi(context: Context, calls: [string, string, unknown?][]) {
	const page = await context.newPage();
	try {
		await page.goto(BASE + '/login');
		// A signed-in session is sent on from /login, which would end the evaluate below midway:
		// wait for the page to settle, and run it again if a navigation still interrupts it
		let failed: number | string = 'no answer';
		for (let attempt = 0; attempt < 3; attempt++) {
			await page.waitForLoadState('networkidle');
			try {
				failed = await runCalls(page, calls);
				break;
			} catch (err) {
				if (!/context was destroyed|navigat/i.test((err as Error).message)) throw err;
			}
		}
		if (failed) throw new Error(typeof failed === 'string' ? `Shot API request failed: ${failed}.` : `Shot API request failed (HTTP ${failed}).`);
	} finally {
		await page.close();
	}
}

async function runCalls(page: PwPage, calls: [string, string, unknown?][]): Promise<number | string> {
	return page.evaluate(async (calls: [string, string, unknown?][]) => {
		const bootstrap = await fetch('/api/console/bootstrap');
		if (!bootstrap.ok) return bootstrap.status;
		const { data } = await bootstrap.json();
		for (const [method, target, body] of calls) {
			const response = await fetch(target, {
				method,
				headers: { 'X-CSRF-Token': data.csrf_token, 'Content-Type': 'application/json' },
				body: method === 'GET' ? undefined : JSON.stringify(body ?? {}),
				// page.evaluate has no timeout of its own, so a request that hangs ends here
				signal: AbortSignal.timeout(15000)
			}).catch(() => null);
			if (!response) return `${method} ${target} gave no answer in 15 s`;
			if (!response.ok) return response.status;
		}
		return 0;
	}, calls);
}

/** Shots with the same scale and pointer share a context */
const kind = (shot: Shot) => `${shot.scale ?? config.scale}${shot.touch ? ' touch' : ''}`;

async function take(contexts: Record<string, Context>, shot: Shot, theme: string) {
	const context = contexts[kind(shot)];
	if (shot.api?.length) await callApi(context, shot.api);
	const page = await context.newPage();
	if (shot.viewport) await page.setViewportSize(shot.viewport);
	await page.goto(BASE + shot.path);
	await page.waitForLoadState('load');
	await page.locator(`html[data-theme="${theme}"]`).waitFor({ state: 'attached' });
	await page.evaluate(() => document.fonts.ready);
	for (const step of shot.steps || []) {
		try {
			await runStep(page, step);
		} catch (err) {
			throw new Error(`${JSON.stringify(step)}: ${(err as Error).message.split('\n')[0]}`);
		}
	}
	// No text cursor or hover state in the picture
	await page.mouse.move(0, (shot.viewport ?? config.viewport).height - 1);
	if (!shot.keepFocus) await page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur());
	const file = path.join(OUT, `${shot.name}-${theme}.png`);
	if (shot.clip && typeof shot.clip === 'object') {
		await page.screenshot({ animations: 'disabled', caret: 'hide', path: file, clip: shot.clip });
	} else if (shot.clip) {
		const box = await page.locator(shot.clip).first().boundingBox();
		if (!box) throw new Error(`${shot.name}: clip target not visible: ${shot.clip}`);
		const pad = shot.pad ?? 0;
		const x = Math.max(0, box.x - pad), y = Math.max(0, box.y - pad);
		await page.screenshot({ animations: 'disabled', caret: 'hide', path: file, clip: { x, y, width: box.width + 2 * pad, height: box.height + 2 * pad } });
	} else {
		await page.screenshot({ animations: 'disabled', caret: 'hide', path: file });
	}
	await page.close();
	if (shot.after?.length) await callApi(context, shot.after);
	console.log('wrote', path.relative(root, file));
}

const rules = Object.entries(config.resolve ?? {}).map(([from, to]) => `MAP ${from} ${to}`).join(', ');
// Date and time fields draw in the browser process's language, which LANG sets, not the
// page's locale: en_GB gives 22:00 and 03/12/2026, as the docs' formats ask
// The web caller gets a microphone that is not there, so a shot can make a call
const args = ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', ...(rules ? [`--host-resolver-rules=${rules}`] : [])];
const browser = await chromium.launch({ args, env: { ...process.env, LANG: 'en_GB.UTF-8', LANGUAGE: 'en_GB' } });
let failed = 0;
try {
	for (const theme of ['light', 'dark']) {
		// One signed-in and one anonymous context per device scale and pointer the shots use
		const signedIn: Record<string, Context> = {}, anonymous: Record<string, Context> = {};
		for (const shot of new Map(shots.map((s) => [kind(s), s])).values()) {
			const options = { viewport: config.viewport, deviceScaleFactor: shot.scale ?? config.scale, hasTouch: !!shot.touch, isMobile: !!shot.touch, permissions: ['microphone'], colorScheme: theme, locale: 'en-GB', reducedMotion: 'reduce', timezoneId: 'Europe/Berlin', ignoreHTTPSErrors: !!rules };
			const own = (signedIn[kind(shot)] = await browser.newContext(options));
			// In the web caller the first run's audio test is done, and every run is the same device
			// of the account, which may have only so many
			await own.addInitScript((client: string) => {
				localStorage.setItem('neopbx_caller_first_run', 'done');
				localStorage.setItem('neopbx_client_id', client);
			}, `docs-shots-device-${kind(shot).replace(/\W/g, '-')}`);
			await signIn(own);
			anonymous[kind(shot)] = await browser.newContext(options);
		}
		for (const shot of shots) {
			try {
				await take(shot.signedIn === false ? anonymous : signedIn, shot, theme);
			} catch (err) {
				failed++;
				console.error(`${shot.name} (${theme}): ${(err as Error).message.split('\n')[0]}`);
			}
		}
		for (const c of [...Object.values(signedIn), ...Object.values(anonymous)]) await c.close();
	}
} finally {
	await browser.close();
}

if (!only.length && !failed) {
	const keep = new Set(config.shots.flatMap((s) => [`${s.name}-light.png`, `${s.name}-dark.png`]));
	for (const f of fs.readdirSync(OUT)) {
		if (f.endsWith('.png') && !keep.has(f)) {
			fs.unlinkSync(path.join(OUT, f));
			console.log('deleted', f);
		}
	}
}
process.exit(failed ? 1 : 0);
