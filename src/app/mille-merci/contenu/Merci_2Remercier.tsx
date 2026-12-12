'use client'

import Image from 'next/image'
import Link from 'next/link'

import { ContactFriends } from '@/src/types/models'

import undefindAvatar from '@/public/5.merci/People.png'

export default function Contact({ friends }: { friends: ContactFriends[] }) {
  {
  }

  return (
    <section className="">
      <section id="copains" className="space-y-2 my-4 scroll-mt-36">
        <h2>Remerciements</h2>
        <p className="text-sm">
          <b>Bonheur sur Seine</b>, ce sont des vidéos
          <Link
            href={'https://www.youtube.com/c/BonheursurSeine'}
            passHref
            target="_blank"
            className="link-style ml-1"
          >
            YouTube
          </Link>
          , mais c&apos;est aussi et surtout, avec les années, des rencontres,{' '}
          <i className="text-emerald-800 dark:text-emerald-500">
            &laquo;&nbsp;des gens qui m&apos;ont tendu la main, peut-être à un
            moment où je ne pouvais pas, où j&apos;étais seul chez moi. Et
            c&apos;est assez curieux de se dire que les hasards, les rencontres,
            forgent une destinée… <br /> Parce que quand on a le goût de la
            chose, quand on a le goût de la chose bien faite, le beau geste,
            parfois on ne trouve pas l&apos;interlocuteur en face je dirais, le
            miroir qui vous aide à avancer. Alors ça n&apos;est pas mon cas,
            comme je disais là, puisque moi au contraire, j&apos;ai pu&nbsp;: et
            je dis merci à la vie, je lui dis merci, je chante la vie, je danse
            la vie… je ne suis qu&apos;amour&nbsp;! <br />
            Et finalement, quand beaucoup de gens aujourd&apos;hui me
            disent&nbsp;: «&nbsp;Mais comment fais-tu pour avoir cette
            humanité&nbsp;?&nbsp;», et bien je leur réponds très simplement, je
            leur dis que c&apos;est ce goût de l&apos;amour, ce goût donc qui
            m&apos;a poussé aujourd&apos;hui à entreprendre une construction
            mécanique, mais demain qui sait, peut-être simplement à me mettre au
            service de la communauté, à faire le don, le don de soi…&raquo;
          </i>{' '}
          <br />
          (©️Edouard Baer, &quot;Astérix & Obélix : Mission Cléopâtre&quot;
          2002)
        </p>
        <p>
          Bref, du fond de mon petit cœur,{' '}
          <strong>MERCI LES COPAINS !!!</strong>
        </p>
      </section>

      {/* AFFICHAGE DES COPAINS */}
      <div className="container mx-auto px-2">
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
          {friends.map((friend, index) => (
            <Link
              href={friend.data.url.url || ' #'}
              passHref
              target="_blank"
              key={index}
              className="flex flex-col items-center"
            >
              <Image
                src={friend.data.img.url || undefindAvatar}
                alt={friend.data.img.alt || ''}
                width={192}
                height={192}
                className="hover:opacity-100 opacity-55 rounded-full object-cover w-20 h-20 md:w-24 md:h-24 lg:w-32 lg:h-32"
              />

              <div className="mt-0 text-center">{friend.data.name}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
