import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#1e303e] bg-[#080d13]/85 backdrop-blur-xl">
      <nav className="container flex h-[68px] items-center justify-between">
        <Link href="/" className="font-mono text-sm font-bold">
          <span className="text-cyan-300">&lt;</span>SAIKRISHNA
          <span className="text-cyan-300">/&gt;</span>
        </Link>
        <div className="hidden gap-7 text-sm text-slate-300 md:flex">
          <a href="/#about">About</a>
          <a href="/#projects">Projects</a>
          <a href="/#skills">Skills</a>
          <a href="/#contact">Contact</a>
        </div>
        <div className="flex items-center gap-4">
          <a aria-label="GitHub" href="https://github.com/saikrishna1506">
            <Github size={18} />
          </a>
          <a aria-label="LinkedIn" href="https://linkedin.com/in/sai-krishna123321/">
            <Linkedin size={18} />
          </a>
          <a
            href="/UpdatedSOON.pdf"
            className="rounded-md border border-cyan-900 px-3 py-2 text-xs text-cyan-200"
          >
            Resume ↗
          </a>
        </div>
      </nav>
    </header>
  );
}
