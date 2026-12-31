import { getCurrentLang } from "@/lib/content/get-current-lang"
import { localizePath } from "@/lib/i18n"
import { redirect } from "next/navigation"

export default async function ProjectsPage() {
  const lang = await getCurrentLang()
  redirect(localizePath("/", lang))
}
