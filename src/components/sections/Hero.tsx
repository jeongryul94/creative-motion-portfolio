"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { site } from "@/data/site";
import { profileFacts } from "@/data/profile";
import { prefersReducedMotion, prefersSaveData } from "@/components/video/playback";
import { Spotlight } from "@/components/ui/spotlight";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.src = window.matchMedia("(min-width: 768px)").matches ? site.hero.video : site.hero.videoMobile;
    if (prefersReducedMotion() || prefersSaveData()) { userPaused.current = true; return; }
    video.play().catch(() => setPlaying(false));
  }, []);
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !userPaused.current) video.play().catch(() => {});
      else if (!entry.isIntersecting) video.pause();
    }, { threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) { userPaused.current = false; video.play().catch(() => {}); }
    else { userPaused.current = true; video.pause(); }
  }
  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  return (
    <section ref={sectionRef} className="portfolio-hero" aria-labelledby="hero-title">
      <div className="container-x">
        <div className="hero-topline"><span><i aria-hidden />JEONG RYUL — CREATIVE PORTFOLIO</span><span>VIDEO / MOTION / AUTOMATION</span></div>
        <div className="hero-composition">
          <div className="hero-editorial">
            <Spotlight size={420} />
            <p className="hero-intro">영상 제작자 정률입니다.</p>
            <motion.h1 id="hero-title" className="hero-wordmark" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
              {site.hero.title.map((line) => <span key={line}>{line}</span>)}
            </motion.h1>
            <div className="hero-statement"><span className="hero-statement-mark" aria-hidden>↳</span><div><p>영상 제작 5년.<br />데이터와 AI로 넓힌 제작의 경험.</p><span>기업 홍보·유튜브 편집부터<br />재고 검증 자동화와 서비스 기획까지.</span></div></div>
            <div className="hero-actions"><a href="#work" className="hero-primary">대표 작업 보기<ArrowDown size={18} aria-hidden /></a><a href="/profile" className="hero-secondary">경력·역할 요약<ArrowUpRight size={17} aria-hidden /></a></div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
            <div className="hero-film">
              <Image src={site.hero.poster} alt="솔라시도 브랜드 필름의 항공 장면" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <video ref={videoRef} className={`hero-film-video ${ready ? "is-ready" : ""}`} muted loop playsInline preload="metadata" poster={site.hero.poster} aria-hidden onPlaying={() => { setReady(true); setPlaying(true); }} onPause={() => setPlaying(false)} />
              <div className="hero-film-shade" />
              <span className="film-corner film-corner-tl" aria-hidden /><span className="film-corner film-corner-br" aria-hidden />
              <div className="hero-film-top"><span>SELECTED FRAMES / 01</span><span>정률 · 영상 작업</span></div>
              <div className="hero-film-bottom"><a href="/works/solaseado-city-of-sun"><small>BRAND FILM</small><strong>태양이 만드는 도시,<br />솔라시도.</strong><span>제작 전반 담당<ArrowUpRight size={16} aria-hidden /></span></a><div className="hero-controls"><button type="button" onClick={togglePlay} aria-label={playing ? "쇼릴 일시정지" : "쇼릴 재생"}>{playing ? <Pause size={15} /> : <Play size={15} />}</button><button type="button" onClick={toggleSound} aria-pressed={!muted} aria-label={muted ? "쇼릴 소리 켜기" : "쇼릴 소리 끄기"}>{muted ? <VolumeX size={15} /> : <Volume2 size={15} />}</button></div></div>
            </div>
            <div className="hero-contact-sheet">
              <a href="/works/judang-bichaek-tvc"><Image src="/media/posters/judang-bichaek-tvc.jpg" alt="주당비책 TV 광고" fill sizes="20vw" className="object-cover" /><span>02 / COMMERCIAL<ArrowUpRight size={14} aria-hidden /></span></a>
              <a href="/works/greyhaven-battle-royale"><Image src="/media/posters/greyhaven-battle-royale.jpg" alt="GREYHAVEN AI 협업 게임" fill sizes="20vw" className="object-cover" /><span>03 / AI & 3D<ArrowUpRight size={14} aria-hidden /></span></a>
              <a href="#projects" className="hero-system-link"><span>FROM FILM<br />TO SYSTEM.</span><ArrowDown size={26} aria-hidden /><small>AI 프로젝트 보기</small></a>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="hero-facts"><dl className="container-x">{profileFacts.map((fact, index) => <div key={fact.label}><dt><span>0{index + 1}</span>{fact.label}</dt><dd className="fact-value">{fact.value}</dd><dd className="fact-description">{fact.detail}</dd></div>)}</dl></div>
    </section>
  );
}
