'use client'

//import { Button, Input, Textarea } from '@heroui/react'
//import { Bolt } from 'lucide-react'
//import { RichText } from 'prismic-reactjs'
//import { useMemo, useState } from 'react'
//import { Controller, useForm } from 'react-hook-form'
//import toast from 'react-hot-toast'
import Image from 'next/image'
import Link from 'next/link'

import { ContactFriends } from '@/src/types/models'

import Quote_financement from '@/src/components/molecules/Block_CallToAction'

import undefindAvatar from '@/public/5.merci/People.png'
import bonheurSurSeine from '@/public/5.merci/PhotoBSS - Remerciements.jpg'
import RatingStars2 from '@/src/app/mille-merci/contenu/Merci_1RatingStars'

export default function Contact({
  // text,
  friends,
}: {
  // text: any
  friends: ContactFriends[]
}) {
  {
    /*const [hideForm, setHideForm] = useState<boolean>(false)
  const [value, setValue] = useState<string>('')

  const validateEmail = (value: string) =>
    value.match(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+.[A-Z]{2,4}$/i)

  const isInvalid = useMemo(() => {
    if (value === '') return false

    return validateEmail(value) ? false : true
  }, [value])

  const { control, handleSubmit } = useForm<any>()
  async function handleSendMail(values: {
    email: string
    firstName: string
    lastName: string
    msg: string
  }) {
    const data = {
      email: values.email,
      prenom: values.firstName,
      nom: values.lastName,
      message: values.msg,
    }

    const options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }

    fetch(`${process.env.CLIENT_URL}/api/mail`, options)
      .then((response: any) => {
        if (response.status === 200) {
          toast.success('Votre message a bien été envoyé')
          setHideForm(true)
        } else {
          toast.error("Une erreur s'est produite", response.statusText)
        }
      })
      .catch((error: any) => {
        toast.error("Une erreur s'est produite", error)
      })
  }*/
  }

  return (
    <section className="py-10 px-2 sm:px-4 md:px-6 lg:px-8 space-y-8">
      <header className="mx-auto max-w-3xl text-left mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
          MERCI LES COPAINS !!!
        </p>
        <h1>Soutenir Bonheur sur Seine</h1>
        <p className="mx-auto max-w-2xl">
          Si tu souhaites soutenir ce travail indépendant, tu peux contribuer
          simplement, à ton rythme. Merci pour ton soutien !
        </p>
      </header>
      {/* Contenu en 2 colonnes */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_minmax(400px,1fr)] gap-2 items-center">
        {/* Colonne de gauche */}
        <div className="space-y-2 text-justify text-gray-800 dark:text-gray-200 leading-relaxed">
          <p className="">
            Le site Bonheur sur Seine ne contient{' '}
            <strong>aucune publicité</strong> et ne collecte{' '}
            <strong>aucune donnée personnelle </strong> afin de garantir une
            navigation fluide et sans distraction. <br />
            Son contenu, rédigé manuellement au fil des années, a été{' '}
            <strong>pensé d&apos;intérêt général</strong> afin de partager notre
            passion au plus grand nombre de la manière la plus simple possible.
          </p>

          <div className="blueBlock p-6 rounded-2xl shadow text-center space-y-1">
            <p>
              ➡️ Le contenu de Bonheur sur Seine{' '}
              <strong className="text-blue-800 dark:text-blue-300">
                est accessible gratuitement
              </strong>{' '}
              à toutes et à tous. Si tu souhaites{' '}
              <strong>soutenir ce travail indépendant</strong>, tu peux
              contribuer simplement, à ton rythme.
            </p>
          </div>
        </div>

        {/* Colonne de droite */}
        <div className="relative max-w-3xl mx-auto order-first md:order-last">
          <Image
            src={bonheurSurSeine}
            alt="Raphael"
            className="w-[80%] h-auto mx-auto rounded-2xl object-cover object-center shadow-lg"
            priority
            placeholder="blur"
          />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-cyan-800/80 text-white px-2 py-2 rounded-xl shadow-md max-w-lg text-center min-w-56 text-xs sm:text-sm font-bold">
            <p className="text-center mt-0 mb-0 scroll-mt-24">
              ▶️&nbsp;
              <i>
                <Link
                  href="https://fr.tipeee.com/bonheur-sur-seine"
                  target="_blank"
                  className="link-style hover:text-blue-200"
                >
                  Ne clique pas ici
                </Link>
              </i>
              &nbsp;◀️
            </p>
          </div>
        </div>
      </div>

      {/* IMAGE ET Ne clique pas ici
      <section className="flex flex-col lg:flex-row my-2 lg:my-6">
        <aside className="w-full flex justify-center mb-0 lg:mb-0">
          <picture className="flex flex-col items-center px-4 w-full">
            <Image
              src={bonheurSurSeine}
              alt="Raphael"
              className="w-[50%] h-auto object-cover object-center rounded-2xl mb-0"
              priority
              width={500}
              height={500}
              placeholder="blur"
            />
            <p className="mt-0 mb-0">
              ▶️&nbsp;
              <i>
                <Link
                  href="https://fr.tipeee.com/bonheur-sur-seine"
                  target="_blank"
                  className="link-style"
                >
                  Ne clique pas ici
                </Link>
              </i>
              &nbsp;◀️
            </p>
          </picture>
        </aside>
      </section>*/}

      {/*<div className="bg-white dark:bg-cyan-800 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow dark:shadow-slate-600  max-w-lg mx-auto md:max-w-2xl lg:max-w-4xl">
        {!hideForm ? (
          <form onSubmit={handleSubmit(handleSendMail)} className="space-y-4">
            <div className="rich-text">{RichText.render(text)}</div>
            <div className="flex justify-between space-x-2">
              <Controller
                name="lastName"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <Input
                    isRequired
                    type="text"
                    color={undefined}
                    variant="bordered"
                    label="Nom"
                    id="lastName"
                    onChange={onChange}
                    value={value}
                    className="max-w-full"
                  />
                )}
              />

              <Controller
                name="firstName"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <Input
                    isRequired
                    type="text"
                    color={undefined}
                    variant="bordered"
                    label="Prénom"
                    id="firstName"
                    onChange={onChange}
                    value={value}
                    className="max-w-full"
                  />
                )}
              />
            </div>

            <div className="w-full">
              <Controller
                name="email"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <Input
                    isRequired
                    onChange={onChange}
                    value={value}
                    type="email"
                    label="Email"
                    variant="bordered"
                    isInvalid={isInvalid}
                    color={isInvalid ? 'danger' : undefined}
                    errorMessage={
                      isInvalid && 'Saisissez une adresse mail valide svp'
                    }
                    onValueChange={setValue}
                  />
                )}
              />
            </div>

            <Controller
              name="msg"
              control={control}
              defaultValue=""
              render={({ field: { onChange, value } }) => (
                <Textarea
                  isRequired
                  type="text"
                  color={undefined}
                  variant="bordered"
                  value={value}
                  onChange={onChange}
                  label="Veuillez saisir votre message"
                  autoFocus
                  className="max-w-full"
                />
              )}
            />

            <Button
              type="submit"
              className="black-button w-full text-center mt-16"
            >
              Envoyer
            </Button>
          </form>
        ) : (
          <p>Je vous répondrai d&apos;ici 24h maximum.</p>
        )}
      </div>*/}

      {/* APPEL AU SOUTIEN*/}
      <div className="scroll-mt-36" id="soutien">
        <Quote_financement />
      </div>

      {/* AJOUT D'UNE NOTATION DU VISITEUR*/}
      <div
        className="bg-white dark:bg-cyan-900/40 p-4 rounded-lg max-w-lg mx-auto md:max-w-2xl lg:max-w-4xl scroll-mt-36
        border border-gray-100 dark:border-cyan-800
        shadow-md hover:shadow-lg transition-shadow duration-300
      shadow-gray-400 hover:shadow-gray-400
      dark:shadow-neutral-900 dark:hover:shadow-neutral-950
      hover:border-sky-700    dark:hover:border-sky-600"
        id="tonavis"
      >
        <RatingStars2 />
      </div>

      {/* ZONE Remerciements */}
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
