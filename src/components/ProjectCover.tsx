import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectCover({ project }: { project: Project }) {
  return (
    <div
      className="relative isolate min-h-[13rem] overflow-hidden sm:min-h-[15rem]"
      style={{
        background: `radial-gradient(120% 90% at 0% 0%, ${project.accent}33, transparent 55%),
          linear-gradient(160deg, hsl(var(--muted)) 0%, hsl(var(--card)) 100%)`,
      }}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} project cover`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
          className="object-cover"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(hsl(var(--foreground)/0.08)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--foreground)/0.08)_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="relative flex min-h-[13rem] flex-col justify-between p-6 sm:min-h-[15rem]">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <p
          className="font-display text-4xl font-extrabold leading-none text-white drop-shadow sm:text-5xl"
        >
          {project.title}
        </p>
      </div>
    </div>
  );
}
