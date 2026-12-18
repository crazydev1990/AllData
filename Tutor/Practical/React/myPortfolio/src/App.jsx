import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
import eagleFlight from "/eagle2.gif";
import eaglePerched from "/eagle-perched.png";
import earthGif from "/earth.gif";

const profile = {
  name: "Yashpal Modi",
  role: "Full-Stack Web Developer",
  email: "modiyashpal2@gmail.com",
  whatsapp: "https://wa.me/917621918326",
  linkedin: "https://www.linkedin.com/in/yashpal-modi-a7b77b51/",
  github: "https://github.com/crazydev1990/ProgrammingGuides/",
  zoom: "https://scheduler.zoom.us/yashpal-modi-d5408i/30-mins-with-yashpal",
  meet: "https://calendly.com/modiyashpal2/30min",
  blog: "https://modiyash.blogspot.com/",
  youtube: "https://www.youtube.com/channel/UCqj4wLu-ZV1883aSWkT2KnQ",
  cv: "/cv.pdf",
  photo: "/profile.jpg",
};

const educationData = [
  {
    degree: "BCA (Bachelor of Computer Application)",
    institute: "Gujarat University",
    year: "2013",
    result: "63% — First Class",
  },
  {
    degree: "HSC",
    institute: "Shree Sahjanand Higher Secondary School",
    year: "2008",
    result: "69%",
  },
  {
    degree: "SSC",
    institute: "Shree Samarth Vidyavihar High School",
    year: "2006",
    result: "73%",
  },
];

const experienceData = [
  {
    role: "Senior Software Engineer",
    company: "Nuwave Communications",
    duration: "Feb 2025 – Jan 2026",
    technologies: ["Core PHP", "Laravel", "Yii2", "MySQL", "REST API", "Git"],
    details: [
      "Worked on RESTful APIs and the IPILOT Portal.",
      "Optimized application performance and database queries.",
      "Implemented secure coding practices and debugging.",
      "Collaborated with teams to deliver quality software solutions.",
    ],
  },
  {
    role: "Senior PHP Developer",
    company: "Neovify Technolabs Pvt Ltd",
    duration: "Apr 2019 – Jul 2024",
    technologies: ["Core PHP", "Laravel", "WordPress", "MySQL", "REST API", "AWS", "Git"],
    details: [
      "Developed scalable and user-friendly web applications.",
      "Built and maintained backend systems, CMS and REST APIs.",
      "Integrated payment gateways and third-party services.",
      "Optimized application performance and database queries.",
    ],
  },
  {
    role: "Senior PHP Developer",
    company: "TechnoAdviser Technologies Pvt Ltd",
    duration: "Jul 2017 – Mar 2019",
    technologies: ["Core PHP", "WordPress", "MySQL", "REST API", "AWS", "Git"],
    details: [
      "Developed scalable and user-friendly web applications.",
      "Built and maintained backend systems, CMS and REST APIs.",
      "Integrated payment gateways and third-party services.",
      "Optimized application performance and database queries.",
    ],
  },
  {
    role: "Junior PHP Developer",
    company: "Eleventh Infosoft Pvt Ltd",
    duration: "Nov 2015 – Nov 2016",
    technologies: ["Core PHP", "MySQL", "REST API", "AWS", "Git"],
    details: [
      "Developed web applications and backend systems.",
      "Built and maintained REST APIs.",
      "Integrated third-party services.",
      "Optimized application performance and database queries.",
    ],
  },
  {
    role: "Off-Page SEO",
    company: "AnuvaTech",
    duration: "Nov 2014 – Aug 2015",
    technologies: ["Off-Page SEO", "Link Building"],
    details: [
      "Web directory submissions.",
      "Classified and business directory submissions.",
      "Article and press release submissions.",
    ],
  },
];

const projectCategories = [
  {
    technology: "Core PHP / Custom Development",
    projects: [
      {
        name: "StreamlyTV",
        url: "https://streamlytv.com/",
        description: "Web application development and backend integrations.",
        technologies: ["PHP", "MySQL", "JavaScript", "AWS"],
      },
      {
        name: "Innroom Media",
        url: "https://www.innroommedia.com/",
        description: "Custom web application and backend development.",
        technologies: ["PHP", "MySQL", "JavaScript"],
      },
    ],
  },
  {
    technology: "Laravel",
    projects: [
      {
        name: "StreamlyTV",
        url: "https://streamlytv.com/",
        description: "Backend development, payment integration and subscription functionality.",
        technologies: ["Laravel", "MySQL", "Stripe", "AWS"],
      },
      {
        name: "Innroom Media",
        url: "https://www.innroommedia.com/",
        description: "Backend development and application integrations.",
        technologies: ["Laravel", "PHP", "MySQL", "REST API"],
      },
    ],
  },
  {
    technology: "Yii2",
    projects: [
      {
        name: "IPILOT Portal",
        description: "Portal development, API updates, performance and security improvements.",
        technologies: ["Yii2", "PHP", "MySQL", "REST API"],
      },
    ],
  },
  {
    technology: "ReactJS",
    projects: [
      {
        name: "ToDo Task Manager",
        url: "https://mytodotaskmanagerlist.netlify.app/",
        description: "Task list management application.",
        technologies: ["ReactJS", "NextJS", "HTML", "CSS", "JavaScript"],
      },
      {
        name: "TicTacToe",
        url: "https://tictacttoegamecustom.netlify.app/",
        description: "Interactive Tic Tac Toe game.",
        technologies: ["ReactJS", "HTML", "CSS", "JavaScript"],
      },
      {
        name: "Recipe Finder",
        url: "https://myrecipefinderappcustom.netlify.app",
        description: "Recipe finder powered by an API.",
        technologies: ["ReactJS", "API", "HTML", "CSS", "JavaScript"],
      },
      {
        name: "Netflix Clone",
        url: "https://mycustomnetlifyapp.netlify.app",
        description: "Netflix-style streaming UI clone.",
        technologies: ["ReactJS", "HTML", "CSS", "JavaScript"],
      },
      {
        name: "Mario Game",
        url: "https://marioreactjsyash.netlify.app/",
        description: "Browser-based Mario game.",
        technologies: ["ReactJS", "HTML", "CSS", "JavaScript"],
      },
      {
        name: "LinkedIn Timeline App",
        url: "https://mytimelineappcustom.netlify.app",
        description: "LinkedIn-inspired timeline application.",
        technologies: ["ReactJS", "HTML", "CSS", "JavaScript"],
      },
      {
        name: "Google Drive Clone",
        url: "https://mydrivecustomapp.netlify.app",
        description: "Google Drive-inspired file interface.",
        technologies: ["ReactJS", "HTML", "CSS", "JavaScript"],
      },
      {
        name: "Gmail Clone App",
        url: "https://mycustomgmailapp.netlify.app",
        description: "Gmail-inspired email interface.",
        technologies: ["ReactJS", "HTML", "CSS", "JavaScript"],
      },
      {
        name: "Git Profile Finder App",
        url: "https://gitprofilesearchappcustom.netlify.app/",
        description: "Search and explore GitHub profiles.",
        technologies: ["ReactJS", "GitHub API", "HTML", "CSS"],
      },
      {
        name: "E-Commerce Store",
        url: "https://mycustomecommercestore.netlify.app",
        description: "Custom e-commerce storefront.",
        technologies: ["ReactJS", "HTML", "CSS", "JavaScript"],
      },
      {
        name: "User Dashboard App",
        url: "https://mycustomdashboardapp.netlify.app/",
        description: "Custom dashboard interface.",
        technologies: ["ReactJS", "HTML", "CSS", "JavaScript"],
      },
    ],
  },
  {
    technology: "WordPress",
    projects: [
      {
        name: "Impressions India",
        url: "https://www.impressions-india.com/",
        description: "WordPress website customization and development.",
        technologies: ["WordPress", "PHP", "HTML", "CSS", "JavaScript"],
      },
      {
        name: "See My Options",
        url: "https://www.seemyoptions.com/",
        description: "WordPress theme and functionality customization.",
        technologies: ["WordPress", "PHP", "MySQL"],
      },
      {
        name: "DocuCam",
        url: "https://www.docucam.com/",
        description: "WordPress development and website customization.",
        technologies: ["WordPress", "PHP", "CSS", "JavaScript"],
      },
      {
        name: "Neovix",
        url: "https://www.neovix.com/",
        description: "WordPress development and website customization.",
        technologies: ["WordPress", "PHP", "CSS", "JavaScript"],
      },
      {
        name: "Neovify",
        url: "https://www.neovify.com/",
        description: "WordPress development and website customization.",
        technologies: ["WordPress", "PHP", "CSS", "JavaScript"],
      },
      {
        name: "MyEyeApp",
        url: "https://myeyeapp.net/",
        description: "WordPress website development and customization.",
        technologies: ["WordPress", "PHP", "MySQL"],
      },
      {
        name: "Lettrix",
        url: "https://www.lettrix.net/",
        description: "WordPress website and feature customization.",
        technologies: ["WordPress", "PHP", "HTML", "CSS"],
      },
    ],
  },
];

const techLogos = [
  ["PHP", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg"],
  ["Laravel", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg"],
  ["Yii", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/yii/yii-original.svg"],
  ["WordPress", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg"],
  ["React", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"],
  ["Next.js", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"],
  ["Node.js", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"],
  ["Express", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg"],
  ["JavaScript", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"],
  ["MongoDB", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"],
  ["MySQL", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"],
];

function SliderControls({ index, total, onPrev, onNext, onSelect }) {
  return (
    <div className="slider-controls">
      <button type="button" onClick={onPrev} aria-label="Previous slide">‹</button>
      <div className="slider-dots">
        {Array.from({ length: total }).map((_, i) => (
          <button
            type="button"
            key={i}
            className={i === index ? "slider-dot active" : "slider-dot"}
            onClick={() => onSelect(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
      <span className="slide-count">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
      <button type="button" onClick={onNext} aria-label="Next slide">›</button>
    </div>
  );
}

function CartoonDeveloper() {
  return (
    <div className="cartoon-scene" aria-label="Cartoon developer with laptop, coffee and books">
      <div className="cartoon-halo" />
      <div className="cartoon-spark spark-one">✦</div>
      <div className="cartoon-spark spark-two">✧</div>

      <div className="book-stack">
        <div className="book book-blue" />
        <div className="book book-orange" />
        <div className="book book-light" />
      </div>

      <div className="cartoon-person">
        <div className="developer-hair" />
        <div className="developer-ear ear-left" />
        <div className="developer-ear ear-right" />
        <div className="developer-face">
          <div className="developer-cap">
            <span />
          </div>
          <div className="developer-glasses">
            <i />
            <i />
            <b />
          </div>
          <div className="developer-nose" />
          <div className="developer-smile" />
        </div>
        <div className="developer-neck" />
        <div className="developer-body">
          <div className="hoodie-string string-left" />
          <div className="hoodie-string string-right" />
        </div>
        <div className="developer-arm arm-left" />
        <div className="developer-arm arm-right" />
      </div>

      <div className="laptop">
        <div className="laptop-screen">
          <div className="code-line line-a" />
          <div className="code-line line-b" />
          <div className="code-line line-c" />
          <div className="code-line line-d" />
          <div className="code-line line-e" />
        </div>
        <div className="laptop-base" />
      </div>

      <div className="coffee-mug">
        <div className="mug-steam steam-one" />
        <div className="mug-steam steam-two" />
        <div className="mug-handle" />
      </div>

      <div className="cartoon-caption">CODE • CREATE • REPEAT</div>
    </div>
  );
}

function App() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [educationIndex, setEducationIndex] = useState(0);
  const [experienceIndex, setExperienceIndex] = useState(0);
  const [projectIndex, setProjectIndex] = useState(0);
  const [pauseEducation, setPauseEducation] = useState(false);
  const [pauseExperience, setPauseExperience] = useState(false);
  const [pauseProjects, setPauseProjects] = useState(false);

  const categories = useMemo(
    () => ["All", ...projectCategories.map((item) => item.technology)],
    []
  );

  const visibleProjects = useMemo(() => {
    if (activeCategory === "All") {
      return projectCategories.flatMap((category) =>
        category.projects.map((project) => ({
          ...project,
          category: category.technology,
        }))
      );
    }

    const selected = projectCategories.find(
      (item) => item.technology === activeCategory
    );

    return selected
      ? selected.projects.map((project) => ({
          ...project,
          category: selected.technology,
        }))
      : [];
  }, [activeCategory]);

  const currentProject = visibleProjects[projectIndex];

  useEffect(() => {
    setProjectIndex(0);
  }, [activeCategory]);

  useEffect(() => {
    if (pauseEducation) return;
    const timer = setInterval(
      () => setEducationIndex((i) => (i + 1) % educationData.length),
      5000
    );
    return () => clearInterval(timer);
  }, [pauseEducation]);

  useEffect(() => {
    if (pauseExperience) return;
    const timer = setInterval(
      () => setExperienceIndex((i) => (i + 1) % experienceData.length),
      6000
    );
    return () => clearInterval(timer);
  }, [pauseExperience]);

  useEffect(() => {
    if (pauseProjects || visibleProjects.length < 2) return;
    const timer = setInterval(
      () => setProjectIndex((i) => (i + 1) % visibleProjects.length),
      5000
    );
    return () => clearInterval(timer);
  }, [pauseProjects, visibleProjects.length]);

  const move = (setter, index, total, direction) => {
    setter((index + direction + total) % total);
  };

  const submitContact = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("Please complete all fields.");
      return;
    }

    if (profile.email.includes("YOUR_EMAIL")) {
      setStatus("Please add your email address in src/App.jsx first.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setStatus("Your email app is opening with your message.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="portfolio">
      <header className="topbar">
        <a className="brand" href="#home">YM<span>.</span></a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="top-cta" href="#contact">Let's talk ↗</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-stars">✦　·　✧　·　✦　·　✧</div>
          <div className="hero-cloud cloud-one" />
          <div className="hero-cloud cloud-two" />
          <div className="hero-cloud cloud-three" />


          <div className="hero-layout">
            <div className="hero-copy">
              <div className="hero-avatar">
                <CartoonDeveloper />
              </div>

              <div className="eyebrow">
                <span className="live-dot" />
                AVAILABLE FOR OPPORTUNITIES
              </div>

              <h1>Hi, I'm<br /><span>Yashpal Modi</span></h1>
              <h2>Full-Stack Web Developer</h2>
              <p>
                I build modern, scalable and reliable web experiences — from
                robust PHP backends to interactive React interfaces.
              </p>

              <div className="hero-actions">
                <a className="btn primary" href="#projects">Explore my work ↗</a>
                <a className="btn secondary" href={profile.cv} download>Download CV ↓</a>
              </div>

              <div className="social-row">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href={profile.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
                <a href={`mailto:${profile.email}`}>Email</a>
                <a href={profile.zoom} target="_blank" rel="noreferrer">Zoom</a>
                <a href={profile.meet} target="_blank" rel="noreferrer">Google Meet</a>
                <a href={profile.blog} target="_blank" rel="noreferrer">Blog</a>
                <a href={profile.youtube} target="_blank" rel="noreferrer">YouTube</a>
              </div>
            </div>

            <div className="hero-art-space" aria-hidden="true">
              <div className="earth-eagle-scene">
                <div className="earth-glow" />
                <div className="earth-orbit orbit-one" />
                <div className="earth-orbit orbit-two" />

                <div className="earth-globe">
                  <img className="earth-gif" src={earthGif} alt="Animated rotating planet Earth" />
                  <div className="earth-atmosphere" />
                  <div className="earth-shadow" />
                </div>

                {/* Eagle circles the Earth; it fades while passing behind it. */}
                <div className="eagle-orbit-track">
                  <img className="eagle-orbit-flying" src={eagleFlight} alt="" />
                  <img className="eagle-orbit-perched" src={eaglePerched} alt="" />
                </div>

                {/* Indian flag follows the same orbit and appears on the far side. */}
                <div className="flag-orbit-track">
                  <svg className="india-flag-orbit" viewBox="0 0 180 120" role="img" aria-label="Indian flag">
                    <rect width="180" height="40" fill="#FF9933" />
                    <rect y="40" width="180" height="40" fill="#FFFFFF" />
                    <rect y="80" width="180" height="40" fill="#138808" />
                    <circle cx="90" cy="60" r="15" fill="none" stroke="#000080" strokeWidth="2.5" />
                    <circle cx="90" cy="60" r="2.5" fill="#000080" />
                    {Array.from({ length: 24 }, (_, i) => (
                      <line
                        key={i}
                        x1="90" y1="47" x2="90" y2="73"
                        stroke="#000080" strokeWidth="1"
                        transform={`rotate(${i * 15} 90 60)`}
                      />
                    ))}
                  </svg>
                </div>
              </div>
              <span className="wind-label">FOLLOW THE WIND&nbsp; ✦</span>
            </div>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
            <span>01 / 05</span>
          </div>
        </section>

        <section className="tech-strip" id="skills">
          <div className="section-kicker">MY TOOLKIT</div>
          <h2>Technologies I work with</h2>
          <div className="logo-window">
            <div className="logo-track">
              {[...techLogos, ...techLogos].map(([name, logo], index) => (
                <div className="logo-item" key={`${name}-${index}`}>
                  <img src={logo} alt="" />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-heading">
            <div>
              <div className="section-kicker">A LITTLE INTRODUCTION</div>
              <h2>About <em>me</em></h2>
            </div>
            <span className="section-index">01 — ABOUT</span>
          </div>

          <div className="about-grid">
            <div className="about-illustration">
              <CartoonDeveloper />
            </div>
            <div className="about-copy">
              <p className="lead">Turning ideas into dependable digital products.</p>
              <p>
                I'm a web developer with 7+ years of experience building
                scalable and user-friendly web applications. I specialize in
                backend development using Core PHP, Laravel, Yii and WordPress,
                alongside modern frontend technologies.
              </p>
              <p>
                I have hands-on experience with MVC architecture, REST APIs,
                payment integrations and performance optimization. I focus on
                clean, maintainable code and reliable solutions.
              </p>
              <div className="stats">
                <div><strong>7+</strong><span>Years experience</span></div>
                <div><strong>5</strong><span>Career roles</span></div>
                <div><strong>20+</strong><span>Listed projects</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="education">
          <div className="section-heading">
            <div>
              <div className="section-kicker">LEARNING JOURNEY</div>
              <h2>Education</h2>
            </div>
            <span className="section-index">02 — EDUCATION</span>
          </div>

          <div
            className="single-slider"
            onMouseEnter={() => setPauseEducation(true)}
            onMouseLeave={() => setPauseEducation(false)}
          >
            <article className="info-card slider-card" key={educationIndex}>
              <span className="card-year">{educationData[educationIndex].year}</span>
              <h3>{educationData[educationIndex].degree}</h3>
              <p>{educationData[educationIndex].institute}</p>
              <span className="muted">{educationData[educationIndex].result}</span>
            </article>
            <SliderControls
              index={educationIndex}
              total={educationData.length}
              onPrev={() => move(setEducationIndex, educationIndex, educationData.length, -1)}
              onNext={() => move(setEducationIndex, educationIndex, educationData.length, 1)}
              onSelect={setEducationIndex}
            />
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-heading">
            <div>
              <div className="section-kicker">WHERE I'VE MADE AN IMPACT</div>
              <h2>Experience</h2>
            </div>
            <span className="section-index">03 — CAREER</span>
          </div>

          <div
            className="single-slider"
            onMouseEnter={() => setPauseExperience(true)}
            onMouseLeave={() => setPauseExperience(false)}
          >
            <article className="experience-panel slider-card" key={experienceIndex}>
              <div className="experience-top">
                <div>
                  <h3>{experienceData[experienceIndex].role}</h3>
                  <h4>{experienceData[experienceIndex].company}</h4>
                </div>
                <span className="date-block">{experienceData[experienceIndex].duration}</span>
              </div>

              <div className="tag-list">
                {experienceData[experienceIndex].technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <ul>
                {experienceData[experienceIndex].details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
            <SliderControls
              index={experienceIndex}
              total={experienceData.length}
              onPrev={() => move(setExperienceIndex, experienceIndex, experienceData.length, -1)}
              onNext={() => move(setExperienceIndex, experienceIndex, experienceData.length, 1)}
              onSelect={setExperienceIndex}
            />
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <div>
              <div className="section-kicker">SELECTED WORK & EXPERIMENTS</div>
              <h2>Project <em>showcase</em></h2>
            </div>
            <span className="section-index">04 — WORK</span>
          </div>

          <div className="filter-row">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? "filter active" : "filter"}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {currentProject && (
            <div
              className="single-slider"
              onMouseEnter={() => setPauseProjects(true)}
              onMouseLeave={() => setPauseProjects(false)}
            >
              <article className="project-card slider-card" key={`${activeCategory}-${projectIndex}`}>
                <div className="project-preview">
                  {currentProject.url && (
                    <img
                      src={`https://image.thum.io/get/width/1000/crop/600/noanimate/${currentProject.url}`}
                      alt={`${currentProject.name} website thumbnail`}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                        event.currentTarget.nextElementSibling.style.display = "flex";
                      }}
                    />
                  )}
                  <div className="preview-fallback">
                    <span>PROJECT PREVIEW</span>
                    <strong>{currentProject.name}</strong>
                  </div>
                </div>

                <div className="project-content">
                  <span className="project-category-label">{currentProject.category}</span>
                  <h3>{currentProject.name}</h3>
                  <p>{currentProject.description}</p>
                  <div className="tag-list">
                    {currentProject.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  {currentProject.url ? (
                    <a className="project-link" href={currentProject.url} target="_blank" rel="noreferrer">
                      Visit live project ↗
                    </a>
                  ) : (
                    <span className="muted">Project details available on request</span>
                  )}
                </div>
              </article>
              <SliderControls
                index={projectIndex}
                total={visibleProjects.length}
                onPrev={() => move(setProjectIndex, projectIndex, visibleProjects.length, -1)}
                onNext={() => move(setProjectIndex, projectIndex, visibleProjects.length, 1)}
                onSelect={setProjectIndex}
              />
            </div>
          )}
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-intro">
            <div className="section-kicker">HAVE A PROJECT IN MIND?</div>
            <h2>Let's create<br /><em>something great.</em></h2>
            <p>Have an opportunity, idea or question? Send me a message and let's talk.</p>
            <a href={`mailto:${profile.email}`} className="email-line">{profile.email} ↗</a>
          </div>

          <form className="contact-form" onSubmit={submitContact}>
            <label>
              Your name
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Name"
                required
              />
            </label>
            <label>
              Email address
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                required
              />
            </label>
            <label>
              Your message
              <textarea
                rows="5"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
                required
              />
            </label>
            <button className="btn primary submit-btn" type="submit">Send message ↗</button>
            {status && <p className="form-status" role="status">{status}</p>}
          </form>
        </section>
      </main>

      <footer className="footer">
        <div>
          <a className="brand" href="#home">YM<span>.</span></a>
          <p>Building with purpose. Moving with curiosity.</p>
        </div>
        <div className="footer-links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.zoom} target="_blank" rel="noreferrer">Zoom</a>
          <a href={profile.meet} target="_blank" rel="noreferrer">Google Meet</a>
          <a href={profile.blog} target="_blank" rel="noreferrer">Blog</a>
          <a href={profile.youtube} target="_blank" rel="noreferrer">YouTube</a>
        </div>
        <small>© {new Date().getFullYear()} Yashpal Modi. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;
