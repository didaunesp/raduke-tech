import { useTranslation } from "react-i18next"

const STACK = ["React", "Next.js", "Node.js", "TypeScript", "Solidity", "Golang", "Hardhat/Truffle", "PostgreSQL", "MongoDB", "MySQL"]
const PROTOCOLS = ["Ethereum", "Chainlink", "Aave", "Uniswap", "Balancer", "Hyperledger"]

export function About() {
  const { t } = useTranslation()

  return (
    <section
      id="sobre"
      className="border-y border-black/6 bg-[#F3F5F8] px-6 py-24"
    >
      <div className="mx-auto grid max-w-[1080px] gap-14 md:grid-cols-2">
        <div>
          <p className="mb-3 text-[13px] font-semibold tracking-[0.14em] text-raduke-blue uppercase">
            {t("about.eyebrow")}
          </p>
          <h2 className="mb-1.5 font-display text-[clamp(26px,4vw,36px)] font-bold">
            {t("about.name")}
          </h2>
          <p className="mb-5 text-base font-semibold text-raduke-blue">{t("about.role")}</p>
          <p className="max-w-[480px] text-[17px] leading-relaxed text-raduke-black/72">
            {t("about.body")}
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <p className="mb-2.5 text-[13px] font-semibold tracking-[0.1em] text-raduke-black/50 uppercase">
              {t("about.stackLabel")}
            </p>
            <ul className="flex flex-wrap gap-2">
              {STACK.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-raduke-blue/30 bg-raduke-blue/8 px-3.5 py-1.5 text-[13px] text-raduke-black"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-2.5 text-[13px] font-semibold tracking-[0.1em] text-raduke-black/50 uppercase">
              {t("about.protocolsLabel")}
            </p>
            <ul className="flex flex-wrap gap-2">
              {PROTOCOLS.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-raduke-cyan/35 bg-raduke-cyan/10 px-3.5 py-1.5 text-[13px] text-raduke-black"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-10 pt-2">
            <div>
              <p className="mb-1 text-[13px] font-semibold tracking-[0.1em] text-raduke-black/50 uppercase">
                {t("about.eduLabel")}
              </p>
              <p className="text-[15px] text-raduke-black/85">{t("about.eduValue")}</p>
            </div>
            <div>
              <p className="mb-1 text-[13px] font-semibold tracking-[0.1em] text-raduke-black/50 uppercase">
                {t("about.langsLabel")}
              </p>
              <p className="text-[15px] text-raduke-black/85">{t("about.langsValue")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
