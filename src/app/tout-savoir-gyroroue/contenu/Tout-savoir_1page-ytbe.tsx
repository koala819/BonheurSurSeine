import Link from 'next/link'

export function ToutSavoirPageYtbe() {
  return (
    <div>
      <section className="mx-auto mt-8 max-w-5xl">
        <div className="group relative isolate flex flex-col gap-6 overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-700 via-blue-700 to-indigo-800 p-4 text-white shadow-xl shadow-blue-950/20 transition duration-200 hover:-translate-y-[1px] hover:shadow-2xl sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <span
            aria-hidden="true"
            className="absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl transition group-hover:bg-cyan-200/30"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-28 right-1/4 -z-10 h-64 w-64 rounded-full bg-indigo-300/20 blur-3xl"
          />

          <div className="relative">
            <a
              href="https://www.youtube.com/@BonheurSurSeine"
              target="_blank"
              rel="noreferrer"
              className="relative z-10 inline-flex items-center gap-2 rounded-large border border-red-400/40 bg-[#FF0000] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white shadow-sm shadow-red-950/30 transition hover:bg-[#e00000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white dark:bg-red-700/90 dark:hover:bg-red-600 dark:border-white/20 dark:text-red-50"
            >
              <svg
                aria-hidden="true"
                className="h-6 w-6 shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
              </svg>
              La chaîne en vidéo
            </a>

            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
              <Link
                href="/videos-youtube"
                className="after:absolute after:inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
              >
                Retrouve toutes les vidéos YouTube
              </Link>
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-blue-50 sm:text-base">
              Parcours l’historique des vidéos, classées par date, et retrouve
              facilement un sujet grâce à la recherche.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-white/20">
              Explorer les vidéos
              <span
                aria-hidden="true"
                className="inline-block transition group-hover:translate-x-1"
              >
                →
              </span>
            </span>
          </div>

          <span
            aria-hidden="true"
            className="relative hidden h-32 w-32 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-inner shadow-white/10 sm:flex"
          >
            <span className="absolute inset-3 rounded-full border border-white/20" />
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-blue-700 shadow-lg transition duration-200 group-hover:scale-110">
              <svg
                aria-hidden="true"
                className="h-7 w-7 -translate-x-px"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5.14v13.72a1 1 0 0 0 1.5.87l11-6.86a1 1 0 0 0 0-1.74l-11-6.86A1 1 0 0 0 8 5.14Z" />
              </svg>
            </span>
          </span>
        </div>
      </section>
    </div>
  )
}
