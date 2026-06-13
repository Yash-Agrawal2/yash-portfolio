export default function Certifications() {
  const certs = [
    "NPTEL Java Programming",
    "IBM Software Engineering",
    "Ethical Hacking & Computer Networking",
    "Web Development",
    "Cybersecurity Workshop",
  ];

  return (
    <section
      id="certifications"
      className="py-32"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          Certifications
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mt-16">

          {certs.map((cert) => (
            <div
              key={cert}
              className="
                bg-slate-900
                border
                border-slate-800
                rounded-2xl
                p-6
              "
            >
              {cert}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}