import { projects } from "@/constants/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-32 max-w-7xl mx-auto"
    >

      <h2 className="text-5xl font-bold text-center">
        Featured Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-8 mt-16">

        {projects.map((project) => (

          <div
            key={project.title}
            className="bg-slate-900 p-8 rounded-3xl border border-slate-800"
          >

            <h3 className="text-2xl font-bold">
              {project.title}
            </h3>

            <p className="mt-4 text-slate-400">
              {project.description}
            </p>

            {/* Tech Stack */}

            <div className="flex flex-wrap gap-2 mt-6">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="bg-blue-600 px-3 py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Features */}

            <div className="mt-6">

              <h4 className="font-semibold">
                Features
              </h4>

              <ul className="list-disc ml-6 mt-2">
                {project.features.map((feature) => (
                  <li key={feature}>
                    {feature}
                  </li>
                ))}
              </ul>

            </div>

            {/* Architecture */}

            <div className="mt-6">

              <h4 className="font-semibold">
                Architecture
              </h4>

              <p>
                {project.architecture}
              </p>

            </div>

            {/* Buttons */}

            <div className="flex gap-4 mt-8">

              <a
                href={project.github}
                target="_blank"
                className="bg-blue-600 px-5 py-2 rounded-xl"
              >
                GitHub
              </a>

              <a
                href={project.demo}
                className="border px-5 py-2 rounded-xl"
              >
                Live Demo
              </a>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}