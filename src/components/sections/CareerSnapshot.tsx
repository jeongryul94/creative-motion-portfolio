import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const journey = [
  { period: "2019—2021", title: "기업의 이야기를 영상으로.", company: "(주)머니업 · 기업 홍보영상", description: "기업·브랜드의 정보를 장면과 모션으로 정리한 3년.", href: "#work", label: "브랜드·광고 영상" },
  { period: "2022—2023", title: "사람의 이야기를 콘텐츠로.", company: "유튜브 편집 · YATA 외", description: "구독자 약 20만 명 규모 채널에서 콘텐츠를 편집한 2년.", href: "/works/yata-ev6-owner-interview", label: "유튜브 작업" },
  { period: "2026", title: "반복되는 문제를 시스템으로.", company: "데이터·AI 교육 / 팀 프로젝트", description: "DB 규칙과 승인 흐름을 구현하고, 서비스 기획까지 확장.", href: "#projects", label: "AI·자동화 프로젝트" },
];

export function CareerSnapshot() {
  return (
    <section id="overview" className="career-journey container-x" aria-labelledby="overview-title">
      <div className="journey-heading"><p className="editorial-index">01 / THE JOURNEY</p><h2 id="overview-title">경험은 이렇게<br />이어졌습니다.</h2><Link href="/profile">경력 요약 전체 보기<ArrowUpRight size={16} aria-hidden /></Link></div>
      <ol>{journey.map((item) => <li key={item.period}><p className="journey-period"><span aria-hidden />{item.period}</p><h3>{item.title}</h3><p className="journey-company">{item.company}</p><p className="journey-description">{item.description}</p><Link href={item.href}>{item.label}<ArrowUpRight size={15} aria-hidden /></Link></li>)}</ol>
    </section>
  );
}
