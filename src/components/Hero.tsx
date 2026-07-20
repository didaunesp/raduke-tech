import { useTranslation } from "react-i18next"
import { RadukeSymbol } from "@/components/RadukeSymbol"
import { HeroBackground } from "@/components/HeroBackground"
import { buttonVariants } from "@/components/ui/button"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { useViewportWidth } from "@/hooks/useViewportWidth"
import { cn } from "@/lib/utils"

export function Hero() {
  const { t } = useTranslation()
  const reducedMotion = useReducedMotion()
  const viewportWidth = useViewportWidth()
  const isMobile = viewportWidth < 768

  const flightDuration = isMobile ? 0.7 : 1.15
  const trailDuration = flightDuration * 0.55
  const shakeDelay = flightDuration * 0.88
  const impactDelay = flightDuration * 0.9
  const textDelay = flightDuration * 0.7

  const motion = !reducedMotion
  const textInProps = motion
    ? {
        className: "opacity-0 animate-hero-text-in",
        style: { "--hero-text-delay": `${textDelay}s` } as React.CSSProperties,
      }
    : { className: "", style: undefined }

  return (
    <section
      id="top"
      className="relative flex flex-col items-center overflow-hidden px-6 pt-24 pb-30 text-center"
    >
      <HeroBackground />

      <div
        className={cn("relative flex max-w-3xl flex-col items-center", motion && "animate-hero-shake")}
        style={motion ? ({ "--hero-shake-delay": `${shakeDelay}s` } as React.CSSProperties) : undefined}
      >
        <div className="relative mb-7 h-[84px] w-[130px]">
          {motion && (
            <>
              <div
                className="animate-hero-trail absolute top-[34px] -right-[10px] h-[6px] w-[90px] origin-left rounded-full bg-[linear-gradient(90deg,#1557FF,transparent)]"
                style={{ "--hero-trail-duration": `${trailDuration}s`, "--hero-trail-delay": "0s" } as React.CSSProperties}
              />
              <div
                className="animate-hero-trail absolute top-11 -right-[18px] h-1 w-[70px] origin-left rounded-full bg-[linear-gradient(90deg,#16C9D4,transparent)]"
                style={{ "--hero-trail-duration": `${trailDuration}s`, "--hero-trail-delay": "0.06s" } as React.CSSProperties}
              />
              <div
                className="animate-hero-trail absolute top-6 -right-[6px] h-[3px] w-[50px] origin-left rounded-full bg-[linear-gradient(90deg,#111318,transparent)]"
                style={{ "--hero-trail-duration": `${trailDuration}s`, "--hero-trail-delay": "0.12s" } as React.CSSProperties}
              />
            </>
          )}

          <RadukeSymbol
            className={cn("relative h-[84px] w-[130px]", motion && "animate-hero-fly")}
            title={t("hero.symbolAlt")}
            style={motion ? ({ "--hero-flight-duration": `${flightDuration}s` } as React.CSSProperties) : undefined}
          />

          {motion && (
            <div
              className="animate-hero-impact absolute -top-[25px] -left-[25px] h-[134px] w-[180px] rounded-full bg-[radial-gradient(circle,rgba(21,87,255,0.55),rgba(22,201,212,0.35)_40%,transparent_70%)] opacity-0"
              style={{ "--hero-impact-delay": `${impactDelay}s` } as React.CSSProperties}
            />
          )}
        </div>

        <p
          className={cn(
            "mb-3 text-[13px] font-semibold tracking-[0.14em] text-raduke-blue uppercase",
            textInProps.className,
          )}
          style={textInProps.style}
        >
          {t("hero.eyebrow")}
        </p>

        <h1
          className={cn(
            "mb-5 font-display text-[clamp(32px,6vw,56px)] leading-[1.1] font-bold tracking-[-0.01em]",
            textInProps.className,
          )}
          style={textInProps.style}
        >
          {t("hero.title")}
        </h1>

        <p
          className={cn(
            "mb-9 max-w-[560px] text-lg leading-relaxed text-raduke-black/68",
            textInProps.className,
          )}
          style={textInProps.style}
        >
          {t("hero.subtitle")}
        </p>

        <div
          className={cn("flex flex-wrap justify-center gap-4", textInProps.className)}
          style={textInProps.style}
        >
          <a href="#projetos" className={buttonVariants({ variant: "primary" })}>
            {t("hero.ctaProjects")}
          </a>
          <a href="mailto:contato@raduke.tech" className={buttonVariants({ variant: "outline" })}>
            {t("hero.ctaContact")}
          </a>
        </div>
      </div>
    </section>
  )
}
