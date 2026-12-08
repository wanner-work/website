import { Link } from '@tanstack/react-router'
import Logo from '@/components/brand/Logo'
import ArrowLeftIcon from '@/components/icons/ArrowLeftIcon'

export default function NotFoundPage() {
  return (
    <section className="flex flex-col items-center px-4 py-24 text-center md:py-36">
      <span className="w-36 md:w-48">
        <Logo fallen />
      </span>
      <p className="mt-12 font-mono text-meta text-faint">404</p>
      <h1 className="mt-3 text-lead font-medium">This page does not exist.</h1>
      <p className="mt-2 text-body text-muted">
        The link may be old, or the page has moved.
      </p>
      <Link
        to="/"
        className="group/back mt-10 inline-flex items-center gap-2 border border-line px-3.5 py-2 text-sm transition-colors duration-200 hover:border-foreground"
      >
        <span className="size-3 transition-transform duration-300 ease-glide group-hover/back:-translate-x-0.5">
          <ArrowLeftIcon className="size-full" />
        </span>
        Back to wanner.work
      </Link>
    </section>
  )
}
