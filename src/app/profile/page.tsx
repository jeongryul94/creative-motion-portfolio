import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { about, site } from "@/data/site";
import { projects } from "@/data/projects";
import { teamProjects } from "@/data/teamProjects";
import { projectHighlights, projectOrder } from "@/data/profile";
import { PrintProfile } from "@/components/ui/PrintProfile";

export const metadata: Metadata = {
  title: "경력·역할 요약",
  description: "정률의 영상 편집 경력 5년과 데이터·AI 프로젝트의 개인 기여를 한눈에 보는 경력 요약입니다.",
  alternates: { canonical: "/profile" },
};

export default function ProfilePage() {
  const ordered = projectOrder.map((slug) => teamProjects.find((project) => project.slug === slug)!);
  return (
    <article className="profile-sheet mx-auto max-w-5xl px-5 pb-24 pt-28 md:px-10 md:pt-36">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 print:hidden"><Link href="/" className="inline-flex items-center gap-2 text-sm text-muted"><ArrowLeft className="size-4" aria-hidden />포트폴리오</Link><PrintProfile /></div>
      <header className="border-b-2 border-fg pb-8">
        <p className="section-kicker">CAREER & SELECTED EXPERIENCE</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">정률 <span className="ml-2 text-lg font-normal text-muted">경력·역할 요약</span></h1>
        <p className="mt-5 text-xl font-semibold leading-relaxed">영상 편집 실무 5년, 데이터 검증과 AI 자동화로 넓힌 제작 경험.</p>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">기업 홍보영상과 유튜브 편집을 해 왔습니다. 현재 데이터 분석·AI 자동화 교육과 팀 프로젝트를 통해 PostgreSQL 기반 업무 규칙 구현, 데이터 검증, 서비스 기획 경험을 쌓고 있습니다.</p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm"><a href={`mailto:${site.contact.email}`} className="underline underline-offset-4">{site.contact.email}</a><a href={site.url} className="break-all text-muted">{site.url.replace("https://", "")}</a></div>
      </header>
      <section className="mt-9" aria-labelledby="profile-career"><h2 id="profile-career" className="text-lg font-bold">경력</h2><dl className="mt-3 divide-y divide-line">{about.career.items.map((career) => <div key={career.title} className="grid gap-1 py-3 text-sm sm:grid-cols-[9rem_1fr_1fr]"><dt className="text-muted">{career.period}</dt><dd className="font-semibold">{career.title}</dd><dd className="text-muted">{career.body}</dd></div>)}</dl></section>
      <section className="mt-9" aria-labelledby="profile-projects"><h2 id="profile-projects" className="text-lg font-bold">데이터·AI 프로젝트와 개인 기여</h2><div className="mt-4 space-y-5">{ordered.map((project) => <section key={project.slug} className="break-inside-avoid rounded-xl border border-line p-5"><div className="flex flex-wrap justify-between gap-2"><h3 className="font-bold"><Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-2 hover:text-lime">{project.title}<ArrowUpRight className="size-4 print:hidden" aria-hidden /></Link></h3><p className="text-xs text-muted">{project.period} · {project.team}</p></div><p className="mt-2 text-sm font-medium text-lime">{project.role}</p><ul className="mt-3 space-y-1.5">{project.contributions.map((item) => <li key={item} className="text-sm leading-6 text-fg/80">· {item}</li>)}</ul><p className="mt-3 text-sm font-semibold">{projectHighlights[project.slug].result}</p><p className="mt-1 text-xs leading-5 text-muted">{projectHighlights[project.slug].note}</p></section>)}</div></section>
      <section className="mt-9" aria-labelledby="profile-films"><h2 id="profile-films" className="text-lg font-bold">영상·모션 대표 작업</h2><ul className="mt-3 divide-y divide-line">{projects.filter((project) => ["solaseado-city-of-sun", "judang-bichaek-tvc", "yata-ev6-owner-interview", "greyhaven-battle-royale", "rank-chef", "cat-toast-part-timer", "jnu-red-plum", "shine-without-leaving", "journey-of-numbers", "ten-minute-midlife-health"].includes(project.slug)).map((project) => <li key={project.slug} className="py-3"><Link href={`/works/${project.slug}`} className="text-sm font-semibold hover:text-lime">{project.title} ↗</Link><p className="mt-1 text-xs leading-6 text-muted">{project.summary}{project.role ? ` / 담당: ${project.role}` : ""}</p></li>)}</ul></section>
      <p className="mt-8 border-t border-line pt-5 text-xs leading-6 text-muted">작업 영상, 주요 장면, 프로젝트 설계와 검증 자료는 각 상세 페이지에서 확인할 수 있습니다.</p>
    </article>
  );
}
