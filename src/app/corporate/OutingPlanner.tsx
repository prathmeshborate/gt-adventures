"use client";

import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";
import styles from "./corporate.module.css";

const outings = [
  {
    name: "Team day out",
    pace: "One day",
    detail: "Take an easy-paced walk with a guide and leave room for conversations between colleagues who rarely work together.",
    value: "1-Day Corporate Outing",
    icon: "M3 20 11 6l4 7 3-5 7 12H3Zm5-9 3 2 3-2",
  },
  {
    name: "Outdoor leadership",
    pace: "Challenge-based",
    detail: "Put a team decision to the test outdoors. Guided group challenges give colleagues a chance to practise communication, trust and problem-solving.",
    value: "Outdoor Leadership & Team Building",
    icon: "M3 20c3-6 8 1 11-4s-5-5-2-9m3 0V2l8 2-8 3Zm-4 15h9",
  },
  {
    name: "Corporate camping",
    pace: "Overnight",
    detail: "Spend the evening around a campfire, with time for acoustic music, stargazing and the conversations that carry on after dinner.",
    value: "Overnight Corporate Camping",
    icon: "m2 21 11-17 11 17H2Zm7 0 4-7 4 7M11 2l3 4m1-4-3 4",
  },
];

export default function OutingPlanner() {
  const [experience, setExperience] = useState(outings[0].value);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const lead = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const { error } = await supabase.from("corporate_leads").insert([lead]);
      if (error) throw error;
    } catch {
      setStatus("error");
      return;
    }
    // The saved enquiry remains valid if its notification fails.
    void fetch("/api/telegram-alert", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      keepalive: true,
    }).catch(() => {});
    form.reset();
    setExperience(outings[0].value);
    setStatus("success");
  }

  return (
    <>
      <section id="experiences" className={styles.experiences} aria-labelledby="experiences-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 id="experiences-heading">Choose your outing.</h2>
            <p>Each format comes with certified guides and planning support, from the first enquiry to the day itself.</p>
          </div>
          <div className={styles.outings}>
            {outings.map((outing) => (
              <article key={outing.value} className={styles.outing}>
                <div className={styles.outingMeta}>
                  <svg viewBox="0 0 27 24" width="36" height="32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={outing.icon} /></svg>
                  <span>{outing.pace}</span>
                </div>
                <h3>{outing.name}</h3>
                <p>{outing.detail}</p>
                <a href="#quote-form" aria-label={`Plan this outing: ${outing.name}`} onClick={() => setExperience(outing.value)}>Plan this outing</a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="quote-form" className={styles.quote} aria-labelledby="quote-heading">
        <div className={styles.quoteLayout}>
          <div className={styles.contact}>
            <p className={styles.eyebrow}>Custom quote</p>
            <h2 id="quote-heading">Tell us about your team.</h2>
            <p>Share your group size, preferred dates and what you have in mind. Our outings team will get back to you within 24 hours with a proposal and pricing.</p>
            <address>
              <a href="tel:+918356088018">+91 83560 88018</a>
              <a href="mailto:contact@gtadventures.com">contact@gtadventures.com</a>
            </address>
            <div className={styles.social}>
              <strong>On Instagram</strong>
              <a href="https://www.instagram.com/ghatitrekkers_adventure/">@ghatitrekkers_adventure</a>
              <a href="https://www.instagram.com/g_t_adventure/">@g_t_adventure</a>
            </div>
          </div>
          <form onSubmit={submitQuote} className={styles.form} aria-labelledby="quote-heading">
            <label>Company name<input name="company_name" autoComplete="organization" required /></label>
            <label>Contact person<input name="contact_person" autoComplete="name" required /></label>
            <label>Phone number<input name="phone_number" type="tel" autoComplete="tel" required /></label>
            <label>Work email<input name="email" type="email" autoComplete="email" required /></label>
            <label>Estimated team size<select name="team_size">
              <option>10 - 20 people</option><option>21 - 50 people</option><option>50+ people</option>
            </select></label>
            <label>Preferred date (optional)<input name="tentative_date" placeholder="e.g. Mid-November" /></label>
            <label className={styles.full}>Type of experience<select name="experience_type" value={experience} onChange={(event) => setExperience(event.target.value)}>
              {outings.map((outing) => <option key={outing.value} value={outing.value}>{outing.name}</option>)}
              <option value="Not Sure Yet - Let's Discuss">Help me choose</option>
            </select></label>
            <label className={styles.full}>Special requirements (optional)<textarea name="special_requirements" rows={3} placeholder="Preferred location, meals, accessibility or transport needs" /></label>
            <div className={styles.full}>
              <button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending request…" : "Request a quote"}</button>
              <p role="status" className={styles.feedback}>
                {status === "success" && "Quote request received. Our team will contact you within 24 hours."}
                {status === "error" && "We couldn’t save your request. Please try again or call our outings team."}
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
