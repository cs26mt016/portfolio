import Link from "next/link";
import { ArrowUpRight, Cpu, Code2, Layers } from "lucide-react";
export default function ProjectCard({
  project,
  index,
}: {
  project: any;
  index: number;
}) {
  const icons = [Cpu, Code2, Layers];
  const Icon = icons[index % icons.length];
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="panel group flex h-full flex-col rounded-xl p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-800"
    >
      <div className="mb-7 flex justify-between">
        <div className="rounded-lg border border-cyan-900 bg-cyan-950/40 p-3 text-cyan-300">
          <Icon size={22} />
        </div>
        <ArrowUpRight className="text-slate-500 group-hover:text-cyan-200" />
      </div>
      <p className="eyebrow mb-2">{project.category}</p>
      <h3 className="mb-3 text-xl font-semibold">{project.title}</h3>
      <p className="mb-6 flex-1 text-sm leading-7 text-slate-400">
        {project.summary}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.tags.slice(0, 5).map((tag: string) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-6 border-t border-[#1e303e] pt-4 text-xs font-semibold text-cyan-200">
        View project details →
      </div>
    </Link>
  );
}
