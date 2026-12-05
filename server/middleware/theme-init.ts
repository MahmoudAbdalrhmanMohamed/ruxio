import { defineEventHandler, getCookie, getQuery, setCookie } from "h3"

// Inline bootstrap script injected before first paint so RTL/LTR and dark/light
// resolve strictly from route path + saved theme without FOUC.
const INIT =
  '<script>(function(){try{' +
  'var d=document.documentElement;' +
  'var p=window.location.pathname||"/";' +
  'var q=window.location.search||"";' +
  'var l=(p==="/ar"||p.indexOf("/ar/")===0||q.indexOf("lang=ar")!==-1)?"ar":"en";' +
  'd.lang=l;d.dir=l==="ar"?"rtl":"ltr";' +
  'localStorage.setItem("rx-lang",l);' +
  'document.cookie="rx-lang="+l+";path=/;max-age=31536000;SameSite=Lax";' +
  'var t=localStorage.getItem("rx-theme");' +
  'if(t!=="light"&&t!=="dark"){' +
  'var tc=document.cookie.match(/(?:^|;\\s*)rx-theme=([^;]+)/);' +
  'if(tc){t=decodeURIComponent(tc[1]);}' +
  '}' +
  'if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}' +
  'd.dataset.theme=t;' +
  'localStorage.setItem("rx-theme",t);' +
  'document.cookie="rx-theme="+t+";path=/;max-age=31536000;SameSite=Lax";' +
  'if(!window.__RX_LANG_OBSERVER__){' +
  'var obs=new MutationObserver(function(){' +
  'var cp=window.location.pathname||"/";' +
  'var cq=window.location.search||"";' +
  'var cur=(cp==="/ar"||cp.indexOf("/ar/")===0||cq.indexOf("lang=ar")!==-1)?"ar":"en";' +
  'var expDir=cur==="ar"?"rtl":"ltr";' +
  'if(d.lang!==cur)d.lang=cur;' +
  'if(d.dir!==expDir)d.dir=expDir;' +
  'var curT=localStorage.getItem("rx-theme")||"dark";' +
  'if(d.dataset.theme!==curT)d.dataset.theme=curT;' +
  '});' +
  'obs.observe(d,{attributes:true,attributeFilter:["lang","dir","data-theme"]});' +
  'window.__RX_LANG_OBSERVER__=obs;' +
  '}' +
  '}catch(e){}})()<\/script>'

function detectRouteLang(reqUrl: string, queryLang?: string): "en" | "ar" {
  const pathname = reqUrl.split("?")[0] || "/"
  if (pathname === "/ar" || pathname.startsWith("/ar/") || reqUrl.includes("lang=ar") || queryLang === "ar") {
    return "ar"
  }
  return "en"
}

export default defineEventHandler((event) => {
  const reqUrl = (event.node?.req as { url?: string } | undefined)?.url || "/"
  const rawCookie = (event.node?.req as { headers?: { cookie?: string } } | undefined)?.headers?.cookie || ""

  let queryLang: string | undefined
  try {
    const query = getQuery(event)
    if (typeof query.lang === "string") queryLang = query.lang.toLowerCase()
  } catch {}

  const targetLang = detectRouteLang(reqUrl, queryLang)

  let targetTheme: string | null = null
  if (rawCookie.includes("rx-theme=light")) targetTheme = "light"
  else if (rawCookie.includes("rx-theme=dark")) targetTheme = "dark"
  else {
    try {
      const t = getCookie(event, "rx-theme")
      if (t === "light" || t === "dark") targetTheme = t
    } catch {}
  }

  try {
    setCookie(event, "rx-lang", targetLang, { path: "/", maxAge: 31536000, sameSite: "lax" })
  } catch {}

  const res = event.node?.res
  if (!res) return

  const write = res.write.bind(res) as (chunk: unknown, ...rest: unknown[]) => boolean
  const end = res.end.bind(res) as (chunk?: unknown, ...rest: unknown[]) => unknown
  let injected = false

  const patch = (chunk: unknown) => {
    if (injected || chunk == null || typeof chunk === "function") return chunk
    let text = typeof chunk === "string" ? chunk : Buffer.isBuffer(chunk) ? chunk.toString("utf8") : ""
    if (!text.startsWith("<!doctype html>") && !text.startsWith("<!DOCTYPE html>")) return chunk
    injected = true
    if (!res.headersSent) {
      try { res.removeHeader("content-length") } catch {}
    }

    const dir = targetLang === "ar" ? "rtl" : "ltr"
    text = text.replace(/<html(\s+[^>]*)?>/i, (match) => {
      let attrs = match.slice(5, -1).trim()
      attrs = attrs.replace(/\blang="[^"]*"/gi, "").replace(/\bdir="[^"]*"/gi, "").trim()
      if (targetTheme) {
        attrs = attrs.replace(/\bdata-theme="[^"]*"/gi, "").trim()
        attrs = `${attrs} data-theme="${targetTheme}"`.trim()
      }
      return `<html lang="${targetLang}" dir="${dir}"${attrs ? " " + attrs : ""}>`
    })

    if (text.includes("<head>")) {
      text = text.replace("<head>", "<head>" + INIT)
    }

    return text
  }

  res.write = ((chunk: unknown, ...rest: unknown[]) => write(patch(chunk), ...rest)) as typeof res.write
  res.end = ((chunk?: unknown, ...rest: unknown[]) => end(patch(chunk), ...rest)) as typeof res.end
})
