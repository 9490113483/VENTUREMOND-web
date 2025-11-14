import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

import Home from "./pages/Home";
import StudioPage from "./pages/StudioPage";
import SaasPage from "./pages/SaasPage";
import BlogsPage from "./pages/BlogsPage";
import ContactPage from "./pages/ContactPage";
import ChatbotPopup from "./components/Chatbot/ChatbotPopup";


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/Studio" element={<StudioPage />} />
         <Route path="/SaaS" element={<SaasPage/>} />
          <Route path="/Blogs" element={<BlogsPage/>} />
          <Route path="/Contact" element={<ContactPage/>} />
      </Routes>
      <ChatbotPopup />
      <Footer />

    </Router>
  );
}

export default App;
