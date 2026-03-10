import { Link } from "react-router-dom"
import { useState } from "react"
import { motion } from "framer-motion"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-indigo-600">My Portfolio</h1>

        {/* Bouton menu mobile */}
        <button
          className="md:hidden p-2 rounded hover:bg-gray-100"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* Menu desktop */}
        <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
          <Link to="/">Home</Link>
          <Link to="/about">À propos</Link>
          <Link to="/projects">Projets</Link>
          <Link to="/contact">Contact</Link>
        </ul>
      </div>

      {/* Menu mobile */}
      {open && (
        <motion.ul
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-4 md:hidden bg-white shadow-md py-4"
        >
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setOpen(false)}>À propos</Link>
          <Link to="/projects" onClick={() => setOpen(false)}>Projets</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </motion.ul>
      )}
    </nav>
  )
}