export default defineResuxConfig({
  deploy: {
    target: "auto"
  },
  modules: [
    "resux:i18n",
    "resux:security",
    "resux:performance"
  ],
  i18n: {
    defaultLocale: "en",
    fallbackLocale: "en",
    strategy: "prefix_except_default",
    locales: [
      { code: "en", name: "English", dir: "ltr" },
      { code: "ar", name: "العربية", dir: "rtl" }
    ],
    seo: {
      hreflang: true
    }
  },
  app: {
    head: {
      meta: [
        { name: "theme-color", content: "#0A0F1C" },
        { name: "color-scheme", content: "light dark" },
        ...(process.env.GOOGLE_SITE_VERIFICATION ? [{ name: "google-site-verification", content: process.env.GOOGLE_SITE_VERIFICATION }] : []),
        ...(process.env.BING_SITE_VERIFICATION ? [{ name: "msvalidate.01", content: process.env.BING_SITE_VERIFICATION }] : [])
      ],
      link: [
        { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
        { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
        { rel: "icon", href: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
        { rel: "stylesheet", href: "/styles.css" }
      ],
      script: [
        { src: "/init.js" }
      ]
    }
  },
  runtimeConfig: {
    public: {
      appName: "Ruxio",
      siteURL: process.env.SITE_URL || "https://ruxio-site.vercel.app"
    }
  }
})
