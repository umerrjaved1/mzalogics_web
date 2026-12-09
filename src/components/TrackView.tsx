"use client";

import { useEffect } from "react";
import { track, type AnalyticsEvent } from "@/lib/analytics";

/** Fires one analytics event when the page mounts. Renders nothing. */
export function TrackView({ event, label }: { event: AnalyticsEvent; label?: string }) {
  useEffect(() => {
    track(event, label ? { item: label } : {});
  }, [event, label]);
  return null;
}
