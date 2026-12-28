"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Minus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { CATEGORIES, CATEGORY_LABEL, type Category, type Project } from "@/lib/types";
import { ProjectCard } from "@/components/works/ProjectCard";

type Filter = "All" | Category;
const COLLAPSED_COUNT = 6;
const editorialOrder = ["p01", "p12", "p03", "p14", "p13", "p15", "p16", "p04", "p10", "p17", "p06", "p11", "p02", "p05", "p07", "p08", "p09"];

export function SelectedWorks({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const counts = useMemo(() => Object.fromEntries([ ["All", projects.length], ...CATEGORIES.map((category) => [category, projects.filter((project) => project.category === category).length]) ]), [projects]);
  const list = useMemo(() => [...projects].filter((project) => filter === "All" || project.category === filter).sort((a, b) => {
    const rank = (id: string) => editorialOrder.includes(id) ? editorialOrder.indexOf(id) : Number.MAX_SAFE_INTEGER;
    return rank(a.id) - rank(b.id);
  }), [projects, filter]);
  const visible = expanded ? list : list.slice(0, COLLAPSED_COUNT);
  const canCollapse = list.length > COLLAPSED_COUNT;

  return (
    <section id="work" ref={sectionRef} aria-labelledby="work-title" className="work-section container-x">
      <p className="editorial-index mb-7">02 / SELECTED WORK — {projects.length} PROJECTS</p>
      <div className="work-heading"><h2 id="work-title" className="editorial-title"><span>SELECTED</span><span>WORK.</span><span className="sr-only">영상·모션 작업</span></h2><div className="work-heading-copy"><h3>말보다 먼저,<br />작업으로 소개합니다.</h3><p>브랜드의 비전을 담은 영상, 시선을 붙잡는 모션,<br className="hidden md:block" /> AI와 함께 만든 새로운 장면들.<br />기업 홍보부터 개인 실험까지 직접 만든 작업입니다.</p></div></div>
      <div className="work-filters" role="group" aria-label="카테고리 필터">{(["All", ...CATEGORIES] as Filter[]).map((category) => <button type="button" key={category} aria-pressed={filter === category} disabled={!counts[category]} onClick={() => { setFilter(category); setExpanded(false); }}>{category === "All" ? "전체" : CATEGORY_LABEL[category]}<span>{counts[category]}</span></button>)}</div>
      <p className="sr-only" aria-live="polite">{filter === "All" ? "전체" : CATEGORY_LABEL[filter]} 작업 {list.length}편</p>
      <motion.div layout className="work-grid">
        <AnimatePresence initial={false} mode="popLayout">{visible.map((project, index) => <motion.div key={project.id} layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .35 }}><ProjectCard project={project} index={index} featured={project.featured} /></motion.div>)}</AnimatePresence>
      </motion.div>
      {canCollapse && <button type="button" className="archive-toggle" aria-expanded={expanded} onClick={() => { if (expanded) sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); setExpanded(!expanded); }}>{expanded ? "작업 접기" : `전체 ${list.length}편 펼쳐 보기`}<span>{expanded ? "BACK TO SELECTED WORK" : "VIEW THE FULL ARCHIVE"}</span>{expanded ? <Minus size={18} aria-hidden /> : <ArrowDown size={18} aria-hidden />}</button>}
      <a href="#projects" className="mt-7 inline-flex items-center gap-3 text-xs text-muted">데이터·AI 프로젝트도 살펴보기<ArrowUpRight size={15} aria-hidden /></a>
    </section>
  );
}
