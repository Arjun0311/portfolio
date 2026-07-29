import { useEffect, useState } from "react";

const roles = [
  "Cyber Security Engineer",
  "Machine Learning Developer",
  "Full Stack Developer",
  "Android Developer",
];

const skills = [
  "Java",
  "Python",
  "React",
  "JavaScript",
  "Flask",
  "Machine Learning",
  "Firebase",
  "Docker",
];

const projects = [
  {
    title: "AI-Powered Analytics Platform",
    category: "AI/ML",
    description:
      "Advanced analytics platform with predictive models and interactive dashboards.",
    tech: ["Python", "Flask", "Pandas"],
    github: "https://github.com/Arjun0311",
  },
  {
    title: "Food Wastage Reduction App",
    category: "Android",
    description:
      "Food donation platform with Firebase integration and live tracking.",
    tech: ["Java", "Firebase"],
    github: "https://github.com/Arjun0311",
  },
  {
    title: "Fraud Detection System",
    category: "Security",
    description:
      "Machine learning fraud detection system with high accuracy prediction.",
    tech: ["Python", "Machine Learning"],
    github: "https://github.com/Arjun0311",
  },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [typedText, setTypedText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setTypedText(currentRole.substring(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);

          if (charIndex === currentRole.length) {
            setDeleting(true);
          }
        } else {
          setTypedText(currentRole.substring(0, charIndex - 1));
          setCharIndex((prev) => prev - 1);

          if (charIndex === 0) {
            setDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      deleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="bg-white dark:bg-[#050816] text-black dark:text-white transition-all duration-500">

        {/* Navbar */}

        <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/10 dark:bg-black/20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

            <h1 className="text-2xl font-black tracking-wide">
              Arjun<span className="text-cyan-400">.</span>
            </h1>

            <div className="hidden md:flex gap-10 text-sm font-medium">
              <a href="#about" className="hover:text-cyan-400 transition">
                About
              </a>

              <a href="#skills" className="hover:text-cyan-400 transition">
                Skills
              </a>

              <a href="#projects" className="hover:text-cyan-400 transition">
                Projects
              </a>

              <a href="#contact" className="hover:text-cyan-400 transition">
                Contact
              </a>
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-4 py-2 rounded-xl border border-white/10 hover:bg-cyan-400 hover:text-black transition"
            >
              {darkMode ? "Light" : "Dark"}
            </button>

          </div>
        </nav>

        {/* Hero Section */}

        <section
          id="about"
          className="min-h-screen flex items-center px-6"
        >
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

            <div>

              <p className="uppercase tracking-[0.4em] text-cyan-400 text-sm mb-6">
                AI • Security • Full Stack
              </p>

              <h1 className="text-6xl md:text-7xl font-black leading-tight">
                Arjun
                <span className="block bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                  Chourasiya
                </span>
              </h1>

              <div className="h-14 mt-6">
                <h2 className="text-2xl md:text-3xl text-cyan-400 font-semibold">
                  {typedText}
                  <span className="animate-pulse">|</span>
                </h2>
              </div>

              <p className="mt-8 text-lg leading-relaxed text-gray-600 dark:text-gray-400 max-w-2xl">
                Computer Science undergraduate specializing in Cyber Security,
                Machine Learning, Android Development, and Full Stack Development.
              </p>

              <div className="flex flex-wrap gap-5 mt-10">

                <a
                  href="#projects"
                  className="px-8 py-4 rounded-2xl bg-cyan-400 text-black font-semibold hover:scale-105 transition"
                >
                  View Projects
                </a>

                <a
                  href="/Arjun`s_Resume.pdf"
                  download
                  className="px-8 py-4 rounded-2xl border border-white/10 hover:bg-white/10 transition"
                >
                  Download Resume
                </a>

              </div>

              <div className="flex gap-6 mt-10 text-lg">

                <a
                  href="https://github.com/Arjun0311"
                  target="_blank"
                  className="hover:text-cyan-400 transition"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/arjunchourasiya03/"
                  target="_blank"
                  className="hover:text-cyan-400 transition"
                >
                  LinkedIn
                </a>

              </div>

            </div>

            {/* Right Card */}

            <div className="flex justify-center">

              <div className="w-[26rem] h-[26rem] rounded-[3rem] bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-white/10 backdrop-blur-xl shadow-2xl flex items-center justify-center hover:scale-105 transition duration-500">

                <div className="text-center">

                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-5xl font-black text-black mx-auto mb-8">
                    AC
                  </div>

                  <h2 className="text-3xl font-bold mb-4">
                    Cyber Security
                  </h2>

                  <p className="text-gray-400 max-w-xs leading-relaxed">
                    Building secure and intelligent applications using modern technologies and scalable systems.
                  </p>

                </div>

              </div>

            </div>

          </div>
        </section>

        {/* Skills */}

        <section id="skills" className="py-28 px-6">

          <div className="max-w-7xl mx-auto">

            <h2 className="text-5xl font-black text-center mb-16">
              Tech Stack
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

              {skills.map((skill) => (
                <div
                  key={skill}
                  className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl text-center hover:-translate-y-2 hover:border-cyan-400 transition duration-300"
                >
                  {skill}
                </div>
              ))}

            </div>

          </div>

        </section>

        {/* Projects */}

        <section
          id="projects"
          className="py-28 px-6 bg-black/5 dark:bg-white/[0.02]"
        >

          <div className="max-w-7xl mx-auto">

            <h2 className="text-5xl font-black text-center mb-12">
              Projects
            </h2>

            <div className="flex justify-center flex-wrap gap-4 mb-16">

              {["All", "AI/ML", "Android", "Security"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-6 py-3 rounded-full transition ${
                    activeFilter === filter
                      ? "bg-cyan-400 text-black font-semibold"
                      : "border border-white/10 hover:border-cyan-400"
                  }`}
                >
                  {filter}
                </button>
              ))}

            </div>

            <div className="grid lg:grid-cols-3 gap-8">

              {filteredProjects.map((project) => (
                <div
                  key={project.title}
                  className="rounded-[2rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl hover:-translate-y-3 transition duration-500"
                >

                  <div className="h-56 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-7xl font-black text-white/10">
                    {project.title.charAt(0)}
                  </div>

                  <div className="p-8">

                    <h3 className="text-2xl font-bold mb-4">
                      {project.title}
                    </h3>

                    <p className="text-gray-400 leading-relaxed mb-6">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">

                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full text-sm border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}

                    </div>

                    <a
                      href={project.github}
                      target="_blank"
                      className="block text-center py-3 rounded-xl bg-cyan-400 text-black font-semibold hover:opacity-90 transition"
                    >
                      View Project
                    </a>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* Contact */}

        <section id="contact" className="py-28 px-6">

          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16">

            <div>

              <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm mb-4">
                Contact
              </p>

              <h2 className="text-5xl font-black mb-8">
                Let’s work together.
              </h2>

              <p className="text-lg text-gray-400 leading-relaxed">
                Open for internships, freelance projects, and collaborations.
              </p>

            </div>

            <form
              action="https://formsubmit.co/a4jun11@gmail.com"
              method="POST"
              className="space-y-6"
            >

              <input type="hidden" name="_captcha" value="false" />

              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-cyan-400 transition"
              />

              <input
                type="email"
                placeholder="Your Email"
                required
                className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-cyan-400 transition"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                required
                className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 outline-none resize-none focus:border-cyan-400 transition"
              ></textarea>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-cyan-400 text-black font-semibold hover:opacity-90 transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </section>

        {/* Footer */}

        <footer className="py-8 border-t border-white/10 text-center text-gray-500">
          © 2026 Arjun Chourasiya
        </footer>

      </div>
    </div>
  );
}

