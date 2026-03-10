import { motion } from "framer-motion"
import profileImage from "../assets/profile.png"

export default function Profile() {
  return (
    <section className="max-w-4xl mx-auto mt-20 p-6 bg-white shadow-lg rounded-xl flex flex-col md:flex-row items-center gap-6">
      <motion.img
        src={profileImage}
        alt="Profil"
        className="w-40 h-40 rounded-full object-cover border-4 border-indigo-600"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      />
      <motion.div
        className="flex-1"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <h2 className="text-3xl font-bold text-indigo-600 mb-2">Fatou Binetou Mbengue</h2>
        <p className="text-gray-700 mb-2">
          Étudiante en <span className="font-semibold">L2 Génie Informatique</span>
        </p>
        <p className="text-gray-700 mb-2">UNIPRO Dakar</p>
        <p className="text-gray-700 mb-4">
          Passionnée par le développement web, les interfaces modernes et les technologies front-end.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm">React</span>
          <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm">JavaScript</span>
          <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm">TailwindCSS</span>
          <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm">Git / GitHub</span>
        </div>
      </motion.div>
    </section>
  )
}