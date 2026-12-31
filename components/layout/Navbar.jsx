"use client"
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher"
import { ThemeToggle } from "@/components/ui/ThemeToggle"
import { localizePath } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { motion, useMotionValue, useSpring } from "motion/react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"

export default function Navbar({ lang, localizedLayout }) {
  const scrollY = useMotionValue(0)
  const scrollYProgress = useMotionValue(0)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const scrolledRef = useRef(scrolled)
  const homeHref = localizePath("/", lang)

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const updateScrollMetrics = () => {
      const scroll = window.scrollY || window.pageYOffset || 0
      const doc = document.documentElement
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 0)
      const progress = maxScroll > 0 ? Math.min(scroll / maxScroll, 1) : 0

      scrollY.set(scroll)
      scrollYProgress.set(progress)
    }

    updateScrollMetrics()
    window.addEventListener("scroll", updateScrollMetrics, { passive: true })
    window.addEventListener("resize", updateScrollMetrics)
    window.addEventListener("orientationchange", updateScrollMetrics)

    return () => {
      window.removeEventListener("scroll", updateScrollMetrics)
      window.removeEventListener("resize", updateScrollMetrics)
      window.removeEventListener("orientationchange", updateScrollMetrics)
    }
  }, [scrollY, scrollYProgress])

  useEffect(() => {
    scaleX.set(0)
  }, [pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    scrolledRef.current = scrolled
  }, [scrolled])

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      const nextScrolled = latest > 0

      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled
        setScrolled(nextScrolled)
      }
    })
    return () => unsubscribe()
  }, [scrollY])

  return (
    <motion.header className="fixed top-0 w-full z-50">
      <div
        className={cn(
          "relative border-b transition-colors duration-300",
          scrolled ? "shadow shadow-foreground/5" : "shadow-none",
          scrolled
            ? "border-foreground/8 bg-background/60 backdrop-blur-sm"
            : "border-transparent bg-transparent backdrop-blur-none",
          scrolled && "border-foreground/8",
        )}
      >
        <div className="flex items-center justify-between max-w-7xl mx-auto py-4 px-6">
          <div className="flex items-center">
            <Link
              href={homeHref}
              aria-label={localizedLayout.navigation.homeAriaLabel}
            >
              <Image
                src="/logo.svg"
                width={32}
                height={32}
                sizes="32px"
                alt=""
                className="size-8 transition-opacity duration-150 hover:opacity-70 dark:invert"
              />
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <LanguageSwitcher lang={lang} />
            <ThemeToggle
              triggerAriaLabel={localizedLayout.themeToggle.triggerAriaLabel}
              themeOptions={localizedLayout.themeToggle.options}
            />
          </div>
        </div>

        <motion.div
          style={{ scaleX }}
          className="absolute -bottom-px left-0 right-0 h-px origin-left bg-linear-to-r from-primary to-secondary"
        />
      </div>
    </motion.header>
  )
}
