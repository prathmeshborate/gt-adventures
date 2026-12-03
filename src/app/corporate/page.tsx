import type { Metadata } from "next";
import Image from "next/image";
import OutingPlanner from "./OutingPlanner";
import trail from "./pachnai-trail.webp";
import styles from "./corporate.module.css";

export const metadata: Metadata = {
  title: "Corporate Outings & Team Offsites in the Sahyadris | GT Adventures",
  description: "Plan a guided day outing, outdoor leadership programme or overnight camp for your team in the Sahyadris. Request a tailored itinerary and quote from GT Adventures.",
};

export default function CorporatePage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="corporate-heading">
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Corporate outings</p>
          <h1 id="corporate-heading">Out of office.<br /><em>On the trail.</em></h1>
          <p className={styles.lead}>
            Take your team into the Sahyadris for a day on the trail, an open-air leadership session or a night around the campfire.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#quote-form">Plan your offsite</a>
            <a className={styles.underlined} href="#experiences">Explore outings</a>
          </div>
        </div>
        <figure className={styles.photo}>
          <Image src={trail} alt="Hikers following a narrow trail beneath a rock overhang in the Sahyadris" fill preload sizes="(max-width: 760px) 100vw, 55vw" />
          <figcaption>
            <strong>Pachnai trail, Harishchandragad</strong>
            <span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Trail_from_Pachnai_to_Harishchandragad_(33264929342).jpg">Dinesh Valke</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a> · Cropped</span>
          </figcaption>
        </figure>
      </section>
      <OutingPlanner />
    </div>
  );
}
