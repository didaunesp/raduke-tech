import { useTranslation } from "react-i18next"
import { Globe, Package, Smartphone } from "lucide-react"

const ICONS = [Globe, Package, Smartphone]

export function Projects() {
  const { t } = useTranslation()
  const items = t("projects.items", { returnObjects: true }) as {
    name: string
    type: string
    desc: string
    url: string
    linkLabel: string
  }[]

  return (
    <section id="projetos" className="px-6 py-24">
      <div className="mx-auto max-w-[1080px]">
        <p className="mb-3 text-center text-[13px] font-semibold tracking-[0.14em] text-raduke-blue uppercase">
          {t("projects.eyebrow")}
        </p>
        <h2 className="mb-12 text-center font-display text-[clamp(28px,4vw,40px)] font-bold">
          {t("projects.title")}
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((project, index) => {
            const Icon = ICONS[index % ICONS.length]
            return (
              <a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} — ${project.type}`}
                className="group flex flex-col rounded-2xl border border-black/8 bg-[#F7F8FA] p-7 text-inherit no-underline transition-all hover:border-raduke-blue/40 hover:shadow-[0_8px_24px_rgba(21,87,255,0.12)]"
              >
                <Icon aria-hidden="true" className="mb-4 text-raduke-blue" size={22} />
                <span className="mb-4 w-fit rounded-full bg-raduke-blue/10 px-3 py-1 text-xs font-semibold tracking-[0.06em] text-raduke-blue uppercase">
                  {project.type}
                </span>
                <h3 className="mb-2.5 font-display text-xl font-semibold">{project.name}</h3>
                <p className="flex-1 text-[15px] leading-relaxed text-raduke-black/68">{project.desc}</p>
                <span className="mt-4.5 text-sm font-semibold text-raduke-blue">
                  {project.linkLabel} →
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
