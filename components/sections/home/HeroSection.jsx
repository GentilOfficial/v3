'use client'

import { Button } from '@/components/ui/button'
import { Compass, Linkedin, Mail } from 'lucide-react'
import { useTheme } from 'next-themes'
import dynamic from 'next/dynamic'
import Link from 'next/link'

const Globe = dynamic(() => import('@/components/ui/globe').then((mod) => mod.Globe))

export default function HeroSection({ content, emailAddress }) {
  const { theme, systemTheme } = useTheme()

  const {
    title,
    subtitle,
    linkedinUrl,
    coordinates,
    description,
    primaryAction,
    secondaryAction,
  } = content
  const isDark = theme === 'dark' || (theme === 'system' && systemTheme === 'dark')

  const globeColors = {
    baseColor: isDark ? [0.43, 0.31, 0.22] : [0.96, 0.95, 0.93],
    glowColor: isDark ? [0.42, 0.22, 0.12] : [1, 0.78, 0.6],
    markerColor: [0.98, 0.39, 0.1],
  }

  return (
    <section className="relative grid grid-cols-1 gap-8 py-8 md:py-12 lg:min-h-[38rem] lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:gap-12">
      <div className="flex min-w-0 flex-col items-start gap-7">
        <h1 className="max-w-3xl font-semibold leading-[0.94]">
          <span className="block whitespace-nowrap text-[clamp(2rem,8vw,5.75rem)] tracking-[-0.065em] sm:text-[clamp(2.5rem,7vw,5.75rem)] lg:text-[clamp(3.25rem,5vw,5.5rem)]">
            {title}
          </span>
          <span className="mt-3 block whitespace-nowrap font-medium text-[clamp(1.125rem,3.5vw,2.75rem)] leading-none tracking-[-0.025em] text-primary">
            {subtitle}
          </span>
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-foreground/65 md:text-lg">
          {description}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin aria-hidden="true" />
              {primaryAction}
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={`mailto:${emailAddress}`}>
              <Mail aria-hidden="true" />
              {secondaryAction}
            </Link>
          </Button>
        </div>
      </div>

      <div className="relative mx-auto flex aspect-square w-full min-w-0 max-w-[34rem] items-center justify-center lg:mx-0 lg:justify-self-end">
        <div aria-hidden="true" className="absolute inset-[8%] rounded-full border border-primary/15" />
        <div aria-hidden="true" className="absolute inset-[18%] rounded-full border border-dashed border-primary/20" />
        <div className="relative aspect-square w-full">
          <div
            className="absolute bottom-[8%] right-[7%] z-10 inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/65 px-3 py-1.5 text-foreground/65 backdrop-blur-sm"
          >
            <Compass className="size-4 shrink-0 text-primary/75" aria-hidden="true" />
            <span className="font-mono text-sm font-medium tracking-[0.04em]">
              {coordinates}
            </span>
          </div>
          <Globe
            config={{
              width: 800,
              height: 800,
              devicePixelRatio: 2,
              phi: 0,
              theta: 0.5,
              dark: isDark ? 1 : 0,
              diffuse: 1.2,
              mapSamples: 8000,
              mapBrightness: 1.5,
              baseColor: globeColors.baseColor,
              markerColor: globeColors.markerColor,
              glowColor: globeColors.glowColor,
              markers: [{ location: [44.8333, 11.6166], size: 0.25 }],
            }}
          />
        </div>
      </div>

    </section>
  )
}
