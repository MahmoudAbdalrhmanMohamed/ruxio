async function test() {
  const port = process.env.PORT || 3001;
  const routes = ['/', '/ar', '/work', '/ar/work', '/services', '/ar/services', '/resux', '/ar/resux', '/contact', '/ar/contact'];
  for (const r of routes) {
    try {
      const res = await fetch(`http://localhost:${port}` + r);
      const text = await res.text();
      const htmlTag = text.match(/<html[^>]*>/i)?.[0];
      const canonicalMatch = text.match(/<link[^>]*rel="canonical"[^>]*>/i)?.[0];
      const hreflangCount = (text.match(/hreflang=/g) || []).length;
      console.log(`${r} -> status: ${res.status} | html: ${htmlTag} | canonical: ${canonicalMatch} | hreflang count: ${hreflangCount}`);
    } catch (err) {
      console.error(`${r} -> error: ${err.message}`);
    }
  }
}
test();
