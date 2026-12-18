import { Link } from 'react-router'

/** Closing invitation, from the poster draft: the questions stay open, so say so and offer a way in. */
export default function OpenQuestionsSection() {
  return (
    <section className="shell py-20 lg:py-28 border-t border-line" aria-labelledby="open-questions-heading">
      <h2 id="open-questions-heading" className="font-display text-[length:var(--text-5xl)] font-normal leading-tight">
        Some questions<br />are still open.
      </h2>
      <Link
        to="/contact"
        className="group/cta mt-10 inline-flex items-center rounded-full bg-accent px-6 py-3 font-medium text-on-accent transition-colors hover:bg-accent-strong"
      >
        Leave a question{' '}
        <span aria-hidden="true" className="ml-2 inline-block transition-[translate] duration-200 group-hover/cta:translate-x-[3px] motion-reduce:transition-none motion-reduce:group-hover/cta:translate-x-0">→</span>
      </Link>
    </section>
  )
}
