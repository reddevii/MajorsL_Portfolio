import React from "react";

import {
  Routes,
  Route
} from "react-router-dom";


import Home from "./pages/home.jsx";
import Projects from "./pages/projects.jsx";
import Project from "./pages/project.jsx";
import Writing from "./pages/writing.jsx";
import Article from "./pages/article.jsx";
import About from "./pages/about.jsx";
import Contact from "./pages/contact.jsx";


export default function App() {
  return (
    <Routes>

      {/* HOME */}

      <Route
        path="/"
        element={<Home />}
      />


      {/* PROJECTS */}

      <Route
        path="/projects"
        element={<Projects />}
      />


      <Route
        path="/project/:slug"
        element={<Project />}
      />


      {/* WRITING */}

      <Route
        path="/writing"
        element={<Writing />}
      />


      <Route
        path="/writing/:slug"
        element={<Article />}
      />


      {/* ABOUT */}

      <Route
        path="/about"
        element={<About />}
      />


      {/* CONTACT */}

      <Route
        path="/contact"
        element={<Contact />}
      />

    </Routes>
  );
}