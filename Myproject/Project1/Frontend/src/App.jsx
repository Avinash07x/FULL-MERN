import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import HomePage from "./HomePage";
import Tic from "./Games/Tic";
import MorrisGame from "./Games/MorrisGame";
import BeadGame from "./Games/BeadGame";
import Bead16Game from "./Games/Bead16Game";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Birdpage from "./Birdpage";
import Tetris3D from "./Games/Tetris3D";
import ColorMemoryGame from "./Games/ColorMemoryGame";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/Register" element={<Register />} />
      <Route path="/" element={<Login />} />
      <Route path="/Homepage" element={<HomePage />} />
      <Route path="/Forgotpassword" element={<ForgotPassword />} />
      <Route path="/Resetpassword" element={<ResetPassword />} />
      <Route path="/tic" element={<Tic />} />
      <Route path="/morris" element={<MorrisGame />} />
      <Route path="/bead-5x5" element={<BeadGame />} />
      <Route path="/bead-16" element={<Bead16Game />} />
      <Route path="/Birdpage" element={<Birdpage />} />
      <Route path="/tetris3D" element={<Tetris3D />} />
      <Route path="/Color" element={<ColorMemoryGame />} />
    </Routes>
  </BrowserRouter>
);

export default App;
