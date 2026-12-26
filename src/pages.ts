// The site's small pages on the www host: /imprint/ and /privacy/, each in every
// language. They name the operator of neopbx.org, the same as for neode.sk; what the
// operator has not written down is not on the pages.

const esc = (s: unknown) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const SITE_PAGES = ['imprint', 'privacy'] as const;
export type SitePageSlug = (typeof SITE_PAGES)[number];

export interface SitePage {
	slug: SitePageSlug;
	/** The h1, and the name in the footer */
	title: string;
	/** <title>, at most 60 characters, unlike any other page's */
	pageTitle: string;
	/** The meta description, at most 155 characters */
	description: string;
	/** The title on the link preview image; no other page has the same */
	previewTitle: string;
	main: string;
}

/** What the pages link to, in the page's language */
export interface SitePageContext {
	/** One of these pages in the page's language */
	page: (slug: SitePageSlug) => string;
}

/** Who runs the site: the imprint and the privacy page name them */
const COMPANY = { name: 'Rath & Blume GbR', street: 'Weingärten 22', city: '31134 Hildesheim', email: 'support@neode.sk' };

const mail = (address: string) => `<a href="mailto:${address}">${address}</a>`;
const to = (href: string, text: string) => `<a href="${esc(href)}">${esc(text)}</a>`;
const head = (title: string, lead: string) => `    <h1 class="display">${esc(title)}</h1>\n    <p class="lead">${lead}</p>`;
const h2 = (id: string, text: string) => `    <h2 id="${id}">${esc(text)}</h2>`;
const p = (html: string) => `    <p>${html}</p>`;
const address = (country: string) => `    <address class="page-address">${esc(COMPANY.name)}<br>${esc(COMPANY.street)}<br>${esc(COMPANY.city)}<br>${esc(country)}</address>`;

function en(c: SitePageContext): SitePage[] {
	return [
		{
			slug: 'imprint',
			title: 'Imprint',
			pageTitle: 'Imprint - NeoPBX',
			description: 'Who runs neopbx.org and the NeoPBX project: Rath & Blume GbR in Hildesheim, Germany, with the address and how to reach us.',
			previewTitle: 'Imprint',
			main: [
				head('Imprint', 'Who runs neopbx.org and the NeoPBX project.'),
				h2('provider', 'Provider'),
				address('Germany'),
				h2('contact', 'Contact'),
				p(`Email: ${mail(COMPANY.email)}`),
				h2('more', 'See also'),
				p(`${to(c.page('privacy'), 'Privacy of this website')} says what neopbx.org records about a visit.`)
			].join('\n')
		},
		{
			slug: 'privacy',
			title: 'Privacy of this website',
			pageTitle: 'Privacy of this website - NeoPBX',
			description: 'What neopbx.org records about a visit: the web server\'s log, and what happens when you follow a link or write to us.',
			previewTitle: 'Privacy of this website',
			main: [
				head('Privacy of this website', 'What neopbx.org and docs.neopbx.org record about a visit.'),
				h2('who', 'Who is responsible'),
				address('Germany'),
				p(`Email: ${mail(COMPANY.email)}`),
				h2('log', 'The web server\'s log'),
				p('The web server logs every request with the visitor\'s IP address, like most web servers, and deletes these logs after 90 days. Copies in our encrypted nightly backup are kept for up to four months.'),
				h2('basis', 'Why we may do this'),
				p('We keep the log to run the site and keep it safe. The legal basis is our legitimate interest, Article 6(1)(f) of the GDPR.'),
				h2('elsewhere', 'Links'),
				p('Fonts, styles and scripts come from this site itself. The source code of NeoPBX is on GitHub: when you follow a link there, GitHub receives your request and its own privacy terms apply.'),
				h2('email', 'When you write to us'),
				p('We use your address and what you write to answer you.'),
				h2('rights', 'Your rights'),
				p(`Under the GDPR you can ask us what we store about you, and to correct, delete or restrict it, and you can object to its use. Write to ${mail(COMPANY.email)}. You can also complain to a data protection authority.`)
			].join('\n')
		}
	];
}

function de(c: SitePageContext): SitePage[] {
	return [
		{
			slug: 'imprint',
			title: 'Impressum',
			pageTitle: 'Impressum - NeoPBX',
			description: 'Wer neopbx.org und das Projekt NeoPBX betreibt: die Rath & Blume GbR in Hildesheim, mit Anschrift und Kontakt.',
			previewTitle: 'Impressum',
			main: [
				head('Impressum', 'Wer neopbx.org und das Projekt NeoPBX betreibt.'),
				h2('provider', 'Anbieter'),
				address('Deutschland'),
				h2('contact', 'Kontakt'),
				p(`E-Mail: ${mail(COMPANY.email)}`),
				h2('more', 'Siehe auch'),
				p(`${to(c.page('privacy'), 'Datenschutz dieser Website')} nennt, was neopbx.org über einen Besuch aufzeichnet.`)
			].join('\n')
		},
		{
			slug: 'privacy',
			title: 'Datenschutz dieser Website',
			pageTitle: 'Datenschutz dieser Website - NeoPBX',
			description: 'Was neopbx.org über einen Besuch aufzeichnet: das Log des Webservers, und was bei Links und E-Mails passiert.',
			previewTitle: 'Datenschutz dieser Website',
			main: [
				head('Datenschutz dieser Website', 'Was neopbx.org und docs.neopbx.org über einen Besuch aufzeichnen.'),
				h2('who', 'Wer verantwortlich ist'),
				address('Deutschland'),
				p(`E-Mail: ${mail(COMPANY.email)}`),
				h2('log', 'Das Log des Webservers'),
				p('Der Webserver protokolliert jede Anfrage mit der IP-Adresse des Besuchers, wie die meisten Webserver, und löscht diese Logs nach 90 Tagen. Kopien in unserem verschlüsselten nächtlichen Backup bleiben bis zu vier Monate erhalten.'),
				h2('basis', 'Warum wir das dürfen'),
				p('Das Log brauchen wir, um die Website zu betreiben und zu schützen. Rechtsgrundlage ist unser berechtigtes Interesse, Artikel 6 Absatz 1 Buchstabe f DSGVO.'),
				h2('elsewhere', 'Links'),
				p('Schriften, Styles und Skripte kommen von dieser Website selbst. Der Quellcode von NeoPBX liegt auf GitHub: Folgst du einem Link dorthin, erhält GitHub deine Anfrage, und es gelten seine eigenen Datenschutzbestimmungen.'),
				h2('email', 'Wenn du uns schreibst'),
				p('Wir nutzen deine Adresse und das, was du schreibst, um dir zu antworten.'),
				h2('rights', 'Deine Rechte'),
				p(`Nach der DSGVO kannst du von uns Auskunft darüber verlangen, was wir über dich speichern, und es berichtigen, löschen oder einschränken lassen, und du kannst der Nutzung widersprechen. Schreib an ${mail(COMPANY.email)}. Du kannst dich außerdem bei einer Datenschutzaufsichtsbehörde beschweren.`)
			].join('\n')
		}
	];
}

const BY_LOCALE: Record<string, (c: SitePageContext) => SitePage[]> = { en, de };

/** Whether these pages exist in a language */
export const hasSitePages = (code: string) => code in BY_LOCALE;

/** The pages in one language */
export const sitePages = (code: string, c: SitePageContext): SitePage[] => (BY_LOCALE[code] ?? en)(c);

/** The pages' names in a language, for the footer, without building them */
export function sitePageTitles(code: string): Record<SitePageSlug, string> {
	const blank: SitePageContext = { page: (x) => `/${x}/` };
	return Object.fromEntries(sitePages(code, blank).map((x) => [x.slug, x.title])) as Record<SitePageSlug, string>;
}
