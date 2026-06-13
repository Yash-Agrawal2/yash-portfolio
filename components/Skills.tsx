const skills = [
  "Java",
  "Python",
  "React",
  "Next.js",
  "Angular",
  "Spring Boot",
  "Docker",
  "Kubernetes",
  "AWS",
  "TensorFlow",
  "PyTorch",
  "MongoDB",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-32"
    >
      <h2 className="text-5xl text-center">
        Skills
      </h2>

      <div className="flex flex-wrap gap-4 justify-center mt-12">

        {skills.map((skill) => (
          <div
            key={skill}
            className="px-6 py-3 border rounded-full"
          >
            {skill}
          </div>
        ))}

      </div>
    </section>
  );
}