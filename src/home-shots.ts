// The pictures of the home page. The console's and the web caller's are parts of the docs'
// screenshots (content/screenshots), cut out at build time, so they follow a new
// screenshot. A new one with another layout needs a new box here. The apps' pictures are
// files of their own in content/home. src/home.html places one with {{shot:name}}.

export interface HomeShot {
	/** The file without its theme: "<file>-light.png" and "<file>-dark.png" */
	file: string;
	/** The part of it to show, in its pixels: left, top, width, height */
	box?: [number, number, number, number];
}

export const HOME_SHOTS = {
	caller: { file: 'content/screenshots/door-call' },
	numbers: { file: 'content/screenshots/calling-numbers', box: [234, 54, 1046, 518] },
	hours: { file: 'content/screenshots/forwarding-office-hours', box: [1450, 830, 1108, 740] },
	flow: { file: 'content/screenshots/docs-flows-try', box: [0, 125, 2880, 1675] },
	live: { file: 'content/screenshots/live-call-controls', box: [20, 142, 1262, 276] },
	transcript: { file: 'content/screenshots/call-mood', box: [620, 126, 1500, 1200] },
	appCall: { file: 'content/home/app-call' },
	appRinging: { file: 'content/home/app-ringing' },
	appTeam: { file: 'content/home/app-team' },
	appVoicemail: { file: 'content/home/app-voicemail' },
	desktopRinging: { file: 'content/home/desktop-ringing' }
} satisfies Record<string, HomeShot>;

export type HomeShotName = keyof typeof HOME_SHOTS;
