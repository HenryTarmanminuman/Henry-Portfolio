import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HiStar, HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi'
import Reveal from './Reveal'

export default function Testimonials({ testimonials }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000)
    return () => clearInterval(id)
  }, [testimonials.length])

  const go = (dir) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length)
  const t = testimonials[index]

  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <div className="relative rounded-3xl border border-line bg-white/70 p-8 sm:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex justify-center gap-1 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <HiStar key={i} className={i < Math.round(t.rating) ? 'opacity-100' : 'opacity-25'} />
              ))}
            </div>
            <p className="mt-6 font-display text-lg leading-relaxed text-ink sm:text-xl">“{t.text}”</p>
            <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-ink-soft/70">{t.name}</p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-accent hover:text-accent"
          >
            <HiOutlineChevronLeft />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-accent' : 'w-2 bg-line'}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-accent hover:text-accent"
          >
            <HiOutlineChevronRight />
          </button>
        </div>
      </div>
    </Reveal>
  )
}
