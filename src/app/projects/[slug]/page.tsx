import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import { projects } from "@/data/projects";
export function generateStaticParams() {
  return projects.map((p: any) => ({ slug: p.slug }));
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((x: any) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <Navbar />
      <main className="container max-w-4xl py-16">
        <Link
          href="/#projects"
          className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-200"
        >
          <ArrowLeft size={16} /> Back to projects
        </Link>
        <p className="eyebrow mb-4">{p.category}</p>
        <h1 className="mb-5 text-4xl font-bold tracking-[-.05em] sm:text-5xl">
          {p.title}
          <span className="text-cyan-300">.</span>
        </h1>
        <p className="mb-8 max-w-3xl text-lg leading-8 text-slate-400">
          {p.summary}
        </p>
        <div className="mb-12 flex flex-wrap gap-2">
          {p.tags.map((t: string) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Overview</h2>
          <p className="leading-8 text-slate-400">{p.description}</p>
          <p className="mt-4 text-sm text-slate-500">
            Project type: {p.status}
          </p>
        </section>
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Technical highlights</h2>
          <div className="panel rounded-xl p-6">
            <ul className="space-y-4">
              {p.highlights.map((x: string, i: number) => (
                <li
                  key={x}
                  className="flex gap-3 text-sm leading-7 text-slate-300"
                >
                  <span className="font-mono text-cyan-300">0{i + 1}</span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </section>
        {p.metrics && (
          <section className="mb-10">
            <h2 className="mb-4 text-xl font-semibold">
              Performance observations
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {p.metrics.map((m: string[]) => (
                <div className="panel rounded-xl p-5" key={m[0]}>
                  <p className="mb-2 text-xs text-slate-500">{m[0]}</p>
                  <p className="mb-2 text-2xl font-bold text-cyan-200">
                    {m[1]}
                  </p>
                  <p className="text-xs leading-6 text-slate-500">{m[2]}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* <section className="mb-12">
          <h2 className="mb-4 text-xl font-semibold">
            Learnings & future improvements
          </h2>
          <div className="panel rounded-xl p-6 text-sm leading-7 text-slate-400">
            Add what you learned, the hardest technical issue you solved,
            project limitations and what you would improve.
          </div>
        </section> */}
        {p.report && (
          <section className="mb-12">
            <h2 className="mb-4 text-xl font-semibold">Detailed Report</h2>

            <iframe
              src={`/${p.report}`}
              width="100%"
              height="700px"
              title={`${p.title} - Project Report`}
              className="rounded-xl border border-[#1e303e]"
            />

            <a
              href={`/${p.report}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm text-cyan-300 hover:text-cyan-200"
            >
              Open report in a new tab ↗
            </a>
          </section>
        )}

        <Link
          href="/#projects"
          className="rounded-md bg-cyan-300 px-4 py-3 text-sm font-bold text-slate-950"
        >
          More projects
        </Link>
      </main>
    </>
  );
}
