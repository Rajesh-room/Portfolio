import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Wrench } from "lucide-react";
import { projects } from "@/data/projects";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | Rajesh Kumar Shah`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-accent transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        <header className="mt-8">
          <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
            {project.category}
          </span>
          <h1 className="mt-4 text-3xl font-heading font-bold text-primary sm:text-4xl">
            {project.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-secondary">
            <span className="flex items-center gap-1">
              <Calendar size={16} />
              {project.completionDate}
            </span>
            <span className="flex items-center gap-1">
              <Wrench size={16} />
              {project.tools.join(", ")}
            </span>
          </div>
        </header>

        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-2xl bg-gray-100">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="mt-12 space-y-10">
          <Section title="Overview" content={project.overview} />

          <SectionList title="Objectives" items={project.objectives} />

          <Section title="Methodology" content={project.methodology} />

          <SectionList title="Challenges" items={project.challenges} />

          <SectionList title="Solutions" items={project.solutions} />

          <SectionList title="Outcomes" items={project.outcomes} />

          {project.images.length > 0 && (
            <div>
              <h2 className="text-2xl font-heading font-semibold text-primary">
                Gallery
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.images.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-video overflow-hidden rounded-xl bg-gray-100"
                  >
                    <Image
                      src={img}
                      alt={`${project.title} image ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <SectionList title="Lessons Learned" items={project.lessonsLearned} />
        </div>
      </div>
    </article>
  );
}

function Section({ title, content }: { title: string; content: string }) {
  return (
    <div>
      <h2 className="text-2xl font-heading font-semibold text-primary">
        {title}
      </h2>
      <p className="mt-3 leading-relaxed text-secondary">{content}</p>
    </div>
  );
}

function SectionList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-2xl font-heading font-semibold text-primary">
        {title}
      </h2>
      <ul className="mt-3 space-y-2">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-3 text-secondary">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
