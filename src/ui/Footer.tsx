export function Footer() {
  return (
    <footer className="mt-auto border-t border-line px-5 py-6 text-sm text-muted md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Built by{' '}
          <a
            className="font-semibold text-ink underline-offset-2 hover:underline"
            href="https://www.raghvendrasingh.com"
            target="_blank"
            rel="noreferrer"
          >
            Raghvendra Singh
          </a>{' '}
          · Elevate Thrive
        </p>
        <a
          className="font-semibold text-ink underline-offset-2 hover:underline"
          href="https://github.com/raghvendra1985/milestone-guard"
          target="_blank"
          rel="noreferrer"
        >
          github.com/raghvendra1985/milestone-guard
        </a>
      </div>
    </footer>
  )
}
