import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import { usePathname } from "next/navigation";
import styles from './navbar.module.css'

const HeartIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
  </svg>
);

const Navbar = ({ toggle }) => {

  const pathname = usePathname();

  return (
    <>
      <nav aria-label="Navigation principale" className="w-full h-20 bg-secondary sticky top-0 z-10">
        <div className="container mx-auto px-4 h-full">
          <div className="flex justify-between items-center h-full">
            <Logo />
            <ul className="hidden md:flex items-center gap-x-6 text-white">
              <li>
                <Link href="/famille" className={pathname == "/famille" ? styles.active : ""}>
                  <p>Famille</p>
                </Link>
              </li>
              <li>
                <Link href="/organisme" className={pathname == "/organisme" ? styles.active : ""}>
                  <p>Organisme</p>
                </Link>
              </li>
              <li>
                <Link href="/evenements" className={pathname == "/evenements" ? styles.active : ""}>
                  <p>Événements</p>
                </Link>
              </li>
              <li>
                <Link href="/pension" className={pathname == "/pension" ? styles.active : ""}>
                  <p>Pension</p>
                </Link>
              </li>
              <li>
                <Link href="/services" className={`${pathname == "/services" ? styles.active : ""} flex items-center gap-1.5`}>
                  <p>Services</p>
                  <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wider rounded-full bg-yellow-400 text-secondary">Nouveau</span>
                </Link>
              </li>
              <li>
                <Link href="/association" className={pathname == "/association" ? styles.active : ""}>
                  <p>Association</p>
                </Link>
              </li>
              <li>
                <Link href="/equipe" className={pathname == "/equipe" ? styles.active : ""}>
                  <p>L&apos;équipe</p>
                </Link>
              </li>
            </ul>
            <div className="flex items-center gap-3">
              {/* Accès rapide aux dons : pastille sur grand écran, cœur seul sinon */}
              <Link
                href="/soutenir"
                title="Nous soutenir : faire un don"
                aria-current={pathname == "/soutenir" ? "page" : undefined}
                className={`inline-flex items-center gap-2 rounded-full border-2 border-yellow-400 font-semibold text-sm transition-colors duration-200 p-2 xl:px-4 xl:py-1.5 ${pathname == "/soutenir"
                  ? "bg-yellow-400 text-secondary"
                  : "text-yellow-400 hover:bg-yellow-400 hover:text-secondary"
                  }`}
              >
                <HeartIcon className="h-5 w-5 xl:h-4 xl:w-4" />
                <span className="sr-only xl:not-sr-only">Nous soutenir</span>
              </Link>
              <button
                type="button"
                className="inline-flex items-center md:hidden"
                onClick={toggle}
                aria-label="Ouvrir le menu"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="#fff"
                    d="M3 6h18v2H3V6m0 5h18v2H3v-2m0 5h18v2H3v-2Z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
