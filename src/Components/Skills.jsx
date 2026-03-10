import { motion } from "framer-motion"
import { FaReact, FaJsSquare, FaHtml5, FaCss3Alt, FaGitAlt } from "react-icons/fa"

const skills = [
  { name: "React", icon: <FaReact className="text-blue-500 w-8 h-8" />, level: 90 },
  { name: "JavaScript", icon: <FaJsSquare className="text-yellow-500 w-8 h-8" />, level: 85 },
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500 w-8 h-8" />, level: 95 },
  { name: "CSS3 / Tailwind", icon: <FaCss3Alt className="text-blue-600 w-8 h-8" />, level: 90 },
  { name: "Git / GitHub", icon: <FaGitAlt className="text-red-500 w-8 h-8" />, level: 80 },
]

export default function Skills() {
  return (
    <section className="max-w-6xl mx-auto mt-20 p-6">
      <h2 className="text-3xl font-bold text-indigo-600 mb-8 text-center">Compétences & Technologies</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
            className="flex flex-col gap-2 bg-white p-4 rounded-xl shadow-md"
          >
            <div className="flex items-center gap-4">
              {skill.icon}
              <span className="text-lg font-semibold">{skill.name}</span>
            </div>
            <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
              <motion.div
                className="bg-indigo-600 h-3 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${skill.level}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}