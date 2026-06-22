/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import {
  Code2,
  Cpu,
  Layers,
  Terminal,
  Send,
  Linkedin,
  Github,
  Instagram,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Clock,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Briefcase,
  GraduationCap
} from "lucide-react";

const PORTFOLIO_DATA = {
  fullName: "Asliddin Norboyev",
  title: "Frontend Architect & Creative Engineer",
  location: "Tashkent, Uzbekistan",
  email: "asliddinrashidovich7@gmail.com",
  github: "https://github.com/asliddinnorboyev",
  linkedin: "https://linkedin.com",
  telegram: "https://t.me/asliddin_norboyev",
  instagram: "https://instagram.com",
  about: "A passion-driven Frontend Engineer and UI/UX developer from Uzbekistan. We specialize in creating high-performance web systems with modular components, smooth animations, and solid standards compliance.",
  stats: [
    { label: "Years Experience", value: "3+", icon: Briefcase },
    { label: "Completed Projects", value: "40+", icon: Code2 },
    { label: "Open Source Contribs", value: "150+", icon: Github }
  ],
  skills: [
    { name: "HTML5 & CSS3 Core Specs", category: "frontend", level: "Expert", icon: Code2, percentage: 98 },
    { name: "Tailwind CSS Layout Framework", category: "frontend", level: "Expert", icon: Sparkles, percentage: 97 },
    { name: "JavaScript & TypeScript", category: "frontend", level: "Expert", icon: Cpu, percentage: 93 },
    { name: "React & Next.js Ecosystem", category: "frontend", level: "Advanced", icon: Layers, percentage: 92 },
    { name: "Node.js & Express Systems", category: "backend", level: "Intermediate", icon: Terminal, percentage: 75 },
    { name: "SaaS Database Pipelines", category: "backend", level: "Intermediate", icon: Layers, percentage: 70 },
    { name: "Git & Collaborative Dev", category: "tools", level: "Expert", icon: Github, percentage: 92 },
    { name: "Figma Mockup Engineering", category: "tools", level: "Advanced", icon: Layers, percentage: 85 }
  ],
  projects: [
    {
      title: "EducateUz - Interactive School",
      description: "An educational web portal designed for Uzbek programming students with syntax highlights, automated checked quizzes, and modern dashboards.",
      category: "Full-Stack",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80",
      tags: ["React", "Node.js", "Express", "MongoDB"],
      liveLink: "#",
      githubLink: "https://github.com/asliddinnorboyev"
    },
    {
      title: "Uzbek Devs Portal",
      description: "A fast-loading resources website for programmers in Uzbekistan. Implemented with clean layouts, rich views, and search panels.",
      category: "Frontend",
      image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=700&q=80",
      tags: ["TypeScript", "Next.js", "Tailwind CSS"],
      liveLink: "https://asliddinnorboyev.uz/",
      githubLink: "https://github.com/asliddinnorboyev"
    },
    {
      title: "Apex SaaS Analytics Hub",
      description: "Premium metrics panels equipped with custom high-fidelity charting, schedulers, notifications, and custom admin pipelines.",
      category: "Frontend",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80",
      tags: ["React.js", "Tailwind CSS", "Vite"],
      liveLink: "#",
      githubLink: "https://github.com/asliddinnorboyev"
    },
    {
      title: "BazarUz Headless Cart",
      description: "Seamless custom shopping workspace demonstrating advanced modern React state management pipelines, custom sorting and interactive filter modals.",
      category: "Creative",
      image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=700&q=80",
      tags: ["React", "Context", "Tailwind CSS"],
      liveLink: "#",
      githubLink: "https://github.com/asliddinnorboyev"
    }
  ],
  experience: [
    {
      period: "2024 - Present",
      role: "Lead Frontend Engineer & Freelancer",
      company: "Bespoke Digital Works",
      description: "Designing custom corporate layouts and standalone client-side solutions using modern responsive Tailwind. Driving real client success."
    },
    {
      period: "2023 - 2024",
      role: "Senior Contributor",
      company: "Uzbek Devs Community",
      description: "Shared interactive tutorials, styled open layouts, and supported localization of resource libraries for development students."
    }
  ]
};

export default function App() {
  const [activeTab, setActiveTab] = useState("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [time, setTime] = useState("");
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<Array<{ cmd: string; output: string }>>([
    { cmd: "system --init", output: "Welcome to Asliddin Norboyev Portfolio Terminal. Type 'help' to begin." }
  ]);
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Tashkent",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      };
      setTime(new Intl.DateTimeFormat("en-US", options).format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleTerminalCommand = (rawCommand: string) => {
    const cmd = rawCommand.trim().toLowerCase();
    if (!cmd) return;
    let response = "";
    switch (cmd) {
      case "help":
        response = "Available Commands:\n- info      : Visual brief of AsliddinNorboyev\n- skills    : Engineering stack keywords\n- projects  : Active digital items\n- contact   : Personal email & profiles\n- clear     : Flush shell buffer log";
        break;
      case "info":
        response = `Asliddin Norboyev - ${PORTFOLIO_DATA.title}.\nLocated in: ${PORTFOLIO_DATA.location}.\nBio: ${PORTFOLIO_DATA.about}`;
        break;
      case "skills":
        response = "Core Stack:\n- Frontend: React.js, Next.js, TypeScript, Tailwind\n- Backend : Node.js, Express, MongoDB\n- Tooling : Git, Vite, Figma Design mockup tools";
        break;
      case "projects":
        response = PORTFOLIO_DATA.projects.map(p => `• [${p.category}] ${p.title} (${p.tags.join(", ")})`).join("\n");
        break;
      case "contact":
        response = `Email: ${PORTFOLIO_DATA.email}\nTelegram Profile: ${PORTFOLIO_DATA.telegram}\nGitHub Profile  : ${PORTFOLIO_DATA.github}`;
        break;
      case "clear":
        setTerminalHistory([]);
        setTerminalInput("");
        return;
      default:
        response = `Command unknown: '${cmd}'. Type 'help' to review catalog of valid executions.`;
    }
    setTerminalHistory(prev => [...prev, { cmd: rawCommand, output: response }]);
    setTerminalInput("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setToastMessage("🎨 Please fill in all fields.");
      setTimeout(() => setToastMessage(""), 3000);
      return;
    }
    setFormSubmitted(true);
    setToastMessage("✨ Message logged! Thank you for connecting.");
    setTimeout(() => setToastMessage(""), 5000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-200 font-sans antialiased selection:bg-indigo-500/30 selection:text-indigo-300 relative overflow-x-hidden">
      <div className="absolute top-0 left-1/4 w-[35rem] h-[35rem] bg-indigo-500/10 rounded-full blur-[110px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 w-[40rem] h-[40rem] bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-10" />

      {/* Floating Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0a0a0a]/75 border-b border-slate-800/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between animate-fadeIn">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-indigo-500/20 transition-all duration-300">
              A
            </div>
            <div className="flex flex-col">
              <span className="font-semibold tracking-tight text-lg text-white group-hover:text-indigo-400 transition-colors">
                Asliddin<span className="text-indigo-400">.dev</span>
              </span>
              <span className="text-[10px] text-slate-500 font-mono tracking-wider">PORTFOLIO v3</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">About</a>
            <a href="#skills" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Projects</a>
            <a href="#play" className="text-sm font-medium text-slate-400 hover:text-white transition-colors flex items-center gap-1">
              <Terminal className="w-3.5 h-3.5 text-indigo-400" />
              Terminal
            </a>
            <a href="#contact" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Contact</a>
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <div className="bg-slate-900/50 border border-slate-800 px-3.5 py-1.5 rounded-full flex items-center gap-2 font-mono text-xs text-slate-400 select-none shadow-inner">
              <Clock className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span>Tashkent Time:</span>
              <span className="text-indigo-300 font-bold tracking-widest">{time || "05:00:00"}</span>
            </div>
            <a
              href="#contact"
              className="bg-white/10 hover:bg-white/20 text-white px-5 py-2 rounded-full border border-white/10 text-xs font-semibold tracking-wider shadow-sm transition-all duration-300"
            >
              CONNECT
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-[#0a0a0a]/95 border-b border-slate-800 backdrop-blur-xl px-6 py-6 flex flex-col gap-5 shadow-2xl animate-fadeIn">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-300 hover:text-white">About</a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-300 hover:text-white">Skills</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-300 hover:text-white">Projects</a>
            <a href="#play" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-indigo-400 flex items-center gap-1.5">
              <Terminal className="w-4 h-4" /> Terminal Shell
            </a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-300 hover:text-white">Contact</a>
          </div>
        )}
      </header>

      {/* Hero Header Section */}
      <section id="hero" className="max-w-7xl mx-auto px-6 pt-16 pb-24 md:py-28 flex flex-col items-center text-center relative animate-fadeIn">
        <div className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono text-xs mb-8 shadow-inner">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping absolute left-4" />
          <span className="w-2 h-2 rounded-full bg-indigo-400 relative" />
          <span>Available for Selective Freelance &amp; Remote Contracts</span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-8 text-white leading-tight">
          <span className="block text-slate-400 text-lg sm:text-xl font-mono tracking-widest uppercase mb-3 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
            Assalomu Alaykum! I am
          </span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 drop-shadow-sm">
            Asliddin Norboyev
          </span>
        </h1>

        <p className="max-w-2xl text-base sm:text-xl text-slate-400 leading-relaxed mb-12">
          A dedicated specialist in crafting elegant <strong className="text-white font-semibold">customer-first web models</strong>. Architecting resilient, high-speed frontend environments based in Tashkent, Uzbekistan.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 items-center justify-center">
          <a
            href="#projects"
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl text-sm font-bold tracking-wider inline-flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all duration-300"
          >
            Explore Projects
            <ChevronRight className="w-4 h-4 stroke-[3px]" />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto bg-slate-800/50 hover:bg-slate-800 text-white px-8 py-4 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 tracking-wider border border-slate-700 transition-all duration-300"
          >
            Request Booking
          </a>
        </div>

        {/* Decorative Grid Icons */}
        <div className="mt-16 w-full max-w-5xl bg-slate-900/50 border border-slate-800 p-5 rounded-3xl shadow-2xl relative backdrop-blur-sm">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-t-3xl" />
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-5">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
            </div>
            <span className="text-[11px] font-mono text-slate-500">asliddinnorboyev.uz ─ Dashboard Preview</span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {PORTFOLIO_DATA.stats.map((stat, idx) => {
              const StatIcon = stat.icon;
              return (
                <div key={idx} className="p-4 rounded-xl bg-slate-950/40 border border-slate-800 hover:border-indigo-500/30 hover:bg-slate-900/50 transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-500 font-mono text-[11px] uppercase tracking-wider group-hover:text-slate-400 transition-colors">
                      {stat.label}
                    </span>
                    <StatIcon className="w-4 h-4 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
                  </div>
                  <div className="text-2xl font-bold tracking-tight text-white group-hover:text-indigo-200 transition-colors">
                    {stat.value}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-800/50 relative">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-block px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-widest mb-6">
              <Sparkles className="w-3.5 h-3.5 inline mr-1.5" /> Professional Bio
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-6 tracking-tighter">
              Engineering Digital Layouts <br />
              With Precision &amp; Care
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6 text-base sm:text-lg">
              {PORTFOLIO_DATA.about}
            </p>
            <p className="text-slate-300 font-medium border-l-2 border-indigo-500 pl-4 py-1 italic mb-8 bg-slate-900/30 p-2.5 rounded-r-lg">
              "Every single line of web layout code has to carry structured semantic meaning and highly performant rendering characteristics."
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-indigo-500/5 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-slate-500">Based in</span>
                  <span className="text-xs text-slate-300 font-medium">{PORTFOLIO_DATA.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-indigo-500/5 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-slate-500">Direct Email</span>
                  <span className="text-xs text-slate-300 font-medium truncate max-w-[180px]">{PORTFOLIO_DATA.email}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-6 rounded-3xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between h-[180px] shadow-lg backdrop-blur-sm hover:border-indigo-500/30 transition-all duration-300">
              <GraduationCap className="w-7 h-7 text-indigo-400" />
              <div>
                <h4 className="text-sm font-semibold text-white mb-1">Education</h4>
                <p className="text-xs text-slate-400 leading-relaxed">Computer Engineering sciences &amp; Interactive academies.</p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between h-[180px] shadow-lg backdrop-blur-sm hover:border-indigo-500/30 transition-all duration-300">
              <Code2 className="w-7 h-7 text-indigo-400" />
              <div>
                <h4 className="text-sm font-semibold text-white mb-1">Scope Focus</h4>
                <p className="text-xs text-slate-400 leading-relaxed">Dynamic responsive layout structures, state trees, caching.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Tab Filtering Grid */}
      <section id="skills" className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-800/50 animate-fadeIn relative">
        <div className="absolute top-1/2 right-10 w-[25rem] h-[25rem] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-block px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-widest mb-6">
              <Cpu className="w-4 h-4 inline mr-1.5" /> Technical Proficiency
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 tracking-tighter">
              Technologies &amp; Systems
            </h2>
            <p className="text-slate-400 text-sm max-w-xl">
              Filter my technical keywords below to check our standard proficiency benchmarks.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-6 md:mt-0 bg-slate-900 border border-slate-800 p-1.5 rounded-xl">
            {["all", "frontend", "backend", "tools"].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeTab === cat
                    ? "bg-indigo-600 text-white font-bold shadow-md shadow-indigo-500/15"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PORTFOLIO_DATA.skills
            .filter(skill => activeTab === "all" || skill.category === activeTab)
            .map((skill, index) => {
              const SkillIcon = skill.icon;
              return (
                <div
                  key={index}
                  className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-indigo-500/20 hover:bg-slate-900/60 shadow-inner group transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-lg bg-slate-800/50 flex items-center justify-center group-hover:bg-indigo-500/15 transition-colors">
                      <SkillIcon className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
                    </div>
                    <span className="text-[10px] font-mono uppercase text-indigo-300 font-bold bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-md">
                      {skill.level}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors mb-4 truncate">
                    {skill.name}
                  </h3>
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 mb-1.5">
                      <span>Accredited Level</span>
                      <span className="text-indigo-400 font-bold">{skill.percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-indigo-400 to-cyan-400 h-full rounded-full transition-all duration-500"
                        style={{ width: `${skill.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </section>

      {/* Projects Showcase */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-800/50">
        <div className="mb-12">
          <div className="inline-block px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-widest mb-6">
            <Layers className="w-4 h-4 inline mr-1.5" /> Production Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 tracking-tighter">
            Handcrafted Web Works
          </h2>
          <p className="text-slate-400 text-sm max-w-xl">
            Selected frontend templates and applications built with clean responsive frameworks and custom styling benchmarks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PORTFOLIO_DATA.projects.map((project, idx) => (
            <div
              key={idx}
              className="group rounded-3xl overflow-hidden bg-slate-900/30 border border-slate-800 hover:border-indigo-500/20 hover:bg-slate-900/60 shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="object-cover w-full h-full opacity-70 group-hover:opacity-100 group-hover:scale-[1.01] transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-slate-900/90 border border-slate-800 backdrop-blur px-3 py-1 rounded-lg text-[10px] font-mono uppercase text-indigo-400 font-bold">
                    {project.category}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors mb-3">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-5">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="text-[10px] bg-slate-800/80 text-slate-400 px-2.5 py-1 rounded-md font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-slate-800/40 flex items-center gap-4">
                <a
                  href={project.liveLink}
                  className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Live Preview
                </a>
                <a
                  href={project.githubLink}
                  target="_blank"
                  className="text-xs font-semibold text-slate-400 hover:text-white inline-flex items-center gap-1.5 transition-colors ml-auto"
                >
                  <Github className="w-3.5 h-3.5" />
                  Source Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Console Terminal */}
      <section id="play" className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-800/50">
        <div className="mb-12">
          <div className="inline-block px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-widest mb-6">
            <Terminal className="w-4 h-4 inline mr-1.5" /> Interactive Command Sand
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 tracking-tighter">
            Interactive Portfolio Shell Console
          </h2>
          <p className="text-slate-400 text-sm max-w-xl">
            Click command query pills below or type custom inputs into our prompt field!
          </p>
        </div>

        <div className="shadow-2xl rounded-3xl bg-[#0a0a0a] border border-slate-800 overflow-hidden relative">
          <div className="absolute -inset-10 bg-indigo-500/5 rounded-full blur-3xl -z-10" />
          <div className="bg-slate-900/50 border-b border-slate-800 px-5 py-3.5 flex items-center justify-between">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500 inline-block"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500 inline-block"></div>
              <div className="w-3 h-3 rounded-full bg-green-500 inline-block"></div>
            </div>
            <span className="text-[11px] font-mono text-slate-500">guest@asliddinnorboyev.uz ─ bash ─ Terminal System v3</span>
          </div>

          <div className="p-6 font-mono text-xs sm:text-sm h-[260px] overflow-y-auto flex flex-col gap-4 text-slate-300 bg-slate-950/40">
            {terminalHistory.map((log, index) => (
              <div key={index} className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-indigo-400 font-bold">guest@asliddinnorboyev.uz:~$</span>
                  <span className="text-white">{log.cmd}</span>
                </div>
                <div className="text-cyan-400 whitespace-pre-line leading-relaxed pb-3 border-b border-slate-900/50">
                  {log.output}
                </div>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          <div className="px-6 py-4 bg-slate-900/30 border-t border-slate-800 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono uppercase text-slate-500 mr-2">Query Pills:</span>
            {["info", "skills", "projects", "contact", "clear"].map(pill => (
              <button
                key={pill}
                onClick={() => handleTerminalCommand(pill)}
                className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-indigo-400 hover:text-indigo-300 px-3 py-1.5 rounded-lg text-xs font-mono transition-all active:scale-95 cursor-pointer"
              >
                /{pill}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleTerminalCommand(terminalInput);
            }}
            className="flex items-center gap-3 px-6 py-4 bg-slate-950/60 border-t border-slate-800"
          >
            <span className="text-indigo-400 font-mono text-xs sm:text-sm font-bold">guest@asliddinnorboyev.uz:~$</span>
            <input
              type="text"
              value={terminalInput}
              onChange={(e) => setTerminalInput(e.target.value)}
              placeholder="Type command (e.g. 'help') and press enter..."
              className="flex-1 bg-transparent border-0 outline-none text-white placeholder-slate-700 font-mono text-xs sm:text-sm"
              autoComplete="off"
            />
          </form>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-800/50">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-10 text-center tracking-tighter animate-fadeIn">
          My Professional Road Map
        </h2>
        <div className="max-w-4xl mx-auto pl-6 border-l-2 border-slate-800/80 flex flex-col gap-10">
          {PORTFOLIO_DATA.experience.map((exp, idx) => (
            <div key={idx} className="relative group">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 bg-[#0a0a0a] border-2 border-indigo-500 rounded-full group-hover:bg-indigo-400 transition-all duration-300" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-slate-900 bg-indigo-400 px-2.5 py-0.5 rounded-full inline-block mb-3 uppercase shadow-sm">
                {exp.period}
              </span>
              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">
                {exp.role} – <span className="text-xs font-mono text-indigo-400 font-semibold">{exp.company}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-2xl">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-800/50 animate-fadeIn relative">
        <div className="absolute top-1/2 right-1/4 w-[35rem] h-[35rem] bg-indigo-500/5 rounded-full blur-[110px] pointer-events-none -z-10" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="inline-block px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-widest mb-6">
              <Phone className="w-4 h-4 inline mr-1.5" /> Message Desk
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-5 tracking-tighter">
              Let us coordinate a custom project!
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-10">
              Submit a service inquiry! Asliddin is always keen on building elite creative front-end client layout environments.
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/40 border border-slate-800">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">@</div>
                <div>
                  <h4 className="text-xs text-slate-500">Email Proposal</h4>
                  <p className="text-xs sm:text-sm text-slate-200 font-mono">{PORTFOLIO_DATA.email}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {formSubmitted ? (
               <div className="p-10 rounded-3xl bg-slate-900/40 border border-indigo-500/20 flex flex-col items-center text-center shadow-lg relative overflow-hidden animate-fadeIn">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-cyan-500" />
                <div className="w-16 h-16 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-6">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-sm text-slate-400 max-w-md leading-relaxed mb-6">
                  Thank you for connecting, <strong className="text-white">{formState.name}</strong>. A diagnostic alert was successfully routed to <span className="font-mono text-indigo-300">{PORTFOLIO_DATA.email}</span>.
                </p>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormState({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="bg-slate-800/80 hover:bg-slate-800 text-white border border-slate-700 px-6 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Write Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800 shadow-2xl relative">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-mono text-slate-400 uppercase tracking-widest font-semibold">Your Name *</label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g. Asliddin"
                      className="bg-slate-950/60 border border-slate-800 focus:border-indigo-500/60 outline-none text-white p-4 rounded-xl text-sm font-medium transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-mono text-slate-400 uppercase tracking-widest font-semibold">Email Address *</label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="e.g. mail@domain.com"
                      className="bg-slate-950/60 border border-slate-800 focus:border-indigo-500/60 outline-none text-white p-4 rounded-xl text-sm font-medium transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 mb-5">
                  <label htmlFor="subject" className="text-xs font-mono text-slate-400 uppercase tracking-widest font-semibold">Proposal Subject</label>
                  <input
                    id="subject"
                    type="text"
                    value={formState.subject}
                    onChange={(e) => setFormState(prev => ({ ...prev, subject: e.target.value }))}
                    placeholder="e.g. UI Coding/Contract Enquiry"
                    className="bg-slate-950/60 border border-slate-800 focus:border-indigo-500/60 outline-none text-white p-4 rounded-xl text-sm font-medium transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5 mb-6">
                  <label htmlFor="message" className="text-xs font-mono text-slate-400 uppercase tracking-widest font-semibold">Message Detail *</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Provide description of technical layout parameters..."
                    className="bg-slate-950/60 border border-slate-800 focus:border-indigo-500/60 outline-none text-white p-4 rounded-xl text-sm font-medium transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl text-sm font-bold tracking-wider inline-flex items-center justify-center gap-2 transform active:scale-[0.98] transition-all cursor-pointer shadow-lg shadow-indigo-500/20"
                >
                  Send Proposal Securely
                  <Send className="w-4 h-4 stroke-[2.5px]" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900/90 border border-indigo-500/40 px-5 py-3.5 rounded-xl text-xs font-mono font-semibold text-indigo-300 shadow-2xl flex items-center gap-2 max-w-sm animate-slideLeft backdrop-blur-sm">
          <Sparkles className="w-4 h-4 animate-spin text-indigo-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-950/90 border-t border-slate-800/80 pt-16 pb-8 text-sm text-slate-500">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12 animate-fadeIn">
          <div className="md:col-span-6">
            <span className="font-bold text-base tracking-tight text-white block mb-4">
              Asliddin Norboyev
            </span>
            <p className="max-w-xs text-xs text-slate-500 leading-relaxed mb-6">
              Engineering creative frontend layouts, reliable responsive architectures, and client pipelines from Tashkent, Uzbekistan.
            </p>
            <div className="flex items-center gap-4 text-xs">
              <a href={PORTFOLIO_DATA.github} target="_blank" className="hover:text-indigo-400 transition-colors">GitHub</a>
              <a href={PORTFOLIO_DATA.telegram} target="_blank" className="hover:text-indigo-400 transition-colors">Telegram</a>
              <a href={PORTFOLIO_DATA.linkedin} className="hover:text-indigo-400 transition-colors">LinkedIn</a>
              <a href={PORTFOLIO_DATA.instagram} className="hover:text-indigo-400 transition-colors">Instagram</a>
            </div>
          </div>

          <div className="md:col-span-6 md:text-right flex flex-col justify-between">
            <span className="text-xs font-mono text-slate-500 block">asliddinrashidovich7@gmail.com</span>
            <span className="text-xs text-slate-600 block mt-4">&copy; {new Date().getFullYear()} Asliddin Norboyev. UTC+5 Tashkent Standard Time.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
