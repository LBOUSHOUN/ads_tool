"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { monetizablePaths } from "@/lib/monetizable-routes";

export function AdSenseLoader({ client }: { client: string }) {
  const pathname = usePathname();

  if (!monetizablePaths.has(pathname)) return null;

  return (
    <Script
      id="google-adsense"
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
