"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import styles from "./home.module.css";

type Trek = {
  id: string | number;
  title: string;
  start_date: string;
  cover_image_url: string | null;
};
type Departure = Trek & {
  difficulty_level: string | null;
  duration: string | null;
  amount: number | null;
  max_seats: number | null;
  booked_seats: number | null;
};
type PastTrek = Trek & { gallery_images: string[] | null };
type Guide = { slug: string; title: string; meta_description: string | null; cover_image_url: string | null };

const dates = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
const prices = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2, minimumFractionDigits: 0 });
const trekFields = "id,title,start_date,cover_image_url";

function loadDepartures(signal: AbortSignal) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  return supabase.rpc("get_public_treks").select(`${trekFields},difficulty_level,duration,amount,max_seats,booked_seats`)
    .eq("status", "UPCOMING").gte("start_date", today).order("start_date").limit(3).abortSignal(signal);
}
function loadPast(signal: AbortSignal) {
  return supabase.rpc("get_public_treks").select(`${trekFields},gallery_images`)
    .eq("status", "COMPLETED").order("start_date", { ascending: false }).limit(3).abortSignal(signal);
}
function loadGuides(signal: AbortSignal) {
  return supabase.from("blog_posts").select("slug,title,meta_description,cover_image_url")
    .eq("is_published", true).order("created_at", { ascending: false }).limit(3).abortSignal(signal);
}

type Load = (signal: AbortSignal) => PromiseLike<{ data: unknown; error: unknown }>;
type Feed<T> = { state: "loading" | "error" } | { state: "ready"; rows: T[] };

function useFeed<T>(load: Load) {
  const [attempt, setAttempt] = useState(0);
  const [feed, setFeed] = useState<Feed<T>>({ state: "loading" });
  useEffect(() => {
    const controller = new AbortController();
    let mounted = true;
    const timer = window.setTimeout(() => controller.abort(), 15000);
    async function read() {
      try {
        const { data, error } = await load(controller.signal);
        if (error || !Array.isArray(data)) throw new Error("Feed unavailable");
        if (mounted) setFeed({ state: "ready", rows: data });
      } catch {
        if (mounted) setFeed({ state: "error" });
      } finally {
        window.clearTimeout(timer);
      }
    }
    void read();
    return () => {
      mounted = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [load, attempt]);
  return { feed, retry: () => { setFeed({ state: "loading" }); setAttempt(value => value + 1); } };
}

function FeedStatus({ name, state, retry }: { name: string; state: "loading" | "error"; retry: () => void }) {
  return <div className={styles.notice}>
    <p role="status">{state === "loading" ? `Loading ${name}…` : `We couldn’t load ${name}.`}</p>
    {state === "error" && <button onClick={retry} className={styles.textLink} aria-label={`Retry loading ${name}`}>Try again</button>}
  </div>;
}

// These editor-supplied images can come from different hosts. Keep their layout stable on failure.
function FeedPhoto({ src }: { src: string | null }) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  if (!src || failedUrl === src) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" loading="lazy" decoding="async" onError={() => setFailedUrl(src)} />;
}

export function Departures() {
  const { feed, retry } = useFeed<Departure>(loadDepartures);
  if (feed.state !== "ready") return <FeedStatus name="departure dates" state={feed.state} retry={retry} />;
  if (!feed.rows.length) return <div className={styles.notice}>
    <p>No upcoming dates have been announced.</p>
    <a href="tel:+918356088018" className={styles.textLink}>Ask the trek team about dates</a>
  </div>;

  return <div className={styles.departures}>
    {feed.rows.map(trek => {
      const remaining = trek.max_seats != null && trek.booked_seats != null ? Math.max(0, trek.max_seats - trek.booked_seats) : null;
      return <Link key={trek.id} href={`/trek/${trek.id}`} className={styles.trekCard}>
        <div className={styles.trekPhoto}>
          <FeedPhoto src={trek.cover_image_url} />
          <time dateTime={trek.start_date}>{dates.format(new Date(trek.start_date))}</time>
        </div>
        <div className={styles.cardBody}>
          <p className={styles.meta}>{[trek.difficulty_level, trek.duration].filter(Boolean).join(" · ")}</p>
          <h3>{trek.title}</h3>
          <div className={styles.cardFoot}>
            <span>{trek.amount != null && <><strong>{prices.format(trek.amount)}</strong> / person</>}</span>
            <span>{remaining === null ? "View trek" : remaining === 0 ? "Sold out" : `${remaining} ${remaining === 1 ? "place" : "places"} left`}</span>
          </div>
        </div>
      </Link>;
    })}
  </div>;
}

export function PastTreks() {
  const { feed, retry } = useFeed<PastTrek>(loadPast);
  if (feed.state !== "ready") return <FeedStatus name="past treks" state={feed.state} retry={retry} />;
  if (!feed.rows.length) return <p className={styles.notice}>The next completed trek will appear here.</p>;
  return <div className={styles.pastGrid}>
    {feed.rows.map(trek => <figure className={styles.pastItem} key={trek.id}>
      <div className={styles.pastPhoto}><FeedPhoto src={trek.gallery_images?.find(Boolean) || trek.cover_image_url} /></div>
      <figcaption>
        <time dateTime={trek.start_date}>{dates.format(new Date(trek.start_date))}</time>
        <h3>{trek.title}</h3>
      </figcaption>
    </figure>)}
  </div>;
}

export function Journal() {
  const { feed, retry } = useFeed<Guide>(loadGuides);
  if (feed.state !== "ready") return <FeedStatus name="trail guides" state={feed.state} retry={retry} />;
  if (!feed.rows.length) return <p className={styles.notice}>New trail guides will appear here as they’re published.</p>;
  return <div>{feed.rows.map(guide => <Link className={styles.guide} key={guide.slug} href={`/blog/${guide.slug}`}>
    {guide.cover_image_url && <div className={styles.guidePhoto}><FeedPhoto src={guide.cover_image_url} /></div>}
    <div><h3>{guide.title}</h3>{guide.meta_description && <p>{guide.meta_description}</p>}</div>
  </Link>)}</div>;
}
