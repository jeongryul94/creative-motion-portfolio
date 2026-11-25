"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, Check } from "lucide-react";
import { motion } from "motion/react";
import { teamProjects } from "@/data/teamProjects";
import { projectHighlights, projectOrder } from "@/data/profile";

const tabLabels: Record<string, { title: string; type: string }> = {
  "in2us-inventory-check": { title: "재고실사 검증", type: "TEAM PROJECT" },
  "smart-attendance-ai": { title: "스마트출결 AI", type: "STARTUP CONCEPT" },
  "smhrd-dropout-guard": { title: "중도탈락 조기 감지", type: "DATA RESEARCH" },
};

export function HomeProjects() {
  const ordered = projectOrder.map((slug) => teamProjects.find((project) => project.slug === slug)!);
  const [selected, setSelected] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const project = ordered[selected];
  const highlight = projectHighlights[project.slug];
  function navigateTab(event: React.KeyboardEvent, index: number) {
    let next: number;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % ordered.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + ordered.length) % ordered.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = ordered.length - 1;
    else return;
    event.preventDefault(); setSelected(next); refs.current[next]?.focus();
  }
  return (
    <section id="projects" className="systems-section" aria-labelledby="projects-title">
      <div className="container-x">
        <div className="systems-heading"><div><p className="editorial-index">03 / BEYOND THE FRAME</p><h2 id="projects-title">장면 밖의 문제도,<br />직접 풀어 봤습니다.</h2></div><p>영상에서 쌓은 정보 구성과 전달의 경험.<br />데이터를 검증하고, 업무를 연결하고,<br />하나의 서비스를 기획하는 일로 확장했습니다.</p></div>
        <div className="systems-layout">
          <div role="tablist" aria-label="AI 프로젝트 선택" className="system-tabs">
            {ordered.map((item, index) => <button key={item.slug} id={`project-tab-${index}`} ref={(element) => { refs.current[index] = element; }} role="tab" type="button" aria-selected={selected === index} aria-controls={`project-panel-${index}`} tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)} onKeyDown={(event) => navigateTab(event, index)} className="system-tab"><span>0{index + 1} / {tabLabels[item.slug].type}<ArrowUpRight size={14} aria-hidden /></span><strong>{tabLabels[item.slug].title}</strong><small>{item.slug === "in2us-inventory-check" ? "DB 설계 · 업무 규칙 구현" : item.slug === "smart-attendance-ai" ? "서비스 기획 · 피치 데모" : "사용자 조사 · 데이터 수집"}</small></button>)}
          </div>
          <div key={project.slug} role="tabpanel" id={`project-panel-${selected}`} aria-labelledby={`project-tab-${selected}`} tabIndex={0} className="system-panel">
            <motion.div initial={{ opacity: .6, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .25 }}>
              <article className="system-case"><div className="system-media"><Link href={`/projects/${project.slug}`} aria-label={`${project.title} 상세 보기`} className="system-media-image block"><Image src={project.thumbnail} alt={`${project.title} 프로젝트 화면`} fill sizes="(min-width: 1100px) 35vw, (min-width: 768px) 65vw, 100vw" /></Link><div className="system-media-caption"><strong>{project.team}</strong>{project.period}<br />{project.stack.slice(0,3).join(" / ")}</div></div><div className="system-details"><small>{highlight.label}</small><h3>{project.title}</h3><p>{highlight.description}</p><div className="system-ownership"><span>MY CONTRIBUTION / 직접 맡은 일</span><p>{project.role}</p></div><Link href={`/projects/${project.slug}`}>문제 · 구현 · 개인 기여 확인<ArrowUpRight size={18} aria-hidden /></Link></div></article>
              <div className="system-result"><div><strong>{highlight.result}</strong><p>{highlight.note}</p></div><Check size={22} className="shrink-0 text-lime" aria-hidden /></div>
            </motion.div>
          </div>
        </div>
        <Link href="/projects" className="systems-all-link">프로젝트 전체 목록<ArrowRight size={17} aria-hidden /></Link>
      </div>
    </section>
  );
}
