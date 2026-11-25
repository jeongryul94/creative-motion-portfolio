"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_LABEL, type Project } from "@/lib/types";
import { formatDuration } from "@/lib/video";
import { canHover, playExclusive, prefersReducedMotion, prefersSaveData, release } from "@/components/video/playback";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { Badge } from "@/components/ui/badge";

type Props = { project: Project; index: number; featured?: boolean };

export function ProjectCard({ project, index, featured = false }: Props) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [hoverMode, setHoverMode] = useState(true);
  const previewAllowed = () => !!project.previewUrl && !prefersReducedMotion() && !prefersSaveData();
  useEffect(() => setHoverMode(canHover()), []);
  useEffect(() => {
    if (hoverMode || !cardRef.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!previewAllowed()) return;
      setActive(entry.isIntersecting);
      if (entry.isIntersecting) setLoaded(true);
    }, { rootMargin: "-35% 0px -35% 0px", threshold: 0 });
    observer.observe(cardRef.current);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hoverMode]);
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !loaded) return;
    if (active) { video.currentTime = 0; playExclusive(video); }
    else release(video);
  }, [active, loaded]);
  function onEnter(event: React.PointerEvent) {
    if (event.pointerType !== "mouse" || !previewAllowed()) return;
    setLoaded(true);
    setActive(true);
  }

  return (
    <Link ref={cardRef} href={`/works/${project.slug}`} className="group block focus-visible:outline-offset-4" aria-label={`${project.title} 자세히 보기`} onPointerEnter={onEnter} onPointerLeave={() => setActive(false)} onFocus={() => { if (previewAllowed()) { setLoaded(true); setActive(true); } }} onBlur={() => setActive(false)}>
      <div className="work-card-frame">
        <Image src={project.thumbnail} alt={`${project.title} 대표 장면`} fill sizes="(min-width: 768px) 50vw, 100vw" priority={featured} className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        {loaded && project.previewUrl && <video ref={videoRef} src={project.previewUrl} muted loop playsInline preload="auto" aria-hidden className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0"}`} />}
        <span className="work-card-number">{String(index + 1).padStart(2, "0")} / {featured ? "FEATURED" : "SELECTED"}</span>
        <div className="absolute right-3 top-3 flex gap-2">{project.isSample && <SampleBadge />}{project.duration != null && <span className="bg-black/60 px-2 py-1 text-[10px] tabular-nums text-white">{formatDuration(project.duration)}</span>}</div>
        <span className="work-card-arrow"><ArrowUpRight size={21} aria-hidden /></span>
      </div>
      <div className="work-card-caption">
        <div className="work-card-type"><span>{CATEGORY_LABEL[project.category]}</span><span>{project.year ?? ""}</span></div>
        <h3>{project.title}</h3><p>{project.summary}</p>
        {project.role && <dl className="work-card-role"><dt>담당 역할</dt><dd>{project.role}</dd></dl>}
        {project.tools.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">{project.tools.slice(0, 3).map((tool) => <Badge key={tool} className="rounded-none border-none bg-ink-2 px-2 py-0.5 text-[10px]">{tool}</Badge>)}</div>}
      </div>
    </Link>
  );
}
