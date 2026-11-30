"use client";

import { useMemo, useState, useRef } from "react";
import Image from "next/image";
import { BOOKS, CATEGORIES, type Book } from "@/lib/books";
import { gsap, useGSAP } from "@/lib/gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function BookCard({ book }: { book: Book }) {


  const root =  useRef<HTMLDivElement>(null)


  useGSAP(() => {


    gsap.fromTo("#card", {y:500, ease: "none", rotationY: 0, rotateX: 0, rotateZ: 0} , { rotateZ: 360,rotateX: 360,rotateY: 360, y: 0, 
      duration: 4, 
      ease: "none",
      ScrollTrigger: {
        trigger: "#main",
        start: "top 85%",
        toggleActions: "play none none reverse",
        scrub: true,
      
  
      }
    
    }, 
      
      )


  }, {scope: root})

  return (

    <div id="main" ref={root}>

      <article id="card" className="flex flex-col overflow-hidden rounded-xl border border-black border-3 bg-white shadow-sm transition-shadow hover:shadow-lg hover:scale-105">
        <div className="h-1.5 w-full" style={{ backgroundColor: book.accent }} />
        <div className="relative aspect-[3/2] w-full overflow-hidden bg-neutral-100">
          <Image
            src={book.cover}
            alt={`Cover of ${book.title}`}
            width={1920}
            height={1280}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-2">
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white uppercase"
              style={{ backgroundColor: book.accent }}
            >
              Book {book.number}
            </span>
            <span className="rounded-full border border-neutral-300 px-2.5 py-0.5 text-[11px] font-medium text-neutral-600">
              {book.category}
            </span>
          </div>
          <h3 className="mt-3 text-lg leading-snug font-bold text-black">
            {book.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-neutral-600">
            {book.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {book.topics.map((topic) => (
              <span
                key={topic}
                className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-700"
              >
                {topic}
              </span>
            ))}
          </div>
          <dl className="mt-4 flex items-center gap-4 border-t border-neutral-100 pt-4 text-xs text-neutral-600">
            <div>
              <dt className="sr-only">Pages</dt>
              <dd>
                <span className="font-bold text-black">{book.pages}</span> pages
              </dd>
            </div>
            <div>
              <dt className="sr-only">Chapters</dt>
              <dd>
                <span className="font-bold text-black">{book.chapters}</span>{" "}
                chapters
              </dd>
            </div>
            <div>
              <dt className="sr-only">Level</dt>
              <dd>{book.level}</dd>
            </div>
            <div className="ml-auto">
              <dt className="sr-only">File size</dt>
              <dd>PDF · {book.sizeMb}</dd>
            </div>
          </dl>
          <a
            href={book.pdf}
            download
            className="mt-4 flex h-11 items-center justify-center rounded-lg bg-black text-sm font-semibold text-white transition-opacity hover:opacity-85 hover:bg-amber-500 hover:scale-105"
          >
            Download PDF
          </a>
        </div>
      </article>
    </div>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOOKS.filter((book) => {
      if (category !== "All" && book.category !== category) return false;
      if (!q) return true;
      const haystack = [
        book.title,
        book.description,
        book.level,
        book.category,
        ...book.topics,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category]);

  return (
    <div className="bg-gray-400">
      {/* Hero */}
      <section className="border-b border-black">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col items-center justify-center text-center ">


            <h1 className=" mt-4 max-w-3xl text-4xl leading-tight font-bold tracking-tight text-black sm:text-6xl">
              Learn to build. Ship real apps.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-black">
              Fifteen textbooks, one shared project. Go from your first Python
              script to a deployed, full-stack app — Next.js, Python, TypeScript,
              Tailwind, Docker, Streamlit, Flet, and more.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#books"
                className="flex h-12 items-center justify-center rounded-lg bg-black px-6 text-sm font-semibold text-white transition-opacity hover:opacity-85 hover:scale-105"
              >
                Browse the books
              </a>
            </div>
            <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-6 border-t border-neutral-200 pt-8">
              <div>
                <dt className="text-xs font-medium tracking-wide text-black uppercase">
                  Books
                </dt>
                <dd className="mt-1 text-3xl font-bold text-black sm:text-4xl">
                  15
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium tracking-wide text-black uppercase">
                  Pages
                </dt>
                <dd className="mt-1 text-3xl font-bold text-black sm:text-4xl">
                  1,529
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium tracking-wide text-black uppercase">
                  Chapters
                </dt>
                <dd className="mt-1 text-3xl font-bold text-black sm:text-4xl">
                  213
                </dd>
              </div>
            </dl>
          </div>

        </div>
      </section>

      {/* Library */}
      <section
        id="books"
        className="mx-auto w-full max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-black">
              The library
            </h2>
            <p className="text-sm text-neutral-500">
              Showing {filtered.length} of {BOOKS.length} books
            </p>
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search books, topics, levels…"
            aria-label="Search books"
            className="h-12 w-full rounded-lg border border-black bg-white px-4 text-sm text-black placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black"
          />

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by category"
          >
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`h-9 rounded-full border px-4 text-sm font-medium transition-colors ${
                  category === c
                    ? "border-black bg-black text-white"
                    : "border-neutral-300 bg-white text-neutral-700 hover:border-black hover:text-black"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="mt-12 rounded-lg border border-neutral-200 bg-neutral-50 px-6 py-10 text-center text-sm text-neutral-600">
            No books match that search. Try a different term or category.
          </p>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((book) => (
              <BookCard key={book.slug} book={book} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
