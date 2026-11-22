"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

export default function CompareSlider({ beforeSrc, afterSrc, beforeAlt, afterAlt }) {
  const [position, setPosition] = useState(50);
  const [hint, setHint] = useState(true);
  const frameRef = useRef(null);
  const dragging = useRef(false);

  const moveTo = useCallback((clientX) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  }, []);

  function onPointerDown(event) {
    dragging.current = true;
    setHint(false);
    event.currentTarget.setPointerCapture?.(event.pointerId);
    moveTo(event.clientX);
  }

  function onPointerMove(event) {
    if (!dragging.current) return;
    moveTo(event.clientX);
  }

  function onPointerUp() {
    dragging.current = false;
  }

  return (
    <div
      ref={frameRef}
      className="relative aspect-[4/3] w-full touch-none select-none overflow-hidden bg-navy/10"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="img"
      aria-label="Before and after comparison. Drag the handle or use the slider."
    >
      <Image src={afterSrc} alt={afterAlt} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image
          src={beforeSrc}
          alt={beforeAlt}
          fill
          className="object-cover"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-navy px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-full bg-navy px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white">
        After
      </span>

      {hint ? (
        <span className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/40 bg-navy/70 px-3 py-1 text-[11px] text-white backdrop-blur-sm">
          Drag to compare
        </span>
      ) : null}

      <div
        className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white"
        style={{ left: `${position}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-navy/10 bg-white text-navy shadow-md">
          <span aria-hidden className="text-sm tracking-tighter">
            ‹ ›
          </span>
        </span>
      </div>

      <label className="sr-only">
        Compare before and after
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => {
            setHint(false);
            setPosition(Number(event.target.value));
          }}
          className="absolute inset-0 z-20 cursor-ew-resize opacity-0"
        />
      </label>
    </div>
  );
}
