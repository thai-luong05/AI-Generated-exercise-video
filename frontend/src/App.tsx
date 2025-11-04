import './App.css'
import { ThemeInit } from "../.flowbite-react/init";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeNewUser from "./pages/HomeNewUser";
import Login from "./pages/Login";
import Form from "./pages/Form";

function App() {
  return (
    <>
      {/* Flowbite config initialization */}
      <ThemeInit />

      {/* Application  */}
      
        <Routes>
          <Route path="/" element={<HomeNewUser />} />
          <Route path="/login" element={<Login />} />
          <Route path="/form" element={<Form />} />
        </Routes>
      
    </>
  )
}

export default App
