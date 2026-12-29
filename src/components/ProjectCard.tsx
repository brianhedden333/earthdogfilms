import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Project, caseStudiesLive, projectMeta, projectThumbnail } from "@/data/site";
import Picture from "@/components/Picture";

interface ProjectCardProps {
  project: Project;
  // "home" is the compact 4:3 card in Latest projects; "portfolio" is the 16:9 grid card.
  variant?: "home" | "portfolio";
  className?: string;
  // Wraps the image so pages can attach their reveal animation.
  imageWrapClassName?: string;
  // Clicking the card plays the video.
  onPlay: (project: Project) => void;
}

const ProjectCard = ({ project, variant = "portfolio", className, imageWrapClassName, onPlay }: ProjectCardProps) => {
  const home = variant === "home";
  const src = projectThumbnail(project);
  const showCaseStudy = caseStudiesLive && !!project.hasPage;

  const cardClass = "group block w-full text-left text-ink transition-colors hover:text-brand-text";
  // Cards with a pageUrl open that page; the rest play their video in the lightbox.
  const cardAction = (children: React.ReactNode) =>
    project.pageUrl ? (
      <Link to={project.pageUrl} onClick={() => window.scrollTo(0, 0)} aria-label={project.title} className={cardClass}>
        {children}
      </Link>
    ) : (
      <button type="button" onClick={() => onPlay(project)} aria-label={`Play ${project.title}`} className={cardClass}>
        {children}
      </button>
    );

  return (
    <div className={className}>
      {cardAction(
        <>
        <div className={cn("overflow-hidden rounded-md", imageWrapClassName)}>
          {project.image || src ? (
            <Picture
              image={project.image}
              fallbackSrc={src}
              alt={project.alt}
              sizes={home ? "(max-width: 760px) 88vw, 30vw" : "(max-width: 960px) 88vw, 44vw"}
              className={cn(
                "w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                home ? "aspect-[4/3]" : project.vertical ? "aspect-[9/16]" : "aspect-video",
              )}
            />
          ) : (
            <div className="flex aspect-video w-full items-center justify-center bg-[#E4E2DB] text-[13px] tracking-[0.06em] text-ink-4">
              [ FILM STILL ]
            </div>
          )}
        </div>
        <div className={cn("flex items-baseline justify-between gap-4", home ? "mt-[18px]" : "mt-[22px]")}>
          <div className={cn("font-display", home ? "text-[30px] leading-[1.1]" : "text-[36px] leading-[1.05]")}>
            {project.title}
          </div>
          <div className="whitespace-nowrap text-[13px] text-ink-4">{projectMeta(project)}</div>
        </div>
        <div
          className={cn(
            "text-ink-3",
            home ? "mt-2 text-[15px] leading-[1.5]" : "mt-2.5 max-w-[560px] text-base leading-[1.55]",
          )}
        >
          {home ? project.homeDescription ?? project.description : project.description}
        </div>
        </>,
      )}

      {!home && project.externalUrl && project.externalLabel && (
        <a
          href={project.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-brand-text"
        >
          {project.externalLabel}
          <span aria-hidden="true">↗</span>
        </a>
      )}

      {(!home || showCaseStudy) && (
        <div className={cn("flex items-center gap-4 text-xs uppercase tracking-[0.12em]", home ? "mt-2" : "mt-3.5")}>
          {!home && <span className="text-brand-text">{project.category}</span>}
          {showCaseStudy && (
            <Link
              to={`/portfolio/${project.slug}`}
              aria-label={`${project.title} case study`}
              className="border-b border-ink/40 pb-px text-ink transition-colors hover:border-brand-text hover:text-brand-text"
            >
              Case study →
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
