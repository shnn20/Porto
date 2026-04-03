import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SkillsProjects from "./pages/SkillsProjects";
import Layout from "./components/Layout";

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/skills-projects" element={<SkillsProjects />} />
        </Routes>
      </Layout>
    </Router>
  );
}
