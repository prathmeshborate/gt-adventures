import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Departures, Journal, PastTreks } from "./_home/TrekFeeds";
import ridge from "./_home/rajgad-ridge.webp";
import walkers from "./_home/rajgad-walkers.webp";
import styles from "./_home/home.module.css";

export const metadata: Metadata = {
  title: "Guided Sahyadri Treks & Weekend Departures | GT Adventures",
  description: "Find your next guided trek in Maharashtra. Compare departure dates, difficulty and prices, see past treks and plan your first walk in the Sahyadris.",
};

export default function HomePage() {
  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-heading">
        <Image src={ridge} alt="" fill preload sizes="100vw" className={styles.heroImage} />
        <div className={styles.heroBody}>
          <p className={styles.kicker}>Guided treks in Maharashtra</p>
          <h1 id="home-heading">Trek the<br /><em>Sahyadris.</em></h1>
          <p className={styles.lead}>Walk the fort trails and high ridges of the Western Ghats with local trek leaders and a group to share the climb.</p>
          <div className={styles.actions}>
            <a className={styles.button} href="#upcoming">Find a trek</a>
            <a className={styles.heroLink} href="#first-trek">Planning your first trek?</a>
          </div>
        </div>
        <a className={styles.location} aria-label="View the source photograph of Rajgad Fort, Maharashtra" href="https://commons.wikimedia.org/wiki/File:Rajgad_Fort_(21031).jpg">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.3" /></svg>
          Rajgad Fort, Maharashtra
        </a>
      </section>

      <section id="upcoming" className={styles.section} aria-labelledby="departure-title">
        <div className={styles.wrap}>
          <div className={styles.headingRow}>
            <div>
              <h2 id="departure-title">Upcoming treks</h2>
              <p>Compare the next departures and pick a trail that suits your pace.</p>
            </div>
            <Link href="/upcoming-treks" className={styles.textLink}>See full calendar</Link>
          </div>
          <Departures />
        </div>
      </section>

      <section id="first-trek" className={styles.first} aria-labelledby="first-title">
        <div className={styles.firstGrid}>
          <figure className={styles.firstPhoto}>
            <Image src={walkers} alt="Walkers resting at a rocky passage overlooking the green ridges of Rajgad Fort" fill sizes="(max-width: 760px) 100vw, 43vw" />
            <figcaption>On the trail at Rajgad Fort</figcaption>
          </figure>
          <div className={styles.firstBody}>
            <h2 id="first-title">Your first trek?</h2>
            <p>Start with the route, the group and where you’ll meet.</p>
            <details open>
              <summary>How do I choose a trek?</summary>
              <p>Compare the difficulty and duration on each listing. Open the trek details to read the route description. If you’re unsure about the climb, ask the coordinator before booking.</p>
            </details>
            <details>
              <summary>Can I join on my own?</summary>
              <p>Yes. You can book a place on a group departure and meet your trek leader and fellow walkers at the starting point.</p>
            </details>
            <details>
              <summary>Where do we meet and what’s included?</summary>
              <p>Each trek’s details list the meeting point, reporting time, transport and meals for that departure. Check them before reserving your place.</p>
            </details>
          </div>
        </div>
      </section>

      <div className={styles.wrap}>
        <section id="gallery" className={styles.archive} aria-labelledby="past-title">
          <div className={styles.headingRow}>
            <div><h2 id="past-title">Past treks</h2><p>A look back at the places our groups have walked.</p></div>
            <Link href="/past-treks" className={styles.textLink}>Explore the gallery</Link>
          </div>
          <PastTreks />
        </section>
        <section className={styles.journal} aria-labelledby="journal-title">
          <div>
            <h2 id="journal-title">Trail guides</h2>
            <p>Route notes and ideas for your next trek.</p>
            <Link className={styles.textLink} href="/blog">All trekking guides</Link>
          </div>
          <Journal />
        </section>
      </div>

      <section className={styles.offsite} aria-labelledby="offsite-title">
        <div className={styles.offsiteBody}>
          <div>
            <p className={styles.kicker}>Corporate outings</p>
            <h2 id="offsite-title">Bring the whole team.</h2>
            <p>Plan a guided day out, a leadership session or an overnight camp for your colleagues.</p>
          </div>
          <Link href="/corporate" className={styles.button}>Explore team outings</Link>
        </div>
      </section>
    </div>
  );
}
