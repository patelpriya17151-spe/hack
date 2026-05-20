"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import AICore from "./components/AICore";

const bootLines = [
  "Initializing PRIYA-OS",
  "Loading Neural Systems",
  "Creativity Index: 98%",
  "Innovation Systems Online"
];

const modules = ["Identity Module", "Innovation Lab", "Neural Skills", "Vision Chamber", "Communication Gateway"];
const projects = ["EduTruth", "FailForward", "AI Smartwatch Assistant", "Anti-Cheating Coding Platform"];
const commands = {
  help: "Available: help, whoami, show projects, open innovation lab, skills, future vision",
  whoami: "PRIYA // Future-focused innovator building immersive intelligence systems.",
  "show projects": projects.join(" | "),
  "open innovation lab": "Innovation Lab activated. Rendering project systems...",
  skills: "Neural Stack: Next.js, React, AI product architecture, storytelling, UX systems",
  "future vision": "Designing human-centered AI ecosystems for education, trust, and creativity."
};

export default function Home() {
  const [booted, setBooted] = useState(false);
  const [history, setHistory] = useState(["PRIYA-OS terminal online. Type 'help'."]);
  const [input, setInput] = useState("");
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const tl = gsap.timeline({ onComplete: () => setBooted(true) });
    tl.to("#boot-overlay", { opacity: 1, duration: 0.1 })
      .to(".scan-line", { x: "100%", duration: 1.2, ease: "power2.inOut" })
      .to("#boot-overlay", { opacity: 0, duration: 0.8, delay: 1.8 });
  }, []);

  const submitCommand = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;
    setHistory((prev) => [...prev, `> ${cmd}`, commands[cmd] || "Unknown command. Type help."]);
    setInput("");
  };

  const skillNodes = useMemo(() => ["Next.js", "Three.js", "Framer", "GSAP", "AI UX", "Systems"], []);

  return (
    <main className="min-h-screen text-white">
      <div id="boot-overlay" className="fixed inset-0 z-50 bg-black">
        <div className="scan-line absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent" />
        <div className="mx-auto flex h-full max-w-3xl flex-col justify-center gap-2 p-8 font-mono text-cyan-200/90">
          {bootLines.map((line, i) => <p key={line}>{`[${String(i).padStart(2, "0")}] ${line}`}</p>)}
        </div>
      </div>

      {booted && (
        <>
          <section className="relative grid-overlay px-6 pt-12 md:px-12">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-space text-center text-4xl md:text-7xl">PRIYA-OS</motion.h1>
            <p className="mx-auto mt-4 max-w-2xl text-center text-cyan-100/75">Cinematic AI operating system portfolio with immersive innovation systems.</p>
            <AICore />
          </section>

          <section className="grid gap-4 px-6 py-10 md:grid-cols-2 md:px-12">
            {modules.map((module, i) => (
              <motion.article key={module} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="glass-panel rounded-2xl p-6 shadow-glow">
                <h3 className="font-space text-xl">{module}</h3>
                <p className="mt-2 text-sm text-cyan-100/70">Interactive subsystem with cinematic transitions, holographic overlays, and adaptive interface behavior.</p>
              </motion.article>
            ))}
          </section>

          <section className="px-6 py-8 md:px-12">
            <h2 className="font-space mb-5 text-2xl">Innovation Lab</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {projects.map((project) => <button key={project} onClick={() => setActiveProject(project)} className="glass-panel rounded-xl p-5 text-left transition hover:-translate-y-1 hover:border-cyan-300/50">{project}</button>)}
            </div>
          </section>

          <section className="px-6 py-8 md:px-12">
            <h2 className="font-space mb-6 text-2xl">Neural Skills System</h2>
            <div className="glass-panel rounded-2xl p-6">
              <div className="grid gap-3 md:grid-cols-3">
                {skillNodes.map((node) => <div key={node} className="rounded-lg border border-cyan-300/30 bg-cyan-300/10 p-4">{node}</div>)}
              </div>
            </div>
          </section>

          <section className="px-6 py-8 md:px-12">
            <h2 className="font-space mb-4 text-2xl">Future Vision Chamber</h2>
            <div className="glass-panel rounded-2xl p-6 text-cyan-100/80">Exploring sovereign AI tutors, ethical creativity systems, and immersive educational intelligence for the next decade.</div>
          </section>

          <section className="px-6 pb-16 md:px-12">
            <h2 className="font-space mb-4 text-2xl">AI Terminal</h2>
            <div className="glass-panel rounded-2xl p-4 font-mono">
              <div className="max-h-48 overflow-auto space-y-1 text-sm">{history.map((line, i) => <p key={`${line}-${i}`}>{line}</p>)}</div>
              <form onSubmit={submitCommand} className="mt-3 flex gap-2">
                <span>&gt;</span>
                <input value={input} onChange={(e) => setInput(e.target.value)} className="w-full bg-transparent outline-none" placeholder="type a command" />
              </form>
            </div>
          </section>

          <AnimatePresence>
            {activeProject && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 grid place-items-center bg-black/80 p-6" onClick={() => setActiveProject(null)}>
                <motion.div initial={{ y: 30, scale: 0.95 }} animate={{ y: 0, scale: 1 }} className="glass-panel w-full max-w-xl rounded-2xl p-6" onClick={(e) => e.stopPropagation()}>
                  <h3 className="font-space text-xl">{activeProject}</h3>
                  <p className="mt-2 text-cyan-100/75">Activated system preview with holographic diagnostics, adaptive UI, and cinematic transition architecture.</p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </main>
  );
}
