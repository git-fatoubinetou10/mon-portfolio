import { motion } from "framer-motion"
import Profile from "../Components/Profile"
import Skills from "../Components/Skills"

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 h-screen flex flex-col justify-center items-center bg-gradient-to-b from-indigo-50 to-white text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold text-indigo-600 mb-4"
        >
          Hello, I am Fabi
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg md:text-xl text-gray-700 max-w-xl"
        >
          A second-year Computer Engineering student and aspiring Web Developer, passionate about modern technologies and intuitive UI/UX design.
        </motion.p>
        <motion.a
          href="/projects"
          whileHover={{ scale: 1.05 }}
          className="mt-6 inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium shadow-md"
        >
          Voir mes projets
        </motion.a>
      </section>

      {/* Profil étudiant */}
      <section className="pt-20">
        <Profile />
      </section>

      {/* Compétences */}
      <section className="pt-20">
        <Skills />
      </section>
    </>
  )
}