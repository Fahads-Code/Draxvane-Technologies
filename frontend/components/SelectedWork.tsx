import Image from "next/image";
import Link from "next/link";
import MarqueeMotion from "./MarqueeMotion";
import ReelLoop from "./ReelLoop";
import { projects, type Project } from "../lib/projects";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="arrow-icon arrow-icon-diagonal" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

function ProjectReelCard({
  project,
  index,
  duplicate = false,
  loop = false,
}: {
  project: Project;
  index: number;
  duplicate?: boolean;
  loop?: boolean;
}) {
  const featured = Boolean(project.feature);
  const teaser = project.feedback?.[0];
  // The reel sits directly below the hero: load the first tiles up front.
  const priority = !duplicate && !loop && index < 3;

  return (
    <article
      className={
        featured
          ? "reel-card reel-card-featured"
          : teaser
            ? "reel-card reel-card-voice"
            : "reel-card"
      }
      aria-hidden={duplicate || undefined}
    >
      <Image
        src={project.thumb}
        alt={duplicate ? "" : project.imageAlt}
        fill
        sizes={
          featured
            ? "(max-width: 420px) 84vw, (max-width: 700px) 340px, 460px"
            : "(max-width: 420px) 84vw, 340px"
        }
        loading={duplicate || loop ? "lazy" : "eager"}
        fetchPriority={priority ? "high" : "auto"}
        preload={priority}
        decoding={priority ? "sync" : "async"}
      />
      <span className="reel-card-shade" aria-hidden="true" />

      <div className="reel-card-body">
        <div className="reel-card-top">
          <span className="reel-card-category">{project.category}</span>
        </div>

        <div className="reel-card-bottom">
          <h3>{project.title}</h3>
          <p className="reel-card-summary">{project.summary}</p>
          {teaser && (
            <p className="reel-card-quote">&ldquo;{teaser.quote}&rdquo;</p>
          )}
        </div>

        <span className="reel-card-cta" aria-hidden="true"><ArrowIcon /></span>
      </div>

      {!duplicate && (
        <Link
          className="reel-card-hit"
          href={`/work#${project.slug}`}
          aria-label={`View the ${project.title} case study`}
        />
      )}
    </article>
  );
}

function ProjectReelGroup({
  duplicate = false,
  loop = false,
}: {
  duplicate?: boolean;
  loop?: boolean;
}) {
  return (
    <div
      className={
        duplicate
          ? "projects-marquee-group projects-marquee-group-clone"
          : loop
            ? "projects-marquee-group projects-marquee-group-loop"
            : "projects-marquee-group"
      }
      aria-hidden={duplicate || undefined}
    >
      {projects.map((project, index) => (
        <ProjectReelCard
          key={`${project.slug}-${duplicate ? "clone" : loop ? "loop" : "main"}`}
          project={project}
          index={index}
          duplicate={duplicate}
          loop={loop}
        />
      ))}
    </div>
  );
}

export default function SelectedWork() {
  return (
    <section className="work-section section-shell" id="work">
      <MarqueeMotion />
      <ReelLoop />

      <div className="section-heading work-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> Selected work</div>
          <h2>Work that speaks <span>for itself.</span></h2>
        </div>
        <p>
          A look at the kinds of products, platforms, and apps we build for
          businesses like yours.
        </p>
      </div>

      <div className="projects-marquee" role="region" aria-label="Selected projects reel">
        <div className="projects-marquee-track">
          <ProjectReelGroup />
          <ProjectReelGroup duplicate />
          <ProjectReelGroup loop />
        </div>
      </div>

      <div className="work-footer">
        <p>All projects, in more detail.</p>
        <Link className="text-link" href="/work">
          See all work <svg aria-hidden="true" className="arrow-icon" viewBox="0 0 20 20" fill="none"><path d="M3.5 10h12m-5-5 5 5-5 5" /></svg>
        </Link>
      </div>
    </section>
  );
}
