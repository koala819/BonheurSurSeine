'use client'

import { Tooltip } from '@heroui/react'
import { BsYoutube } from 'react-icons/bs'
import { FiInstagram } from 'react-icons/fi'

import Image from 'next/image'
import Link from 'next/link'

import logo from '@/public/quote_foot/BonheurSurSeine_logo.png'
import Discord from '@/public/quote_foot/Discord.png'
import Patreon from '@/public/quote_foot/Patreon.svg'
import Tipeee from '@/public/quote_foot/Tipeee.svg'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-gradient-to-r from-sky-700 via-nav-light to-sky-600 pt-2 text-white transition-colors duration-300 dark:from-slate-950 dark:via-nav-dark dark:to-sky-900 motion-reduce:transition-none">
      <nav className="mb-2 mt-2 px-2 md:flex md:flex-row lg:px-0 xl:px-4">
        <aside className="flex justify-center md:basis-1/2">
          <div className="flex w-full items-center justify-center">
            <picture className="flex shrink-0 justify-center pr-3 md:flex-1 md:justify-end md:pr-6">
              <Image
                src={logo}
                alt="Logo Bonheur Sur Seine"
                height={90}
                className="h-auto w-[78px] -translate-y-0.5 sm:w-[78px] md:w-auto md:translate-y-0"
              />
            </picture>
            <div className="flex min-w-0 flex-col items-center md:flex-1 md:items-start">
              <p className="sm:text-xl md:text-2xl lg:text-4xl">
                Bonheur&nbsp;Sur&nbsp;Seine
              </p>
              <span className="text-xs text-cyan-50 dark:text-sky-50">
                Vidéaste et Spécialiste gyroroue
              </span>
              <picture className="flex space-x-1 md:space-x-2 items-center justify-center mt-0 w-full">
                {/*---------------------------------------------*/}
                <Tooltip
                  showArrow={true}
                  color="danger"
                  content="Youtube"
                  className="bg-white text-red-600 hover:text-red-500 flex items-center rounded-xl p-0.5"
                >
                  <Link
                    href="https://www.youtube.com/c/BonheursurSeine"
                    target="_blank"
                    aria-label="Youtube"
                    className="flex h-11 w-10 shrink-0 items-center justify-center rounded-2xl text-red-600 transition-transform transform hover:scale-110 hover:text-red-500"
                  >
                    <BsYoutube size={34} />
                  </Link>
                </Tooltip>

                {/*---------------------------------------------*/}
                <Tooltip
                  showArrow={true}
                  color={'danger'}
                  content="Instagram"
                  className="bg-white text-red-600 hover:text-red-500 flex items-center rounded-xl p-0.5"
                >
                  <Link
                    href="https://www.instagram.com/bonheursurseine/"
                    target="_blank"
                    aria-label="Instagram"
                    className="flex h-11 w-10 shrink-0 items-center justify-center rounded-2xl text-rose-500 transition-transform transform hover:scale-110 hover:text-rose-400"
                  >
                    <FiInstagram size={32} />
                  </Link>
                </Tooltip>

                {/*---------------------------------------------*/}
                <Tooltip
                  showArrow={true}
                  color="primary"
                  content="Discord"
                  className="bg-white text-red-600 hover:text-red-500 flex items-center rounded-xl p-0.5"
                >
                  <Link
                    href="https://discord.com/invite/Jhgw7C96Jf"
                    target="_blank"
                    className="flex h-11 w-10 shrink-0 items-center justify-center rounded-2xl transition-transform transform hover:scale-110"
                  >
                    <span className="relative h-8 w-8 overflow-hidden">
                      <Image
                        alt="Discord logo"
                        src={Discord}
                        width={60}
                        height={45}
                        className="absolute left-1/2 top-1/2 h-auto w-[60px] max-w-none -translate-x-1/2 -translate-y-1/2"
                      />
                    </span>
                  </Link>
                </Tooltip>

                {/*---------------------------------------------*/}
                <Tooltip
                  showArrow={true}
                  color="default"
                  content="Patreon"
                  className="bg-white text-red-600 hover:text-red-500 flex items-center rounded-xl p-0.5"
                >
                  <Link
                    href="https://www.patreon.com/c/BonheursurSeine"
                    target="_blank"
                    className="flex h-11 w-10 shrink-0 items-center justify-center rounded-2xl transition-transform transform hover:scale-110"
                  >
                    <picture className="w-8 h-8">
                      <Image
                        alt="Patreon logo"
                        src={Patreon}
                        width={32} // 👈 Ajouté pour Next.js
                        height={32} // 👈 Ajouté pour Next.js
                        className="h-auto w-auto"
                      />
                    </picture>
                  </Link>
                </Tooltip>

                {/*---------------------------------------------*/}
                <Tooltip
                  showArrow={true}
                  color={'danger'}
                  content="Tipeee"
                  className="bg-white text-red-600 hover:text-red-500 flex items-center rounded-xl p-0.5"
                >
                  <Link
                    href="https://fr.tipeee.com/bonheur-sur-seine"
                    target="_blank"
                    className="flex h-11 w-10 shrink-0 items-center justify-center rounded-2xl text-rose-500 transition-transform transform hover:scale-110 hover:text-rose-400"
                  >
                    <picture className="h-[34px] w-[34px]">
                      <Image
                        alt="Tipee logo"
                        src={Tipeee}
                        width={34}
                        height={34}
                        className="h-auto w-auto"
                      />
                    </picture>
                  </Link>
                </Tooltip>
              </picture>
            </div>
          </div>
        </aside>

        {/*---------------------------------------------*/}
        {/*---------------------------------------------*/}

        <aside className="flex justify-center items-center md:w-1/2">
          <div className="text-center md:text-left">
            <p>
              <Link
                href="/mentions"
                className="tracking-widest hover:cursor-pointer hover:underline text-xs xl:text-base"
              >
                Mentions légales
              </Link>
              {' - '}
              <Link
                href="/plan-du-site"
                className="tracking-widest hover:cursor-pointer hover:underline text-xs xl:text-base"
              >
                Plan du Site
              </Link>
            </p>
            <p className="text-xs md:text-sm">
              © {currentYear} Bonheur Sur Seine — Tous droits réservés
            </p>
          </div>
        </aside>
      </nav>
    </footer>
  )
}
