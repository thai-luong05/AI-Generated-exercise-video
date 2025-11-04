import React from "react";
import { useNavigate, Link } from "react-router-dom";

const Login: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-100 min-h-screen w-full">
      {/* Back Arrow */}
      <div className="bg-white border-b border-gray-300 px-8 py-4">
        <button
          className="text-black text-xl"
          onClick={() => navigate("/")}
          aria-label="Go back"
        >
          ←
        </button>
      </div>

      {/* Sign Up Card */}
      <div className="flex justify-center items-start mt-16 px-4">
        <div className="bg-white border border-gray-300 rounded-md p-8 w-full max-w-md">
          <h1 className="text-center text-xl font-bold mb-6">Sign Up</h1>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate("/form");
            }}
            className="space-y-5"
          >
            <div>
              <label className="block text-sm mb-1 text-black">Name</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm mb-1 text-black">Email</label>
              <input
                type="email"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm mb-1 text-black">Password</label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              className="bg-black text-white px-6 py-2 rounded-md hover:opacity-90 block mx-auto"
            >
              Sign Up
            </button>
          </form>

          <div className="mt-4 text-center">
            <Link to="/login" className="text-sm hover:underline">
              Log In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
