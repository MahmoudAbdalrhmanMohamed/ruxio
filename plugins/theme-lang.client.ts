export default defineResuxPlugin(() => {
  if (typeof window === "undefined") return

  const d = document.documentElement

  const resolveLang = () => {
    const p = window.location.pathname || "/"
    const q = window.location.search || ""
    return p === "/ar" || p.startsWith("/ar/") || q.includes("lang=ar") ? "ar" : "en"
  }

  const sync = () => {
    try {
      const l = resolveLang()
      const expDir = l === "ar" ? "rtl" : "ltr"
      if (d.lang !== l) d.lang = l
      if (d.dir !== expDir) d.dir = expDir
      localStorage.setItem("rx-lang", l)
      document.cookie = `rx-lang=${l};path=/;max-age=31536000;SameSite=Lax`

      let t = localStorage.getItem("rx-theme")
      if (t !== "light" && t !== "dark") {
        const tc = document.cookie.match(/(?:^|;\s*)rx-theme=([^;]+)/)
        if (tc) t = decodeURIComponent(tc[1])
      }
      if (t !== "light" && t !== "dark") {
        t = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
      }
      if (d.dataset.theme !== t) d.dataset.theme = t
      localStorage.setItem("rx-theme", t)
      document.cookie = `rx-theme=${t};path=/;max-age=31536000;SameSite=Lax`
    } catch {}
  }

  sync()

  if (!(window as unknown as { __RX_LANG_OBSERVER__?: MutationObserver }).__RX_LANG_OBSERVER__) {
    const obs = new MutationObserver(() => {
      const cur = resolveLang()
      const expDir = cur === "ar" ? "rtl" : "ltr"
      if (d.lang !== cur) d.lang = cur
      if (d.dir !== expDir) d.dir = expDir
      const curT = localStorage.getItem("rx-theme") || "dark"
      if (d.dataset.theme !== curT) d.dataset.theme = curT
    })
    obs.observe(d, { attributes: true, attributeFilter: ["lang", "dir", "data-theme"] })
    ;(window as unknown as { __RX_LANG_OBSERVER__?: MutationObserver }).__RX_LANG_OBSERVER__ = obs
  }

  document.addEventListener("resux:page:finish", sync)
  document.addEventListener("resux:page-ready", sync)
  window.addEventListener("popstate", sync)

  // Ensure internal links retain /ar prefix when browsing Arabic routes
  document.addEventListener(
    "click",
    (e) => {
      const target = (e.target as HTMLElement | null)?.closest("a")
      if (!target) return
      // The locale switcher's anchors already point at the other language's URL, and the framework builds that URL
      // from the locale strategy. Rewriting them here would send the "English" link on an Arabic page back to /ar.
      if (target.closest(".resux-locale-switcher") || target.hasAttribute("hreflang")) return
      const href = target.getAttribute("href")
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:")
      ) {
        return
      }

      const isArRoute = window.location.pathname === "/ar" || window.location.pathname.startsWith("/ar/")
      if (isArRoute && href !== "/ar" && !href.startsWith("/ar/")) {
        e.preventDefault()
        const clean = href.startsWith("/") ? href : `/${href}`
        window.location.href = clean === "/" ? "/ar" : `/ar${clean}`
      }
    },
    true
  )
})
