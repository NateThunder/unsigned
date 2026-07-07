import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/site.module.css";

const page = getPage("about");
export const metadata: Metadata = pageMetadata(page, "/about");

const pillars = [
  ["Music", "Providing platforms, experience and creative development."],
  ["Youth", "Empowering young people to build confidence and leadership."],
  ["Opportunity", "Opening doors through mentorship, networks and real experiences."],
  ["Community", "Building a safe, inclusive community where everyone can belong."],
];

const programmes = [
  {
    title: "Unsigned Pathway",
    age: "16+",
    summary: "A development platform for emerging artists.",
    points: [
      "Live performance opportunities",
      "Structured artist development",
      "Mentorship and guidance",
      "Access to showcases and platforms",
    ],
  },
  {
    title: "Unsigned Pathway: ACCESS",
    age: "12-15",
    summary:
      "An artist-led early intervention programme supporting young people.",
    points: [
      "Music and creative expression",
      "Sport and physical development",
      "Mentorship and guidance",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <section className={styles.aboutIntro}>
        <Reveal className={styles.aboutIntroPoster}>
          <span className={styles.aboutIntroKicker}>What is</span>
          <h1>Unsigned Pathway?</h1>
          <span className={styles.aboutIntroRule} aria-hidden="true" />
          <div className={styles.aboutIntroCopy}>
            <p>
              Unsigned Pathway C.I.C. is a community-led organisation
              supporting emerging artists and young people through music,
              mentorship, and creative opportunities.
            </p>
            <p>
              We create real pathways into the creative industry by removing
              barriers, building confidence, and providing access to spaces
              where talent can grow.
            </p>
          </div>
        </Reveal>
      </section>
      <section className={styles.aboutPillars} aria-label="Unsigned Pathway focus areas">
        {pillars.map(([title, body], index) => (
          <Reveal key={title} delay={index * 0.05}>
            <article className={styles.aboutPillar}>
              <h2>{title}</h2>
              <span aria-hidden="true" />
              <p>{body}</p>
            </article>
          </Reveal>
        ))}
      </section>
      <section className={styles.aboutWhoWeAre} aria-labelledby="who-we-are">
        <Reveal className={styles.aboutWhoHeader}>
          <span aria-hidden="true" />
          <h2 id="who-we-are">Who we are</h2>
          <span aria-hidden="true" />
        </Reveal>
        <div className={styles.aboutWhoGrid}>
          <Reveal className={styles.aboutWhoCopy}>
            <p>
              Unsigned Pathway supports emerging artists and young people
              through music, mentorship and real-world opportunities.
            </p>
            <p>
              We exist to break down barriers within the creative industries,
              creating access to opportunities for those often overlooked.
            </p>
            <div className={styles.aboutMission}>
              <span>Our Mission</span>
              <p>
                To create clear, accessible pathways for young people and
                emerging artists through music, personal development,
                mentorship, education, and the creative industries.
              </p>
            </div>
          </Reveal>
          <div className={styles.aboutProgrammes}>
            <Reveal>
              <div className={styles.aboutProgrammesIntro}>
                <span>Our Programmes</span>
                <p>Delivered across two core areas.</p>
              </div>
            </Reveal>
            <div className={styles.aboutProgrammeCards}>
              {programmes.map((programme, index) => (
                <Reveal key={programme.title} delay={index * 0.06}>
                  <article className={styles.aboutProgrammeCard}>
                    <div>
                      <span>{programme.age}</span>
                      <h3>{programme.title}</h3>
                      <p>{programme.summary}</p>
                    </div>
                    <ul>
                      {programme.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
