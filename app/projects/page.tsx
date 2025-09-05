"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const projects = [
  {
    title: "Blurchat",
    desc: "Real-time social chat app with WebSocket, anonymous chatrooms, reactions, and games.",
  },
  {
    title: "MohallaMart",
    desc: "Hyperlocal e-commerce platform with tipping, delivery tracking, and ratings.",
  },
  {
    title: "Instapark",
    desc: "IoT Smart Parking system (Startup + Research Publication).",
  },
  {
    title: "Looped",
    desc: "Concept platform exploring habit loops, gamification, and collaboration.",
  },
];

export default function ProjectsPage() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="max-w-5xl mx-auto px-4 py-12"
    >
      <h1 className="text-3xl font-bold mb-6">Projects</h1>
      <div className="grid sm:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <Card key={i} className="hover:shadow-lg transition">
            <CardHeader>
              <CardTitle>{p.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{p.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.section>
  );
}
