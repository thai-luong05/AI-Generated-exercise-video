import { ChevronDown, Clock, Flame, Dumbbell, ArrowRight } from "lucide-react";
import { AppNavbar } from "../components/AppNavbar"

type Day = {
  label: string;
  date: number;
  active?: boolean;
  today?: boolean;
};

const days: Day[] = [
  { label: "Mon", date: 21 },
  { label: "Tues", date: 22 },
  { label: "Wed", date: 23 },
  { label: "Thurs", date: 24 },
  { label: "Fri", date: 25 },
  { label: "Sat", date: 26, active: true },
  { label: "Sun", date: 27 },
];

export default function HomeLoggedIn() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 md:px-6 lg:px-8">
      <AppNavbar />
      <div className="h-20" />
      <section className="mt-6 md:mt-10">
        <h2 className="text-xl md:text-2xl font-semibold">
          Welcome back, <span className="font-bold">John Doe</span>
        </h2>
      </section>

      <section className="mt-6">
        <div className="grid grid-cols-7 gap-4">
          {days.map((d) => (
            <div
              key={d.label}
              className="rounded-lg border border-black/15 p-3 md:p-4 flex flex-col items-center"
            >
              <div className="text-xs md:text-sm text-gray-600">{d.label}</div>
              <div
                className={[
                  "mt-2 flex h-10 w-10 items-center justify-center rounded-full border-2",
                  d.active ? "border-green-500" : "border-gray-300",
                ].join(" ")}
                aria-label={d.active ? "Workout complete" : "No workout"}
              >
                <span className="text-sm font-semibold">{d.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="my-8 border-black/10" />

      <section className="grid gap-6 md:grid-cols-3 md:items-stretch">
        <div className="col-span-1 rounded-xl bg-black p-6 text-white">
          <h3 className="text-3xl md:text-4xl font-extrabold leading-tight">
            Core &<br /> Mobility
          </h3>

          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/30 px-3 py-1 text-sm">
              30 mins
            </span>
            <span className="rounded-full border border-white/30 px-3 py-1 text-sm">
              Beginner
            </span>
            <span className="rounded-full border border-white/30 px-3 py-1 text-sm">
              123 Calories
            </span>
          </div>

          <button
            type="button"
            className="mt-6 inline-flex items-center gap-2 rounded-lg border-2 border-teal-400 px-4 py-2 text-sm font-semibold hover:bg-teal-400 hover:text-black transition"
          >
            Start Now
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="col-span-2 overflow-hidden rounded-xl border border-black/10 bg-gray-100">
          <div className="flex h-64 w-full items-center justify-center text-gray-500 md:h-full">
            Image Placeholder (Today’s Workout)
          </div>
        </div>
      </section>

      <hr className="my-8 border-black/10" />

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg md:text-xl font-semibold">Your Analytics</h3>
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-md border border-black/15 px-3 py-1.5 text-sm hover:bg-black/5"
          >
            Weekly <ChevronDown size={16} />
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <AnalyticsCard
            icon={<Dumbbell className="h-6 w-6" aria-hidden />}
            value="6"
            label="Workouts"
          />
          <AnalyticsCard
            icon={<Clock className="h-6 w-6" aria-hidden />}
            value="8.3"
            label="Active Hours"
          />
          <AnalyticsCard
            icon={<Flame className="h-6 w-6" aria-hidden />}
            value="1234"
            label="Calories Burned"
          />
        </div>

        <div className="mt-4">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-md border border-black/20 px-3 py-1.5 text-sm hover:bg-black/5"
          >
            <ArrowRight size={16} />
            View All
          </button>
        </div>
      </section>

      <hr className="my-8 border-black/10" />

      <section>
        <h3 className="mb-4 text-lg md:text-xl font-semibold">Browse Library</h3>

        <div className="grid gap-4 md:grid-cols-4">
          <LibraryTile title="Cardio" />
          <LibraryTile title="Flexibility" />
          <LibraryTile title="Strength Training" />
          <LibraryTile title="Strength Training" />
        </div>

        <div className="mt-4">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-md border border-black/20 px-3 py-1.5 text-sm hover:bg-black/5"
          >
            <ArrowRight size={16} />
            View All
          </button>
        </div>
      </section>

      <div className="h-10" />
    </div>
  );
}

function AnalyticsCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-black/15 p-4">
      <div>
        <div className="text-4xl font-semibold leading-none">{value}</div>
        <div className="mt-1 text-sm text-gray-600">{label}</div>
      </div>
      <div className="opacity-70">{icon}</div>
    </div>
  );
}

function LibraryTile({ title }: { title: string }) {
  return (
    <button
      type="button"
      className="h-28 w-full rounded-xl border border-black/15 bg-white p-4 text-center text-sm font-medium hover:bg-black/5"
    >
      {title}
    </button>
  );
}
