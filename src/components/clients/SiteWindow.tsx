"use client";

/**
 * SiteWindow — the seam between the dark hero and the white page, drawn as the
 * top of a browser window: the tab and address bar sit on the dark, and the
 * rest of the page reads as the site that's open in it.
 *
 * The address bar is real. Type a business name and it becomes a web address;
 * the tab takes its name and initial. Submitting carries the name into the
 * enquiry form ("cl:brand") and scrolls there.
 *
 * Deliberately cheap: nothing runs per frame. On first view the example name
 * types itself once and the loading line fills once, then it's still.
 */
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";

const EXAMPLE = "your-business";
const MAX = 28;

/** what the visitor typed → what can sit in an address (any script is fine) */
const toHost = (v: string) =>
  v
    .toLowerCase()
    .replace(/^(https?:\/\/)?(www\.)?/, "")
    .replace(/[\s_]/g, "-")
    .replace(/[^\p{L}\p{M}\p{N}.-]/gu, "")
    .replace(/^[-.]+/, "")
    .slice(0, MAX);

/** "sharma-bakery.in" → "Sharma Bakery" */
const toName = (host: string) =>
  host
    .split(".")[0]
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

export function SiteWindow() {
  const root = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const jump = useRef<HTMLAnchorElement>(null);
  const [host, setHost] = useState("");
  const [typed, setTyped] = useState(EXAMPLE.length); // letters of the example on show
  const [loaded, setLoaded] = useState(false);

  // first view: the example types itself and the page "loads", once
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setLoaded(true);
        if (reduced) return;
        let n = 0;
        setTyped(0);
        timer = setInterval(() => {
          setTyped(++n);
          if (n >= EXAMPLE.length) clearInterval(timer);
        }, 75);
      },
      { threshold: 0.6 },
    );
    io.observe(root.current!);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, []);

  const onType = (el: HTMLInputElement, composing: boolean) => {
    if (!composing) {
      const clean = toHost(el.value);
      if (clean !== el.value) {
        // keep the caret where it was when letters are swapped or dropped
        const at = toHost(el.value.slice(0, el.selectionStart ?? undefined)).length;
        el.value = clean;
        el.setSelectionRange(at, at);
      }
    }
    setHost(el.value);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const name = toName(host);
    if (!name) {
      input.current?.focus();
      return;
    }
    window.dispatchEvent(new CustomEvent("cl:brand", { detail: name }));
    input.current?.blur();
    jump.current?.click(); // ClientMotion smooth-scrolls in-page links
  };

  const shown = host || EXAMPLE.slice(0, typed);
  const suffix = host.includes(".") ? "" : ".com";
  const name = toName(host) || "Your Business";
  // sized for the finished example, so the type doesn't resize while it plays
  const chars = Math.max((host || EXAMPLE).length + suffix.length, 14);

  return (
    <form ref={root} onSubmit={submit} className="cl-window" data-loaded={loaded}>
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="cl-window-tab" aria-hidden>
          <span className="cl-window-icon cl-display">{Array.from(name)[0]}</span>
          <span className="truncate">{name}</span>
        </div>
      </div>

      <div className="cl-window-bar">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-stretch">
            <label className="cl-window-address" style={{ "--chars": chars } as CSSProperties}>
              <span className="sr-only">Your business name</span>
              <span className="cl-window-fit">
                <span className="cl-display cl-window-url" data-empty={!host}>
                  <span className="cl-window-field">
                    <span aria-hidden className="cl-window-mirror">
                      {shown}
                    </span>
                    <input
                      ref={input}
                      value={host}
                      onChange={(e) =>
                        onType(e.target, (e.nativeEvent as InputEvent).isComposing ?? false)
                      }
                      onCompositionEnd={(e) => onType(e.currentTarget, false)}
                      maxLength={MAX}
                      autoComplete="organization"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      enterKeyHint="go"
                      aria-describedby="cl-window-help"
                    />
                  </span>
                  <span aria-hidden className="cl-window-suffix">
                    {suffix}
                  </span>
                </span>
              </span>
            </label>
            <button type="submit" className="cl-btn cl-btn-primary cl-window-go">
              Get a quote for it
            </button>
            <a ref={jump} href="#inquiry" hidden tabIndex={-1} aria-hidden>
              Enquiry form
            </a>
          </div>
          <p id="cl-window-help" className="mt-4 text-[15px] text-[var(--cl-muted)]">
            Type your business name and your quote starts with it.
          </p>
        </div>
        <span aria-hidden className="cl-window-load" />
      </div>
    </form>
  );
}
