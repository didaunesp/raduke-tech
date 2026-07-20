import { useEffect } from "react"
import { useTranslation } from "react-i18next"

function setMetaTag(selector: string, attribute: string, content: string) {
  const el = document.querySelector(selector)
  if (el) el.setAttribute(attribute, content)
}

export function useDocumentMeta() {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage ?? i18n.language

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t("meta.title")
    setMetaTag('meta[name="description"]', "content", t("meta.description"))
    setMetaTag('meta[property="og:title"]', "content", t("meta.ogTitle"))
    setMetaTag('meta[property="og:description"]', "content", t("meta.ogDescription"))
    setMetaTag('meta[property="og:locale"]', "content", lang === "pt" ? "pt_BR" : "en_US")
  }, [lang, t])
}
