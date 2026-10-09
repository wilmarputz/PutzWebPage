"use client"

import { useEffect, useState } from "react"

import type { ProjectLocale } from "@/types/project"

const STORAGE_KEY = "putz-project-locale"
const LOCALES: ProjectLocale[] = ["en", "pt", "de"]

export function useProjectLocale() {
  const [locale, setLocale] = useState<ProjectLocale>("en")

  useEffect(() => {
    const saved = window.sessionStorage.getItem(STORAGE_KEY) as ProjectLocale | null
    if (saved && LOCALES.includes(saved)) {
      setLocale(saved)
    }
  }, [])

  const updateLocale = (next: ProjectLocale) => {
    setLocale(next)
    window.sessionStorage.setItem(STORAGE_KEY, next)
  }

  return [locale, updateLocale] as const
}
