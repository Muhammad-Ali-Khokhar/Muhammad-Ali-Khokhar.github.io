import { Hero } from "@/components/hero";
import { About, Contact, Demos, Process, Services, Stats, Tools, Work } from "@/components/home-sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Work />
      <Demos />
      <Services />
      <Process />
      <Tools />
      <About />
      <Contact />
    </>
  );
}
