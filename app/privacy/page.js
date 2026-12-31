import { contactEmail } from "@/content/contact"
import { privacy } from "@/content/privacy"
import { getCurrentLang } from "@/lib/content/get-current-lang"
import { getLocalizedValue } from "@/lib/i18n"
import { Mail, ShieldCheck } from "lucide-react"
import Link from "next/link"

export async function generateMetadata() {
  const lang = await getCurrentLang()
  const content = getLocalizedValue(privacy, lang)

  return {
    title: content.metadataTitle,
    description: content.metadataDescription,
  }
}

export default async function PrivacyPage() {
  const lang = await getCurrentLang()
  const content = getLocalizedValue(privacy, lang)

  return (
    <article className="mx-auto max-w-4xl py-8 md:py-12">
      <header className="mb-10 max-w-2xl">
        <p className="mb-4 inline-flex items-center gap-2 text-sm text-primary">
          <ShieldCheck className="size-4" aria-hidden="true" />
          {content.eyebrow}
        </p>
        <h1 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
          {content.title}
        </h1>
        <p className="mt-4 text-justify text-base leading-relaxed text-foreground/65">
          {content.description}
        </p>
        <p className="mt-5 text-xs text-foreground/45">
          {content.updatedLabel}: {content.updated}
        </p>
      </header>

      <div className="max-w-3xl divide-y divide-border border-y border-border">
        {content.sections.map((section) => (
          <section key={section.title} className="py-6">
            <h2 className="text-lg font-semibold tracking-tight">
              {section.title}
            </h2>
            <p className="mt-2 text-justify text-sm leading-relaxed text-foreground/65 sm:text-base">
              {section.body}
              {section.code ? (
                <>
                  <code className="mx-1 rounded-md border border-primary/25 bg-primary/10 px-1.5 py-0.5 font-mono text-[0.9em] text-primary">
                    {section.code}
                  </code>
                  {section.bodyAfterCode}
                </>
              ) : null}
            </p>
          </section>
        ))}
      </div>

      <Link
        href={`mailto:${contactEmail}`}
        className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-secondary"
      >
        <Mail className="size-4" aria-hidden="true" />
        {content.contactLabel}
      </Link>
    </article>
  )
}
