import { motion } from "framer-motion"
import profileImage from "../assets/profile.png"

export default function About() {
  return (
    <section className="pt-20 max-w-5xl mx-auto p-6">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-indigo-600 mb-8 text-center"
      >
        À propos de moi
      </motion.h1>

      <motion.div
        className="flex flex-col md:flex-row items-center gap-6 bg-white shadow-lg rounded-xl p-6"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <img
          src={profileImage}
          alt="Profil"
          className="w-48 h-48 rounded-full object-cover border-4 border-indigo-600"
        />

        <div className="flex-1">
          <p className="text-gray-700 mb-4">
            Bonjour ! Je m'appelle <span className="font-semibold">Fatou Binetou Mbengue</span>, étudiante en <span className="font-semibold">L2 Génie Informatique</span> à l'Univers Professionnel de Dakar. Je suis passionnée par le développement web, le design d’interfaces modernes et l’apprentissage des technologies front-end.
          </p>
          <p className="text-gray-700 mb-4">
            Je suis curieuse, motivée et toujours prête à relever de nouveaux défis techniques. J’aime créer des projets qui allient esthétique et fonctionnalité.
          </p>

          <h3 className="text-indigo-600 font-semibold mb-2">Points forts :</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Développement Web Front-end (React, TailwindCSS)</li>
            <li>Gestion de projets et travail en équipe</li>
            <li>Créativité et design UI/UX</li>
            <li>Apprentissage rapide de nouvelles technologies</li>
          </ul>
        </div>
      </motion.div>
    </section>
  )
}