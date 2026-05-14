"use client"

import { useEffect, useState } from "react"
import { Globe, ChevronDown } from "lucide-react"

// Languages for global partner countries
const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "es", name: "Español", flag: "🇲🇽" },
  { code: "zh-CN", name: "中文 (简体)", flag: "🇨🇳" },
  { code: "zh-TW", name: "中文 (繁體)", flag: "🇹🇼" },
  { code: "ko", name: "한국어", flag: "🇰🇷" },
  { code: "vi", name: "Tiếng Việt", flag: "🇻🇳" },
  { code: "ms", name: "Bahasa Melayu", flag: "🇲🇾" },
]

// Map browser language codes to our supported languages
const languageMap: Record<string, string> = {
  "en": "en",
  "en-US": "en",
  "en-CA": "en",
  "es": "es",
  "es-MX": "es",
  "es-ES": "es",
  "zh": "zh-CN",
  "zh-CN": "zh-CN",
  "zh-TW": "zh-TW",
  "zh-HK": "zh-TW",
  "ko": "ko",
  "ko-KR": "ko",
  "vi": "vi",
  "vi-VN": "vi",
  "ms": "ms",
  "ms-MY": "ms",
}

declare global {
  interface Window {
    google: {
      translate: {
        TranslateElement: new (options: object, elementId: string) => void
      }
    }
    googleTranslateElementInit: () => void
  }
}

export function LanguageTranslator() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentLang, setCurrentLang] = useState(languages[0])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Detect language based on IP geolocation (Vercel headers)
    const detectLanguageByIP = async () => {
      try {
        const response = await fetch("/api/geolocation")
        const data = await response.json()
        const detectedLang = languages.find(l => l.code === data.defaultLanguage) || languages[0]
        setCurrentLang(detectedLang)
        
        // Auto-translate if not English
        if (data.defaultLanguage !== "en") {
          // Wait for Google Translate to load, then trigger translation
          const checkAndTranslate = setInterval(() => {
            const select = document.querySelector(".goog-te-combo") as HTMLSelectElement
            if (select) {
              select.value = data.defaultLanguage
              select.dispatchEvent(new Event("change"))
              clearInterval(checkAndTranslate)
            }
          }, 500)
          
          // Stop checking after 5 seconds
          setTimeout(() => clearInterval(checkAndTranslate), 5000)
        }
      } catch {
        // Fallback to browser language detection
        const browserLang = navigator.language || "en"
        const mappedLang = languageMap[browserLang] || languageMap[browserLang.split("-")[0]] || "en"
        const detectedLang = languages.find(l => l.code === mappedLang) || languages[0]
        setCurrentLang(detectedLang)
      }
    }

    detectLanguageByIP()

    // Load Google Translate script
    const addScript = () => {
      const script = document.createElement("script")
      script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
      script.async = true
      document.body.appendChild(script)
    }

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,es,zh-CN,zh-TW,ko,vi,ms",
          layout: 0, // InlineLayout.SIMPLE
          autoDisplay: false,
        },
        "google_translate_element"
      )
      setIsLoaded(true)
    }

    // Check if script already loaded
    if (!document.querySelector('script[src*="translate.google.com"]')) {
      addScript()
    }
  }, [])

  const handleLanguageChange = (lang: typeof languages[0]) => {
    setCurrentLang(lang)
    setIsOpen(false)

    // Trigger Google Translate
    const select = document.querySelector(".goog-te-combo") as HTMLSelectElement
    if (select) {
      select.value = lang.code
      select.dispatchEvent(new Event("change"))
    }
  }

  return (
    <div className="relative">
      {/* Hidden Google Translate element */}
      <div id="google_translate_element" className="hidden" />

      {/* Custom dropdown - fixed width to prevent layout shift */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 text-sm hover:opacity-80 transition-opacity w-[70px] justify-center"
        aria-label="Select language"
      >
        <Globe className="h-5 w-5 flex-shrink-0" />
        <span className="hidden sm:inline">{currentLang.flag}</span>
        <ChevronDown className={`h-3 w-3 transition-transform flex-shrink-0 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown - fixed width to prevent content shift */}
          <div className="absolute right-0 top-full mt-2 bg-card border border-border rounded-lg shadow-lg py-1 w-[180px] z-50">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang)}
                className={`w-full px-4 py-2 text-left text-sm flex items-center gap-3 hover:bg-muted transition-colors ${
                  currentLang.code === lang.code ? "bg-muted/50 text-primary" : "text-foreground"
                }`}
              >
                <span className="flex-shrink-0">{lang.flag}</span>
                <span className="truncate">{lang.name}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {/* Hide Google Translate bar */}
      <style jsx global>{`
        .goog-te-banner-frame,
        .goog-te-balloon-frame,
        #goog-gt-tt,
        .goog-te-spinner-pos,
        .goog-tooltip,
        .goog-tooltip:hover,
        .goog-text-highlight {
          display: none !important;
        }
        body {
          top: 0 !important;
        }
        .skiptranslate {
          display: none !important;
        }
        .goog-te-gadget {
          display: none !important;
        }
      `}</style>
    </div>
  )
}
