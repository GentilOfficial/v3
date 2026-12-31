import { ShieldCheck } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { localizePath } from "@/lib/i18n"

export function Footer({ localizedFooter, localizedLayout, lang }) {
  const { tagline, stat, privacyLabel } = localizedFooter

  return (
    <footer className="border-t border-border/70 bg-background/50">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Image
            width={36}
            height={36}
            src="/logo.png"
            className="size-9"
            alt={localizedLayout.logoAlt}
            sizes="36px"
          />
          <p className="text-xs leading-relaxed text-foreground/55">
            {tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <p className="text-xs text-foreground/55">
            {stat.label}:
            <span className="ml-1.5 font-semibold text-primary">
              {stat.value}
            </span>
          </p>
          <Link
            href={localizePath("/privacy", lang)}
            className="inline-flex items-center gap-1.5 text-xs text-foreground/55 transition-colors hover:text-primary"
          >
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            {privacyLabel}
          </Link>
        </div>
      </div>
    </footer>
  )
}
