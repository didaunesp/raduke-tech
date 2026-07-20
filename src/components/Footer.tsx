import { useTranslation } from "react-i18next"
import { RadukeLogo } from "@/components/RadukeLogo"

const NAV_LINKS = [
  { href: "#sobre", key: "about" as const },
  { href: "#projetos", key: "projects" as const },
  { href: "#contato", key: "contact" as const },
]

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="flex flex-wrap items-center justify-between gap-5 px-6 py-10">
      <a href="#top" aria-label={t("footer.logoAriaLabel")}>
        <RadukeLogo className="h-7 w-[110px]" title={t("footer.logoAriaLabel")} variant="muted" />
      </a>

      <nav aria-label={t("nav.ariaLabel")} className="flex gap-6">
        {NAV_LINKS.map((link) => (
          <a
            key={link.key}
            href={link.href}
            className="text-sm text-raduke-black/55 no-underline hover:text-raduke-blue"
          >
            {t(`nav.${link.key}`)}
          </a>
        ))}
      </nav>

      <p className="m-0 text-[13px] text-raduke-black/40">
        © {year} raduke.tech. {t("footer.rights")}
      </p>
    </footer>
  )
}
