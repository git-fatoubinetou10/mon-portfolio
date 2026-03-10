import { motion } from "framer-motion"

export default function ProjectCard({ title, description, image, link }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-blue-100 shadow-lg rounded-xl overflow-hidden"
    >
      <img src={image} alt={title} className="w-full h-48 object-cover" />

      <div className="p-4">
        <h3 className="text-xl font-bold text-indigo-600">{title}</h3>
        <p className="text-gray-700 mt-2">{description}</p>

        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Voir le projet
        </a>
      </div>
    </motion.div>
  )
}