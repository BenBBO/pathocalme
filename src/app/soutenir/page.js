"use client"
import Link from "next/link";
import { motion } from "framer-motion";

import { DON_URL } from "../constants";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7 },
  viewport: { once: true },
};

const DonButton = ({ className = "" }) => (
  <a
    href={DON_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold rounded-full bg-yellow-400 text-secondary hover:bg-yellow-300 shadow-md hover:shadow-lg transition-all duration-200 ${className}`}
  >
    <span aria-hidden="true">♥</span>
    Faire un don sur HelloAsso
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5h5v5m0-5L10 14M19 14v5H5V5h5" />
    </svg>
    <span className="sr-only">(nouvel onglet)</span>
  </a>
);

const usages = [
  { emoji: "🛡️", title: "Sécurité", text: "Des abris et des enclos sûrs pour passer la saison froide." },
  { emoji: "🥕", title: "Nourrissage", text: "Une alimentation adaptée pour tous les pensionnaires de la ferme." },
  { emoji: "🩺", title: "Soins", text: "Le suivi et les soins dont chaque animal a besoin." },
];

export default function Soutenir() {
  return (
    <>
      {/* Hero */}
      <section className="bg-nature py-14">
        <div className="px-4 mx-auto max-w-screen-xl text-center py-10 lg:py-8">
          <span className="inline-block mb-4 px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full bg-yellow-400 text-secondary">
            Collecte de dons pour l&apos;hiver
          </span>
          <h1 className="text-text-nature">
            <span className="block mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-6xl lg:text-7xl">Nous soutenir</span>
            <span className="block mb-6 text-2xl font-normal lg:text-3xl">Une patte tendue</span>
          </h1>
          <p className="text-base text-gray-600 max-w-xl mx-auto">
            L&apos;association <strong>Les pattes de l&apos;isle</strong> veille à la sécurité, au nourrissage et aux soins
            des animaux de la mini-ferme. Cet hiver, ils comptent sur vous&nbsp;!
          </p>
          <DonButton className="mt-8" />
        </div>
      </section>

      {/* Flyer + détails */}
      <section className="bg-white py-14">
        <div className="px-4 mx-auto max-w-screen-xl grid md:grid-cols-2 gap-10 items-center">
          <motion.figure className="max-w-md mx-auto w-full" {...fadeUp}>
            <img
              src="/images/soutenir/une-patte-tendue.jpg"
              alt="Affiche « Une patte tendue » : une chèvre de la ferme pose sa tête sur une main tendue. Collecte de dons pour l'hiver."
              width={900}
              height={1273}
              loading="lazy"
              className="w-full h-auto rounded-2xl shadow-xl"
            />
          </motion.figure>

          <motion.div className="flex flex-col gap-6" {...fadeUp} transition={{ duration: 0.7, delay: 0.1 }}>
            <h2 className="text-3xl font-extrabold text-secondary tracking-tight">Chaque don compte&nbsp;!</h2>
            <span className="block w-12 h-1 rounded-full bg-secondary"></span>

            <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-6 flex gap-4 items-start">
              <span className="text-4xl flex-shrink-0" aria-hidden="true">💌</span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-700 mb-1">Pour chaque don au-delà de 10&nbsp;€</p>
                <p className="text-gray-700">
                  Recevez une <strong>carte de vœux personnalisée</strong> des animaux de la ferme et
                  des <strong>nouvelles de leurs aventures</strong>.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <p className="text-5xl font-black text-amber-500 leading-none">66&nbsp;%</p>
              <p className="text-sm text-gray-600">
                de votre don est <strong>déductible des impôts</strong>
                <span className="block text-xs text-gray-500 italic">dans la limite de 20&nbsp;% du revenu imposable</span>
              </p>
            </div>

            <div>
              <DonButton />
              <p className="mt-3 text-xs text-gray-500">Paiement en ligne sécurisé sur la plateforme HelloAsso.</p>
            </div>

            <p className="text-text-nature font-semibold italic">Merci de croire en nous, vous êtes formidables&nbsp;!</p>
          </motion.div>
        </div>
      </section>

      {/* À quoi sert votre don */}
      <section className="bg-primary py-14">
        <div className="px-4 mx-auto max-w-screen-xl">
          <motion.h2 className="text-3xl font-extrabold text-secondary tracking-tight text-center mb-10" {...fadeUp}>
            À quoi sert votre don&nbsp;?
          </motion.h2>
          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {usages.map(({ emoji, title, text }, i) => (
              <motion.div
                key={title}
                className="bg-white rounded-2xl shadow-md p-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <span className="text-4xl block mb-3" aria-hidden="true">{emoji}</span>
                <h3 className="text-xl font-bold text-secondary mb-2">{title}</h3>
                <p className="text-sm text-gray-600">{text}</p>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-10">
            Envie d&apos;aider autrement&nbsp;? Découvrez le bénévolat et l&apos;adoption sur la page{" "}
            <Link href="/association" className="font-semibold text-secondary underline hover:opacity-75">de l&apos;association</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
