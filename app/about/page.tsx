"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl mx-auto px-4 py-12 space-y-6"
    >
      <h1 className="text-3xl font-bold">About Me</h1>
      <p className="text-muted-foreground">
        I’m <span className="font-semibold">Amandeep Tripathy</span>, a B.Tech student at
        B.M.S. College of Engineering, Bangalore.  
        Passionate about blending{" "}
        <span className="font-semibold">technology, business, and innovation</span>.
      </p>

      <div>
        <h2 className="text-xl font-semibold">Education</h2>
        <ul className="list-disc pl-6 text-muted-foreground">
          <li>BMSCE – B.Tech in Electronics & Telecommunication (2023–Present)</li>
          <li>Medha PU Science College – Class XII (84.9%)</li>
          <li>BJEM School – Class X (91.8%)</li>
        </ul>
      </div>

      <div>
        <h2 className="text-xl font-semibold">Skills</h2>
        <p className="text-muted-foreground">
          C++, Python, React, Node.js, Express, Zustand, Socket.IO, Docker, Git, VLSI Tools
        </p>
      </div>
    </motion.section>
  );
}
