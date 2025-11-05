import { ChevronLeft, ChevronRight } from "lucide-react";
import { AppNavbar } from "../components/AppNavbar"

export default function ExerciseLibraryDetail() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 md:px-6 lg:px-8 py-6">
      <AppNavbar />
      <div className="h-20" />
      <h1 className="text-xl md:text-2xl font-semibold mb-6">
        <span className="text-gray-700">Cardio</span> &gt; <span>Jumping Jacks</span>
      </h1>

      <div className="grid gap-6 md:grid-cols-[1fr_auto] items-start">
        <div className="mx-auto w-full max-w-2xl">
          <div className="relative overflow-hidden rounded-lg border border-black/15 bg-white">
            <div className="aspect-[16/9] w-full bg-gray-100 flex items-center justify-center">
              <span className="text-gray-500">Image Placeholder</span>
            </div>

            <button
              type="button"
              className="absolute left-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/20 bg-white/90 hover:bg-white transition"
              aria-label="Previous"
              title="Previous"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/20 bg-white/90 hover:bg-white transition"
              aria-label="Next"
              title="Next"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
              <Dot active />
              <Dot />
              <Dot />
              <Dot />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            className="rounded-md bg-black px-3 py-2 text-white text-sm font-medium hover:bg-black/85"
          >
            Add to Favourites
          </button>
          <button
            type="button"
            className="rounded-md bg-black px-3 py-2 text-white text-sm font-medium hover:bg-black/85"
          >
            Add to Workout
          </button>
        </div>
      </div>

      <section className="mt-10">
        <ol className="list-decimal pl-6 space-y-6 text-[15px] leading-relaxed">
          <li>
            Stand up straight, hold your arms at your sides, and stand with your feet
            shoulder-width apart. Relax your shoulders back and down along your spine.
            Keep the natural curve of your neck by relaxing your jaw too.
            <ul className="mt-2 list-disc pl-5">
              <li>Hold the top of your head up and directly between the tops of your shoulders.</li>
              <li>Keep your hips over your heels and relax your pelvis.</li>
              <li>
                From an upright, standing position widen your stance so that your feet are
                below your shoulders. Keep your arms beside your body and relaxed.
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

        <p className="mt-10 text-center text-sm text-gray-700">
          Citation: https://www.wikihow.com/Perform-Jumping-Jacks
        </p>
      </section>

      <div className="h-10" />
    </div>
  );
}

function Dot({ active = false }: { active?: boolean }) {
  return (
    <span
      className={[
        "inline-block h-2 w-2 rounded-full",
        active ? "bg-gray-800" : "bg-gray-300",
      ].join(" ")}
      aria-hidden
    />
  );
}
