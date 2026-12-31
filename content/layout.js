import { DEFAULT_LOCALE } from "@/config/i18n.config"
import routes from "@/content/routes"
import {
  getLocalizedValue,
  normalizePathname,
  stripLocaleFromPathname,
} from "@/lib/i18n"

const defaultMetadata = {
  title: "Federico Gentili | IT Specialist & Web Developer",
  description: {
    en: "IT Specialist and Web Developer based in Italy, with a full-stack background and growing interests in cybersecurity, networks, and secure systems.",
    it: "IT Specialist e Web Developer con base in Italia, background full-stack e un interesse crescente per cybersecurity, reti e sicurezza dei sistemi.",
  },
}

export const layout = {
  metadata: {
    home: defaultMetadata,
    error: {
      title: {
        en: "Page Not Found | Federico Gentili",
        it: "Pagina non trovata | Federico Gentili",
      },
      description: {
        en: "This page is no longer here, or it never existed. You can head back and continue exploring the portfolio.",
        it: "Questa pagina non e' piu' disponibile, oppure non e' mai esistita. Puoi tornare indietro e continuare a esplorare il portfolio.",
      },
    },
  },
  logoAlt: "Logo",
  navigation: {
    homeAriaLabel: {
      en: "Go to homepage",
      it: "Vai alla home",
    },
    toggleTitle: {
      en: "Toggle navigation links",
      it: "Apri o chiudi la navigazione",
    },
  },
  themeToggle: {
    triggerAriaLabel: {
      en: "Toggle theme",
      it: "Cambia tema",
    },
    options: [
      {
        value: "light",
        label: {
          en: "Light",
          it: "Chiaro",
        },
      },
      {
        value: "dark",
        label: {
          en: "Dark",
          it: "Scuro",
        },
      },
      {
        value: "system",
        label: {
          en: "System",
          it: "Sistema",
        },
      },
    ],
  },
  console: {
    signature: "\uD83C\uDF35 Made with love by Federico Gentili",
  },
  opengraph: {
    title: "Federico Gentili",
    subtitle: "IT Specialist | Web Developer",
    logoAlt: "Logo",
  },
}

export function getLayoutMetadata(pathname = "/", lang = DEFAULT_LOCALE) {
  const normalizedPathname = normalizePathname(
    stripLocaleFromPathname(pathname),
  )
  const matchedRoute = routes.find(
    (route) => normalizePathname(route.href) === normalizedPathname,
  )
  const metadataKey = matchedRoute?.metadataKey ?? "error"

  return getLocalizedValue(
    layout.metadata[metadataKey] ?? defaultMetadata,
    lang,
  )
}
