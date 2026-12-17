import { Wrench } from 'lucide-react'
import siteConfig from '../../content/siteConfig.json'
import Badge from '../ui/Badge'
import SectionHeader from '../ui/SectionHeader'

export default function ToolsSkillsSection() {
  return (
    <section id="tools-skills">
      <SectionHeader
        eyebrow="Stack & Capabilities"
        title="Tools & Skills Applied"
        description="End-to-end technical toolkit spanning database engineering, BI semantic modeling, and AI-assisted operational automation."
        icon={Wrench}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {siteConfig.toolsAndSkills.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900/80"
          >
            <h3 className="text-sm font-bold text-indigo-950 dark:text-white">
              {group.category}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Badge key={item} variant="indigo">
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
