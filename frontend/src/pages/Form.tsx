import React from "react";
import { useNavigate } from "react-router-dom";

const Form: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-100 w-full min-h-\[100dvh\]">
      {/* Header */}
      <div className="bg-white border-b border-gray-300 px-8 py-4">
        <button
          onClick={() => navigate("/")}
          className="text-black text-xl"
          aria-label="Go back"
        >
          ←
        </button>
      </div>

      {/* Form Card */}
      <div className="flex justify-center items-start mt-12 px-4 pb-24">
        <div className="bg-white border border-gray-300 rounded-md p-8 w-full max-w-lg">
          <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
            {/* Section: About You */}
            <div>
              <h2 className="text-lg font-semibold mb-4">About You</h2>

              <label className="block text-sm mb-1">Date of Birth</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-4"
              />

              <label className="block text-sm mb-1">Gender</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-4"
              />

              <div className="flex gap-4 mb-4">
                <div className="w-1/2">
                  <label className="block text-sm mb-1">Weight</label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                  />
                </div>

                <div className="w-1/2">
                  <label className="block text-sm mb-1">Height</label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Section: Your Diet */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Your Diet</h2>
                <button
                  type="button"
                  className="bg-black text-white text-sm px-4 py-2 rounded-md hover:opacity-90"
                  onClick={() => navigate("/loggedin")}
                >
                  Skip For Now
                </button>
              </div>

              <label className="block text-sm mb-1">Question 1</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-4"
              />

              <label className="block text-sm mb-1">Question 2</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            {/* Section: Your Goals */}
            <div>
              <h2 className="text-lg font-semibold mb-4 mt-6">Your Goals</h2>

              <label className="block text-sm mb-1">Question 1</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-4"
              />

              <label className="block text-sm mb-1">Question 2</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Form;
