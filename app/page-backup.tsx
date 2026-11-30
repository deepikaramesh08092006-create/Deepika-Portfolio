import Image from "next/image";
const skills = [
  "Python",
  "Microsoft Excel",
  "SQL",
  "R Programming",
  "Machine Learning",
  "AWS",
  "Linux",
  "Terraform",
  "C",
  "C++",
];

const projects = [
  {
    number: "01",
    title: "TalentFlow AI",
    category: "Cloud Engineering",
    description:
      "An AWS-based project combining cloud infrastructure, automation, and deployment technologies.",
    tags: ["AWS", "Terraform", "Cloud"],
  },
  {
    number: "02",
    title: "Crop & Weed Detection",
    category: "Machine Learning",
    description:
      "A computer vision project using YOLO to identify crops and weeds through image detection.",
    tags: ["Python", "YOLO", "Deep Learning"],
  },
  {
    number: "03",
    title: "Smart City Traffic Forecasting",
    category: "Data Science",
    description:
      "A data-driven project exploring traffic patterns and forecasting using machine learning.",
    tags: ["Python", "Machine Learning", "Statistics"],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#130F22] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-[#493765]/50 bg-[#130F22]/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="text-2xl font-bold tracking-wide">
            DR<span className="text-[#A78BFA]">.</span>
          </a>

          <div className="hidden gap-8 text-sm text-gray-300 md:flex">
            <a href="#about" className="hover:text-[#C4B5FD]">About</a>
            <a href="#skills" className="hover:text-[#C4B5FD]">Skills</a>
            <a href="#projects" className="hover:text-[#C4B5FD]">Projects</a>
            <a href="#education" className="hover:text-[#C4B5FD]">Education</a>
            <a href="#contact" className="hover:text-[#C4B5FD]">Contact</a>
          </div>

          <a
            href="#contact"
            className="rounded-full border border-[#A78BFA] px-5 py-2 text-sm text-[#C4B5FD] transition hover:bg-[#A78BFA] hover:text-white"
          >
            Let's Connect
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pt-28 text-center">
        <div className="relative mb-8 h-40 w-40 overflow-hidden rounded-full border-2 border-[#A78BFA] shadow-xl shadow-purple-950/40">
  <Image
    src="/profile.png"
    alt="Deepika Ramesh"
    fill
    priority
    sizes="160px"
    className="object-cover object-[center_25%]"
  />
</div>

        <p className="mb-5 text-sm font-medium uppercase tracking-[0.35em] text-[#A78BFA]">
          Statistics · Technology · Innovation
        </p>

        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
          Deepika <span className="text-[#A78BFA]">Ramesh</span>
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-300">
          Exploring the intersection of data, cloud technologies, and
          intelligent solutions — turning analytical thinking into
          meaningful technology experiences.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="rounded-full bg-[#A78BFA] px-8 py-3 font-semibold text-[#130F22] transition hover:bg-[#C4B5FD]"
          >
            Explore My Work
          </a>

          <a
            href="#contact"
            className="rounded-full border border-[#493765] px-8 py-3 font-semibold transition hover:border-[#A78BFA]"
          >
            Get in Touch
          </a>
        </div>

        <div className="mt-20 text-sm tracking-widest text-gray-500">
          SCROLL TO EXPLORE ↓
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-[#1B1530] px-6 py-28">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#A78BFA]">
            A little introduction
          </p>

          <h2 className="mb-8 text-4xl font-bold sm:text-5xl">
            About <span className="text-[#A78BFA]">Me</span>
          </h2>

          <p className="max-w-4xl text-lg leading-9 text-gray-300">
            I am a B.Sc. Statistics undergraduate with an interest in
            data analytics, machine learning, and cloud engineering.
            My learning journey brings together statistical knowledge,
            programming, and hands-on technology projects.
            I enjoy exploring how data and technology can work together
            to solve practical problems.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-7xl px-6 py-28">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#A78BFA]">
          My technical toolkit
        </p>

        <h2 className="mb-12 text-4xl font-bold">
          Skills & <span className="text-[#A78BFA]">Technologies</span>
        </h2>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {skills.map((skill) => (
            <div
              key={skill}
              className="rounded-xl border border-[#493765] bg-[#241C3A] p-5 text-center text-gray-200 transition hover:-translate-y-1 hover:border-[#A78BFA]"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-[#1B1530] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#A78BFA]">
            Selected work
          </p>

          <h2 className="mb-12 text-4xl font-bold">
            Featured <span className="text-[#A78BFA]">Projects</span>
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.number}
                className="rounded-2xl border border-[#493765] bg-[#241C3A] p-7 transition hover:-translate-y-2 hover:border-[#A78BFA]"
              >
                <p className="mb-8 text-3xl font-bold text-[#A78BFA]">
                  {project.number}
                </p>

                <p className="mb-3 text-xs uppercase tracking-widest text-[#C4B5FD]">
                  {project.category}
                </p>

                <h3 className="mb-4 text-xl font-bold">
                  {project.title}
                </h3>

                <p className="mb-7 leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#493765]/50 px-3 py-1 text-xs text-[#C4B5FD]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="mx-auto max-w-5xl px-6 py-28">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#A78BFA]">
          Academic background
        </p>

        <h2 className="mb-12 text-4xl font-bold">
          My <span className="text-[#A78BFA]">Education</span>
        </h2>

        <div className="rounded-2xl border border-[#493765] bg-[#241C3A] p-8">
          <p className="mb-3 text-sm text-[#A78BFA]">2024 — 2027</p>

          <h3 className="text-2xl font-bold">
            Bachelor of Science — Statistics
          </h3>

          <p className="mt-3 text-gray-300">
            Dwaraka Doss Goverdhan Doss Vaishnav College, Chennai
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#1B1530] px-6 py-28 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#A78BFA]">
          Start a conversation
        </p>

        <h2 className="mb-6 text-4xl font-bold sm:text-5xl">
          Let's Connect<span className="text-[#A78BFA]">.</span>
        </h2>

        <p className="mx-auto mb-9 max-w-xl leading-8 text-gray-300">
          Interested in my work or want to connect professionally?
          I'd be happy to hear from you.
        </p>

        <a
          href="mailto:YOUR_EMAIL@example.com"
          className="inline-block rounded-full bg-[#A78BFA] px-9 py-4 font-semibold text-[#130F22] transition hover:bg-[#C4B5FD]"
        >
          Contact Me
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#493765] px-6 py-8 text-center text-sm text-gray-500">
        © 2026 Deepika Ramesh. All rights reserved.
      </footer>
    </main>
  );
}