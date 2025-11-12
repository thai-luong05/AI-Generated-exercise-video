import AppNavbar from '../components/AppNavbar';
import { Button } from 'flowbite-react/components/Button';
import { createTheme } from 'flowbite-react';
import WorkoutCard, { type WorkoutCardProps } from '../components/WorkoutCard';
import { useNavigate } from 'react-router-dom';

const workoutsTheme = createTheme({
  button: {
    color: {
      default: "text-lg bg-black text-white hover:bg-gray-800 cursor-pointer"
    }
  }
});

const Workouts = () => {
  const workouts: WorkoutCardProps[] = [
    { workoutLabel: "Cardio & Mobility", imgSrc: "https://images.pexels.com/photos/4853080/pexels-photo-4853080.jpeg", imgAlt: "", isLiked: false, onClick: () => { } },
    { workoutLabel: "Strength Training 1", imgSrc: "https://images.pexels.com/photos/8401171/pexels-photo-8401171.jpeg", imgAlt: "", isLiked: false, onClick: () => { } },
    { workoutLabel: "Strength Training 2", imgSrc: "https://images.pexels.com/photos/3760259/pexels-photo-3760259.jpeg", imgAlt: "", isLiked: false, onClick: () => { } },
    { workoutLabel: "Workout 1", imgSrc: "https://images.pexels.com/photos/4348637/pexels-photo-4348637.jpeg", imgAlt: "", isLiked: false, onClick: () => { } },
    { workoutLabel: "Workout 2", imgSrc: "https://images.pexels.com/photos/4853080/pexels-photo-4853080.jpeg", imgAlt: "", isLiked: false, onClick: () => { } },
    { workoutLabel: "Workout 3", imgSrc: "https://images.pexels.com/photos/8401171/pexels-photo-8401171.jpeg", imgAlt: "", isLiked: false, onClick: () => { } },
    { workoutLabel: "Workout 4", imgSrc: "https://images.pexels.com/photos/3760259/pexels-photo-3760259.jpeg", imgAlt: "", isLiked: false, onClick: () => { } },
    { workoutLabel: "Workout 5", imgSrc: "https://images.pexels.com/photos/4348637/pexels-photo-4348637.jpeg", imgAlt: "", isLiked: false, onClick: () => { } },
  ];

  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <nav>
        <AppNavbar />
      </nav>

      <main className="max-w-7xl mx-auto mt-20 px-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold">
            Your Workouts
          </h1>

          {/* Create Workout */}
          <Button 
            theme={workoutsTheme.button}
            onClick={() => {navigate("/user/workouts/create")}}
          >
            + Create
          </Button>
        </div>

        {/* Exercise Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-6">
          {workouts.map((workout, index) => (
            <WorkoutCard
              key={index}
              workoutLabel={workout.workoutLabel}
              imgSrc={workout.imgSrc}
              imgAlt={workout.imgAlt}
              isLiked={workout.isLiked}
              onClick={workout.onClick}
            >
              {workout.workoutLabel}
            </WorkoutCard>
          ))}
        </div>
      </main>
    </div>
  )
}

export default Workouts