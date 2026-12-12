import type { Metadata } from 'next'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

export const metadata: Metadata = {
  title: 'Gyroroue - ',
  description: '',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/debuter-gyroroue-p4`,
  },
}

export default function Page() {
  return (
    <div className="py-10 px-2 sm:px-4 md:px-6 lg:px-8">
      <TitrePageHeader
        eyebrow="Guides & conseils"
        title="Tout savoir sur la gyroroue"
      />
      <p className="mx-auto max-w-5xl text-left">{/* NE RIEN METTRE*/}</p>
    </div>
  )
}
