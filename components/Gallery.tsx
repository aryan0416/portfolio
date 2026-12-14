"use client";

import Image from "next/image";
import { useRef } from "react";
import { gallery, isTodo } from "@/content";

/**
 * Floating "Gallery" button that opens event photos in a modal.
 * Uses the native <dialog>: Escape closes it, focus stays inside while it is
 * open, and the page behind is blurred and made inert. data-lenis-prevent lets
 * the modal scroll natively instead of through the smooth-scroll library.
 */
export function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const photoCount = gallery.reduce((n, e) => n + e.photos.length, 0);
  if (photoCount === 0) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
        className="group fixed bottom-5 right-5 z-50 flex items-center gap-4 rounded-2xl border border-ink/15 bg-paper/75 py-3 pr-6 pl-3 font-mono text-sm font-medium tracking-wider uppercase shadow-[0_10px_36px_rgb(0_0_0/0.16)] backdrop-blur-xl transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_16px_44px_rgb(0_0_0/0.2)] sm:bottom-8 sm:right-8"
      >
        {/* Tiny stacked-frames mark */}
        <span aria-hidden="true" className="relative h-10 w-12">
          <span className="absolute inset-0 translate-x-1 -translate-y-1 rounded-md border border-ink/30 bg-paper transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5" />
          <span className="absolute inset-0 rounded-md border border-ink/50 bg-accent/15" />
        </span>
        <span className="flex flex-col items-start leading-tight">
          Gallery
          <span className="text-[0.65rem] font-normal tracking-normal text-muted normal-case">
            Events and moments
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        data-lenis-prevent=""
        aria-labelledby="gallery-title"
        onClick={(e) => {
          // A click on the backdrop lands on the dialog itself: close.
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="gallery-dialog m-auto max-h-[88vh] w-[min(64rem,92vw)] overflow-y-auto overscroll-contain rounded-2xl border border-ink/10 bg-paper/85 p-0 text-ink shadow-[0_30px_80px_rgb(0_0_0/0.25)] backdrop-blur-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-rule bg-paper/80 px-6 py-4 backdrop-blur-xl sm:px-8">
          <h2 id="gallery-title" className="font-serif text-2xl">
            Gallery
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-md border border-rule px-3 py-1.5 font-mono text-xs uppercase transition-colors hover:border-accent hover:text-accent"
            autoFocus
          >
            Close
          </button>
        </div>

        <div className="space-y-12 px-6 py-8 sm:px-8">
          {gallery.map((event) => (
            <section key={event.event} aria-label={event.event}>
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="font-serif text-xl">{event.event}</h3>
                {!isTodo(event.date) && <p className="label">{event.date}</p>}
              </div>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {event.photos.map((photo, i) => (
                  <li key={`${photo.src}-${i}`}>
                    <figure>
                      {isTodo(photo.src) ? (
                        <div
                          aria-hidden="true"
                          className="flex aspect-[4/3] items-center justify-center rounded-lg border border-dashed border-ink/25 bg-ink/[0.04] font-mono text-[0.7rem] text-muted"
                        >
                          Photo to come
                        </div>
                      ) : (
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          width={800}
                          height={600}
                          className="aspect-[4/3] w-full rounded-lg object-cover transition-transform duration-500 hover:scale-[1.03]"
                        />
                      )}
                      {photo.caption && !isTodo(photo.caption) && (
                        <figcaption className="mt-2 text-sm text-muted">
                          {photo.caption}
                        </figcaption>
                      )}
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </dialog>
    </>
  );
}
