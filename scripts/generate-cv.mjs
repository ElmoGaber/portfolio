import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import PDFDocument from "pdfkit"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const resume = JSON.parse(fs.readFileSync(path.join(root, "app/data/resume.json"), "utf8"))
const outputHtml = path.join(root, "public/Momen-Tarek-CV-Updated.html")
const outputPdf = path.join(root, "public/Momen-Tarek-CV-Updated.pdf")

const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character])

const link = (href, label) => `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`
const experienceMarkup = [...resume.experience]
  .sort((a, b) => dateRank(b.period) - dateRank(a.period))
  .map((item) => `
    <article class="entry">
      <div class="entry-heading"><h3>${escapeHtml(item.title)}</h3><span>${escapeHtml(item.period)}</span></div>
      <p class="meta"><strong>${escapeHtml(item.company)}</strong> · ${escapeHtml(item.location)}</p>
      ${item.stack ? `<p class="stack"><strong>Tech stack:</strong> ${escapeHtml(item.stack)}</p>` : ""}
      <ul>${item.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}</ul>
    </article>`)
  .join("")
const orderedProjects = [...resume.projects].sort((a, b) => Number(b.year) - Number(a.year))
const featuredProjects = orderedProjects.slice(0, 5)
const additionalProjects = orderedProjects.slice(5)
const projectMarkup = featuredProjects
  .map((item) => `
    <article class="entry project">
      <div class="entry-heading"><h3>${escapeHtml(item.name)}</h3><span>${escapeHtml(item.year)}</span></div>
      <p class="stack"><strong>Technologies:</strong> ${escapeHtml(item.stack)}</p>
      <ul>${item.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}</ul>
    </article>`)
  .join("")
const additionalProjectMarkup = additionalProjects
  .map((item) => `<article class="additional-project"><p><strong>${escapeHtml(item.name)} (${escapeHtml(item.year)}):</strong> ${escapeHtml(item.stack)}. ${item.bullets.map(escapeHtml).join(" ")}</p></article>`)
  .join("")
const skillMarkup = resume.skills
  .map((item) => `<p class="skill"><strong>${escapeHtml(item.label)}:</strong> ${escapeHtml(item.value)}</p>`)
  .join("")

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(resume.name)} | Updated CV</title>
<style>
  :root{color-scheme:light;--ink:#172536;--muted:#506174;--accent:#156f78;--rule:#d8e0e7;--paper:#fff;--surface:#f3f7f8}
  *{box-sizing:border-box}
  body{margin:0;background:#e9eff2;color:var(--ink);font:10.5pt/1.48 Arial,Helvetica,sans-serif}
  .resume{max-width:900px;margin:30px auto;padding:48px 58px;background:var(--paper);box-shadow:0 12px 38px #23394c1f}
  header{border-bottom:2px solid var(--accent);padding-bottom:18px;margin-bottom:22px}
  h1{font-size:25pt;line-height:1.1;margin:0 0 6px;letter-spacing:-.4px}
  .headline{font-size:12pt;font-weight:700;color:var(--accent);margin:0 0 10px}
  .contact{display:flex;flex-wrap:wrap;gap:5px 15px;color:var(--muted);font-size:9.5pt}
  a{color:inherit;text-decoration:none}
  section{margin:0 0 20px}
  h2{font-size:12pt;text-transform:uppercase;letter-spacing:1.1px;color:var(--accent);border-bottom:1px solid var(--rule);padding-bottom:5px;margin:0 0 10px}
  h3{font-size:10.5pt;margin:0;font-weight:700}
  p{margin:0 0 5px}
  .entry{margin:0 0 12px;break-inside:avoid}
  .entry-heading{display:flex;justify-content:space-between;align-items:baseline;gap:14px}
  .entry-heading span{white-space:nowrap;color:var(--muted);font-size:9.5pt}\n  .additional-project{margin:0 0 5px;font-size:8.8pt;color:var(--muted);break-inside:avoid}\n  .meta,.stack{font-size:9pt;color:var(--muted)}
  .stack{margin-top:3px}
  ul{margin:4px 0 0;padding-left:18px}
  li{padding-left:1px;margin:0 0 2px}
  .skill{font-size:9.5pt;margin:0 0 5px}
  .compact-list{columns:2;column-gap:26px}
  .compact-list li{break-inside:avoid;margin-bottom:5px}
  .summary{font-size:10.5pt}
  @media(max-width:700px){.resume{margin:0;padding:28px 22px;box-shadow:none}.entry-heading{align-items:flex-start;flex-direction:column;gap:0}.compact-list{columns:1}}
  @page{size:A4;margin:13mm 14mm}
  @media print{body{background:#fff;font-size:9.2pt}.resume{max-width:none;margin:0;padding:0;box-shadow:none}header{margin-bottom:15px;padding-bottom:12px}h1{font-size:21pt}h2{font-size:10.5pt;margin-bottom:7px}section{margin-bottom:13px}.entry{margin-bottom:8px}.entry-heading span,.meta,.stack{font-size:8.3pt}ul{margin-top:2px}li{margin-bottom:1px}a{color:inherit}}
</style>
</head>
<body>
<main class="resume">
  <header>
    <h1>${escapeHtml(resume.name)}</h1>
    <p class="headline">${escapeHtml(resume.headline)}</p>
    <div class="contact"><span>${escapeHtml(resume.location)}</span><span>${escapeHtml(resume.phone)}</span><span>${link(`mailto:${resume.email}`, resume.email)}</span><span>${link(resume.github, "GitHub")}</span><span>${link(resume.website, "Portfolio")}</span></div>
  </header>
  <section><h2>Professional Summary</h2><p class="summary">${escapeHtml(resume.summary)}</p></section>
  <section><h2>Professional Experience</h2>${experienceMarkup}</section>
  <section><h2>Selected Projects</h2>${projectMarkup}</section>\n  <section><h2>Additional Relevant Projects</h2>${additionalProjectMarkup}</section>\n  <section><h2>Education</h2>${resume.education.map((item) => `<article class="entry"><div class="entry-heading"><h3>${escapeHtml(item.degree)}</h3><span>${escapeHtml(item.period)}</span></div><p class="meta"><strong>${escapeHtml(item.institution)}</strong> · ${escapeHtml(item.location)}</p></article>`).join("")}</section>
  <section><h2>Certifications &amp; Professional Training</h2><ul class="compact-list">${resume.certifications.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>
  <section><h2>Additional Courses</h2><ul class="compact-list">${resume.additionalTraining.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>
  <section><h2>Technical Skills</h2>${skillMarkup}</section>
  <section><h2>Achievements &amp; Volunteering</h2><ul>${resume.achievements.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>
  <section><h2>Languages</h2><p>${escapeHtml(resume.languages)}</p></section>
</main>
</body>
</html>`

function dateRank(period) {
  if (/present/i.test(period)) return 999999
  const matches = [...period.matchAll(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)?\s*(20\d{2})/gi)]
  if (!matches.length) return 0
  const last = matches[matches.length - 1]
  const month = last[1] ? new Date(`${last[1]} 1, ${last[2]}`).getMonth() + 1 : 0
  return Number(last[2]) * 100 + month
}

fs.writeFileSync(outputHtml, html)

const doc = new PDFDocument({ size: "A4", margins: { top: 38, right: 46, bottom: 44, left: 46 }, bufferPages: true, info: { Title: `${resume.name} - Updated CV`, Author: resume.name, Subject: "Curriculum Vitae" } })
const stream = fs.createWriteStream(outputPdf)
doc.pipe(stream)
const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right
const bottom = () => doc.page.height - doc.page.margins.bottom
const accent = "#156f78"
const ink = "#172536"
const muted = "#506174"

function ensureSpace(height) {
  if (doc.y + height > bottom()) doc.addPage()
}
function section(title) {
  ensureSpace(34)
  doc.moveDown(0.42)
  doc.font("Helvetica-Bold").fontSize(10.5).fillColor(accent).text(title.toUpperCase(), { characterSpacing: 0.8 })
  doc.moveDown(0.15)
  const y = doc.y
  doc.moveTo(doc.page.margins.left, y).lineTo(doc.page.width - doc.page.margins.right, y).lineWidth(0.55).strokeColor("#d8e0e7").stroke()
  doc.moveDown(0.45)
}
function bodyText(text, { font = "Helvetica", size = 8.7, color = ink, indent = 0, gap = 2 } = {}) {
  doc.font(font).fontSize(size).fillColor(color)
  const height = doc.heightOfString(text, { width: pageWidth - indent, lineGap: gap })
  ensureSpace(height + 3)
  doc.text(text, { width: pageWidth - indent, lineGap: gap, indent })
  doc.moveDown(0.06)
}
function bullet(text) {
  const width = pageWidth - 12
  doc.font("Helvetica").fontSize(8.35)
  const height = doc.heightOfString(text, { width: width - 9, lineGap: 1.2 })
  ensureSpace(height + 3)
  const y = doc.y + 3
  doc.circle(doc.page.margins.left + 3, y + 3, 1.45).fill(accent)
  doc.fillColor(ink).text(text, doc.page.margins.left + 12, y, { width: width - 9, lineGap: 1.2 })
  doc.moveDown(0.06)
}
function entryHeading(title, period, meta) {
  const titleWidth = pageWidth - doc.widthOfString(period, { font: "Helvetica", size: 8.3 }) - 12
  doc.font("Helvetica-Bold").fontSize(9).fillColor(ink).text(title, { width: titleWidth, continued: true })
  doc.font("Helvetica").fontSize(8.3).fillColor(muted).text(`  ${period}`, { width: pageWidth - titleWidth, align: "right" })
  bodyText(meta, { size: 8.1, color: muted, gap: 1 })
}
function resumeEntry(item, project = false) {
  const estimate = 28 + (item.stack ? 17 : 0) + item.bullets.reduce((sum, text) => sum + doc.heightOfString(text, { width: pageWidth - 12, font: "Helvetica", size: 8.35, lineGap: 1.2 }) + 5, 0)
  ensureSpace(Math.min(estimate, doc.page.height - doc.page.margins.top - doc.page.margins.bottom))
  entryHeading(project ? item.name : item.title, project ? item.year : item.period, project ? item.stack : `${item.company} | ${item.location}`)
  if (item.stack && !project) bodyText(`Tech stack: ${item.stack}`, { size: 8, color: muted, gap: 1 })
  if (project) bodyText(`Technologies: ${item.stack}`, { size: 8, color: muted, gap: 1 })
  item.bullets.forEach(bullet)
  doc.moveDown(0.3)
}

// Header
const left = doc.page.margins.left
doc.font("Helvetica-Bold").fontSize(20).fillColor(ink).text(resume.name, { align: "center" })
doc.moveDown(0.1)
doc.font("Helvetica-Bold").fontSize(10.5).fillColor(accent).text(resume.headline, { align: "center" })
doc.moveDown(0.38)
doc.font("Helvetica").fontSize(8.2).fillColor(muted).text(`${resume.location}  |  ${resume.phone}  |  ${resume.email}`, { align: "center" })
doc.text(`GitHub: github.com/ElmoGaber  |  Portfolio: linktr.ee/Momen_Gaber`, { align: "center", link: resume.website })
doc.moveDown(0.4)
doc.moveTo(left, doc.y).lineTo(doc.page.width - doc.page.margins.right, doc.y).lineWidth(1.2).strokeColor(accent).stroke()
doc.moveDown(0.25)

section("Professional Summary")
bodyText(resume.summary, { size: 8.8, gap: 2.1 })
section("Professional Experience")
;[...resume.experience].sort((a, b) => dateRank(b.period) - dateRank(a.period)).forEach((item) => resumeEntry(item))
section("Selected Projects")
featuredProjects.forEach((item) => resumeEntry(item, true))
section("Additional Relevant Projects")
additionalProjects.forEach((item) => bodyText(`${item.name} (${item.year}) | ${item.stack} - ${item.bullets.join(" ")}`, { size: 7.9, color: ink, gap: 1.2 }))
section("Education")
resume.education.forEach((item) => {
  ensureSpace(38)
  entryHeading(item.degree, item.period, `${item.institution} | ${item.location}`)
  doc.moveDown(0.25)
})
section("Certifications & Professional Training")
resume.certifications.forEach(bullet)
section("Additional Courses")
resume.additionalTraining.forEach(bullet)
section("Technical Skills")
resume.skills.forEach((item) => bodyText(`${item.label}: ${item.value}`, { size: 8.35, gap: 1.5 }))
section("Achievements & Volunteering")
resume.achievements.forEach(bullet)
section("Languages")
bodyText(resume.languages, { size: 8.7 })

doc.end()
await new Promise((resolve, reject) => {
  stream.on("finish", resolve)
  stream.on("error", reject)
})
console.log(`Generated ${path.relative(root, outputHtml)} and ${path.relative(root, outputPdf)}`)
