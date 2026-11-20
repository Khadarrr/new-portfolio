"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { useMuseumStore } from "../stores/useMuseumStore";

export function ArtworkModal() {
  const project = useMuseumStore((s) => s.selected);
  const setSelected = useMuseumStore((s) => s.setSelected);
  const setPaused = useMuseumStore((s) => s.setPaused);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setSelected(null);
    setPaused(true);
  }, [setPaused, setSelected]);

  useEffect(() => {
    if (!project) return;

    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, [close, project, setPaused, setSelected]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0c0c0a]/96 p-3 sm:p-6 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]"
      onClick={close}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        aria-describedby="project-description"
        className="relative max-h-[calc(100vh-24px)] overflow-y-auto max-w-6xl w-full border border-[#f5f1e8]/10 bg-[#f5f1e8] p-4 sm:p-6 md:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.42)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={close}
          className="absolute top-5 right-5 z-20 border border-[#171713]/15 text-[#1a1a1a]/60 hover:border-[#171713]/35 hover:text-[#171713] text-sm w-11 h-11 flex items-center justify-center bg-[#f5f1e8] transition"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.75fr)] gap-5 md:gap-8 items-stretch">
          <div className="relative bg-[#11110f] p-3 sm:p-5 md:p-6 min-h-[260px] md:min-h-[520px] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_50%_45%,#575044_0%,#171713_58%,#090909_100%)]" />
            <div className="relative w-full border border-[#f5f1e8]/10 bg-[#090909] p-2 sm:p-3 shadow-[0_18px_45px_rgba(0,0,0,0.48)]">
              <Image
                src={project.image}
                alt={project.title}
                width={1600}
                height={760}
                quality={100}
                sizes="(max-width: 768px) 88vw, 58vw"
                priority
                className="w-full h-auto max-h-[64vh] object-contain block"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center px-1 py-5 sm:px-3 md:px-2 md:py-8 pr-12 md:pr-2">
            <p className="text-[9px] tracking-[0.35em] uppercase text-[#1a1a1a]/45 mb-4">
              Selected work / {project.year}
            </p>

            <h2
              id="project-title"
              className="text-4xl lg:text-6xl leading-[0.95] font-serif font-light text-[#0f0f0f] mb-6 tracking-[-0.045em]"
            >
              {project.title}
            </h2>

            <div className="w-12 h-px bg-[#8a6b3a]/70 mb-6" />

            <p
              id="project-description"
              className="text-[#1a1a1a]/75 text-sm leading-7 mb-7 font-light"
            >
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="border border-[#171713]/15 px-2.5 py-1.5 text-[8px] tracking-[0.16em] uppercase text-[#1a1a1a]/60"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[#171713] text-[#f5f1e8] text-[10px] tracking-[0.23em] uppercase hover:bg-[#3a372f] transition"
              >
                Open →
              </a>
              <button
                type="button"
                onClick={close}
                className="px-5 py-3.5 text-[10px] tracking-[0.23em] uppercase text-[#1a1a1a]/50 hover:text-[#1a1a1a] transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}