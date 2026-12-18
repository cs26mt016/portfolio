import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import {
  ArrowUpRight,
  Braces,
  Code2,
  Cpu,
  Database,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from "lucide-react";
const groups = [
  {
    title: "Programming",
    icon: Code2,
    items: ["C++", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Systems & Compilers",
    icon: Cpu,
    items: ["LLVM", "Clang AST", "MLIR", "IREE", "HIP"],
  },
  {
    title: "Development",
    icon: Braces,
    items: ["React", "Next.js", "FastAPI", "Git", "Docker"],
  },
  {
    title: "Data & Testing",
    icon: Database,
    items: ["MySQL", "SQLAlchemy", "Pytest", "GitHub Actions"],
  },
];
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden">
          <div className="grid-bg absolute inset-0" />
          <div className="container relative grid min-h-[650px] items-center gap-14 py-24 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-900 bg-emerald-950/30 px-3 py-1.5 font-mono text-xs text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" /> M.Tech
                CSE · IIT Dharwad
              </div>
              <p className="eyebrow mb-4">Hello, world. I&apos;m</p>
              <h1 className="mb-5 text-5xl font-bold tracking-[-.06em] sm:text-6xl lg:text-7xl">
                SAIKRISHNA Chintha<span className="text-cyan-300">.</span>
              </h1>
              {/* <h2 className="mb-6 text-2xl font-medium text-slate-300 sm:text-3xl">
                Building systems.{" "}
                <span className="text-cyan-200">Solving problems.</span>
              </h2> */}
              <p className="max-w-xl text-base leading-8 text-slate-400">
                I&apos;m a Computer Science postgraduate at IIT Dharwad
                interested in compiler engineering, systems programming,
                algorithms and building reliable software.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-md bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950"
                >
                  Explore projects <ArrowUpRight size={16} />
                </a>
                <a
                  href="/UpdatedSOON.pdf"
                  className="rounded-md border border-slate-700 px-5 py-3 text-sm"
                >
                  View resume
                </a>
              </div>
              <div className="mt-9 flex flex-wrap gap-2">
                {[
                  "C++",
                  "LLVM",
                  "MLIR",
                  "Python",
                  "React",
                  "GPU Computing",
                ].map((x) => (
                  <span className="tag" key={x}>
                    {x}
                  </span>
                ))}
              </div>
            </div>
            {/* <div className="panel rounded-xl p-5 shadow-2xl shadow-cyan-950/20">
              <div className="mb-5 flex justify-between border-b border-[#1e303e] pb-4">
                <div className="flex gap-1.5">
                  <i className="h-2 w-2 rounded-full bg-rose-400" />
                  <i className="h-2 w-2 rounded-full bg-amber-300" />
                  <i className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>
                <span className="font-mono text-[10px] text-slate-500">
                  profile.ts
                </span>
                <Terminal size={15} />
              </div>
              <div className="space-y-3 font-mono text-[13px] leading-6">
                <p>
                  <span className="text-fuchsia-300">const</span>{" "}
                  <span className="text-cyan-200">engineer</span> = {"{"}
                </p>
                <p className="pl-5">
                  education:{" "}
                  <span className="text-emerald-300">
                    &quot;M.Tech CSE @ IIT Dharwad&quot;
                  </span>
                  ,
                </p>
                <p className="pl-5">interests: [</p>
                <p className="pl-10 text-emerald-300">
                  &quot;Compiler Engineering&quot;,
                </p>
                <p className="pl-10 text-emerald-300">
                  &quot;Systems Programming&quot;,
                </p>
                <p className="pl-10 text-emerald-300">&quot;Algorithms&quot;</p>
                <p className="pl-5">],</p>
                <p className="pl-5">
                  mindset:{" "}
                  <span className="text-emerald-300">
                    &quot;Always learning&quot;
                  </span>
                </p>
                <p>{"};"}</p>
                <p className="pt-3 text-slate-500">
                  // Turning ideas into working systems.
                </p>
                <p className="animate-pulse text-cyan-300">▋</p>
              </div>
            </div> */}
          </div>
        </section>
        <section id="about" className="container scroll-mt-24 py-24">
          <p className="eyebrow mb-3">01 / About</p>
          <h2 className="section-title mb-8">
            A little about me<span className="text-cyan-300">.</span>
          </h2>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
            <div className="space-y-5 text-[15px] leading-8 text-slate-400">
              <p>
                I&apos;m pursuing an M.Tech in Computer Science and Engineering
                at <strong className="text-slate-200">IIT Dharwad</strong>. I
                enjoy understanding how software works beneath the surface—from
                compiler representations and program analysis to performance on
                modern hardware.
              </p>
              <p>
                My academic and team projects have given me experience with
                LLVM/Clang tooling, MLIR-based GPU experiments and full-stack
                development. I&apos;m continuing to strengthen my foundations in
                algorithms, systems and software engineering.
              </p>
              <p>
                This website documents selected work, engineering decisions and
                what I learn along the way.
              </p>
            </div>
            <div className="panel rounded-xl p-6">
              <p className="eyebrow mb-5">Currently focused on</p>
              {[
                "Problem solving & data structures",
                "Compiler and systems concepts",
                "Practical machine learning foundations",
                "Building projects",
              ].map((x, i) => (
                <div
                  key={x}
                  className="flex gap-3 border-b border-[#1e303e] py-3 last:border-0"
                >
                  <span className="font-mono text-xs text-cyan-300">
                    0{i + 1}
                  </span>
                  <span className="text-sm text-slate-300">{x}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section
          id="projects"
          className="scroll-mt-20 border-y border-[#172632] bg-[#0a1118]/70 py-24"
        >
          <div className="container">
            <p className="eyebrow mb-3">02 / Selected work</p>
            <div className="mb-10 flex flex-wrap items-end justify-between">
              <div>
                <h2 className="section-title mb-3">
                  Featured projects<span className="text-cyan-300">.</span>
                </h2>
                <p className="text-sm text-slate-400">
                  A selection of academic and engineering work.
                </p>
              </div>
              <span className="font-mono text-xs text-slate-500">
                // 03 entries
              </span>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {projects.map((p: any, i: number) => (
                <ProjectCard key={p.slug} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>
        <section id="skills" className="container scroll-mt-20 py-24">
          <p className="eyebrow mb-3">03 / Toolbox</p>
          <h2 className="section-title mb-10">
            Technologies & tools<span className="text-cyan-300">.</span>
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((g) => (
              <div className="panel rounded-xl p-5" key={g.title}>
                <g.icon size={21} className="mb-5 text-cyan-300" />
                <h3 className="mb-4 font-semibold">{g.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((x) => (
                    <span className="tag" key={x}>
                      {x}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
        </section>
        <section
          id="contact"
          className="border-t border-[#172632] bg-[#0a1118]/70 py-24"
        >
          <div className="container text-center">
            <p className="eyebrow mb-3">04 / Contact</p>
            <h2 className="section-title mb-5">
              Let&apos;s connect<span className="text-cyan-300">.</span>
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-sm leading-7 text-slate-400">
              Interested in discussing engineering, systems, projects or
              opportunities? Feel free to reach out.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="mailto:saikrishnachintha06@gmail.com"
                className="inline-flex items-center gap-2 rounded-md bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950"
              >
                <Mail size={16} /> Email me
              </a>
              <a
                href="https://github.com/saikrishna1506"
                className="inline-flex items-center gap-2 rounded-md border border-slate-700 px-5 py-3 text-sm"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/sai-krishna123321/"
                className="inline-flex items-center gap-2 rounded-md border border-slate-700 px-5 py-3 text-sm"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-[#1e303e] py-6">
        <div className="container flex flex-wrap justify-between gap-3 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} SAIKRISHNA CHINTHA</span>
          <span className="font-mono">
            Built with Next.js · TypeScript · Tailwind
          </span>
        </div>
      </footer>
    </>
  );
}
