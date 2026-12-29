import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/primitives/container";
import { HERO } from "@/constants/content";
import { SERVICES, type ServiceId } from "@/constants/services";
import { SITE } from "@/constants/site";
import { cssVars } from "@/lib/css";
import { resolveIcon } from "@/lib/icons";
import styles from "./hero.module.css";

const orbitPositions: Record<ServiceId, [number, number]> = {
  websites: [24, 21],
  apps: [70, 16],
  whatsapp: [87, 51],
  voice: [74, 80],
  automation: [31, 84],
  marketing: [13, 51],
};

// Links stay in document order and work before hydration.
function ServiceOrbit() {
  return (
    <nav aria-label="Service shortcuts" className={styles.orbit}>
      <div className={styles.core}>
        <Image
          src={SITE.logo}
          width={168}
          height={168}
          sizes="(min-width: 1024px) 138px, 100px"
          alt=""
          priority
          className="w-[78%] mix-blend-screen"
        />
      </div>
      {SERVICES.map(({ id, name, icon, color }) => {
        const Icon = resolveIcon(icon);
        const [left, top] = orbitPositions[id];
        return (
          <a
            key={id}
            href={`#${id}`}
            className={styles.satellite}
            style={{ left: `${left}%`, top: `${top}%`, ...cssVars({ "--tone": color }) }}
          >
            <Icon strokeWidth={1.7} className="size-[47%]" aria-hidden />
            <span>{name}</span>
          </a>
        );
      })}
    </nav>
  );
}

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <Container className="relative grid items-center gap-4 pt-28 pb-5 md:grid-cols-[1.15fr_1fr] md:gap-0 md:pt-24 md:pb-8">
        <div className="relative z-10 text-center md:py-16 md:text-left">
          <p className="inline-flex items-center gap-3 font-mono text-[0.7rem] font-medium tracking-[0.18em] text-violet-300 uppercase">
            <span className="h-px w-8 bg-linear-to-r from-blue-400 to-violet-400" />
            {HERO.eyebrow}
          </p>
          <h1 className={styles.headline}>
            {HERO.title}<br />
            &amp; <span>{HERO.highlight}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[29rem] text-[1.02rem] leading-[1.65] text-pretty text-[#aeb2c4] md:mx-0 lg:text-lg">
            {HERO.body}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm font-medium md:justify-start lg:mt-10 lg:gap-4 lg:text-base">
            <a href={HERO.primaryCta.href} className={styles.primary}>
              {HERO.primaryCta.label}
              <ArrowUpRight aria-hidden className="size-[1.15em]" />
            </a>
            <a href={HERO.secondaryCta.href} className={styles.secondary}>
              {HERO.secondaryCta.label}
              <ArrowDown aria-hidden className="size-[1.05em]" />
            </a>
          </div>
        </div>
        <ServiceOrbit />
      </Container>
    </section>
  );
}
