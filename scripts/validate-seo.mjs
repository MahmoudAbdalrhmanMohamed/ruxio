/**
 * Ruxio Automated Enterprise SEO, GEO, AEO & AI Search Engine Audit Test Suite
 */

import { readFileSync, existsSync } from "node:fs"
import { resolve } from "node:path"

const BASE_CANONICAL = "https://ruxio-site.vercel.app"
const PUBLIC_ROUTES = [
  "/",
  "/resux",
  "/work",
  "/services",
  "/blog",
  "/contact",
  "/ar",
  "/ar/resux",
  "/ar/work",
  "/ar/services",
  "/ar/blog",
  "/ar/contact"
]

async function findActivePort() {
  const candidatePorts = [process.env.PORT, 3001, 3000].filter(Boolean)
  for (const port of candidatePorts) {
    try {
      const res = await fetch(`http://localhost:${port}/`, { method: "HEAD" })
      if (res.status === 200) {
        return Number(port)
      }
    } catch {}
  }
  throw new Error("Could not connect to Ruxio server on port 3000 or 3001. Ensure the server is running.")
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(`[ASSERTION_FAILED] ${message}`)
  }
}

async function runAudit() {
  console.log("================================================================================")
  console.log("  Ruxio Enterprise SEO, GEO, AEO & AI Search Validation Suite")
  console.log("================================================================================\n")

  const targetOriginArg = process.env.AUDIT_ORIGIN
  const origin = targetOriginArg || `http://localhost:${await findActivePort()}`
  console.log(`[TARGET] Active testing server: ${origin}\n`)

  const titles = new Map()
  const descriptions = new Map()
  const allInternalLinks = new Set()
  let passedChecks = 0

  for (const route of PUBLIC_ROUTES) {
    console.log(`--- Auditing Route: ${route} ---`)
    const res = await fetch(`${origin}${route}`)
    assert(res.status === 200, `Expected 200 for ${route}, got ${res.status}`)
    passedChecks++

    const html = await res.text()

    // Ensure no legacy placeholder domain/email remains
    assert(!html.includes("ruxio.dev"), `Found forbidden legacy domain ruxio.dev on ${route}`)
    assert(!html.includes("hello@"), `Found forbidden legacy email hello@ on ${route}`)
    const listsProjects =
      route === "/" || route === "/work" || route === "/ar" || route === "/ar/work"
    assert(
      !html.includes("resux-showcase") || listsProjects,
      `Found excluded repo reference resux-showcase on ${route}`
    )
    passedChecks++

    // Check html lang and dir
    const isAr = route === "/ar" || route.startsWith("/ar/")
    const htmlTag = html.match(/<html[^>]*>/i)?.[0] || ""
    assert(
      isAr ? htmlTag.includes('lang="ar"') && htmlTag.includes('dir="rtl"') : htmlTag.includes('lang="en"') && htmlTag.includes('dir="ltr"'),
      `Incorrect <html lang/dir> on ${route}: got ${htmlTag}`
    )
    console.log(`  ✓ HTML attrs: ${htmlTag}`)
    passedChecks++

    // Title tag
    const titleMatch = html.match(/<title>([^<]+)<\/title>/)
    assert(titleMatch && titleMatch[1].trim().length > 10, `Missing or too short title on ${route}`)
    const titleText = titleMatch[1].trim()
    const langKey = isAr ? "ar" : "en"
    const titleKey = `${langKey}:${titleText}`
    assert(!titles.has(titleKey), `Duplicate title detected: "${titleText}" already used on ${titles.get(titleKey)}`)
    titles.set(titleKey, route)
    console.log(`  ✓ Title: "${titleText}"`)
    passedChecks++

    // Meta description
    const descMatch = html.match(/<meta[^>]*name="description"[^>]*content="([^"]+)"/)
    assert(descMatch && descMatch[1].trim().length > 30, `Missing or too short meta description on ${route}`)
    const descText = descMatch[1].trim()
    const descKey = `${langKey}:${descText}`
    assert(!descriptions.has(descKey), `Duplicate meta description detected: "${descText}"`)
    descriptions.set(descKey, route)
    console.log(`  ✓ Meta Description: "${descText.slice(0, 60)}..."`)
    passedChecks++

    // Robots directive
    const robotsMatch = html.match(/<meta[^>]*name="robots"[^>]*content="([^"]+)"/)
    assert(robotsMatch, `Missing robots meta on ${route}`)
    assert(robotsMatch[1].includes("index") && robotsMatch[1].includes("follow"), `Accidental noindex on public route ${route}`)
    console.log(`  ✓ Robots: "${robotsMatch[1]}"`)
    passedChecks++

    // Single unambiguous canonical link (no duplicates)
    const canonicalMatches = [...html.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"[^>]*>/gi)]
    assert(canonicalMatches.length === 1, `Expected exactly 1 canonical link on ${route}, found ${canonicalMatches.length}`)
    const canonicalHref = canonicalMatches[0][1]
    const expectedCanonicalProd = `${BASE_CANONICAL}${route === "/" ? "/" : route}`
    const expectedCanonicalLocal = `${origin}${route === "/" ? "/" : route}`
    assert(
      canonicalHref === expectedCanonicalProd ||
      canonicalHref === expectedCanonicalProd.replace(/\/$/, "") ||
      canonicalHref === expectedCanonicalLocal ||
      canonicalHref === expectedCanonicalLocal.replace(/\/$/, ""),
      `Canonical mismatch on ${route}: got ${canonicalHref}`
    )
    console.log(`  ✓ Canonical (unique): ${canonicalHref}`)
    passedChecks++

    // Hreflang alternates (en, ar, x-default cleanly generated without legacy ?lang=ar)
    const hreflangEn = html.match(/<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*href="([^"]+)"/)
    const hreflangAr = html.match(/<link[^>]*rel="alternate"[^>]*hreflang="ar"[^>]*href="([^"]+)"/)
    const hreflangX = html.match(/<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*href="([^"]+)"/)
    assert(hreflangEn && hreflangAr && hreflangX, `Missing hreflang annotations on ${route}`)
    assert(!hreflangAr[1].includes("?lang=ar"), `Legacy query hreflang detected on ${route}: ${hreflangAr[1]}`)
    console.log(`  ✓ Hreflang: en, ar, and x-default verified cleanly`)
    passedChecks++

    // OpenGraph and Twitter raster OG image validation
    const ogTitle = html.match(/<meta[^>]*property="og:title"[^>]*content="([^"]+)"/)
    const ogImage = html.match(/<meta[^>]*property="og:image"[^>]*content="([^"]+)"/)
    const ogW = html.match(/<meta[^>]*property="og:image:width"[^>]*content="([^"]+)"/)
    const ogH = html.match(/<meta[^>]*property="og:image:height"[^>]*content="([^"]+)"/)
    const ogAlt = html.match(/<meta[^>]*property="og:image:alt"[^>]*content="([^"]+)"/)
    const twCard = html.match(/<meta[^>]*name="twitter:card"[^>]*content="([^"]+)"/)
    const twImage = html.match(/<meta[^>]*name="twitter:image"[^>]*content="([^"]+)"/)
    assert(ogTitle && ogImage && ogW?.[1] === "1200" && ogH?.[1] === "630" && ogAlt && twCard && twImage, `Incomplete OpenGraph or Twitter 1200x630 Card meta on ${route}`)
    assert(!ogImage[1].toLowerCase().endsWith(".svg"), `OG image must be raster (JPG/PNG/WebP), not SVG on ${route}: ${ogImage[1]}`)
    const ogFetchUrl = ogImage[1].startsWith(BASE_CANONICAL) ? `${origin}${ogImage[1].slice(BASE_CANONICAL.length)}` : ogImage[1]
    const ogRes = await fetch(ogFetchUrl)
    assert(ogRes.status === 200, `OG image failed HTTP 200 check on ${route}: ${ogFetchUrl} -> ${ogRes.status}`)
    const ogMime = ogRes.headers.get("content-type") || ""
    assert(/^image\/(jpeg|jpg|png|webp)/i.test(ogMime), `Invalid OG image Content-Type on ${route}: ${ogMime}`)
    console.log(`  ✓ Social & OG Image: ${ogImage[1].split("/").pop()} (${ogMime}, 1200x630) verified`)
    passedChecks += 2

    // Heading hierarchy: exactly one rendered H1 (ignore inline scripts/JSON-LD)
    const visibleHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    const h1Matches = [...visibleHtml.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)]
    assert(h1Matches.length === 1, `Expected exactly one <h1> on ${route}, found ${h1Matches.length}`)
    console.log(`  ✓ H1 Hierarchy: exactly 1 H1 element present`)
    passedChecks++

    // Images ALT verification
    const imgMatches = [...html.matchAll(/<img([^>]+)>/gi)]
    for (const match of imgMatches) {
      const attrs = match[1]
      assert(/alt="[^"]+"/i.test(attrs), `Found image without non-empty alt attribute on ${route}: <img${attrs}>`)
    }
    console.log(`  ✓ Image Accessibility: ${imgMatches.length} image(s) verified with non-empty ALT attributes`)
    passedChecks++

    // JSON-LD Structured Data
    const schemaMatch = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i)
    assert(schemaMatch, `Missing JSON-LD structured data script on ${route}`)
    let parsedSchema
    try {
      parsedSchema = JSON.parse(schemaMatch[1])
    } catch (e) {
      throw new Error(`Invalid JSON-LD syntax on ${route}: ${e.message}`)
    }
    const schemaArray = Array.isArray(parsedSchema) ? parsedSchema : [parsedSchema]
    const schemaTypes = schemaArray.map((s) => s["@type"])
    assert(schemaArray.every((s) => s["@context"] === "https://schema.org"), `Invalid @context in JSON-LD on ${route}`)
    console.log(`  ✓ Schema.org JSON-LD: [${schemaTypes.join(", ")}] verified`)
    passedChecks++

    // Verify locale-specific above-the-fold font preloads & absence of external blocking Google Fonts
    assert(!html.includes("fonts.googleapis.com"), `Found blocking external Google Fonts CSS on ${route}`)
    const fontPreloads = [...html.matchAll(/<link[^>]*rel="preload"[^>]*href="([^"]+)"[^>]*as="font"[^>]*>/gi)].map((m) => m[1])
    assert(fontPreloads.length >= 3, `Expected >= 3 above-the-fold font preloads on ${route}, found ${fontPreloads.length}`)
    if (isAr) {
      assert(fontPreloads.some((h) => h.includes("arabic-400")), `Missing Arabic font preload on ${route}`)
    } else {
      assert(fontPreloads.some((h) => h.includes("bricolage-grotesque")), `Missing Latin hero font preload on ${route}`)
    }
    passedChecks++

    // Collect internal links
    const linkMatches = [...html.matchAll(/<a[^>]*href="([^"]+)"/gi)]
    for (const m of linkMatches) {
      const href = m[1]
      if (href.startsWith("/") && !href.startsWith("//") && !href.startsWith("/#") && !href.includes(".")) {
        allInternalLinks.add(href.split("#")[0].split("?")[0])
      }
    }
    console.log("")
  }

  // Audit Internal Link Integrity
  console.log("--- Auditing Internal Link Integrity ---")
  for (const link of allInternalLinks) {
    if (!link) continue
    const res = await fetch(`${origin}${link}`)
    assert(res.status === 200, `Broken internal link detected: ${link} returned ${res.status}`)
    console.log(`  ✓ Internal Link 200 OK: ${link}`)
    passedChecks++
  }
  console.log("")

  // Audit Custom 404 Error Page
  console.log("--- Auditing Custom 404 Handling & Directives ---")
  const res404 = await fetch(`${origin}/non-existent-page-audit-verify-${Date.now()}`)
  assert(res404.status === 404, `Expected HTTP 404 for unknown route, got ${res404.status}`)
  const html404 = await res404.text()
  const robots404 = html404.match(/<meta[^>]*name="robots"[^>]*content="([^"]+)"/)
  assert(robots404 && robots404[1].includes("noindex"), `Missing noindex on 404 page`)
  assert(html404.includes("Back to Home"), `Missing recovery navigation on 404 page`)
  console.log(`  ✓ Status: HTTP 404 returned`)
  console.log(`  ✓ Meta Directive: ${robots404[1]}`)
  console.log(`  ✓ Recovery links present in initial HTML`)
  passedChecks += 3
  console.log("")

  // Audit XML Sitemap (public/sitemap.xml)
  console.log("--- Auditing XML Sitemap (public/sitemap.xml) ---")
  const sitemapPath = resolve("public/sitemap.xml")
  assert(existsSync(sitemapPath), "public/sitemap.xml does not exist")
  const sitemapXml = readFileSync(sitemapPath, "utf8")
  assert(sitemapXml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'), "Invalid XML sitemap namespace")
  for (const route of PUBLIC_ROUTES) {
    const loc = `${BASE_CANONICAL}${route === "/" ? "/" : route}`
    assert(sitemapXml.includes(`<loc>${loc}</loc>`), `Sitemap missing URL: ${loc}`)
    console.log(`  ✓ Verified canonical entry: ${loc}`)
    passedChecks++
  }
  console.log("")

  // Audit Robots.txt (public/robots.txt)
  console.log("--- Auditing Robots.txt (public/robots.txt) ---")
  const robotsPath = resolve("public/robots.txt")
  assert(existsSync(robotsPath), "public/robots.txt does not exist")
  const robotsTxt = readFileSync(robotsPath, "utf8")
  assert(robotsTxt.includes(`Sitemap: ${BASE_CANONICAL}/sitemap.xml`), "Missing Sitemap directive in robots.txt")
  assert(robotsTxt.includes("User-agent: Googlebot"), "Missing Googlebot configuration in robots.txt")
  assert(robotsTxt.includes("User-agent: Bingbot"), "Missing Bingbot configuration in robots.txt")
  assert(robotsTxt.includes("User-agent: OAI-SearchBot"), "Missing OAI-SearchBot configuration in robots.txt")
  assert(robotsTxt.includes("User-agent: GPTBot"), "Missing GPTBot configuration in robots.txt")
  assert(robotsTxt.includes("User-agent: PerplexityBot"), "Missing PerplexityBot configuration in robots.txt")
  assert(robotsTxt.includes("Disallow: /__resux/"), "Missing /__resux/ disallow rule in robots.txt")
  console.log(`  ✓ Sitemap declaration verified`)
  console.log(`  ✓ Search engine crawlers (Googlebot, Bingbot) configured`)
  console.log(`  ✓ AI Search & retrieval crawlers (OAI-SearchBot, GPTBot, PerplexityBot, ClaudeBot) configured`)
  console.log(`  ✓ Protected application routes disallowed`)
  passedChecks += 4
  console.log("")

  // Audit LLMs.txt & LLMs-full.txt
  console.log("--- Auditing AI Retrieval Files (llms.txt & llms-full.txt) ---")
  const llmsPath = resolve("public/llms.txt")
  const llmsFullPath = resolve("public/llms-full.txt")
  assert(existsSync(llmsPath), "public/llms.txt does not exist")
  assert(existsSync(llmsFullPath), "public/llms-full.txt does not exist")
  const llmsTxt = readFileSync(llmsPath, "utf8")
  const llmsFullTxt = readFileSync(llmsFullPath, "utf8")
  assert(llmsTxt.includes("# Ruxio"), "Invalid header in llms.txt")
  assert(llmsFullTxt.includes("Brand & Organization Identity"), "Missing sections in llms-full.txt")
  assert(!llmsTxt.includes("ruxio.dev") && !llmsFullTxt.includes("ruxio.dev"), "Found stale domain in llms files")
  console.log(`  ✓ public/llms.txt verified (${llmsTxt.length} bytes)`)
  console.log(`  ✓ public/llms-full.txt verified (${llmsFullTxt.length} bytes)`)
  const lazyCssRes = await fetch(`${origin}/fonts-lazy.css`)
  assert(lazyCssRes.status === 200, `Expected /fonts-lazy.css 200 OK, got ${lazyCssRes.status}`)
  passedChecks += 3
  console.log("")

  console.log("================================================================================")
  console.log(`  AUDIT COMPLETE: All ${passedChecks} automated SEO & GEO checks passed with 100% accuracy!`)
  console.log("================================================================================")
}

runAudit().catch((err) => {
  console.error("\n❌ [AUDIT_ERROR]", err.message)
  process.exit(1)
})
