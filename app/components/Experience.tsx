"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FaBriefcase, FaCode, FaMobileAlt, FaPaintBrush, FaChevronDown, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa"
import resume from "../data/resume.json"
import { useLanguage } from "../providers/language-provider"

const experiences = [...resume.experience].sort((a, b) => {
  const startDate = (period: string) => {
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    const match = period.match(/([A-Za-z]{3})\s+((?:19|20)\d{2})/)
    const year = Number(match?.[2] ?? period.match(/(?:19|20)\d{2}/)?.[0] ?? 0)
    const month = match ? monthNames.indexOf(match[1]) : 0
    return year * 12 + month
  }
  return startDate(b.period) - startDate(a.period)
})

function getExperienceIcon(title: string) {
  if (/design|ui\/ux/i.test(title)) return <FaPaintBrush />
  if (/mobile|flutter|dart/i.test(title)) return <FaMobileAlt />
  if (/developer|engineer|AI/i.test(title)) return <FaCode />
  return <FaBriefcase />
}

export default function Experience() {
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const { t } = useLanguage()

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground">{t("experienceTitle")}</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{t("experienceSubtitle")}</p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {experiences.map((exp, index) => {
            const isExpanded = expandedId === index
            const workType = /freelanc/i.test(exp.title) ? "Freelance" : /intern/i.test(exp.title) ? "Internship" : /mentor/i.test(exp.title) ? "Mentorship" : "Employment"
            return (
              <motion.article key={`${exp.company}-${exp.title}-${exp.period}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: Math.min(index * 0.035, 0.3) }} viewport={{ once: true }} className="bg-card rounded-lg overflow-hidden shadow-md border border-border">
                <button type="button" aria-expanded={isExpanded} onClick={() => setExpandedId(isExpanded ? null : index)} className="w-full text-left bg-gradient-to-r from-primary/80 to-primary p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
                  <div className="flex justify-between items-center gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="bg-white p-2 rounded-full text-primary shrink-0">{getExperienceIcon(exp.title)}</span>
                      <span className="min-w-0">
                        <span className="text-white text-lg sm:text-xl font-semibold block">{exp.title}</span>
                        <span className="flex flex-wrap gap-x-4 gap-y-1 text-white/80 text-sm mt-1">
                          <span className="flex items-center gap-1"><FaBriefcase className="text-xs" />{exp.company}</span>
                          <span className="flex items-center gap-1"><FaCalendarAlt className="text-xs" />{exp.period}</span>
                          <span className="flex items-center gap-1"><FaMapMarkerAlt className="text-xs" />{exp.location}</span>
                        </span>
                      </span>
                    </div>
                    <span className="text-white text-xs font-medium border border-white/40 rounded-full px-2 py-1 shrink-0 hidden sm:inline">{workType}</span>
                    <motion.span className="text-white shrink-0" animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.25 }}><FaChevronDown aria-hidden="true" /></motion.span>
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isExpanded && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                    <div className="p-6 bg-card">
                      <span className="sm:hidden inline-flex text-xs font-medium border border-border rounded-full px-2 py-1 mb-4 text-muted-foreground">{workType}</span>
                      {exp.stack && <p className="text-sm text-primary font-medium mb-4"><span className="text-muted-foreground">Tech stack: </span>{exp.stack}</p>}
                      <ul className="space-y-3">{exp.bullets.map((bullet, bulletIndex) => <li key={bulletIndex} className="flex items-start gap-2 text-card-foreground"><span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 shrink-0" /><span>{bullet}</span></li>)}</ul>
                    </div>
                  </motion.div>}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} viewport={{ once: true }} className="text-center mt-12">
          <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/cv`} className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full hover:bg-accent transition duration-300 shadow-lg shadow-primary/20">{t("viewFullResume")}</a>
        </motion.div>
      </div>
    </section>
  )
}
