import { ThemeInit } from "../.flowbite-react/init";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeNewUser from "./pages/HomeNewUser";
import Login from "./pages/Login";
import Form from "./pages/Form";
import ExerciseLibrary from "./pages/ExerciseLibrary";
import ExerciseLibraryDetail from "./pages/ExerciseLibraryDetail";
import HomeLoggedIn from "./pages/HomeLoggedIn";
import WorkoutVideoPlayer from "./pages/WorkoutVideoPlayer";
import Workouts from "./pages/Workouts";
import WorkoutsCreation from "./pages/WorkoutsCreation";

function App() {
  return (
    <>
      {/* Flowbite config initialization */}
      <ThemeInit />

      {/* Application  */}
      
        <Routes>
          <Route path="/" Component={HomeNewUser} />
          <Route path="/login" Component={Login} />
          <Route path="/form" Component={Form} />
          <Route path="/user/library" Component={ExerciseLibrary} />
          <Route path="/user/library/detailexample" Component={ExerciseLibraryDetail} />
          <Route path="/loggedin" Component={HomeLoggedIn} />
          <Route path="/user/library/videoplayer" Component={WorkoutVideoPlayer} />
          <Route path="/user/workouts" Component={Workouts} />
          <Route path="/user/workouts/create" Component={WorkoutsCreation} />

        </Routes>
      
    </>
  )
}

export default App
