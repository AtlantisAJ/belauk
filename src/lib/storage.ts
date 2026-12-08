"use client";

const WATCH_KEY = "belauk-watchlist";
const BIDS_KEY = "belauk-bids";

export type StoredBidState = {
  currentBid: number;
  bidsCount: number;
  myMaxBid?: number;
  history: { amount: number; bidder: string; at: string }[];
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event("belauk-storage"));
}

export function getWatchlist(): string[] {
  return readJson<string[]>(WATCH_KEY, []);
}

export function isWatched(slug: string): boolean {
  return getWatchlist().includes(slug);
}

export function toggleWatch(slug: string): string[] {
  const current = getWatchlist();
  const next = current.includes(slug)
    ? current.filter((item) => item !== slug)
    : [...current, slug];
  writeJson(WATCH_KEY, next);
  return next;
}

export function getBidState(slug: string): StoredBidState | null {
  const all = readJson<Record<string, StoredBidState>>(BIDS_KEY, {});
  return all[slug] ?? null;
}

export function saveBidState(slug: string, state: StoredBidState) {
  const all = readJson<Record<string, StoredBidState>>(BIDS_KEY, {});
  all[slug] = state;
  writeJson(BIDS_KEY, all);
}
