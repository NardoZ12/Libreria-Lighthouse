'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import BookCover from '@/components/BookCover'
import { getFeaturedBooks } from '@/lib/books'

export default function HomeHero() {
  const featured = getFeaturedBooks()
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c === 0 ? featured.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === featured.length - 1 ? 0 : c + 1))

  const book = featured[current]

  return (
    <div className="relative flex flex-col items-center h-[460px] lg:h-[520px]">
      {/* Navigation: previous */}
      <button
        onClick={prev}
        aria-label="Anterior"
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white shadow rounded-full p-2 transition-colors"
      >
        <ChevronLeft size={20} />
      </button>

      {/* Slide content */}
      <div className="flex flex-col items-center flex-1 justify-center px-12 w-full">
        <BookCover
          title={book.title}
          author={book.author}
          coverColors={book.coverColors}
          category={book.category}
          size="xl"
        />
        <p className="mt-4 font-serif font-bold text-white text-center text-lg leading-tight flex-shrink-0">
          {book.title}
        </p>
        <p className="text-blue-200/70 text-sm text-center flex-shrink-0">
          {book.author}
        </p>
      </div>

      {/* Navigation: next */}
      <button
        onClick={next}
        aria-label="Siguiente"
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white shadow rounded-full p-2 transition-colors"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots – normal flow with mt-5 instead of absolute bottom-0 */}
      <div className="flex gap-2 mt-5">
        {featured.map((book, i) => (
          <button
            key={book.id}
            onClick={() => setCurrent(i)}
            aria-label={`Ir a slide ${i + 1}`}
            className={`w-2 h-2 rounded-full transition-colors ${
              i === current ? 'bg-[#C8923A]' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
