import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { about } from "@/data/site";
import { BentoGrid } from "@/components/ui/bento-grid";

const evidence = [
  { title: "영상 제작", body: "기업 홍보 3년 · 유튜브 편집 2년 / 영상 제작 전반", href: "#work" },
  { title: "데이터 검증", body: "PostgreSQL 스키마 · 수량 검사 · 검토·승인 함수", href: "/projects/in2us-inventory-check#ownership" },
  { title: "AI 협업 제작", body: "Blender·Three.js로 구현한 3D 장면과 웹 게임", href: "/works/greyhaven-battle-royale" },
  { title: "서비스 기획", body: "문제 정의 · 페르소나 · 피치 데모와 보강 영상", href: "/projects/smart-attendance-ai#ownership" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="person-section container-x">
      <div className="person-grid"><div><p className="editorial-index">04 / THE PERSON BEHIND THE WORK</p><h2 id="about-title" className="person-title">ALWAYS<br />MAKING.</h2><p className="person-name">정률<span>JEONG RYUL</span></p><Link href="/profile" className="person-link">경력·역할 요약 보기<ArrowUpRight size={17} aria-hidden /></Link></div><div className="person-intro"><h3>보고 이해할 수 있게.<br />믿고 사용할 수 있게.</h3>{about.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<BentoGrid className="person-proof">{evidence.map((item) => <Link key={item.title} href={item.href}><strong>{item.title}</strong><span>{item.body}</span><ArrowUpRight size={16} aria-hidden /></Link>)}</BentoGrid></div></div>
    </section>
  );
}
