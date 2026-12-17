"use client";

import { startTransition, useEffect, useState } from "react";
import { InlineScript } from "@/components/inline-script";

const CLOCK_ID = "ist-clock";
const PLACEHOLDER = "--:--:-- IST";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

// Same formatting as above, inlined so the real time is painted before
// React loads. React then accepts that DOM text (suppressHydrationWarning).
const paintNow = `(function(){try{var e=document.getElementById("${CLOCK_ID}");if(e)e.textContent=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).format(new Date())+" IST"}catch(_){}})()`;

export function IstClock({ className }: { className?: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => startTransition(() => setNow(Date.now()));
    tick();

    // Align ticks to the start of each second so the clock never skips.
    let interval: ReturnType<typeof setInterval> | undefined;
    const timeout = setTimeout(() => {
      tick();
      interval = setInterval(tick, 1000);
    }, 1000 - (Date.now() % 1000));

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      <time id={CLOCK_ID} className={className} suppressHydrationWarning>
        {now === null ? PLACEHOLDER : `${formatter.format(now)} IST`}
      </time>
      <InlineScript html={paintNow} />
    </>
  );
}
