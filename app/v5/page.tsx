import { HomeHeader } from "../views/HomeHeader";
import { BlueprintLinksSection, PluginLinksSection, ProjectLinksSection } from "../views/ProjectLinksSections";
import { ProjectFeatureSection, sections } from "../views/ProjectFeatureSections";
import style from "../page.module.css";
import { Footer } from "../views/Footer";
import { cx } from "../utils/joinClassNames";
import type { Metadata } from "next";

/** The v5 homepage, kept for side-by-side comparison while v6 is in progress. */
export const metadata: Metadata = { robots: { index: false } };

export default function Home() {
  return (
    <div className={style.Layout}>
      <HomeHeader />
      <main className={cx(style.SectionLayout)}>
        <PluginLinksSection />
        {/* <ProjectLinksSection /> */}
        <ProjectFeatureSection {...sections.redeye} />
        <BlueprintLinksSection />
        <ProjectFeatureSection {...sections.hydropowerELibrary} />
        <ProjectFeatureSection {...sections.irrigationViz} />
        <ProjectFeatureSection {...sections.avyMap} />
      </main>
      <Footer/>
    </div>
  );
}
