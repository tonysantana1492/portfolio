"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

import dynamic from "next/dynamic";

import type { PublicActivity } from "@/content/activity-data";

const Calendar = dynamic(() => import("./calendar"));
const ActivityContext = createContext<PublicActivity | null>(null);

/** Fetch optional live metrics only when someone approaches the existing open-source section. */
export function ActivityViewport({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [activity, setActivity] = useState<PublicActivity | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let requested = false;
    const load = async () => {
      if (requested) return;
      requested = true;
      try {
        const response = await fetch("/api/activity", { signal: controller.signal });
        if (response.ok) setActivity(await response.json());
      } catch {
        // Public source links are always available when optional live data fails.
      }
    };
    if (typeof IntersectionObserver === "undefined") {
      void load();
      return () => controller.abort();
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          void load();
        }
      },
      { rootMargin: "700px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);

  return (
    <ActivityContext.Provider value={activity}>
      <div ref={ref}>{children}</div>
    </ActivityContext.Provider>
  );
}

export function PackageActivity({ name }: { name: string }) {
  const metrics = useContext(ActivityContext)?.packages[name];
  return (
    <p className="mt-1 min-h-5 font-mono text-muted-foreground text-xs leading-5">
      {metrics?.join(" · ")}
    </p>
  );
}

export function DeferredCalendar() {
  const data = useContext(ActivityContext)?.contributions;
  return (
    <div className="min-h-40">
      {data?.length ? (
        <Calendar contributions={data} />
      ) : (
        <a className="block p-3 underline" href="https://github.com/tonysantana1492">
          View activity on GitHub ↗
        </a>
      )}
    </div>
  );
}
