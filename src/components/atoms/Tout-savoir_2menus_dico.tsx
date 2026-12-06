import Image from 'next/image'
import Link from 'next/link'

import Image_dico from '@/public/4.dico/Image_dico (light).jpg'

export function ToutSavoirPageDico() {
  return (
    <section className="mx-auto mt-6 max-w-5xl">
      <Link
        href="/le-petit-dico-bonheur"
        className="group relative isolate grid overflow-hidden rounded-2xl border border-cyan-900/10 bg-slate-950 text-white shadow-lg shadow-slate-950/15 transition duration-200 hover:-translate-y-[1px] hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-500 md:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)]"
      >
        <span
          aria-hidden="true"
          className="absolute -left-20 -top-24 -z-10 h-72 w-72 rounded-full bg-cyan-500/25 blur-3xl transition group-hover:bg-cyan-400/35"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-28 left-1/3 -z-10 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl"
        />

        <span className="relative flex flex-col items-start justify-center p-6 sm:p-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200/25 bg-cyan-100/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-100">
            <span aria-hidden="true">📖</span>
            Comprendre les wheelers
          </span>
          <span className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
            Le p&apos;tit Dico du Bonheur
          </span>
          <span className="mt-2 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Des explications simples et concises des mots et expressions
            utilisés dans l&apos;univers de la roue électrique.
          </span>
          <span className="mt-5 inline-flex items-center gap-2 rounded-lg bg-cyan-300 px-4 py-2 text-sm font-bold text-slate-950 transition-colors group-hover:bg-cyan-200">
            Découvrir le dico
            <span
              aria-hidden="true"
              className="inline-block transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </span>

        <span className="relative min-h-48 overflow-hidden sm:min-h-56 md:min-h-full">
          <Image
            alt="Raphaël présente le P’tit Dico du Bonheur près de sa gyroroue"
            className="object-cover object-[50%_20%] md:object-center
            transition-transform duration-500 group-hover:scale-105"
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            src={Image_dico}
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent md:bg-gradient-to-l md:from-slate-950/35 md:via-transparent md:to-transparent"
          />
        </span>
      </Link>
    </section>
  )
}
