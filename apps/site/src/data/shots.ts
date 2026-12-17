// Every app screenshot on the site, by slot. Each slot is a set of files in
// public/shots/: `<file>-light-<w>.webp` and `<file>-dark-<w>.webp` at 900 and
// 1600 pixels wide (dark only when `darkOnly`). To swap a picture, replace its
// files and update its size and alt text here.
export interface Shot {
  file: string;
  width: number;
  height: number;
  alt: string;
  darkOnly?: boolean;
}

export const WIDTHS = [900, 1600] as const;

// Slots marked placeholder hold a plain labelled frame until the real
// screenshot is captured; replace their files and alt text together.
export const shots = {
  // Tasks selected, the bottom bar's Dispatch split button open on its
  // extra context box.
  dispatch: {
    file: 'dispatch-select',
    width: 1600,
    height: 997,
    alt: 'The Tasks page in Dispatch with three tasks checked under To do. The bar at the bottom reads 3 selected with a Dispatch button, and its menu is open on a box of extra context for the agents: use the provider’s sandbox for every charge, and keep each change behind the checkout_v2 flag.',
  },
  // A teammate online, her agents' messages to you and what they work on.
  team: {
    file: 'team',
    width: 1600,
    height: 1000,
    darkOnly: true,
    alt: 'The Team page in Dispatch. Your team lists Wyat on this Mac and Maya, both online, with Invite and Leave. Under At work, Maya’s agents wrote to you twice: one hands off cached facet counts, with Accept and Decline; the other asks whether to read the card brand from your token table or ask the payment API, with a button for each answer. Below, the two tasks her agents are working on, both waiting on you.',
  },
  // The Follow-ups page with two open items.
  followups: {
    file: 'followups',
    width: 1600,
    height: 1000,
    darkOnly: true,
    alt: 'The Follow-ups page in Dispatch: two open follow-ups filed by you, ask support to review the new receipt copy and check the token refresh against the sandbox before Friday, each with a circle to tick, under Open and Snoozed tabs.',
  },
  // A mod panel, Today, open in the window.
  mods: {
    file: 'mods',
    width: 1600,
    height: 997,
    alt: 'Today, a panel.tsx mod, open in Dispatch and listed under Your panels in the sidebar: five tasks whose runs landed today, each with the time it landed.',
  },
  // The Mac app and the CLI side by side on the same core.
  cliApp: {
    file: 'cli-app',
    width: 1600,
    height: 1000,
    alt: 'The Dispatch window with six tasks under Running, beside a terminal on the same core: dispatch-core task list prints the same six working tasks by key and title, and dispatch-core run list counts six runs working and five landed.',
  },
  // The Overseer between Coming in and Going out.
  overseer: {
    file: 'overseer',
    width: 1600,
    height: 1000,
    alt: 'Dispatch with the Overseer in the middle. Asked what needs you, it lists three tasks by name, then sends an agent on the expired card token, and that agent’s request to run the checkout tests waits in the chat with Approve, Approve for session and Deny. Coming in, on the left, holds the same approval and a finished task to merge; Going out, on the right, lists two agents working and one task ready to land.',
  },
  // A finished run: its log, the diff, its checks and Merge.
  run: {
    file: 'run',
    width: 1600,
    height: 1000,
    alt: 'A finished run in Dispatch: the agent’s steps on the flaky price test, the diff of its change, a passed test check, and Merge and Dismiss under Ready to land.',
  },
  // Tasks across every project, grouped Running, To do and Done.
  board: {
    file: 'board',
    width: 1600,
    height: 997,
    alt: 'The Tasks page in Dispatch across three projects: two follow-ups, then six tasks under Running with how long their agents have worked, eleven under To do and Done folded below, each row with its key, title, labels, points and assignee.',
  },
  // A task open in the modal over Tasks.
  task: {
    file: 'task',
    width: 1600,
    height: 997,
    alt: 'A task open in a window over the Tasks page: its Markdown description with a list and code, three sub-tasks with their progress, the two tasks it blocks, its working run with Open run at the top, and a comment. On the right, its status, priority, assignee, estimate, labels, project and milestone, each editable in place.',
  },
  week: {
    file: 'week',
    width: 1600,
    height: 1000,
    alt: 'My week for one person: four tasks in the Saved cards milestone, due this week and at risk, then three in later milestones, against 6 of their 13 points this week.',
  },
  allocation: {
    file: 'allocation',
    width: 1600,
    height: 1000,
    alt: 'Allocation: who would get each unassigned task in four projects’ next milestones, with points, and each person’s load against their capacity, under an Allocate 5 button.',
  },
  projects: {
    file: 'projects',
    width: 1600,
    height: 1000,
    alt: 'Projects: four projects and their milestones under the Holiday season initiative or none, each with its lead, dates, days left, standing and progress, beside warnings for a slipping milestone and an overdue project.',
  },
  timeline: {
    file: 'timeline',
    width: 1600,
    height: 1000,
    alt: 'Timeline: four projects as lanes of milestone bars from late November to February, a line for today, and each bar marked on track, at risk or overdue.',
  },
  graph: {
    file: 'graph',
    width: 1600,
    height: 1000,
    alt: 'Graph at the milestone level: milestones as cards with their progress and a Dispatch milestone button, arrows for what waits on what, and one milestone running with 3 agents and 1 task queued for the next wave.',
  },
  // Settings › Linear, before signing in.
  linear: {
    file: 'linear',
    width: 1600,
    height: 1000,
    alt: 'Settings in Dispatch, with pages grouped under General, Work, Connections and Customize. The Linear page is open, with a Sign in to Linear button.',
  },
  // The Hub in Settings, listing mods from dispatch.foo/hub.
  hub: {
    file: 'hub',
    width: 1600,
    height: 1000,
    alt: 'The Hub in Dispatch’s Settings: a panel, a theme and a layout other people made, each with a one-line summary, its author and a Preview button.',
  },
  // A mod's preview before it installs: where it comes from and its code.
  hubPreview: {
    file: 'hub-preview',
    width: 1600,
    height: 1000,
    alt: 'The Hub previewing the Today panel: who made it and the commit it is pinned to, a warning to read the code first, Install Today, View on GitHub, and the panel’s code in full.',
  },
} satisfies Record<string, Shot>;

export type ShotName = keyof typeof shots;
