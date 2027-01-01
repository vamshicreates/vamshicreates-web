"use client";

import { useState } from "react";
import { FileText, Folder, Globe, Image as ImageIcon, Plug } from "lucide-react";
import styles from "./workshop.module.css";

const jobs = [
  {
    id: "design",
    label: "Design",
    ask: "Sankranti offer poster kavali. 20% off on all sarees. Use the photos and logo in my Shop folder.",
    uses: { icon: Folder, text: "Opens your Shop folder" },
    result: { icon: ImageIcon, name: "Sankranti offer poster", note: "Ready to post, sized for Instagram and WhatsApp" },
  },
  {
    id: "edit",
    label: "Edit",
    ask: "Fix this brochure. Prices are old, take the new ones from the price list. Don't change the design.",
    uses: { icon: Folder, text: "Reads the brochure and the price list" },
    result: { icon: FileText, name: "Brochure with new prices", note: "Comes with a list of every line it changed" },
  },
  {
    id: "blog",
    label: "Blog",
    ask: "Write a blog on how to choose a modular kitchen. Simple English. Use our last three customer questions.",
    uses: { icon: Plug, text: "Finds the questions in your Gmail" },
    result: { icon: FileText, name: "Blog draft", note: "You check the facts, then publish" },
  },
  {
    id: "website",
    label: "Website",
    ask: "Make a one-page website for my clinic with timings, services, a map and a WhatsApp button.",
    uses: { icon: Folder, text: "Uses the details in your Clinic folder" },
    result: { icon: Globe, name: "Clinic website", note: "Opens in your browser, ready for your changes" },
  },
] as const;

export function JobDemo() {
  const [active, setActive] = useState(0);

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + jobs.length) % jobs.length;
    setActive(next);
    document.getElementById(`job-tab-${jobs[next].id}`)?.focus();
  }

  return (
    <div className={styles.demo}>
      <div className={styles.demoTabs} role="tablist" aria-label="Example jobs" onKeyDown={onKeyDown}>
        {jobs.map((job, index) => (
          <button
            key={job.id}
            id={`job-tab-${job.id}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls={`job-panel-${job.id}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            {job.label}
          </button>
        ))}
      </div>

      <div className={styles.demoStage}>
        {jobs.map((job, index) => {
          const UsesIcon = job.uses.icon;
          const ResultIcon = job.result.icon;
          return (
            <div
              key={job.id}
              id={`job-panel-${job.id}`}
              role="tabpanel"
              aria-labelledby={`job-tab-${job.id}`}
              className={styles.demoPanel}
              data-active={index === active}
              aria-hidden={index !== active}
            >
              <p className={styles.demoWho}>You type</p>
              <p className={styles.demoAsk}>{job.ask}</p>
              <p className={styles.demoUses}>
                <UsesIcon size={16} aria-hidden="true" /> {job.uses.text}
              </p>
              <p className={styles.demoWho}>You get</p>
              <div className={styles.demoResult}>
                <ResultIcon size={24} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <strong>{job.result.name}</strong>
                  <span>{job.result.note}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <p className={styles.demoNote}>Examples of the kind of jobs we practise.</p>
    </div>
  );
}
