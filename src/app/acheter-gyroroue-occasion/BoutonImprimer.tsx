'use client'

export default function BoutonImprimer() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-lg bg-brown-700 px-4 py-2 font-semibold text-white hover:bg-brown-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 dark:bg-brown-600 dark:hover:bg-brown-700 dark:focus-visible:outline-brown-300 print:hidden"
    >
      Imprimer la checklist
    </button>
  )
}
