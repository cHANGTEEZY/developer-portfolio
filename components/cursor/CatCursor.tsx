"use client";

import { useEffect, useRef } from "react";

const NOSE = { x: 16, y: 17 };
const SIZE = 36;

const strokes = [
  "M9.2 12.2 L11.4 5.2 L15.2 11.2",
  "M16.8 11.2 L20.6 5.2 L22.8 12.2",
  "M8 15.2 C8 10.4 24 10.4 24 15.2 C24 20.2 8 20.2 8 15.2",
  "M4.5 15.2 H10.2",
  "M4.8 17.4 H10.2",
  "M21.8 15.2 H27.5",
  "M21.8 17.4 H27.2",
  "M10.2 19.6 C9.2 27.2 22.8 27.2 21.8 19.6",
  "M12.2 26.6 V29.4",
  "M16 27.2 V30.2",
  "M19.8 26.6 V29.4",
  "M21.6 22.2 C28.4 20.2 29.2 28.4 20.6 27.2",
].join(" ");

export function CatCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    if (!fine.matches) return;

    const root = document.documentElement;
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let promoteFrame = 0;
    let lastStamp = 0;
    let modalOpen = false;
    let targetX = -100;
    let targetY = -100;
    let x = -100;
    let y = -100;
    let shown = false;

    const promote = () => {
      try {
        if (node.matches(":popover-open")) node.hidePopover();
      } catch {
        /* already hidden */
      }
      try {
        node.showPopover();
      } catch {
        node.style.zIndex = "2147483646";
      }
    };

    node.popover = "manual";
    promote();

    const placeAt = (ease: number) => {
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      const lean =
        reduced.matches || ease === 1
          ? 0
          : Math.max(-12, Math.min(12, (targetX - x) * 0.45));
      const scale = SIZE / 32;
      node.style.transform = `translate3d(${x - NOSE.x * scale}px, ${y - NOSE.y * scale}px, 0) rotate(${lean}deg)`;
    };

    const place = (stamp: number) => {
      frame = 0;
      const dt = lastStamp ? stamp - lastStamp : 16.67;
      lastStamp = stamp;
      const ease =
        reduced.matches || modalOpen || dt > 48
          ? 1
          : 1 - 0.62 ** (dt / 16.67);
      placeAt(ease);
      if (Math.hypot(targetX - x, targetY - y) > 0.4) {
        frame = requestAnimationFrame(place);
      } else {
        lastStamp = 0;
      }
    };

    const onPopoverToggle = (event: Event) => {
      if (event.target === node) return;
      if (!(event instanceof ToggleEvent) || event.newState !== "open") return;
      modalOpen = true;
      // The dialog re-shows itself after its backdrop, which puts it back on top.
      // Promote on the next frame, after that re-show has finished.
      cancelAnimationFrame(promoteFrame);
      promoteFrame = requestAnimationFrame(() => {
        promoteFrame = requestAnimationFrame(() => {
          promoteFrame = 0;
          promote();
        });
      });
    };

    const onPopoverClose = (event: Event) => {
      if (event.target === node) return;
      if (!(event instanceof ToggleEvent) || event.newState !== "closed") return;
      modalOpen = !!document.querySelector(
        ":popover-open:not([data-cat-cursor])",
      );
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const overText = (
        event.target instanceof Element ? event.target : null
      )?.closest("input, textarea, [contenteditable='true']");
      if (overText) {
        node.style.opacity = "0";
        root.classList.remove("cat-cursor");
        return;
      }
      if (!shown) {
        shown = true;
        node.style.opacity = "1";
      }
      root.classList.add("cat-cursor");
      targetX = event.clientX;
      targetY = event.clientY;
      if (modalOpen) {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        lastStamp = 0;
        placeAt(1);
        return;
      }
      if (!frame) frame = requestAnimationFrame(place);
    };

    const hide = () => {
      shown = false;
      node.style.opacity = "0";
      root.classList.remove("cat-cursor");
    };

    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", hide);
    document.addEventListener("toggle", onPopoverToggle, true);
    document.addEventListener("toggle", onPopoverClose, true);
    fine.addEventListener("change", hide);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(promoteFrame);
      root.classList.remove("cat-cursor");
      try {
        if (node.matches(":popover-open")) node.hidePopover();
      } catch {
        /* already hidden */
      }
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", hide);
      document.removeEventListener("toggle", onPopoverToggle, true);
      document.removeEventListener("toggle", onPopoverClose, true);
      fine.removeEventListener("change", hide);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      data-cat-cursor
      className="pointer-events-none fixed top-0 left-0 z-[80] text-foreground opacity-0"
      style={{
        width: SIZE,
        height: SIZE,
        margin: 0,
        border: 0,
        padding: 0,
        inset: "auto",
        top: 0,
        left: 0,
        background: "transparent",
      }}
    >
      <svg viewBox="0 0 32 32" width={SIZE} height={SIZE} fill="none">
        <g
          stroke="var(--background)"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={strokes} />
        </g>
        <g
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={strokes} />
          <circle
            cx="13"
            cy="14.6"
            r="0.85"
            fill="currentColor"
            stroke="none"
          />
          <circle
            cx="19"
            cy="14.6"
            r="0.85"
            fill="currentColor"
            stroke="none"
          />
          <path
            d="M16 16.2 L17.15 17.55 L14.85 17.55 Z"
            fill="currentColor"
            stroke="none"
          />
        </g>
      </svg>
    </div>
  );
}
