import { PROJECTS } from "../../content/projects";
import SectionHeader from "../layout/SectionHeader";
import WorkCards from "./WorkCards";
import WorkTitle from "./WorkTitle";

export default function Work() {
  return (
    <section id="work" className="relative z-10 mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 sm:pb-32">
      <SectionHeader title={<WorkTitle />} badge={`(${String(PROJECTS.length).padStart(2, "0")})`} />

      <WorkCards projects={PROJECTS} />
    </section>
  );
}
