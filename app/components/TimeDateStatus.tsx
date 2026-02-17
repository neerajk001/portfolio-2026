'use client';

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-solid-svg-icons";

export default function TimeDateStatus() {
  const [time, setTime] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Set initial time after mount to avoid hydration mismatch
    setMounted(true);
    setTime(new Date());

    // Update time every second
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Format time as HH:MM:SS
  const timeString = time ? time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }) : '--:--:--';

  return (
    <div className="ui-card ui-card-pad">
      <div className="text-xs tracking-widest mb-3 flex items-center gap-2.5">
        <FontAwesomeIcon 
          icon={faClock} 
          className="w-5 h-5" 
        />
        <span className="font-bold">TIME</span>
      </div>

      <div className="text-2xl font-bold font-mono" suppressHydrationWarning>
        {mounted ? timeString : '--:--:--'}
      </div>
    </div>
  );
}
