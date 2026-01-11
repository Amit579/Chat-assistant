import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SplashScreen from "./Componet/Splash/SplashScreen";
import LoginScreen from "./Componet/LoginScreen/LoginScreen";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/login" element={<LoginScreen />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
