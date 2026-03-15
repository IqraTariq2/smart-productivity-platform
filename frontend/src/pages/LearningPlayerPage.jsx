import { useParams } from 'react-router-dom';

function LearningPlayerPage() {
  const { courseId } = useParams();

  const lessons = [
    { id: '1', title: 'Welcome & course overview', duration: '5:32' },
    { id: '2', title: 'Setting up your environment', duration: '8:17' },
    { id: '3', title: 'First React component', duration: '12:03' },
    { id: '4', title: 'Understanding state & props', duration: '15:20' },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-900">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 px-4 pb-8 pt-20 sm:px-6 lg:px-8">
        <div className="grid flex-1 gap-4 lg:grid-cols-[2fr,1fr]">
          <section className="flex flex-col gap-4">
            <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-slate-800 shadow-soft">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/40 via-slate-900 to-accent-500/40" />
              <div className="relative flex h-full w-full items-center justify-center">
                <button className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-soft hover:bg-white">
                  ▶
                </button>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-slate-950/70 via-slate-900/10 to-transparent p-4 text-xs text-slate-100">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">
                    Lesson 1 • Welcome & course overview
                  </p>
                  <p className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-medium">
                    {courseId && `Course #${courseId}`}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-300">
                  <span>00:48 / 05:32</span>
                  <div className="h-1 flex-1 rounded-full bg-slate-700">
                    <div className="h-full w-1/5 rounded-full bg-primary-400" />
                  </div>
                  <span>1x</span>
                </div>
              </div>
            </div>
            <div className="rounded-3xl bg-slate-800/80 p-4 text-xs text-slate-100 shadow-soft">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-200">
                Lesson notes
              </p>
              <p className="mt-2 text-slate-200">
                Use this space to follow along, capture key ideas, and highlight
                parts you want to revisit. Notes stay synced with your
                progress.
              </p>
            </div>
          </section>
          <aside className="flex flex-col gap-3 rounded-3xl bg-slate-950/60 p-4 text-xs text-slate-100 shadow-soft">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-200">
                Curriculum
              </p>
              <p className="rounded-full bg-slate-800/80 px-2 py-0.5 text-[11px]">
                12% complete
              </p>
            </div>
            <div className="space-y-1 overflow-y-auto rounded-2xl bg-slate-900/70 p-2">
              {lessons.map((lesson, idx) => (
                <button
                  key={lesson.id}
                  className={[
                    'flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition',
                    idx === 0
                      ? 'bg-primary-500/20 text-slate-50 ring-1 ring-primary-400/40'
                      : 'bg-transparent text-slate-200 hover:bg-slate-800/70',
                  ].join(' ')}
                >
                  <span className="mr-2 text-[11px] text-slate-400">
                    {idx + 1}.
                  </span>
                  <span className="flex-1 text-xs">{lesson.title}</span>
                  <span className="text-[11px] text-slate-400">
                    {lesson.duration}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default LearningPlayerPage;

