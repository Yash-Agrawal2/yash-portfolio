"use client";

import Scene from "@/three/Scene";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen relative">

      <div className="absolute inset-0">
        <Scene />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full">

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-7xl font-bold"
        >
          Yash Agrawal
        </motion.h1>

        <h2 className="text-3xl mt-4 gradient-text">
          Software Engineer
          • AI Engineer
          • DevOps Engineer
        </h2>

        <p className="max-w-3xl text-center mt-8">
          Building scalable applications,
          intelligent AI systems,
          and cloud-native solutions.
        </p>

      </div>
      <div className="flex gap-4 mt-10">

  <a
    href="/resume/Yash_Agrawal_Resume.pdf"
    download
    className="bg-blue-600 px-8 py-3 rounded-xl"
  >
    Download Resume
  </a>

  <a
    href="#projects"
    className="border px-8 py-3 rounded-xl"
  >
    View Projects
  </a>

</div>
    </section>
  );
}