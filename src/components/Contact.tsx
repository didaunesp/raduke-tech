import { useTranslation } from "react-i18next"
import { buttonVariants } from "@/components/ui/button"

export function Contact() {
  const { t } = useTranslation()

  return (
    <section
      id="contato"
      className="border-t border-black/6 bg-[#F3F5F8] px-6 py-24 text-center"
    >
      <p className="mb-3 text-[13px] font-semibold tracking-[0.14em] text-raduke-blue uppercase">
        {t("contact.eyebrow")}
      </p>
      <h2 className="mb-4 font-display text-[clamp(26px,4vw,38px)] font-bold">
        {t("contact.title")}
      </h2>
      <p className="mx-auto mb-8 max-w-[480px] text-[17px] text-raduke-black/70">
        {t("contact.body")}
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <a href="mailto:contato@raduke.tech" className={buttonVariants({ variant: "primary" })}>
          {t("contact.emailCta")}
        </a>
        <a
          href="https://github.com/didaunesp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("contact.githubAriaLabel")}
          className={buttonVariants({ variant: "ghost" })}
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/guilherme-lopes-ferreira"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("contact.linkedinAriaLabel")}
          className={buttonVariants({ variant: "ghost" })}
        >
          LinkedIn
        </a>
      </div>
    </section>
  )
}
