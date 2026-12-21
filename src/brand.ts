// The brand page, /brand/, in English and German: the NeoPBX logo files, how to place
// them, what not to do, the colours and the font. The rules come from the README files
// of neo-stk/branding (the top one and neopbx/); what they do not say is not on the
// page. The logo files in public/brand/files/ are the owner's artwork, copied unchanged
// from neopbx/svg and neopbx/png of that repository; the wrong uses are drawn with CSS
// on the real files, never by editing them.

import { esc, swatch, contrast, ratio, table } from './brand-shared.ts';
import { formatBytes } from './format.ts';

/** The guide's pages. NeoPBX has one; the list keeps the build's loop the same for more. */
export const BRAND_SLUGS = [''] as const;
export type BrandSlug = (typeof BRAND_SLUGS)[number];

/** The address of a guide page, without the language prefix. */
export const brandPath = (slug: BrandSlug) => (slug ? `/brand/${slug}/` : '/brand/');

/** A page of the guide as the build needs it. */
export interface BrandPage {
	slug: BrandSlug;
	path: string;
	/** h1, link preview title */
	title: string;
	/** <title>, at most 60 characters */
	pageTitle: string;
	description: string;
	main: string;
	/** Files whose last commit dates the page in the sitemap, relative to the site folder */
	sources: string[];
}

/** The logo's colours, from the README at the top of neo-stk/branding */
const COLOURS = {
	dark: { square: '#58a6ff', circle: '#a3e635', overlap: '#3fd0c4', wordmark: '#e4e7e7', background: '#141616' },
	light: { square: '#1f6feb', circle: '#4d8f06', overlap: '#0f9e96', wordmark: '#1b1e1f', background: '#ffffff' }
} as const;

interface LogoStrings {
	title: string;
	pageTitle: string;
	description: string;
	lead: string;
	logoTitle: string;
	logoLead: string;
	fullLogo: string;
	mark: string;
	appIcon: string;
	onDark: string;
	onLight: string;
	monoTitle: string;
	monoLead: string;
	monoLogo: string;
	monoMark: string;
	zip: string;
	zipNote: string;
	spaceTitle: string;
	spaceText: string;
	sizeText: string;
	spaceAlt: string;
	dontTitle: string;
	dontLead: string;
	dont: Record<'recolour' | 'stretch' | 'rotate' | 'shadow' | 'outline' | 'gradient' | 'pill' | 'small', string>;
	coloursTitle: string;
	coloursLead: string;
	colourHead: [string, string, string, string];
	colourNames: Record<keyof (typeof COLOURS)['dark'], string>;
	fontTitle: string;
	fontText: string;
	familyTitle: string;
	familyText: (neodesk: string) => string;
}

const LOGO: Record<string, LogoStrings> = {
	en: {
		title: 'Brand and logo',
		pageTitle: 'NeoPBX brand and logo files',
		description: 'The NeoPBX logo files to download, how to place them, what not to do, and the logo\'s colours and font.',
		lead: 'The NeoPBX logo and the rules for using it. Use the files as they are.',
		logoTitle: 'Logo files',
		logoLead: 'The logo is NeoDesk\'s rounded square and circle with the circle as a call button: a phone receiver is cut out of it, so the background shows through. Next to it is the word neopbx. Use the version for the background it sits on.',
		fullLogo: 'Full logo',
		mark: 'Mark',
		appIcon: 'App icon and favicon',
		onDark: 'On dark',
		onLight: 'On light',
		monoTitle: 'One colour',
		monoLead: 'The circle with the receiver in one ink colour, and behind it the part of the square outside the circle, with a gap between them. For places that print or show one colour only.',
		monoLogo: 'Full logo in one colour',
		monoMark: 'Mark in one colour',
		zip: 'Download every file as a zip',
		zipNote: 'SVG and PNG, the one-colour versions, the app icon in every size, and the ICO and ICNS files.',
		spaceTitle: 'Clear space and size',
		spaceText: 'Keep at least the circle\'s radius free around the whole logo. Nothing else goes into that space.',
		sizeText: 'Below 24 px of height, use the mark or the favicon instead of the full logo. The smallest size for the mark is 16 px; below 24 px the receiver is only a few pixels wide.',
		spaceAlt: 'The full logo with its clear space marked around it, as wide as the circle\'s radius',
		dontTitle: 'What not to do',
		dontLead: 'Use the logo as it is. Each example below is the real file with something added on top of it, the way it must not look.',
		dont: {
			recolour: 'Don\'t recolour it.',
			stretch: 'Don\'t stretch it.',
			rotate: 'Don\'t rotate it.',
			shadow: 'No shadow or glow.',
			outline: 'No outline.',
			gradient: 'No gradient.',
			pill: 'No pill or card behind it.',
			small: 'Not the full logo below 24 px.'
		},
		coloursTitle: 'Colours',
		coloursLead: 'The logo has one set of colours for dark backgrounds and one for light ones. They are the same as NeoDesk\'s.',
		colourHead: ['Part', 'On dark', 'On light', 'Contrast on dark and light'],
		colourNames: { square: 'Square', circle: 'Circle', overlap: 'Overlap', wordmark: 'Wordmark', background: 'Background' },
		fontTitle: 'Font',
		fontText: 'The wordmark is lowercase neopbx in Funnel Display at weight 700, with letter-spacing of -0.03 em, turned into outlines. The font\'s b has a foot that reads as a full stop after the p, so the logo draws the b with a plain stem. Funnel Display is under the SIL Open Font License.',
		familyTitle: 'One family with NeoDesk',
		familyText: (neodesk) => `NeoPBX and NeoDesk share the square, the circle, the colours and the font. The rest of the guide, with the interface elements, graphics and voice, is ${neodesk}.`
	},
	de: {
		title: 'Logo und Marke',
		pageTitle: 'NeoPBX: Logo-Dateien und Markenregeln',
		description: 'Die Logo-Dateien von NeoPBX zum Herunterladen, wie du sie platzierst, was du nicht tun solltest, und die Farben und die Schrift des Logos.',
		lead: 'Das Logo von NeoPBX und die Regeln, wie du es verwendest. Nutze die Dateien so, wie sie sind.',
		logoTitle: 'Logo-Dateien',
		logoLead: 'Das Logo ist das abgerundete Quadrat und der Kreis von NeoDesk, mit dem Kreis als Anruftaste: Ein Telefonhörer ist aus ihm ausgeschnitten, sodass der Hintergrund durchscheint. Daneben steht das Wort neopbx. Nimm die Fassung für den Hintergrund, auf dem es steht.',
		fullLogo: 'Ganzes Logo',
		mark: 'Zeichen',
		appIcon: 'App-Symbol und Favicon',
		onDark: 'Auf dunkel',
		onLight: 'Auf hell',
		monoTitle: 'Einfarbig',
		monoLead: 'Der Kreis mit dem Hörer in einer Farbe, dahinter der Teil des Quadrats außerhalb des Kreises, mit einem Abstand dazwischen. Für Orte, die nur eine Farbe drucken oder zeigen.',
		monoLogo: 'Ganzes Logo, einfarbig',
		monoMark: 'Zeichen, einfarbig',
		zip: 'Alle Dateien als ZIP herunterladen',
		zipNote: 'SVG und PNG, die einfarbigen Fassungen, das App-Symbol in allen Größen sowie die ICO- und ICNS-Dateien.',
		spaceTitle: 'Schutzraum und Größe',
		spaceText: 'Halte rund um das ganze Logo mindestens den Radius des Kreises frei. In diesen Raum kommt nichts anderes.',
		sizeText: 'Unter 24 px Höhe nimm das Zeichen oder das Favicon statt des ganzen Logos. Das Zeichen ist mindestens 16 px groß; unter 24 px ist der Hörer nur noch wenige Pixel breit.',
		spaceAlt: 'Das ganze Logo mit seinem Schutzraum ringsum, so breit wie der Radius des Kreises',
		dontTitle: 'Was du nicht tun solltest',
		dontLead: 'Nutze das Logo so, wie es ist. Jedes Beispiel unten ist die echte Datei mit etwas darüber, so wie es nicht aussehen darf.',
		dont: {
			recolour: 'Nicht umfärben.',
			stretch: 'Nicht verzerren.',
			rotate: 'Nicht drehen.',
			shadow: 'Kein Schatten, kein Leuchten.',
			outline: 'Keine Kontur.',
			gradient: 'Kein Verlauf.',
			pill: 'Keine Pille und keine Karte dahinter.',
			small: 'Nicht das ganze Logo unter 24 px.'
		},
		coloursTitle: 'Farben',
		coloursLead: 'Das Logo hat einen Satz Farben für dunkle Hintergründe und einen für helle. Es sind dieselben wie bei NeoDesk.',
		colourHead: ['Teil', 'Auf dunkel', 'Auf hell', 'Kontrast auf dunkel und hell'],
		colourNames: { square: 'Quadrat', circle: 'Kreis', overlap: 'Überlappung', wordmark: 'Wortmarke', background: 'Hintergrund' },
		fontTitle: 'Schrift',
		fontText: 'Die Wortmarke ist neopbx in Kleinbuchstaben, gesetzt in Funnel Display mit der Stärke 700 und einer Laufweite von -0,03 em, in Pfade umgewandelt. Das b der Schrift hat einen Fuß, der wie ein Punkt nach dem p wirkt, deshalb zeichnet das Logo das b mit einem glatten Stamm. Funnel Display steht unter der SIL Open Font License.',
		familyTitle: 'Eine Familie mit NeoDesk',
		familyText: (neodesk) => `NeoPBX und NeoDesk teilen sich das Quadrat, den Kreis, die Farben und die Schrift. Der Rest des Leitfadens, mit Bedienelementen, Grafiken und Ton, steht ${neodesk}.`
	}
};

/** Where the rest of the family's guide is, as a link in the page's language */
const NEODESK_GUIDE: Record<string, string> = {
	en: '<a href="https://neode.sk/brand/" rel="noopener">on neode.sk</a>',
	de: '<a href="https://neode.sk/de/brand/" rel="noopener">auf neode.sk</a>'
};

const F = '/brand/files';
/** The full logo's width at 56 px of height, from its viewBox (515.29 by 132.92) */
const LOGO_W = 217;

function logoMain(code: string, zipBytes: number) {
	const b = LOGO[code] ?? LOGO.en;
	// A file link reads like its neighbours ("SVG", "PNG 64 px high"); a hidden prefix
	// names the logo, so a screen reader's list of links tells the files apart
	const file = (label: string, href: string, text: string) => `<a href="${href}" download><span class="vh">${esc(label)}, </span>${text}</a>`;
	const pngs = (label: string, stem: string, sizes: string[]) => sizes.map((s) => file(label, `${F}/png/${stem}-${s}.png`, `PNG ${s.replace('h', ' px high').replace(/^(\d+)$/, '$1 px')}`)).join(', ');
	const tile = (theme: 'dark' | 'light', img: string, w: number, h: number, alt: string, links: string) => `
        <figure class="brand-tile">
          <div class="brand-bg brand-${theme}"><img src="${img}" width="${w}" height="${h}" alt="${esc(alt)}"></div>
          <figcaption><b>${theme === 'dark' ? b.onDark : b.onLight}</b> ${links}</figcaption>
        </figure>`;
	// One kind of file in both themes: the SVG and its PNG sizes under each
	const both = (label: string, stem: string, w: number, h: number, sizes: string[]) =>
		(['dark', 'light'] as const)
			.map((theme) => {
				const name = `${label}, ${theme === 'dark' ? b.onDark : b.onLight}`;
				return tile(theme, `${F}/svg/${stem}-on-${theme}.svg`, w, h, name, `${file(name, `${F}/svg/${stem}-on-${theme}.svg`, 'SVG')}, ${pngs(name, `${stem}-on-${theme}`, sizes)}`);
			})
			.join('');
	const dont = (key: keyof LogoStrings['dont']) => `
        <figure class="brand-dont">
          <div class="brand-bg brand-light"><img class="dont-${key}" src="${F}/svg/logo-on-light.svg" width="${LOGO_W}" height="56" alt=""></div>
          <figcaption>${b.dont[key]}</figcaption>
        </figure>`;
	const colourRows = (Object.keys(COLOURS.dark) as (keyof (typeof COLOURS)['dark'])[]).map((part) => [
		b.colourNames[part],
		swatch(COLOURS.dark[part]),
		swatch(COLOURS.light[part]),
		part === 'background' ? '' : `${ratio(COLOURS.dark[part], COLOURS.dark.background, code)}, ${ratio(COLOURS.light[part], COLOURS.light.background, code)}`
	]);
	return `    <h1 class="display">${b.title}</h1>
    <p class="lead">${b.lead}</p>

    <h2 id="logo-files">${b.logoTitle}</h2>
    <p>${b.logoLead}</p>
    <h3>${b.fullLogo}</h3>
    <div class="brand-grid">${both(b.fullLogo, 'logo', LOGO_W, 56, ['64h', '128h', '256h'])}
    </div>
    <h3>${b.mark}</h3>
    <div class="brand-grid">${both(b.mark, 'mark', 72, 72, ['64', '128', '256', '512'])}
    </div>
    <h3>${b.appIcon}</h3>
    <div class="brand-grid">
        <figure class="brand-tile">
          <div class="brand-bg brand-plain"><img src="${F}/svg/app-icon.svg" width="72" height="72" alt="${esc(b.appIcon)}"></div>
          <figcaption>${file(b.appIcon, `${F}/svg/app-icon.svg`, 'SVG')}, ${file(b.appIcon, `${F}/svg/favicon.svg`, 'favicon SVG')}, ${pngs(b.appIcon, 'app-icon', ['16', '24', '32', '48', '64', '128', '180', '192', '256', '512', '1024'])}, ${file(b.appIcon, `${F}/png/favicon.ico`, 'favicon.ico')}, ${file(b.appIcon, `${F}/png/app-icon.ico`, 'ICO')}, ${file(b.appIcon, `${F}/png/app-icon.icns`, 'ICNS')}</figcaption>
        </figure>
    </div>

    <h2 id="one-colour">${b.monoTitle}</h2>
    <p>${b.monoLead}</p>
    <h3>${b.monoLogo}</h3>
    <div class="brand-grid">${both(b.monoLogo, 'logo-mono', LOGO_W, 56, ['64h', '128h', '256h'])}
    </div>
    <h3>${b.monoMark}</h3>
    <div class="brand-grid">${both(b.monoMark, 'mark-mono', 72, 72, ['64', '128', '256', '512'])}
    </div>
    <p class="brand-zip"><a class="btn-link" href="/brand/neopbx-logo.zip" download>${b.zip}</a> <span>(${formatBytes(zipBytes, code)})</span><br>${b.zipNote}</p>

    <h2 id="clear-space-and-size">${b.spaceTitle}</h2>
    <p>${b.spaceText}</p>
    <figure class="brand-space">
      <div class="brand-bg brand-light"><span class="space-box"><img src="${F}/svg/logo-on-light.svg" width="${LOGO_W}" height="56" alt="${esc(b.spaceAlt)}"></span></div>
    </figure>
    <p>${b.sizeText}</p>

    <h2 id="what-not-to-do">${b.dontTitle}</h2>
    <p>${b.dontLead}</p>
    <div class="brand-grid brand-donts">${dont('recolour')}${dont('stretch')}${dont('rotate')}${dont('shadow')}${dont('outline')}${dont('gradient')}${dont('pill')}${dont('small')}
    </div>

    <h2 id="colours">${b.coloursTitle}</h2>
    <p>${b.coloursLead}</p>
${table(b.colourHead, colourRows)}

    <h2 id="font">${b.fontTitle}</h2>
    <p>${b.fontText}</p>

    <h2 id="one-family-with-neodesk">${b.familyTitle}</h2>
    <p>${b.familyText(NEODESK_GUIDE[code] ?? NEODESK_GUIDE.en)}</p>`;
}

/** Whether the guide has its text in a language. */
export const hasBrand = (code: string) => code in LOGO;

/** Every page of the guide in one language; prefix is the language's, such as /de. */
export function brandPages(code: string, _prefix: string, zipBytes: number): BrandPage[] {
	const b = LOGO[code] ?? LOGO.en;
	return [{ slug: '', path: brandPath(''), title: b.title, pageTitle: b.pageTitle, description: b.description, main: logoMain(code, zipBytes), sources: ['src/brand.ts', 'src/brand-shared.ts', 'src/brand.css', 'public/brand/files'] }];
}

/**
 * What is wrong with the logo's colours, for the build to stop on: every shape reaches
 * 3:1 against its background, as graphics must, and the wordmark 4.5:1, as text must.
 */
export function brandProblems() {
	const problems: string[] = [];
	for (const [theme, c] of Object.entries(COLOURS)) {
		for (const part of ['square', 'circle', 'overlap'] as const) if (contrast(c[part], c.background) < 3) problems.push(`src/brand.ts: the ${part} on ${theme} reaches less than 3:1`);
		if (contrast(c.wordmark, c.background) < 4.5) problems.push(`src/brand.ts: the wordmark on ${theme} reaches less than 4.5:1`);
	}
	return problems;
}
