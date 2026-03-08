import { useEffect } from "react";

function App() {
  useEffect(() => {
    const toggle = document.getElementById("menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (toggle && navLinks) {
      toggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
      });
    }

    // Typing effect
    const words = ["Frontend Developer", "Java Developer", "JavaScript Enthusiast"];
    let i = 0,
      j = 0,
      currentWord = "",
      isDeleting = false;

    function type() {
      currentWord = words[i];
      const typingEl = document.getElementById("typing");
      if (!typingEl) return;

      if (!isDeleting) {
        typingEl.textContent = currentWord.slice(0, ++j);
        if (j === currentWord.length) {
          isDeleting = true;
          setTimeout(type, 1000);
          return;
        }
      } else {
        typingEl.textContent = currentWord.slice(0, --j);
        if (j === 0) {
          isDeleting = false;
          i = (i + 1) % words.length;
        }
      }
      setTimeout(type, 100);
    }

    type();

    // Scroll reveal
    const onScroll = () => {
      document.querySelectorAll(".reveal").forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
          el.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className="navbar">
        <div className="logo">Code Alpha</div>
        <ul className="nav-links">
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <div className="menu-toggle" id="menu-toggle">
          ☰
        </div>
      </nav>

      <section id="home" className="hero">
        <h1>
          Hi, I am <span className="highlight">Armaan Choudhury</span>
        </h1>
        <h2>
          <span id="typing"></span>
        </h2>
        <hr />
        <p>
          Building Web Applications &amp; Exploring AI. I craft clean, modern digital
          experiences with a passion for learning and innovation.
        </p>
        <hr />
        <a href="#projects" className="btn">
          Explore My Work
        </a>
      </section>

      <section id="about" className="section reveal">
        <h2>About Me</h2>
        <p>
          I'm a passionate Web Developer with a knack for creating dynamic and responsive
          web applications. With a strong foundation in JavaScript, React, and Node.js, I
          enjoy bringing ideas to life through code. When I'm not coding, you can find me
          exploring the latest trends in technology or contributing to open-source projects.
        </p>
        <div className="about-boxes">
          <div className="about-card">Web Development</div>
          <div className="about-card">Java Programming</div>
          <div className="about-card">Frontend Development</div>
          <div className="about-card">Design Thinking &amp; Innovation</div>
        </div>
      </section>

      <section id="skills" className="section reveal">
        <h2>Skills</h2>
        {[
          ["HTML", "90%"],
          ["CSS", "85%"],
          ["JavaScript", "75%"],
          ["Git & GitHub", "90%"],
          ["React", "80%"],
        ].map(([label, width]) => (
          <div className="skill" key={label}>
            <p>{label}</p>
            <div className="progress">
              <div className="progress-bar" style={{ width }}></div>
            </div>
          </div>
        ))}
      </section>

      <section id="projects" className="section reveal">
        <h2>Projects</h2>
        <div className="project-grid">
          <div className="project-card">
            <h3>Portfolio Website</h3>
            <p>
              A responsive portfolio website built with React, showcasing my projects, skills,
              and contact information. It features smooth scrolling, a dynamic typing effect,
              and a clean design.
            </p>
          </div>
          <div className="project-card">
            <h3>Weather App</h3>
            <p>
              A weather application that fetches real-time weather data from an API. It allows
              users to search for their city and view current weather conditions, forecasts, and
              more.
            </p>
          </div>
          <div className="project-card">
            <h3>Task Manager</h3>
            <p>
              A task management app that helps users organize their to-do lists. It includes
              features like adding, editing, and deleting tasks, as well as marking them as
              complete.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="section reveal">
        <h2>Contact Me</h2>
        <p>
          If you'd like to get in touch, feel free to reach out through any of the platforms
          below:
        </p>
        <div className="social-links">
          <a
            href="mailto:armaanchoudhury992@gmail.com"
            className="social-btn email"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/armaanchoudhury"
            target="_blank"
            rel="noreferrer"
            className="social-btn linkedin"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/axmaan687"
            target="_blank"
            rel="noreferrer"
            className="social-btn github"
          >
            GitHub
          </a>
        </div>
      </section>
    </>
  );
}

export default App;