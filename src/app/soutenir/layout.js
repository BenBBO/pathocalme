import { pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "Nous soutenir : collecte de dons pour l'hiver",
  socialTitle: "Une patte tendue : collecte de dons pour l'hiver | Path'O Calme",
  description: "Soutenez l'association Les pattes de l'isle et les animaux de la mini-ferme Path'O Calme à Trept (Isère) cet hiver. Don en ligne sécurisé via HelloAsso, 66 % déductible des impôts. Dès 10 €, recevez une carte de vœux personnalisée des animaux.",
  socialDescription: "Collecte de dons pour l'hiver au profit des animaux de la mini-ferme Path'O Calme. 66 % déductible des impôts, carte de vœux des animaux offerte dès 10 €.",
  path: "/soutenir",
  keywords: ["don", "faire un don", "collecte de dons", "soutenir", "HelloAsso", "association", "les pattes de l'isle", "déduction fiscale", "ferme pédagogique", "Trept", "Isère"],
});

export default function SoutenirLayout({ children }) {
  return children;
}
