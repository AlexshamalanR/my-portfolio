import React from 'react'
import { motion } from 'framer-motion'
import {
  SiReact, SiAngular, SiTypescript, SiJavascript, SiHtml5, SiCss3,
  SiNodedotjs, SiExpress, SiPython, SiDotnet, SiCsharp,
  SiPostgresql, SiMysql, SiMongodb, SiOpenai,
  SiAmazonaws, SiAmazons3, SiAwslambda, SiAmazoncloudwatch, SiAmazonec2,
  SiGooglecloud, SiDocker, SiPm2, SiElasticstack, SiGit, SiGithub
} from 'react-icons/si'
import {
  FaServer, FaDatabase, FaTools, FaCode, FaDesktop, FaPlug, FaRobot, FaSync, FaExchangeAlt
} from 'react-icons/fa'

interface Skill {
  name: string
  icon: React.ElementType
  color: string
}

const skillCategories = [
  {
    title: "🎨 Frontend",
    icon: FaDesktop,
    skills: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Angular", icon: SiAngular, color: "#DD0031" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss3, color: "#1572B6" }
    ]
  },
  {
    title: "🚀 Backend",
    icon: FaServer,
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", icon: SiExpress, color: "#ffffff" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "ASP.NET Core", icon: SiDotnet, color: "#512BD4" },
      { name: "C#", icon: SiCsharp, color: "#9B4F96" }
    ]
  },
  {
    title: "🗃️ Databases",
    icon: FaDatabase,
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "SQL", icon: FaDatabase, color: "#CC2927" },
      { name: "PL/pgSQL", icon: SiPostgresql, color: "#336791" },
      { name: "Stored Procedures", icon: FaCode, color: "#FF6B6B" }
    ]
  },
  {
    title: "🔗 Integrations",
    icon: FaPlug,
    skills: [
      { name: "NetSuite (Scheduler Sync)", icon: FaSync, color: "#F59E0B" },
      { name: "REST APIs", icon: FaExchangeAlt, color: "#22D3EE" }
    ]
  },
  {
    title: "🤖 AI & Agents",
    icon: FaRobot,
    skills: [
      { name: "ChatGPT Plus", icon: SiOpenai, color: "#10A37F" },
      { name: "Claude Pro", icon: FaRobot, color: "#D97757" },
      { name: "Claude Code", icon: FaRobot, color: "#D97757" },
      { name: "GitHub Copilot", icon: SiGithub, color: "#ffffff" },
      { name: "Cursor", icon: FaCode, color: "#ffffff" },
      { name: "OpenAI Codex", icon: SiOpenai, color: "#10A37F" }
    ]
  },
  {
    title: "☁️ Cloud & Tools",
    icon: FaTools,
    skills: [
      { name: "AWS", icon: SiAmazonaws, color: "#FF9900" },
      { name: "S3", icon: SiAmazons3, color: "#569A31" },
      { name: "Lambda", icon: SiAwslambda, color: "#FF9900" },
      { name: "CloudWatch", icon: SiAmazoncloudwatch, color: "#FF4F8B" },
      { name: "EC2", icon: SiAmazonec2, color: "#FF9900" },
      { name: "GCP", icon: SiGooglecloud, color: "#4285F4" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "PM2", icon: SiPm2, color: "#8B5CF6" },
      { name: "ELK Stack", icon: SiElasticstack, color: "#00BFB3" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#ffffff" }
    ]
  }
]

const SkillBadge = ({ skill }: { skill: Skill }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      viewport={{ once: false }}
      transition={{ duration: 0.5 }}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/30 border border-accent/10 backdrop-blur-sm hover:border-accent/30 transition-all duration-300 group"
      style={{
        boxShadow: `0 0 20px ${skill.color}15`
      }}
    >
      <skill.icon 
        className="text-lg transition-colors duration-300"
        style={{ color: skill.color }}
      />
      <span className="text-sm font-medium text-text group-hover:text-textLight transition-colors duration-300">
        {skill.name}
      </span>
    </motion.div>
  )
}

const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-textLight mb-4">Skills & Technologies</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-12">
          {skillCategories.map((category, index) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="text-xl font-semibold text-textLight/80 mb-6 flex items-center gap-3">
                <category.icon className="text-accent" />
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <SkillBadge key={skill.name} skill={skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
