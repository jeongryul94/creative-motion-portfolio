import { Hero } from "@/components/sections/Hero";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { HomeProjects } from "@/components/sections/HomeProjects";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { CareerSnapshot } from "@/components/sections/CareerSnapshot";
import { projects } from "@/data/projects";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CareerSnapshot />
      <SelectedWorks projects={projects} />
      <HomeProjects />
      <About />
      <Contact />
    </>
  );
}
