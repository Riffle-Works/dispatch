import { VERSION } from '../lib/downloads';

// Releases for /changelog and llms.txt, newest first.
export interface Release {
  v: string;
  title: string;
  points: string[];
}

export const releases: Release[] = [
  {
    v: VERSION,
    title: 'Dispatch a milestone',
    points: [
      'Dispatch milestone on the Graph starts agents on every task that is ready.',
      'Each next task starts on its own when what it waits on lands, until the milestone is done.',
      'The card shows how many are running and queued; Stop is under ▾.',
    ],
  },
  {
    v: '1.0.18',
    title: 'Cloud machines',
    points: [
      'Add your own box over SSH, or a Railway server, with `dispatch-core cloud add`; runs on shared projects can start there.',
      'Copying sign-ins, joining teams and starting runs on another machine each need your approval.',
      'Set when the Mac counts as busy with `dispatch-core machine pace set`, or turn it off.',
      'Tasks with a live run show under Running, and checkboxes are easier to see.',
    ],
  },
  {
    v: '1.0.17',
    title: 'Tasks first',
    points: [
      'Tasks opens first: Running, To do and Done, with follow-ups on top.',
      'Click a task to open it in a window over the list.',
      'Every run gets a security review; findings show on the run and the task.',
      'Watch a command or a run, and get told when it changes.',
      'When the Mac is busy, new runs wait and start on their own when it calms.',
    ],
  },
  {
    v: '1.0.16',
    title: 'Dispatch many at once',
    points: [
      'Select several tasks and dispatch them together.',
      'Give a dispatch extra context from the Dispatch button’s menu.',
      'Settings › Connectors: choose which MCP servers runs and the Overseer get.',
      'Settings › Skills: see which skills agents load.',
      'Attach images and files when you talk to the Overseer.',
    ],
  },
  {
    v: '1.0.15',
    title: 'Dispatch from anywhere in the app',
    points: [
      'Dispatch a task from its page, an issue row, ⌘K or the d key.',
      'Agents no longer end early by backgrounding jobs, and a run sent back no longer stops on an empty reply.',
    ],
  },
  {
    v: '1.0.14',
    title: 'Faster everywhere',
    points: [
      'The Overseer keeps its agent warm between messages and shows replies as they are written.',
      'Big boards list five times faster, and the app stops fetching whole lists again on every change.',
      'Every agent thinks at medium effort, and the phone app is restyled.',
    ],
  },
  {
    v: '1.0.13',
    title: 'More on the phone',
    points: [
      'A paired phone reads docs and milestones and moves tasks across the board.',
      'Phone notifications for what waits on you, failed runs and runs ready to merge. Off by default; switch them on in the phone’s Mac tab.',
    ],
  },
  {
    v: '1.0.12',
    title: 'Hub panels, and names instead of ids',
    points: [
      'A panel installed from the Hub shows under Your panels, with Open and Remove.',
      'My week, Graph, the run view, Allocation, Issues and Follow-ups show task keys and names, never internal ids.',
    ],
  },
  {
    v: '1.0.11',
    title: 'Tasks open where you are',
    points: [
      'A task opens in a window over the page you are on, and closes back to it.',
      'Every field is editable in place: title, description, status, priority, assignee, estimate, dates, labels and placement.',
      'Descriptions and comments render Markdown.',
    ],
  },
  {
    v: '1.0.10',
    title: 'An Overseer per project, and a workspace per session',
    points: [
      'The Overseer names tasks and projects instead of ids, asks for approvals with buttons in the chat, keeps your past conversations and shows its project in the header.',
      'A Main Overseer hands work to an Overseer per project and passes your messages into running sessions. Folders inside a monorepo can be projects.',
      'Each session has panes for its terminal, its background commands and subagents, a side chat, a browser and an iOS simulator when you ask for one.',
      'Old worktrees are cleaned up, with a Worktrees page in Settings to see and set it.',
      'A guided setup, notifications you can dismiss, and an Overseer that can delete sessions.',
      'Linear sync fixes, and fields edit both ways.',
    ],
  },
  {
    v: '1.0.9',
    title: 'Follow-up fixes',
    points: [
      'The welcome shows only on new installs.',
      'Removing a project closes its follow-ups.',
      'Follow-up actions say when they fail, and making one a task never makes two.',
    ],
  },
  {
    v: '1.0.8',
    title: 'A first-run welcome',
    points: [
      'New installs get a welcome: look, agents, notifications, your projects, your iPhone and a few keys.',
      'One click connects Claude Code, Codex, Cursor and Claude Desktop to Dispatch.',
      'Pin any page to the sidebar.',
      'Settings are laid out like Linear’s, with Customize inside.',
      'New tasks show their key, like STO-12, right away.',
    ],
  },
  {
    v: '1.0.7',
    title: 'Follow-ups, and a quieter sidebar',
    points: [
      'Follow-ups: the todos your sessions and runs leave you, in one list. Mark one done, snooze it or make it a task.',
      'The sidebar keeps Overseer, Issues, My week, Follow-ups and your projects. The rest is under More or ⌘K.',
      'The Overseer opens as the conversation alone; ⌘[ and ⌘] bring back Coming in and Going out.',
    ],
  },
  {
    v: '1.0.6',
    title: 'Issues, the Linear way',
    points: [
      'A list and a board with grouping, ordering, drag and drop, nested sub-issues and keys like STO-123.',
      'An issue page where every field is editable, with relations, attachments and links.',
      'One activity feed with history and comment threads, reactions and @mentions.',
      'Property pickers for status, priority, assignee, labels, estimate, due date, project, milestone and cycle, each a keystroke away.',
      'Under it: saved views, cycles, triage, templates, recurring tasks, an inbox, GitHub links and a full Linear import.',
    ],
  },
  {
    v: '1.0.5',
    title: 'A new window',
    points: [
      'Dispatch moves to a fast, dense window built with Tauri and React, with every panel brought over.',
      'Graph is back: tasks laid out by what blocks what, with pan, zoom and Copy as Mermaid.',
      'Pair your iPhone from Settings with a QR code.',
      'Browse, preview, install and remove mods from the Hub.',
    ],
  },
  {
    v: '1.0.4',
    title: 'Any agent works the queue',
    points: [
      'One command, dispatch-core mcp install, adds Dispatch to Claude Code, Codex, Cursor or Claude Desktop.',
      'Agents take work from the queue: next task, claim, release and edit.',
      'Agents ask the Overseer for new tasks instead of making them.',
      'The Overseer says what it waits on you for.',
    ],
  },
  {
    v: '1.0.3',
    title: 'No more freezes',
    points: [
      'The core no longer freezes when an Overseer conversation ends while it waits on you.',
      'One stuck call cannot stall the others, and a stop signal always stops the core.',
      'Phone pairing shows a QR code.',
    ],
  },
  {
    v: '1.0.2',
    title: 'The app updates itself',
    points: [
      'Dispatch offers each new release and installs it. Running agents keep running.',
      'Customize: one place for your coding agent, your mods, the Hub and undo.',
      'Nine bugs fixed that real Claude Code, Codex and Overseer runs found.',
      'Agents ask the Overseer for a task, and it makes one, points to one that exists, or says why not.',
    ],
  },
  {
    v: '1.0.1',
    title: 'Your team, and agents that talk',
    points: [
      'The Team view: each coworker, whether they are online, and their agents live. Follow a run, leave a note on its task, or message the agent.',
      'The Hub: browse and install mods other people made, each pinned to a commit.',
      'Sign in to Linear and connect projects from Settings, with no API key.',
      'Mail wakes a running agent. Claude Code hears a message at its next tool call, Codex when its turn ends, and an idle run starts a turn to answer it.',
      'Ask and wait: an agent can ask a teammate or another agent a question and wait for the answer, and a message can carry a deadline.',
      'Sessions say what they are for, so your agent can find the right agent to ask by what it does.',
      'Words from outside your core are fenced off from your own, so a message cannot pass for an instruction from you.',
      'Teammates need 1.0.1 for mail. Until everyone on a project updates, mail waits and names who must update.',
    ],
  },
  {
    v: '1.0.0',
    title: 'The rewrite',
    points: [
      'A new native macOS app. Every panel is a small JavaScript file and every theme is a file, so you or your agent can change any of it.',
      'Each person talks to their own Overseer. It plans, creates tasks, sends Claude Code or Codex, and flags you only when a task needs your input.',
      'Finished work lands as a GitHub pull request after your project’s own checks pass. Review comments on the pull request go back to the agent.',
      'Planning moves into the app: My week, Allocation, Projects, Timeline and Graph.',
      'Teams on a hosted server at team.dispatch.foo that stores only end-to-end encrypted data. Sign in with Linear.',
      'Two-way Linear sync.',
    ],
  },
];
