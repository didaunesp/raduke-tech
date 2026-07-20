import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Menu, X } from "lucide-react"
import { RadukeLogo } from "@/components/RadukeLogo"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { href: "#sobre", key: "about" as const },
  { href: "#projetos", key: "projects" as const },
  { href: "#contato", key: "contact" as const },
]

export function Header() {
  const { t, i18n } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)
  const lang = i18n.resolvedLanguage ?? i18n.language

  return (
    <>
      <header className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-black/8 bg-white/88 px-6 py-4 backdrop-blur-md">
        <a href="#top" aria-label={t("nav.logoAriaLabel")} className="flex items-center text-inherit">
          <RadukeLogo className="h-[39px] w-[150px]" title={t("nav.logoAriaLabel")} />
        </a>

        <nav
          aria-label={t("nav.ariaLabel")}
          className="hidden items-center md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              onClick={closeMenu}
              className="mr-7 text-[15px] font-medium text-raduke-black/85 no-underline last:mr-0 hover:text-raduke-blue hover:opacity-100"
            >
              {t(`nav.${link.key}`)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label={t("nav.langAriaLabel")}
            className="flex overflow-hidden rounded-full border border-black/15"
          >
            <button
              type="button"
              onClick={() => i18n.changeLanguage("pt")}
              aria-pressed={lang === "pt"}
              className={cn(
                "px-3.5 py-1.5 text-[13px] font-semibold",
                lang === "pt" ? "bg-raduke-blue text-white" : "bg-transparent text-raduke-black/55",
              )}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => i18n.changeLanguage("en")}
              aria-pressed={lang === "en"}
              className={cn(
                "px-3.5 py-1.5 text-[13px] font-semibold",
                lang === "en" ? "bg-raduke-blue text-white" : "bg-transparent text-raduke-black/55",
              )}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? t("nav.menuCloseAriaLabel") : t("nav.menuAriaLabel")}
            aria-expanded={menuOpen}
            className="flex flex-col border-none bg-transparent p-2 text-raduke-black md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav
          aria-label={t("nav.ariaLabel")}
          className="sticky top-[71px] z-49 flex flex-col border-b border-black/8 bg-[#F3F5F8] px-6 pt-3 pb-5 md:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              onClick={closeMenu}
              className="border-b border-black/6 py-3 text-base font-medium text-raduke-black no-underline last:border-none"
            >
              {t(`nav.${link.key}`)}
            </a>
          ))}
        </nav>
      )}
    </>
  )
}
