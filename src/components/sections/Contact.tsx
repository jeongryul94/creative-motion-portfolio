import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { ContactForm } from "@/components/contact/ContactForm";

export function Contact() {
  const { email, links } = site.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="contact-studio">
      <div className="container-x">
        <div className="contact-studio-top"><div><p className="editorial-index">05 / LET’S WORK TOGETHER</p><h2 id="contact-title" className="contact-title">WHAT’S<br /><span>NEXT?</span><span className="sr-only">채용 및 협업 연락</span></h2></div><div><p>함께 만들 다음 작업을 기다립니다.<br />영상·모션 제작, 데이터·AI 자동화 분야의<br />채용과 협업을 이야기해 주세요.</p><a href={`mailto:${email}`} className="contact-email">{email}<ArrowUpRight size={32} aria-hidden /></a><div className="contact-tools"><CopyEmailButton email={email} />{links.filter((link) => link.href).map((link) => <a href={link.href} key={link.label} target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight size={14} aria-hidden /></a>)}<a href="/profile">경력 요약<ArrowUpRight size={14} aria-hidden /></a></div></div></div>
        <details className="contact-form-toggle"><summary>양식으로 채용·협업 문의 남기기</summary><div className="contact-form-surface"><ContactForm email={email} /></div></details>
      </div>
    </section>
  );
}
