import { Card, createTheme } from 'flowbite-react';
import { Heart, Play } from 'lucide-react';
import { useState } from 'react'

const workoutCardTheme = createTheme({
  card: {
    root: {
      base: "max-w-sm text-center text-lg font-semibold border-gray-400 !shadow-none",
      children: "h-15 p-0 px-4",
    }
  }
});

export interface WorkoutCardProps {
  workoutLabel: string;
  imgSrc: string;
  imgAlt: string;
  isLiked: boolean,
  onClick: () => void;
  children?: React.ReactNode;
}

const WorkoutCard = (props: WorkoutCardProps) => {
  const [isLiked, setIsLiked] = useState(props.isLiked);

  return (
    <Card theme={workoutCardTheme.card}
      renderImage={() => 
        <div 
          className="relative w-full h-45 rounded-t-lg overflow-hidden cursor-pointer"
          onClick={props.onClick}
        >
          <img
            src={props.imgSrc}
            alt={props.imgAlt}
            className="object-cover"
          />
          
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <button
              className="w-14 h-14 rounded-full border-3 border-white bg-transparent flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95"
              aria-label="Play video"
            >
              <Play className="text-white w-8 h-8" />
            </button>
          </div>
        </div>
      }
    >      

      {/* Title and Like Section */}
      <div className="flex justify-between mt-auto pb-4">
        <p 
          className="text-xl font-semibold text-gray-900 hover:text-blue-600 cursor-pointer"
          onClick={props.onClick}
        >
          {props.workoutLabel}
        </p>
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="transition-transform duration-200 hover:scale-110 active:scale-95"
          aria-label={isLiked ? "Unlike" : "Like"}
        >
          <Heart
            className={`w-8 h-8 cursor-pointer transition-colors duration-200 ${
              isLiked
                ? 'fill-red-500 text-red-500'
                : 'fill-none text-gray-900 hover:text-red-500'
            }`}
            strokeWidth={2}
          />
        </button>
      </div>
    </Card>
  );
};
export default WorkoutCard