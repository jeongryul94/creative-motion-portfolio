import { ArrowDownRight } from "lucide-react";
import type { TeamProject } from "@/data/teamProjects";
import { projectHighlights } from "@/data/profile";

export function CaseStudySummary({ project }: { project: TeamProject }) {
  const highlight = projectHighlights[project.slug];
  return (
    <section aria-label="프로젝트 핵심 요약" className="mt-10 overflow-hidden rounded-2xl border border-line bg-white/45">
      <div className="grid gap-px bg-line md:grid-cols-3">
        <div className="bg-ink p-6"><p className="section-kicker">문제</p><p className="mt-3 text-sm leading-7">{project.problem[0]}</p></div>
        <div className="bg-ink p-6"><p className="section-kicker">직접 맡은 역할</p><p className="mt-3 text-sm font-semibold leading-7">{project.role}</p><a href="#ownership" className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-lime underline underline-offset-4">개인 기여와 팀 역할 확인<ArrowDownRight className="size-3" aria-hidden /></a></div>
        <div className="bg-ink p-6"><p className="section-kicker">결과와 검증 범위</p><p className="mt-3 text-sm font-semibold leading-7">{highlight.result}</p><p className="mt-2 text-xs leading-6 text-muted">{highlight.note}</p><a href="#results" className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-lime underline underline-offset-4">결과 자세히 보기<ArrowDownRight className="size-3" aria-hidden /></a></div>
      </div>
    </section>
  );
}
