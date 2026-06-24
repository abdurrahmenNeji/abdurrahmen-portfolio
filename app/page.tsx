"use client";

import { FormEvent, useState } from "react";

const projects = [
  {
    title: "Secure MPLS-VPN Network Infrastructure",
    category: "Networking / Security",
    description:
      "Designed and configured a complete MPLS-VPN infrastructure in GNS3 with VRF segmentation, OSPF, MP-BGP, VLANs, DHCP, HSRP, EtherChannel and secure monitoring.",
    stack: ["GNS3", "OSPF", "MPLS", "MP-BGP", "VLAN"],
    href: "https://github.com/abdurrahmenNeji/mpls-vpn-gns3-project",
  },
  {
    title: "Automation Testing of E-commerce Website",
    category: "QA Automation",
    description:
      "End-to-end automated tests covering registration, login, browsing, search, wishlist, cart and checkout using Playwright and dynamic test data.",
    stack: ["Playwright", "JavaScript", "Node.js", "Testing"],
    href: "https://github.com/abdurrahmenNeji/Automation-of-tests-on-a-demo-e-commerce-website.",
  },
  {
    title: "Intelligent Document Workflow System",
    category: "Full-stack / AI",
    description:
      "Scalable Django 5 platform using SOAP, REST and GraphQL APIs, with AI features for classification, summarization and workflow optimization.",
    stack: ["Django", "REST", "GraphQL", "AI"],
    href: "https://github.com/abdurrahmenNeji",
  },
  {
    title: "Systems Integration with Docker and Jenkins",
    category: "DevOps",
    description:
      "Containerized system integrating Nginx, MongoDB and Jenkins, with automated deployment through CI/CD pipelines.",
    stack: ["Docker", "Jenkins", "Nginx", "MongoDB"],
    href: "https://github.com/abdurrahmenNeji",
  },
  {
    title: "Virtual University Mobile App",
    category: "Mobile Development",
    description:
      "Flutter and Firebase academic management app with authentication, user management, news, schedules, shared documents, messaging, reminders and push notifications.",
    stack: ["Flutter", "Firebase", "Mobile App"],
    href: "https://github.com/abdurrahmenNeji/Mobile-application-with-flutter",
  },
  {
    title: "Library Management System",
    category: "Java Web App",
    description:
      "Java-based application for managing books, users, activity, categories and library operations.",
    stack: ["Java", "JSP", "Servlets", "MySQL"],
    href: "https://github.com/abdurrahmenNeji/library-management-system-java",
  },
];

const skills = [
  "Java",
  "Python",
  "JavaScript",
  "PHP",
  "C#.NET",
  "JEE",
  "Django",
  "Flutter",
  "GNS3",
  "Packet Tracer",
  "Playwright",
  "SQL Developer",
  "Docker",
  "Jenkins",
  "Linux",
  "Cybersecurity",
];

const education = [
  {
    date: "Sep 2025 — Present",
    title: "Master in Information Systems Security",
    place: "Higher Institute of Management ISGT",
  },
  {
    date: "Sep 2022 — June 2025",
    title: "Licence Degree in Business Computing",
    place: "Higher Institute of Management ISGT — Good Honors",
  },
  {
    date: "Sep 2018 — June 2022",
    title: "High School Diploma in Computer Science",
    place: "Rue de Pacha High School, Tunis — Good Honors",
  },
];

const certifications = [
  "CCNA: Introduction to Networks",
  "CCNA: SRWE",
  "Linux Essentials",
  "Ethical Hacker",
  "Hack & Fix: CPPS",
  "Hack & Fix: CCSC",
];

const socials = [
  {
    name: "GitHub",
    value: "@abdurrahmenNeji",
    href: "https://github.com/abdurrahmenNeji",
    icon: "⌘",
  },
  {
    name: "LinkedIn",
    value: "neji-abdurrahmen",
    href: "https://www.linkedin.com/in/neji-abdurrahmen/",
    icon: "in",
  },
];

export default function Home() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio message from ${form.name || "someone"}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href = `mailto:abdurrahmenneji@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <main className="min-h-screen bg-[#fbf7ff] text-[#160b28]">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-8rem] top-[-8rem] h-96 w-96 rounded-full bg-violet-300/50 blur-3xl animate-float-slow" />
        <div className="absolute right-[-10rem] top-[20rem] h-[34rem] w-[34rem] rounded-full bg-fuchsia-300/40 blur-3xl animate-float-slower" />
        <div className="absolute bottom-[-12rem] left-[25%] h-[28rem] w-[28rem] rounded-full bg-purple-200/60 blur-3xl animate-float-slow" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(109,40,217,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(109,40,217,0.06)_1px,transparent_1px)] bg-[size:72px_72px]" />
      </div>

      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-violet-200/70 bg-[#fbf7ff]/75 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="font-serif text-2xl font-black tracking-tight">
            AN<span className="text-violet-600">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-violet-950/70 md:flex">
            <a href="#about" className="transition hover:text-violet-600">
              About
            </a>
            <a href="#education" className="transition hover:text-violet-600">
              Education
            </a>
            <a href="#projects" className="transition hover:text-violet-600">
              Projects
            </a>
            <a href="#contact" className="transition hover:text-violet-600">
              Contact
            </a>
          </div>

          <a
            href="#contact"
            className="rounded-full bg-violet-700 px-5 py-2.5 text-sm font-bold text-white shadow-[0_12px_40px_rgba(109,40,217,0.25)] transition duration-300 hover:-translate-y-1 hover:bg-violet-800 hover:shadow-[0_18px_55px_rgba(109,40,217,0.35)]"
          >
            Contact Me
          </a>
        </div>
      </nav>

      <section className="mx-auto grid min-h-screen max-w-7xl items-center gap-16 px-6 pb-20 pt-32 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-reveal">
          <p className="mb-5 inline-flex rounded-full border border-violet-200 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-violet-700 shadow-sm">
            Portfolio / Information Systems Security
          </p>

          <h1 className="font-serif text-6xl font-black leading-[0.95] tracking-tight text-violet-950 md:text-8xl">
            Junior developer with a security mindset.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-violet-950/70">
            I&apos;m Abdurrahmen Neji, a Business Information Systems graduate
            and Master&apos;s student in Information Systems Security. I build
            web apps, automation tests, networking labs and cybersecurity-focused
            projects.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="group rounded-full bg-[#160b28] px-7 py-4 text-center text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-violet-800 hover:shadow-[0_22px_60px_rgba(109,40,217,0.3)]"
            >
              Explore projects
              <span className="ml-2 inline-block transition group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="/Abdurrahmen-Neji-CV.pdf"
              download
              className="rounded-full border border-violet-200 bg-white/75 px-7 py-4 text-center text-sm font-bold text-violet-950 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-400 hover:bg-white"
            >
              Download CV
            </a>
          </div>
        </div>

        <div className="relative animate-reveal-delay">
          <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-violet-400/40 via-fuchsia-300/30 to-transparent blur-2xl" />

          <div className="relative overflow-hidden rounded-[3rem] border border-white/80 bg-white/70 p-6 shadow-[0_30px_100px_rgba(88,28,135,0.18)] backdrop-blur-2xl">
            <div className="rounded-[2.3rem] bg-gradient-to-br from-violet-950 via-violet-800 to-fuchsia-700 p-7 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-violet-200/80">
                    Current profile
                  </p>
                  <h2 className="mt-3 font-serif text-4xl font-black">
                    Build. Test. Secure.
                  </h2>
                </div>

                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white/15 text-xl font-black backdrop-blur">
                  AN
                </div>
              </div>

              <div className="mt-10 grid gap-3">
                {[
                  "Software Development",
                  "QA Automation",
                  "Cybersecurity Labs",
                  "Networking & Systems",
                ].map((item) => (
                  <div
                    key={item}
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur transition duration-300 hover:translate-x-1 hover:bg-white/15"
                  >
                    <span className="text-sm font-semibold">{item}</span>
                    <span className="transition group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-3xl border border-white/10 bg-black/20 p-5">
                <p className="text-sm text-violet-100/80">
                  Looking for opportunities in:
                </p>
                <p className="mt-2 text-2xl font-black">
                  Development · QA · Cybersecurity
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                ["M2", "SSI Student"],
                ["11", "GitHub repos"],
                ["6", "Certifications"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-3xl border border-violet-100 bg-white/75 p-4 text-center transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(109,40,217,0.12)]"
                >
                  <p className="font-serif text-3xl font-black text-violet-700">
                    {value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-violet-950/55">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-violet-600">
            About me
          </p>
          <h2 className="mt-5 font-serif text-5xl font-black text-violet-950 md:text-6xl">
            Creative, hardworking, and focused on practical projects.
          </h2>
          <p className="mt-6 leading-8 text-violet-950/65">
            I use problem-solving, critical thinking, fast learning and priority
            management to build high-quality projects. I value honesty, empathy
            and integrity in professional work.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Software Development",
              text: "Web and application development using Django, Java/JEE, PHP, JavaScript, Flutter and Firebase.",
            },
            {
              title: "QA Automation",
              text: "End-to-end testing with Playwright, assertions, locators, dynamic data and positive/negative scenarios.",
            },
            {
              title: "Cybersecurity & Infrastructure",
              text: "Networking, Linux, Wireshark, Kali, vulnerabilities, encryption, servers, databases and secure infrastructure labs.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="group rounded-[2.5rem] border border-violet-100 bg-white/70 p-8 shadow-sm backdrop-blur-xl transition duration-500 hover:-translate-y-3 hover:border-violet-300 hover:shadow-[0_24px_70px_rgba(109,40,217,0.16)]"
            >
              <div className="mb-8 grid h-14 w-14 place-items-center rounded-2xl bg-violet-100 text-2xl text-violet-700 transition duration-300 group-hover:rotate-6 group-hover:bg-violet-700 group-hover:text-white">
                ✦
              </div>
              <h3 className="font-serif text-3xl font-black text-violet-950">
                {item.title}
              </h3>
              <p className="mt-4 leading-7 text-violet-950/65">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="education" className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-violet-600">
              Education
            </p>
            <h2 className="mt-5 font-serif text-5xl font-black text-violet-950">
              Academic path
            </h2>
            <p className="mt-6 leading-7 text-violet-950/65">
              My background connects business computing, software engineering,
              information systems security, networking, databases and
              cybersecurity.
            </p>

            <a
              href="/Abdurrahmen-Neji-CV.pdf"
              target="_blank"
              className="mt-8 inline-flex rounded-full bg-violet-700 px-6 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-violet-800"
            >
              Open CV
            </a>
          </div>

          <div className="relative">
            <div className="absolute left-5 top-4 h-[calc(100%-2rem)] w-px bg-gradient-to-b from-violet-300 via-fuchsia-300 to-transparent" />

            <div className="space-y-8">
              {education.map((item) => (
                <div key={item.title} className="relative pl-14">
                  <div className="absolute left-0 top-2 h-10 w-10 rounded-full border border-violet-200 bg-white shadow-[0_0_0_8px_rgba(237,233,254,0.8)]" />

                  <div className="rounded-[2rem] border border-violet-100 bg-white/70 p-7 shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-[0_20px_60px_rgba(109,40,217,0.14)]">
                    <p className="text-sm font-bold text-violet-600">
                      {item.date}
                    </p>
                    <h3 className="mt-2 font-serif text-3xl font-black text-violet-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-violet-950/60">{item.place}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="rounded-[3rem] border border-violet-100 bg-white/70 p-8 shadow-[0_30px_90px_rgba(109,40,217,0.12)] backdrop-blur-xl md:p-12">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-violet-600">
                Experience
              </p>
              <h2 className="mt-5 font-serif text-5xl font-black text-violet-950">
                Virtual University of Tunis
              </h2>
              <p className="mt-6 leading-8 text-violet-950/65">
                End of study project: complete mobile application with Flutter
                and Firebase for academic management, integrating
                authentication, user management, news, schedules, shared
                documents, internal messaging, personalized reminders and push
                notifications.
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-violet-600">
                Certifications
              </p>

              <div className="mt-6 grid gap-3">
                {certifications.map((cert) => (
                  <div
                    key={cert}
                    className="flex items-center justify-between rounded-2xl border border-violet-100 bg-white/80 px-5 py-4 transition duration-300 hover:-translate-y-1 hover:border-violet-300"
                  >
                    <span className="font-bold text-violet-950">{cert}</span>
                    <span className="text-violet-500">✓</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-28">
  <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.35em] text-violet-600">
        Selected work
      </p>
      <h2 className="mt-5 font-serif text-5xl font-black text-violet-950 md:text-6xl">
        Projects I worked on
      </h2>
    </div>

    <p className="max-w-lg leading-7 text-violet-950/65">
      A curated mix of software development, automation testing,
      cybersecurity, networking, DevOps and mobile development.
    </p>
  </div>

  <div className="grid gap-6 lg:grid-cols-2">
    {projects.map((project, index) => (
      <a
        key={project.title}
        href={project.href}
        target="_blank"
        rel="noreferrer"
        className="group relative overflow-hidden rounded-[2.5rem] border border-violet-100 bg-white/70 p-8 shadow-sm backdrop-blur-xl transition duration-500 hover:-translate-y-3 hover:border-violet-300 hover:bg-white hover:shadow-[0_30px_90px_rgba(109,40,217,0.18)]"
      >
        <div className="absolute right-8 top-6 font-serif text-7xl font-black text-violet-100 transition duration-500 group-hover:scale-110 group-hover:text-violet-200">
          0{index + 1}
        </div>

        <p className="relative text-xs font-black uppercase tracking-[0.28em] text-violet-600">
          {project.category}
        </p>

        <h3 className="relative mt-5 max-w-md font-serif text-4xl font-black text-violet-950">
          {project.title}
        </h3>

        <p className="relative mt-5 max-w-xl leading-7 text-violet-950/65">
          {project.description}
        </p>

        <div className="relative mt-8 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="relative mt-10 flex items-center justify-between border-t border-violet-100 pt-6">
          <span className="text-sm font-bold text-violet-950">
            Open project
          </span>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-violet-950 text-white transition duration-300 group-hover:translate-x-1 group-hover:bg-violet-700">
            →
          </span>
        </div>
      </a>
    ))}
  </div>
</section>

      <section id="skills" className="mx-auto max-w-7xl px-6 py-28">
        <div className="rounded-[3rem] border border-violet-100 bg-white/70 p-8 shadow-[0_30px_90px_rgba(109,40,217,0.12)] backdrop-blur-xl md:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-violet-600">
                Skills
              </p>
              <h2 className="mt-5 font-serif text-5xl font-black text-violet-950">
                Technical toolkit
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-violet-950 px-5 py-3 text-sm font-bold text-white shadow-[0_12px_35px_rgba(109,40,217,0.16)] transition duration-300 hover:-translate-y-1 hover:bg-violet-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-28">
        <div className="mb-14 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-violet-600">
            Contact
          </p>
          <h2 className="mt-5 font-serif text-5xl font-black text-violet-950 md:text-6xl">
            Send me a message
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-violet-950/65">
            Have an opportunity, project, internship or question? Write your
            message and it will open your email app ready to send.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <div className="space-y-5">
              {[
                {
                  label: "Location",
                  value: "Halfaouin, Tunis, Tunisia",
                  icon: "⌖",
                },
                {
                  label: "Phone",
                  value: "+216 25 446 020",
                  icon: "☎",
                },
                {
                  label: "Email",
                  value: "abdurrahmenneji@gmail.com",
                  icon: "✉",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex gap-5 rounded-[1.6rem] border border-violet-100 bg-white/70 p-5 shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:bg-white"
                >
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-violet-100 text-xl text-violet-700">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.25em] text-violet-950/45">
                      {item.label}
                    </p>
                    <p className="mt-2 font-bold text-violet-950">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="my-10 flex items-center gap-4">
              <div className="h-px flex-1 bg-violet-200" />
              <p className="text-xs font-black uppercase tracking-[0.25em] text-violet-950/45">
                Find me on
              </p>
              <div className="h-px flex-1 bg-violet-200" />
            </div>

            <div className="space-y-5">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-[1.6rem] border border-violet-100 bg-white/70 p-5 shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:bg-white"
                >
                  <div className="flex items-center gap-5">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-violet-950 text-sm font-black text-white">
                      {social.icon}
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.25em] text-violet-950/45">
                        {social.name}
                      </p>
                      <p className="mt-2 font-bold text-violet-950">
                        {social.value}
                      </p>
                    </div>
                  </div>

                  <span className="text-xl text-violet-400 transition group-hover:translate-x-1 group-hover:text-violet-700">
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-[2.5rem] border border-violet-100 bg-white/75 p-8 shadow-[0_30px_90px_rgba(109,40,217,0.14)] backdrop-blur-xl md:p-12"
          >
            <h3 className="font-serif text-4xl font-black text-violet-950">
              Message me
            </h3>
            <p className="mt-2 text-violet-950/60">
              This form opens your email app with the message already written.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div>
                <label className="text-xs font-black uppercase tracking-[0.25em] text-violet-950/45">
                  Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Your name"
                  className="mt-3 w-full rounded-2xl border border-violet-100 bg-white/80 px-5 py-4 text-violet-950 outline-none transition placeholder:text-violet-950/30 focus:border-violet-400 focus:ring-4 focus:ring-violet-200/60"
                />
              </div>

              <div>
                <label className="text-xs font-black uppercase tracking-[0.25em] text-violet-950/45">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="your@email.com"
                  className="mt-3 w-full rounded-2xl border border-violet-100 bg-white/80 px-5 py-4 text-violet-950 outline-none transition placeholder:text-violet-950/30 focus:border-violet-400 focus:ring-4 focus:ring-violet-200/60"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="text-xs font-black uppercase tracking-[0.25em] text-violet-950/45">
                Message
              </label>
              <textarea
                required
                rows={7}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                placeholder="Tell me about your project, opportunity, or just say hello..."
                className="mt-3 w-full resize-none rounded-2xl border border-violet-100 bg-white/80 px-5 py-4 text-violet-950 outline-none transition placeholder:text-violet-950/30 focus:border-violet-400 focus:ring-4 focus:ring-violet-200/60"
              />
            </div>

            <button
              type="submit"
              className="mt-8 w-full rounded-2xl bg-gradient-to-r from-violet-700 via-purple-700 to-fuchsia-600 px-7 py-5 text-sm font-black uppercase tracking-[0.22em] text-white shadow-[0_20px_60px_rgba(109,40,217,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(109,40,217,0.35)]"
            >
              Send Message →
            </button>
          </form>
        </div>
      </section>

      <footer className="px-6 py-10 text-center text-sm font-medium text-violet-950/50">
        © 2026 Abdurrahmen Neji — Built with Next.js, Tailwind and Vercel.
      </footer>
    </main>
  );
}