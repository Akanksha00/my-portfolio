
import React, { lazy, Suspense } from "react";
import "./App.css";

// Lazy-loaded portfolio sections
const About = lazy(() => import("./sections/About"));
const Projects = lazy(() => import("./sections/Projects"));
const Skills = lazy(() => import("./sections/Skills"));
const Resume = lazy(() => import("./sections/Resume"));
const Contact = lazy(() => import("./sections/Contact"));

function App() {
  return (
    <>
      <nav className="navbar">
        <h2>Akanksha.</h2>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero">
        <p className="eyebrow">HELLO, I'M</p>
        <h1>Akanksha Malgaonkar</h1>
        <h3>React Developer | Tech Enthusiast</h3>
        <p>
          Passionate about technology, web development
          and creating meaningful digital experiences.
        </p>

        <a href="#projects" className="btn">
          Explore My Work
        </a>
      </header>

      <main>
        <Suspense fallback={<p className="loading">Loading...</p>}>
          <About />
          <Projects />
          <Skills />
          <Resume />
          <Contact />
        </Suspense>
      </main>

      <footer>
        <p>
          © 2026 Akanksha Malgaonkar.
          All Rights Reserved.
        </p>
      </footer>
    </>
  );
}

export default App;
