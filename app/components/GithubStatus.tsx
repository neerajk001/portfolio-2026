'use client';

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

export default function GitHubStatus() {
  const [lastCommitTime, setLastCommitTime] = useState<Date | null>(null);

  useEffect(() => {
    async function fetchGitHubActivity() {
      try {
        const res = await fetch(
          "https://api.github.com/users/neerajk001/events/public"
        );

        if (!res.ok) throw new Error("GitHub error");

        const events: any[] = await res.json();

        let latestCommitDate: Date | null = null;

        for (const event of events) {
          if (event.type === "PushEvent") {
            const eventDate = new Date(event.created_at);

            // latest commit across all repos
            if (!latestCommitDate || eventDate > latestCommitDate) {
              latestCommitDate = eventDate;
            }
          }
        }

        setLastCommitTime(latestCommitDate);
      } catch (err) {
        console.error(err);
      }
    }

    fetchGitHubActivity();
  }, []);

  // SAFETY CHECK (important)
  if (!lastCommitTime) return null;

  const hoursAgo =
    (Date.now() - lastCommitTime.getTime()) / 36e5;

  const isRecent = hoursAgo < 24;

  const timeLabel =
    hoursAgo < 1
      ? "Just now"
      : hoursAgo < 24
      ? `${Math.floor(hoursAgo)} hours ago`
      : lastCommitTime.toLocaleDateString();

  return (
    <div>
      {/* SECTION TITLE */}
      <div className="text-xs tracking-widest text-gray-500 mb-3">
        SYSTEM SIGNALS
      </div>

      {/* GITHUB BLOCK */}
      <div className="ui-card ui-card-pad">
        <div className="text-xs tracking-widest mb-2 flex items-center justify-between">
          <span>GITHUB</span>
          <FontAwesomeIcon icon={faGithub} className="w-4 h-4" />
        </div>

        <div className="flex items-center gap-2 text-sm font-medium">
          <span
            className={`w-2 h-2 rounded-full ${
              isRecent ? "bg-black animate-pulse" : "bg-gray-400"
            }`}
          />
          <span>Last commit</span>
        </div>

        <div className="text-xs text-gray-500 mt-1" suppressHydrationWarning>
          {timeLabel}
        </div>
      </div>
    </div>
  );
}
