import React from "react";
import { useNavigate } from "react-router-dom";

const HomeNewUser: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-100 min-h-screen w-full">
      {/* Header */}
      <div className="bg-gray-300 text-black px-8 py-4 flex justify-between items-center">
        <button className="text-lg font-medium" onClick={() => navigate("/")}>
          Home
        </button>
        <button
          className="bg-black text-white px-7 py-2 rounded-md hover:bg-gray-700"
          onClick={() => navigate("/login")}
        >
          Log In
        </button>
      </div>

      {/* "Start Today" */}
      <div className="relative w-full h-[500px] bg-gray-300">
        <div className="absolute inset-0 flex flex-col items-start justify-center px-8">
          <h1 className="font-bold leading-tight">
            <span className="text-6xl block mb-4">Fitness for</span>
            <span className="block text-blue-400 text-7xl">You.</span>
          </h1>
          <button
            className="bg-black text-white px-6 py-3 mt-4 rounded-md hover:opacity-80"
            onClick={() => navigate("/login")}
          >
            Start Today
          </button>
        </div>
      </div>

      {/* Create Personalized Fitness Videos Section */}
      <div className="p-8 bg-white grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-3xl font-semibold">Create Personalized Fitness Videos</h2>
          <p className="text-gray-600 mt-4">
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua..."
          </p>
        </div>

        <div>
          <h3 className="text-md font-medium mb-2">Confirm Video</h3>
          <div className="bg-gray-300 w-full h-[200px] flex items-center justify-center">
            <p className="text-gray-500">[ Video Placeholder ]</p>
          </div>
        </div>
      </div>

      {/* Schedule Section */}
      <div className="p-8 bg-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div className="bg-gray-300 w-full h-[300px] flex items-center justify-center">
            <p className="text-gray-500">[ Calendar Placeholder ]</p>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-semibold">A Schedule Curated for your Needs</h2>
          <p className="text-gray-600 mt-4">
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua..."
          </p>
        </div>
      </div>

      {/* Browse Exercises Section */}
      <div className="p-8 bg-white grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-3xl font-semibold">Browse Hundreds of Exercises</h2>
          <p className="text-gray-600 mt-4">
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua..."
          </p>
        </div>

        <div>
          <h3 className="text-md font-medium mb-2">Browse Cardio Exercises</h3>
          <div className="grid grid-cols-2 gap-4">
            {[...Array(6)].map((_, index: number) => (
              <div
                key={index}
                className="bg-gray-300 w-full h-[100px] flex items-center justify-center"
              >
                <p className="text-gray-500">[ Image {index + 1} ]</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-8 bg-gray-100 text-center">
        <button
          className="bg-black text-white px-6 py-3 rounded-md hover:opacity-80"
          onClick={() => navigate("/login")}
        >
          Sign Up Now
        </button>
      </div>
    </div>
  );
};

export default HomeNewUser;
