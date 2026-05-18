import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./conponents/Navbar";

import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import Govindam from "./pages/project/Govindam";
import UnnatiiEnclave from "./pages/project/UnnatiiEnclave";
import UnnatiiResidency from "./pages/project/UnnatiiResidency";
import UnnatiiShivVilas from "./pages/project/UnnatiiShivVilas";
import Gallery from "./pages/Gallery";
import AdminSignup from "./admin/AdminSignup";
import AdminLogin from "./admin/AdminLogin";
import AdminHome from "./admin/AdminHome";
import AdminPropertiesADD from "./admin/AdminPropertiesADD";
import AdminPropertiesUPDATE from "./admin/AdminPropertiesUPDATE";
import AdminContactReply from "./admin/AdminContactReply";
import Footer from "./conponents/Footer";
import Home from "./pages/Home";


const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/Unnatii-govindam" element={<Govindam />} />
          <Route path="/Unnatii-enclave" element={<UnnatiiEnclave />} />
          <Route path="/Unnatii-residency" element={<UnnatiiResidency />} />
          <Route path="/Unnatii-shiv-vilas" element={<UnnatiiShivVilas />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/admin-signup" element={<AdminSignup />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin-home" element={<AdminHome />} />
          <Route path="/admin-propertiesadd" element={<AdminPropertiesADD />} />
          <Route path="/admin-propertiesupdate" element={<AdminPropertiesUPDATE />} />
          <Route path="/admin-reply" element={<AdminContactReply />} />
        </Routes> 
        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;

