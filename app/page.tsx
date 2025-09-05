"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-6 px-4">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl sm:text-6xl font-bold tracking-tight"
      >
        Amandeep Tripathy
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-lg sm:text-xl text-muted-foreground max-w-2xl"
      >
        Dynamic learner passionate about{" "}
        <span className="font-semibold">tech, business, and innovation</span>.  
        Building ideas into reality with code & strategy.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="flex gap-4"
      >
        <Link href="/projects">
          <Button size="lg">View Projects</Button>
        </Link>
        <a href="/resume.pdf" download>
          <Button variant="outline" size="lg">Download Resume</Button>
        </a>
      </motion.div>
    </section>
  );
}
