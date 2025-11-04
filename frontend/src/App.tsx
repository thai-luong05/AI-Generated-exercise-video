import { ThemeInit } from "../.flowbite-react/init";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeNewUser from "./pages/HomeNewUser";
import Login from "./pages/Login";
import Form from "./pages/Form";
import ExerciseLibrary from "./pages/ExerciseLibrary";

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
        </Routes>
      
    </>
  )
}

export default App
