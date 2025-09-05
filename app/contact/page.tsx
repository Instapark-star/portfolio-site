"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl mx-auto px-4 py-12 space-y-6"
    >
      <h1 className="text-3xl font-bold">Get in Touch</h1>
      <p className="text-muted-foreground">
        Feel free to reach out for collaborations, opportunities, or just a friendly chat!
      </p>

      <div className="flex gap-6 text-lg">
        <a href="mailto:amandeeptripathy2025@yahoo.com" className="flex items-center gap-2 hover:underline">
          <Mail className="w-5 h-5" /> Email
        </a>
        <a href="https://www.linkedin.com/in/amandeep-tripathy-373a82291" target="_blank" className="flex items-center gap-2 hover:underline">
          <Linkedin className="w-5 h-5" /> LinkedIn
        </a>
        <a href="https://github.com/Instapark-star" target="_blank" className="flex items-center gap-2 hover:underline">
          <Github className="w-5 h-5" /> GitHub
        </a>
      </div>
    </motion.section>
  );
}
