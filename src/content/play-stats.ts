/**
 * Google Play download buckets, read from each app's public listing on 2026-12-09.
 * Play only publishes ranges ("10M+"), so reviews and rating break ties between apps
 * in the same range. Apps whose listing could not be found are left out on purpose:
 * they sort last (see rankByPlayStats) until the owner confirms their status.
 */
export type PlayStats = { installs: string; reviews?: number; rating?: number };

export const playStats: Record<string, PlayStats> = {
  "mza-speaker-cleaner": { installs: "1K+" },
  "doc-converter": { installs: "10K+" },
  "arabic-keyboard": { installs: "1K+" },
  "picsgen-ai-art-photo-editor": { installs: "1M+", reviews: 1110, rating: 5.0 },
  "beauty-cam-ai-generation": { installs: "1M+", reviews: 1140, rating: 4.4 },
  "ai-voice-changer": { installs: "5M+", rating: 3.9 },
  "wallbox-live-wallpapers": { installs: "10K+", rating: 5.0 },
  "translate-all": { installs: "10K+", rating: 5.0 },
  "aspireai-art-video-generator": { installs: "1K+", rating: 5.0 },
  "goqr-code-scanner": { installs: "100K+", reviews: 982, rating: 4.1 },
  "all-video-player": { installs: "10M+", reviews: 54000, rating: 4.3 },
  "snaptune-ai-photo-editor": { installs: "10M+", reviews: 43600, rating: 3.9 },
  "fire-text-photo-frame": { installs: "10M+", reviews: 63600, rating: 4.3 },
  "pdf-scanner-reader": { installs: "1M+", reviews: 8150, rating: 4.6 },
  "bp-tracker-heart-rate": { installs: "50K+", reviews: 148, rating: 4.3 },
  "caller-number-locator": { installs: "5M+", reviews: 97100, rating: 4.4 },
  "language-translate-app": { installs: "1M+", reviews: 1070, rating: 4.6 },
  "bubble-level": { installs: "1M+", reviews: 14400, rating: 4.0 },
  "speaker-cleaner": { installs: "5M+", reviews: 4020, rating: 4.1 },
  "screen-mirroring-tv": { installs: "500K+", reviews: 2450, rating: 4.2 },
  "family-locator": { installs: "500K+", reviews: 243, rating: 3.3 },
  "prank-call": { installs: "100K+", rating: 4.6 },
  "universal-tv-remote": { installs: "100K+", rating: 4.3 },
  "flight-tracker": { installs: "10K+", rating: 4.6 },
  "voice-changer-ai-effects": { installs: "100K+", reviews: 291, rating: 4.0 },
  "phone-cleaner-ai-junk-cleaner": { installs: "100K+", rating: 4.0 },
  "screen-mirror-tv-media-cast": { installs: "10K+", rating: 4.0 },
  "live-wallpaper-4k-wallart": { installs: "50K+", rating: 4.0 },
  "funny-prank-sounds-prank-call": { installs: "100K+", rating: 4.0 },
};

function installsValue(installs: string) {
  const match = installs.match(/^([0-9.]+)([KMB]?)\+?$/);
  if (!match) return 0;
  const unit = { "": 1, K: 1e3, M: 1e6, B: 1e9 }[match[2] as "" | "K" | "M" | "B"];
  return parseFloat(match[1]) * unit;
}

/** Most downloaded first; reviews then rating break ties; unknown apps go last, in their original order. */
export function rankByPlayStats<T extends { slug: string }>(items: T[]): T[] {
  const score = (slug: string) => {
    const s = playStats[slug];
    return s ? [installsValue(s.installs), s.reviews ?? 0, s.rating ?? 0] : null;
  };
  return items
    .map((item, index) => ({ item, index, score: score(item.slug) }))
    .sort((a, b) => {
      if (!a.score && !b.score) return a.index - b.index;
      if (!a.score) return 1;
      if (!b.score) return -1;
      for (let i = 0; i < 3; i++) if (a.score[i] !== b.score[i]) return b.score[i] - a.score[i];
      return a.index - b.index;
    })
    .map((entry) => entry.item);
}
