"use client";

import { useSyncExternalStore } from "react";

/**
 * Single source of truth for the hero notch.
 *
 * The hero's white notch is cut out of the main image with an SVG clip path,
 * and the editorial text block is sized to exactly the same box. If those two
 * values ever drift the copy and the image overlap or leave a dead gap, so
 * both `BakysonHero` and `HeroMainPlaceholder` read this hook.
 *
 * The notch narrows as the viewport grows because the copy has a fixed
 * natural width: at 1024–1151px the headline and CTA row need the full
 * 50.5% column, while at 1280px+ there is room to pull the image in and
 * remove the empty white quadrant beside the headline.
 */

const DESKTOP_QUERY = "(min-width: 1024px)";
const MID_QUERY = "(min-width: 1152px)";
const WIDE_QUERY = "(min-width: 1280px)";

const makeSubscribe = (query: string) => (callback: () => void) => {
  const list = window.matchMedia(query);
  list.addEventListener("change", callback);
  return () => list.removeEventListener("change", callback);
};

const makeSnapshot = (query: string) => () =>
  window.matchMedia(query).matches;

const subscribeDesktop = makeSubscribe(DESKTOP_QUERY);
const subscribeMid = makeSubscribe(MID_QUERY);
const subscribeWide = makeSubscribe(WIDE_QUERY);

const getDesktop = makeSnapshot(DESKTOP_QUERY);
const getMid = makeSnapshot(MID_QUERY);
const getWide = makeSnapshot(WIDE_QUERY);

const getFalse = () => false;

export type NotchGeometry = {
  /** Notch width as a fraction of the stage width. */
  width: number;
  /** Notch height as a fraction of the stage height. */
  height: number;
  /** True once the desktop (absolute) layout is active. */
  desktop: boolean;
};

export function useNotchGeometry(): NotchGeometry {
  const desktop = useSyncExternalStore(subscribeDesktop, getDesktop, getFalse);
  const mid = useSyncExternalStore(subscribeMid, getMid, getFalse);
  const wide = useSyncExternalStore(subscribeWide, getWide, getFalse);

  if (wide) return { width: 0.39, height: 0.48, desktop };
  if (mid) return { width: 0.43, height: 0.47, desktop };
  return { width: 0.505, height: 0.455, desktop };
}
