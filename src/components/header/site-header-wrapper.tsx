"use client";
import { useEffect, useState } from "react";
export function SiteHeaderWrapper(props: React.ComponentProps<"header">) {
  const [affix, setAffix] = useState(false);
  useEffect(() => {
    const update = () => setAffix(window.scrollY >= 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <header data-affix={affix} {...props} />;
}
