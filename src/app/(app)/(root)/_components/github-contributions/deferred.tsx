"use client";
import { useEffect, useRef, useState } from "react";

import dynamic from "next/dynamic";

import type { Activity } from "@/components/shared/contribution-graph";

const Calendar = dynamic(() => import("./calendar"));
export function DeferredCalendar({ data }: { data: Activity[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "700px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="min-h-40">
      {ready ? (
        <Calendar contributions={data} />
      ) : (
        <a className="block p-3 underline" href="https://github.com/tonysantana1492">
          View activity on GitHub ↗
        </a>
      )}
    </div>
  );
}
