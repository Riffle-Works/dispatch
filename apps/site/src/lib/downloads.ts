// The one place the site names the app's version and where to get it.
// Releases on wsoule/dispatch also hold the old app, so `latest` cannot be
// trusted to point at this one: the DMG link names its tag outright.
export const VERSION = '1.0.16';

export const RELEASES = 'https://github.com/wsoule/dispatch/releases';

export const DMG = `${RELEASES}/download/app-v${VERSION}/Dispatch_${VERSION}_universal.dmg`;

// The macOS install lines: Homebrew first, the script for Macs without it.
export const BREW = 'brew install --cask wsoule/tap/dispatch';
export const INSTALL = 'curl -fsSL https://dispatch.foo/install.sh | sh';

// Where each piece's source lives.
export const CORE_REPO = 'https://github.com/wsoule/dispatch-core';
export const APP_REPO = 'https://github.com/wsoule/dispatch-app';
export const SERVER_REPO = 'https://github.com/wsoule/dispatch-server';
export const PLUGIN = 'https://github.com/wsoule/dispatch-plugin';

export const TEAM_SERVER = 'https://team.dispatch.foo';
