"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Code2,
  Cloud,
  Cpu,
  Database,
  Rocket,
} from "lucide-react";

const strengths = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "Experience building ML and Deep Learning applications using TensorFlow, PyTorch, Scikit-Learn and Python.",
  },

  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "Building scalable applications using React, Angular, Spring Boot, Node.js and REST APIs.",
  },

  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description:
      "Hands-on experience with Docker, Kubernetes, GitHub Actions, GitOps and cloud-native deployments.",
  },

  {
    icon: Database,
    title: "Data Engineering",
    description:
      "Experience with SQL, PostgreSQL, MongoDB, ETL workflows and data-driven applications.",
  },

  {
    icon: Cpu,
    title: "Strong CS Fundamentals",
    description:
      "Solid understanding of Data Structures, Algorithms, OOP, DBMS, Operating Systems and SDLC.",
  },

  {
    icon: Rocket,
    title: "Growth Mindset",
    description:
      "Quick learner with the ability to adapt to modern technologies and contribute from day one.",
  },
];

export default function WhyHireMe() {
  return (
    <section
      id="whyhireme"
      className="py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          Why Companies Choose Me
        </h2>

        <p className="text-center text-slate-400 mt-6 max-w-3xl mx-auto">
          I combine Software Engineering,
          Artificial Intelligence,
          Cloud Computing,
          and DevOps practices to build
          production-ready solutions that
          create measurable business impact.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {strengths.map((item, index) => {

            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{
                  once: true,
                }}
                className="
                  bg-slate-900
                  border
                  border-slate-800
                  rounded-3xl
                  p-8
                  hover:border-blue-500
                  transition
                "
              >

                <Icon
                  size={40}
                  className="text-blue-500"
                />

                <h3 className="text-2xl font-bold mt-6">
                  {item.title}
                </h3>

                <p className="text-slate-400 mt-4">
                  {item.description}
                </p>

              </motion.div>
            );
          })}
        </div>

        {/* Bottom Highlight */}

        <div
          className="
            mt-20
            bg-gradient-to-r
            from-blue-600/20
            to-purple-600/20
            border
            border-slate-700
            rounded-3xl
            p-10
          "
        >
          <h3 className="text-3xl font-bold">
            What I Bring To Your Team
          </h3>

          <div className="grid md:grid-cols-2 gap-6 mt-8">

            <div>
              ✅ Problem Solving Mindset
            </div>

            <div>
              ✅ Production Ready Development
            </div>

            <div>
              ✅ AI + Software Engineering
            </div>

            <div>
              ✅ Cloud Native Thinking
            </div>

            <div>
              ✅ Team Collaboration
            </div>

            <div>
              ✅ Continuous Learning
            </div>

            <div>
              ✅ Scalable Architecture
            </div>

            <div>
              ✅ Business-Oriented Solutions
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}