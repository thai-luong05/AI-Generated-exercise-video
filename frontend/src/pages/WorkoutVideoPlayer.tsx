import { Heart, Play, Pause } from "lucide-react";
import { AppNavbar } from "../components/AppNavbar"

export default function WorkoutVideoPlayer() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 md:px-6 lg:px-8 py-6">
            <AppNavbar />
            <div className="h-20" />
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold">Core &amp; Mobility</h1>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge>30 mins</Badge>
            <Badge>Beginner</Badge>
            <Badge>123 Calories</Badge>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 hover:bg-black/5"
          aria-label="Save workout"
          title="Save"
        >
          <Heart className="h-5 w-5" />
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-3 md:items-start">
        <div className="md:col-span-2">
          <div className="overflow-hidden rounded-xl border border-black/15">
            <div className="relative aspect-[16/9] w-full bg-gray-100">
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  type="button"
                  className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-md ring-1 ring-black/10"
                  aria-label="Play"
                  title="Play"
                >
                  <Play className="h-6 w-6" />
                </button>
              </div>

              <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                Image / Video Placeholder
              </div>
            </div>
          </div>
        </div>

        <aside className="md:col-span-1">
          <div className="rounded-xl border border-black/15 bg-white">
            <ul className="divide-y divide-black/10">
              <PlaylistRow title="Warm Up" time="0:00" />
              <PlaylistRow title="Lunges" time="2:23" />
              <PlaylistRow title="Jumping Jacks" time="4:10" active />
              <PlaylistRow title="Squats" time="6:04" />
              <PlaylistRow title="Jogging" time="9:12" />
              <PlaylistRow title="Cool Down" time="12:50" />
            </ul>
          </div>
        </aside>
      </div>

      <section className="mt-8">
        <h2 className="mb-4 text-2xl font-semibold">Squats</h2>

        <ol className="list-decimal space-y-4 pl-6 text-[15px] leading-relaxed">
          <li>
            Stand up straight, hold your arms at your sides, and stand with your feet
            shoulder-width apart. Relax your shoulders back and down along your spine.
            Keep the natural curve of your neck by relaxing your jaw too.
            <ul className="mt-2 list-disc pl-5">
              <li>Hold the top of your head up and directly between the tops of your shoulders.</li>
              <li>Keep your hips over your heels and relax your pelvis.</li>
              <li>
                From an upright, standing position widen your stance so that your feet are below
                your shoulders. Keep your arms beside your body and relaxed.
              </li>
            </ul>
          </li>

          <li>
            Jump and extend your arms overhead. With your feet shoulder width apart,
            slightly bend your knees so you can hop. As you hop, or jump just a few
            inches off the ground, lift your arms overhead until your hands are about
            shoulder width apart.
          </li>

          <li>
            Extend your legs. As you jump, open your legs wider than shoulder width as
            you lift your arms overhead. Give or take some space depending on your
            height and leave a wide amount of space between your feet.
            <ul className="mt-2 list-disc pl-5">
              <li>Slightly bend your joints throughout the entire movement.</li>
              <li>
                To avoid injury, keep your joints loose. Don’t hold your arms stick-straight,
                but keep them slightly bent. The same goes for your knees.
              </li>
            </ul>
          </li>

          <li>
            Land in the starting position. After jumping in the air, gently land in the
            first position with arms at your sides and feet shoulder width apart.
          </li>
        </ol>
      </section>

      <div className="h-10" />
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-black/15 px-3 py-1 text-xs font-medium">
      {children}
    </span>
  );
}

function PlaylistRow({
  title,
  time,
  active = false,
}: {
  title: string;
  time: string;
  active?: boolean;
}) {
  return (
    <li className="flex items-center justify-between px-3 py-2">
      <div className="flex items-center gap-2">
        <span
          className={[
            "inline-flex h-6 w-6 items-center justify-center rounded border",
            active ? "border-black bg-black text-white" : "border-black/30",
          ].join(" ")}
          aria-hidden
        >
          {active ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </span>
        <span className="text-sm">{title}</span>
      </div>
      <span className="text-sm tabular-nums text-gray-700">{time}</span>
    </li>
  );
}
