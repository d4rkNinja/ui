// The Vercel edge endpoint does not exist under local next start.
export async function localPage(browser) {
  const page = await browser.newPage()
  await page.setRequestInterception(true)
  page.on("request", (request) => {
    if (new URL(request.url()).pathname === "/_vercel/insights/script.js")
      return request.respond({
        status: 200,
        contentType: "application/javascript",
        body: "",
      })
    return request.continue()
  })
  return page
}
