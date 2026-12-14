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
  // Placeholder: tasks selected, the bottom bar's Dispatch split button open
  // on its Extra context box.
  dispatch: {
    file: 'dispatch-select',
    width: 1600,
    height: 1000,
    alt: 'Placeholder for a screenshot: several tasks selected and dispatched together from the bottom bar, with extra context.',
  },
  // Placeholder: teammates online and their agents' messages with yours.
  team: {
    file: 'team',
    width: 1600,
    height: 1000,
    alt: 'Placeholder for a screenshot: teammates online, what their agents are doing, and a message between agents.',
  },
  // Placeholder: a mod panel, like Today, open in the window.
  mods: {
    file: 'mods',
    width: 1600,
    height: 1000,
    alt: 'Placeholder for a screenshot: the Today panel, a mod, open in the Dispatch window.',
  },
  // Placeholder: the Mac app and the CLI side by side on the same core.
  cliApp: {
    file: 'cli-app',
    width: 1600,
    height: 1000,
    alt: 'Placeholder for a screenshot: the Mac app and a terminal running dispatch-core, showing the same runs.',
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
  // Issues across every project, grouped by status.
  board: {
    file: 'board',
    width: 1600,
    height: 1000,
    alt: 'Issues in Dispatch across three projects, grouped into Draft, Ready, Working and In review, each row with its key, title, labels, points and assignee.',
  },
  // A task open in the modal over Issues.
  task: {
    file: 'task',
    width: 1600,
    height: 1000,
    alt: 'A task open in a window over the Issues list: its Markdown description with a checklist and code, three sub-issues with their progress, the two tasks it blocks, and a comment. On the right, its status, priority, assignee, estimate, labels, project and milestone, each editable in place.',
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
    alt: 'Graph at the milestone level: seven milestones as cards with their progress, arrows for what waits on what, and beside them the longest open chain, the tasks ready to start and the two that need you.',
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
