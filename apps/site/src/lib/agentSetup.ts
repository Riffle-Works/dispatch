import { BREW, DMG, INSTALL } from './downloads';
import { SITE } from './seo';

// Where the setup prompt is served as plain text, and the one line people
// paste into their agent to follow it.
export const SETUP_URL = `${SITE}/setup.md`;
export const AGENT_LINE = `Set up Dispatch for me: follow ${SETUP_URL}`;

// The steps an agent follows to install Dispatch, connect itself and check
// both, served at /setup.md. Every command here exists in dispatch-core.
export const AGENT_SETUP = `# Set up Dispatch

You are a coding agent. Install Dispatch for the person you work with, connect yourself to it, check it works, and report back. Dispatch is a Mac app with a background core, \`dispatch-core\`, that keeps a task board and runs coding agents. It needs macOS 13 or later.

Run each step, check its result, and stop to ask the person only if a step fails twice. Do not use sudo and do not install Homebrew.

## 1. Install

If \`brew\` is on PATH:

    ${BREW}

Otherwise:

    ${INSTALL}

If neither works, give the person this link and wait for them to install it: ${DMG}

If \`dispatch-core\` is still not on PATH, use \`~/.local/bin/dispatch-core\` or \`/Applications/Dispatch.app/Contents/MacOS/dispatch-core\`.

## 2. Start it

    open -a Dispatch
    dispatch-core core status

\`core status\` should say the core is running. Any \`dispatch-core\` command starts the core when none runs. The app opens a welcome; the person finishes it in the window.

## 3. Connect yourself

    dispatch-core mcp install

This lists the agents found on this machine. Install into yourself: \`claude-code\`, \`codex\`, \`cursor\` or \`claude-desktop\`.

    dispatch-core mcp install claude-code

Running it again changes nothing. It backs up the agent's config before writing.

## 4. Add this project

If you are in a git repository:

    dispatch-core project add .

If it says the folder is already registered, that is fine.

## 5. Check

    dispatch-core mcp status
    dispatch-core project list

Your agent should show \`installed\`, and the project should be listed.

## 6. Report

In three lines or fewer: what was installed, which agent is connected, which project was added. Then tell the person to start a new session of this agent so the Dispatch tools load, and to open Dispatch and say what they want to its Overseer.
`;
