// Today: the runs that landed or opened a pull request since midnight, newest
// first, with the time of day each one moved. Click a run to open it.
import { Empty, ListRow, PanelHeader } from '@dispatch/ui';
import { show, useCoreState, useRuns, useTasks } from 'dispatch';

// States that count: landed or merged, or a pull request waiting to merge.
const DONE = new Set(['landed', 'merged', 'pr-open']);
const WORD: Record<string, string> = {
  landed: 'Landed',
  merged: 'Merged',
  'pr-open': 'PR open',
};
const TONE: Record<string, string> = {
  landed: 'text-state-landing',
  merged: 'text-state-landing',
  'pr-open': 'text-state-ready',
};

// A time of day, `14:05`.
const clock = (ms: number) => {
  const d = new Date(ms);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};

export default function Today() {
  const core = useCoreState();
  const runs = useRuns();
  const tasks = useTasks();
  const midnight = new Date().setHours(0, 0, 0, 0);
  const today = runs
    .filter((r) => DONE.has(r.state) && r.updatedAtMs >= midnight)
    .sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  const title = (project: string, id: string) =>
    String(
      tasks.find((t) => t.project === project && t.id === id)?.fields.title ??
        'Untitled task'
    );

  return (
    <div className="flex h-full min-h-0 flex-col">
      <PanelHeader title="Today">
        <span className="text-muted-foreground font-book text-[12px] tabular-nums">
          {today.length}
        </span>
      </PanelHeader>
      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
        {core.state !== 'connected' ? (
          <Empty className="py-3">Not connected to the core.</Empty>
        ) : today.length === 0 ? (
          <Empty className="py-3">
            Nothing landed or opened a pull request today.
          </Empty>
        ) : (
          today.map((r) => (
            <ListRow
              key={r.id}
              role="button"
              onClick={() => {
                show('run', { run: r.id });
              }}
              status={<span className={TONE[r.state]}>{WORD[r.state]}</span>}
              title={title(r.project, r.task)}
              trailing={r.pr == null ? undefined : `#${String(r.pr.number)}`}
              date={clock(r.updatedAtMs)}
            />
          ))
        )}
      </div>
    </div>
  );
}
