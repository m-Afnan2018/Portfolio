"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useReducedMotionFlag } from "@/hooks/useScrollStore";
import { duration, ease, reveal, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { TitlePart } from "@/data/copy";
import { ScrambleText } from "./ScrambleText";

/** A tiny CSS-3D cube that sits inline inside a heading. */
function InlineCube() {
  return (
    <span aria-hidden className="relative mx-[0.12em] inline-block h-[0.62em] w-[0.62em] align-[0.05em] [perspective:400px]">
      <span className="absolute inset-0 animate-[spin3d_8s_linear_infinite] [transform-style:preserve-3d]">
        {["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(-90deg)", "rotateX(90deg)", "rotateX(-90deg)"].map(
          (t) => (
            <span
              key={t}
              className="absolute inset-0 border border-primary/80 bg-primary/10"
              style={{ transform: `${t} translateZ(0.31em)` }}
            />
          ),
        )}
      </span>
    </span>
  );
}

function InlineTerm() {
  return (
    <span
      aria-hidden
      className="glass mx-[0.15em] inline-flex h-[0.7em] items-center gap-[0.08em] rounded-[0.12em] px-[0.14em] align-[0.04em] font-mono text-[0.32em] leading-none tracking-normal text-accent"
    >
      &gt;_<span className="caret !w-[0.45em]" />
    </span>
  );
}

const partClass = (p: TitlePart) => cn(p.outline && "t-outline", p.accent && "text-primary");

/** Splits title parts into words: a `join` part sticks to the one before it. */
function groupParts(parts: TitlePart[]): TitlePart[][] {
  const groups: TitlePart[][] = [];
  for (const p of parts) {
    if (p.join && groups.length) groups[groups.length - 1].push(p);
    else groups.push([p]);
  }
  return groups;
}

interface Props {
  id: string;
  eyebrow: string;
  parts: TitlePart[];
  className?: string;
  /** extra classes for the <h2>, e.g. a smaller size in a narrow column */
  titleClassName?: string;
  size?: "section" | "display";
}

/**
 * Section heading: a `// 0x. name` eyebrow that compiles in from glyphs, and
 * an editorial-scale title whose characters slide up out of masked lines.
 */
export function SectionHeading({ id, eyebrow, parts, className, titleClassName, size = "section" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionFlag();

  useGSAP(
    () => {
      if (reduced) return;
      const targets = ref.current!.querySelectorAll<HTMLElement>("[data-split]");
      const split = SplitText.create(targets, {
        // "words" keeps each word in one box, so a line never breaks mid-word
        type: "lines,words,chars",
        mask: "lines",
        linesClass: "split-line",
        wordsClass: "split-word",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.chars, {
            yPercent: 110,
            rotate: 4,
            duration: duration.reveal,
            ease: ease.out,
            stagger: stagger.char,
            scrollTrigger: { trigger: ref.current, start: reveal.start, once: true },
          }),
      });
      return () => split.revert();
    },
    { scope: ref, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <div ref={ref} className={cn("relative", className)}>
      <ScrambleText text={eyebrow} className="t-label mb-5 block text-primary" />
      <h2 id={id} className={cn(size === "display" ? "t-display" : "t-section", titleClassName)}>
        {groupParts(parts).map((group, g, groups) => {
          const last = group[group.length - 1];
          return (
            <span key={g} className={last.inline ? "inline-block whitespace-nowrap" : "inline"}>
              {/* joined parts share one split element, so they stay one word on one line */}
              <span data-split className={group.length === 1 ? partClass(last) : undefined}>
                {group.length === 1
                  ? last.text
                  : group.map((p, i) => (
                      <span key={i} className={partClass(p)}>
                        {p.text}
                      </span>
                    ))}
              </span>
              {last.inline === "cube" && <InlineCube />}
              {last.inline === "caret" && <span aria-hidden className="caret ml-[0.08em] !h-[0.75em] !w-[0.32em]" />}
              {last.inline === "term" && <InlineTerm />}
              {g < groups.length - 1 && " "}
            </span>
          );
        })}
      </h2>
    </div>
  );
}
