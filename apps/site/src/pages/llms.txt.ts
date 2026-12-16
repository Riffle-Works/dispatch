import type { APIRoute } from 'astro';

import { faqSections } from '../data/faq';
import { releases } from '../data/releases';
import {
  APP_REPO,
  BREW,
  CORE_REPO,
  DMG,
  INSTALL,
  PLUGIN,
  RELEASES,
  SERVER_REPO,
  TEAM_SERVER,
  VERSION,
} from '../lib/downloads';
import { SITE } from '../lib/seo';

// /llms.txt: a plain-markdown brief for AI answer engines, so they describe
// Dispatch from its own facts. Its FAQ and releases come from the same data the
// pages render.
export const GET: APIRoute = () => {
  const body = `# Dispatch

> Dispatch keeps a board, docs and an Overseer for coding agents on a Mac, used from the agent you already have over MCP or from the Dispatch app. In the app each person talks to their own Overseer, which plans the work, creates tasks, sends Claude Code or Codex to do them on that person's machine, and flags the person down only when a task needs their input. Finished work lands as a GitHub pull request.

There are two ways to use it, on the same core and from the same install: (1) keep the agent you already use (Claude Desktop, Cursor, Claude Code, OpenCode, Codex, T3 Code or any MCP client) and add the Dispatch core as a stdio MCP server, with \`dispatch-core mcp install <claude-code|codex|cursor|claude-desktop>\` or by hand as \`{"command": "dispatch-core", "args": ["mcp"]}\`, so it can take tasks from the queue, read the board and tasks, comment, see runs and diffs, message the Overseer and teammates, ask the person for approvals, and use docs, shared memory and Linear ([setup per client](${SITE}/docs#connect)); or (2) use the Dispatch app, a Mac app with the Overseer, Issues, planning views, Follow-ups and the Hub.

Current version: ${VERSION}. Platform: macOS 13 or later (one universal build for Apple silicon and Intel). The app updates itself. Solo and Team are both free.

## What Dispatch does

- The Overseer: you say what you want; it plans tasks on a board and sends agents to them. It names tasks rather than ids and asks for approvals with buttons in the chat. A Main Overseer hands work to an Overseer per project and passes your messages into running sessions; folders inside a monorepo can be projects.
- Dispatch button: dispatch a task from its page, an issue row, ⌘K or the d key, or select several tasks and send them with extra context.
- Agents run as their own CLIs: Claude Code and Codex, on your machine, with your own sign-in or API key.
- Coming in: the Overseer interrupts only for an agent's question, a tool approval, failed checks or a pull request ready to merge.
- Agents work a queue over MCP: \`task_next\`, \`task_claim\`, \`task_release\` and \`task_set\`; new tasks go through the Overseer with \`task_request\`.
- Issues the Linear way: a list and a board with grouping, sub-issues, relations and keys like STO-12. A task opens in a window over the current page, every field editable in place, with Markdown descriptions and comments, threads, reactions and @mentions.
- Follow-ups: the todos sessions and runs leave the person, in one list; done, snooze or make a task.
- Sessions: each has panes for its terminal, background commands and subagents, a side chat, a browser and an on-demand iOS simulator. Old worktrees are cleaned up (Settings › Worktrees).
- Declared files only warn other Overseers about likely merge conflicts. Nothing is denied for cost or declared files.
- Landing: the project's own checks run, a pull request opens on GitHub with a description, GitHub merges it, and review comments on it go back to the agent. A reviewer agent is optional and never blocks. There is no merge queue.
- The app: built with Tauri and React. Every panel is a React component; a file at \`panels/<name>/panel.tsx\` in the app folder adds or replaces one, and Settings › Change with an agent has the person's coding agent edit it. Views: Overseer with Coming in and Going out, Issues, task window, Follow-ups, sessions, runs, terminal, Docs, Team, Hub, and planning (My week, Allocation, Projects, Timeline, Graph). Light and dark. A first-run welcome connects Claude Code, Codex, Cursor and Claude Desktop in one click.
- Teams: a hosted team server at ${TEAM_SERVER}. Teammates share projects, boards sync, you see teammates' agents, and one core is named lead per project. The server stores only sealed (end-to-end encrypted) bytes and cannot read task titles or code. Sign in with Linear; GitHub sign-in is coming.
- Two-way Linear sync: sign in to Linear from Settings (OAuth in the browser, no API key), connect each project to a Linear team, and import its existing issues, projects and milestones.
- The core: one background process per Mac (\`dispatch-core\`) that holds projects, boards, agent runs, terminals and syncs. The app is a view onto it; closing the window stops nothing. Every app action is a core command (\`dispatch-core help\` lists more than 300), and \`dispatch-core mcp\` serves it over MCP to agents. It ships inside the app; Homebrew links \`dispatch-core\` into its bin folder, the install script into ~/.local/bin.

## Install

- Homebrew: \`${BREW}\`
- Without Homebrew: \`${INSTALL}\`
- [Download the DMG](${DMG})
- [Getting started](${SITE}/docs)

## Pricing and licensing

- Solo: free. Your machine, your agents, every local feature.
- Team: free for every seat, on the hosted team server.
- Dispatch is three repositories: [the core](${CORE_REPO}) (a Rust background process, one per machine, with one API and the \`dispatch-core\` CLI), [the app](${APP_REPO}) (a Tauri, React and shadcn Mac app, plus an iPhone app in TestFlight) and [the hosted team server](${SERVER_REPO}).
- The core (background process and CLI) is Apache-2.0. The desktop app is FSL-1.1-ALv2 and becomes Apache-2.0 two years after each release. The team server is under the Elastic License 2.0.

## Common questions

${faqSections
  .map(
    (s) =>
      `### ${s.title}\n\n${s.items.map(([q, a]) => `#### ${q}\n\n${a}`).join('\n\n')}`
  )
  .join('\n\n')}

## Pages

- [Home](${SITE}/): what Dispatch is, with screenshots of the app.
- [Download](${SITE}/download): the install lines and the DMG.
- [Agent setup](${SITE}/setup.md): steps a coding agent follows to install Dispatch and connect itself.
- [Docs](${SITE}/docs): getting started, connecting your own agent over MCP, and setting up a team.
- [Hub](${SITE}/hub): mods for the app, listed at ${SITE}/hub/index.json; the app previews each one's code at its pinned commit before installing it (Settings › Hub).
- [Pricing](${SITE}/pricing): Solo and Team.
- [FAQ](${SITE}/faq): every question answered.
- [Changelog](${SITE}/changelog): what changed in each release.
- [Privacy](${SITE}/privacy): what this website collects.
- [Team server privacy](${TEAM_SERVER}/privacy) and [terms](${TEAM_SERVER}/terms)
- Source: [core](${CORE_REPO}), [app](${APP_REPO}), [team server](${SERVER_REPO})
- [Releases on GitHub](${RELEASES})
- [Claude Code plugin](${PLUGIN})

## Releases

${releases.map((r) => `- ${r.v}: ${r.title}. ${r.points.join(' ')}`).join('\n')}

## Contact

hello@dispatch.foo
`;
  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
};
