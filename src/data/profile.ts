/** Public, verified summaries sourced from the existing portfolio data. */
import { projects } from "@/data/projects";
import { teamProjects } from "@/data/teamProjects";

export const profileFacts = [
  { value: "5년", label: "영상 편집 실무", detail: "기업 홍보 3년 · 유튜브 2년" },
  { value: `${projects.length}편`, label: "영상·모션 작업", detail: "광고 · 공모전 · 유튜브 · 교육" },
  { value: `${teamProjects.length}개`, label: "데이터·AI 프로젝트", detail: "팀 프로젝트 2개 · 창업 도전 1개" },
] as const;

export const projectHighlights: Record<string, { label: string; description: string; result: string; note: string }> = {
  "in2us-inventory-check": {
    label: "AI 자동화 · 데이터 엔지니어링",
    description: "손글씨 재고실사표를 AI로 읽고, 수량 오류를 검사해 관리자가 검토·승인할 수 있도록 만든 서비스입니다.",
    result: "20단계 자동 시험 통과",
    note: "시연용 가상 데이터 · 로컬 시험 기준. 실제 ERP 연동 전 단계입니다.",
  },
  "smart-attendance-ai": {
    label: "서비스 기획 · 창업 도전",
    description: "국비훈련기관의 출결·증빙서류 관리와 반복 상담을 한곳에 모은 AI 서비스 기획입니다. 담당자의 확인 업무를 줄이는 데 초점을 맞췄습니다.",
    result: "모두의 창업 2기 1라운드 진출",
    note: "사업 기획과 피치 데모 단계. 실제 도입 실적과 구분합니다.",
  },
  "smhrd-dropout-guard": {
    label: "데이터 분석 · 사용자 조사",
    description: "출결·학습 데이터를 분석해 중도탈락 위험 신호를 미리 찾는 프로젝트입니다. 직원 설문과 모의 데이터로 가설을 검증했습니다.",
    result: "직원 설문 19건 · 모의 데이터 분석",
    note: "모의 학사 데이터 기반 가설 검증. 실제 기관 운영 성과는 아닙니다.",
  },
};

export const projectOrder = ["in2us-inventory-check", "smart-attendance-ai", "smhrd-dropout-guard"];
