"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { useNotchGeometry } from "./use-notch-geometry";

interface HeroMainPlaceholderProps {
  imageSrc: string;
  imageAlt: string;
  cornerRadius?: number;
}

/**
 * The hero's main media layer.
 *
 * Desktop: a 7-vertex irregular polygon with true circular-arc fillets.
 * Vertices (W = stage width, H = stage height):
 *   V1 (0.44W, 0)        V2 (W, 0)
 *   V3 (W, 0.545H)       V4 (0.68W, H)
 *   V5 (0, H)            V6 (0, 0.40H)
 *   V7 (0.44W, 0.40H)    <- concave reflex corner (notch moved up-left)
 *
 * On xl the notch is tightened further (0.34W, 0.42H) so the image wraps
 * the copy and occupies the right-side dead space, while keeping clear of
 * the editorial text block.
 *
 * Mobile: a plain rounded card. The clip is applied by the
 * `.hero-main-clip` utility only at >= 1024px.
 */
export default function HeroMainPlaceholder({
  imageSrc,
  imageAlt,
  cornerRadius = 34,
}: HeroMainPlaceholderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ width: 1200, height: 680 });
  const { width: notchRatio, height: notchHeightRatio } = useNotchGeometry();

  const measure = () => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      setDims({ width: rect.width, height: rect.height });
    }
  };

  // Measure synchronously before first paint so the SVG clip path
  // (userSpaceOnUse, absolute pixels) is correct on the initial render
  // and doesn't snap after ResizeObserver fires, which caused a layout shift.
  useLayoutEffect(() => {
    measure();
    const el = containerRef.current;
    if (!el) return undefined;

    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        setDims({ width: rect.width, height: rect.height });
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const buildExactSvgPath = (W: number, H: number, R: number) => {
    const xNotch = W * notchRatio;
    const yNotch = H * notchHeightRatio;
    const yDiagStart = H * 0.545;
    const xDiagEnd = W * 0.68;

    // Diagonal vector V3(W, yDiagStart) -> V4(xDiagEnd, H)
    const dx = xDiagEnd - W; // negative
    const dy = H - yDiagStart; // positive
    const diagLength = Math.hypot(dx, dy);

    const ux = dx / diagLength;
    const uy = dy / diagLength;

    const alpha = Math.atan2(dy, Math.abs(dx));

    // Tangent trim distances for the two oblique corners.
    const phi3 = Math.PI / 2 + alpha;
    const d3 = R / Math.tan(phi3 / 2);

    const phi4 = Math.PI - alpha;
    const d4 = R / Math.tan(phi4 / 2);

    // Tangent points around V3 (W, yDiagStart)
    const v3InX = W;
    const v3InY = yDiagStart - d3;
    const v3OutX = W + ux * d3;
    const v3OutY = yDiagStart + uy * d3;

    // Tangent points around V4 (xDiagEnd, H)
    const v4InX = xDiagEnd - ux * d4;
    const v4InY = H - uy * d4;
    const v4OutX = xDiagEnd - d4;
    const v4OutY = H;

    return [
      `M ${xNotch + R},0`,
      `L ${W - R},0`,
      `A ${R},${R} 0 0 1 ${W},${R}`,
      `L ${v3InX},${v3InY}`,
      `A ${R},${R} 0 0 1 ${v3OutX},${v3OutY}`,
      `L ${v4InX},${v4InY}`,
      `A ${R},${R} 0 0 1 ${v4OutX},${v4OutY}`,
      `L ${R},${H}`,
      `A ${R},${R} 0 0 1 0,${H - R}`,
      `L 0,${yNotch + R}`,
      `A ${R},${R} 0 0 1 ${R},${yNotch}`,
      `L ${xNotch - R},${yNotch}`,
      `A ${R},${R} 0 0 0 ${xNotch},${yNotch - R}`,
      `L ${xNotch},${R}`,
      `A ${R},${R} 0 0 1 ${xNotch + R},0`,
      "Z",
    ].join(" ");
  };

  return (
    <div ref={containerRef} className="relative h-full w-full">
      {/* ClipPath definition. Kept at 1x1 (not 0x0) so browsers register it. */}
      <svg
        width="1"
        height="1"
        focusable="false"
        style={{ position: "absolute", top: 0, left: 0, overflow: "hidden" }}
      >
        <defs>
          <clipPath id="middle-hero-exact-clip" clipPathUnits="userSpaceOnUse">
            <path d={buildExactSvgPath(dims.width, dims.height, cornerRadius)} />
          </clipPath>

          {/*
            True duotone: collapse to luminance, then map it from near-black
            to Vivid Red (#f3694f). Unlike a colour overlay this preserves the
            full tonal range, so placeholder photos read as brand imagery.
          */}
          <filter id="hero-duotone-filter" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.2126 0.7152 0.0722 0 0
                      0.2126 0.7152 0.0722 0 0
                      0.2126 0.7152 0.0722 0 0
                      0 0 0 1 0"
            />
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.03 0.20 0.90" />
              <feFuncG type="table" tableValues="0.03 0.065 0.36" />
              <feFuncB type="table" tableValues="0.03 0.05 0.26" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <div className="hero-main-clip relative h-full w-full overflow-hidden rounded-[24px] bg-[#e7e9e8] lg:rounded-none">
        <Image
          key={imageSrc}
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 60vw"
          className="hero-duotone animate-[heroFade_700ms_ease-out] object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
      </div>
    </div>
  );
}
