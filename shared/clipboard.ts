export interface ContactFormValues {
  name: string
  email: string
  company: string
  service: string
  timeline: string
  message: string
}

export interface ContactSubmitOutcome {
  ok: boolean
  code?: string
  referenceId?: string
  forwarded?: boolean
}

export function readContactFormValues(formId: string): ContactFormValues | null {
  const doc = globalThis.document
  if (!doc) return null
  const formEl = doc.getElementById(formId)
  if (!formEl || !(formEl instanceof globalThis.HTMLFormElement)) return null

  const data = new globalThis.FormData(formEl)
  return {
    name: String(data.get("name") || "").trim(),
    email: String(data.get("email") || "").trim(),
    company: String(data.get("company") || "").trim(),
    service: String(data.get("service") || "performance").trim(),
    timeline: String(data.get("timeline") || "1-3-months").trim(),
    message: String(data.get("message") || "").trim()
  }
}

export async function submitContactBrief(fields: ContactFormValues): Promise<ContactSubmitOutcome> {
  try {
    const response = await globalThis.fetch("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(fields)
    })
    const result = (await response.json().catch(() => null)) as ContactSubmitOutcome | null
    if (!response.ok || !result || !result.ok) {
      return {
        ok: false,
        code: result && result.code ? result.code : "submit_failed"
      }
    }
    return {
      ok: true,
      referenceId: result.referenceId || "",
      forwarded: Boolean(result.forwarded)
    }
  } catch {
    return { ok: false, code: "submit_failed" }
  }
}

export async function copyTextReliable(text: string): Promise<boolean> {
  if (!text) return false

  try {
    const clip = globalThis.navigator?.clipboard
    if (clip && typeof clip.writeText === "function") {
      await clip.writeText(text)
      return true
    }
  } catch {
    // Fallback below handles restricted contexts or headless browsers
  }

  try {
    const doc = globalThis.document
    if (!doc?.body) return false
    const textarea = doc.createElement("textarea")
    textarea.value = text
    textarea.setAttribute("readonly", "")
    textarea.style.position = "fixed"
    textarea.style.opacity = "0"
    textarea.style.insetInlineStart = "-9999px"
    doc.body.appendChild(textarea)
    textarea.select()
    const ok = doc.execCommand("copy")
    doc.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}
