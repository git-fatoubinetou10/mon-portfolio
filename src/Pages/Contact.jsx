import { useState } from "react"

export default function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = e => {
    e.preventDefault()
    alert("Message envoyé !")
  }

  return (
    <section className="pt-20 max-w-xl mx-auto p-10">
      <h1 className="text-4xl font-bold mb-6 text-indigo-600 text-center">Contact</h1>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <input type="text" placeholder="Nom" value={name} onChange={e => setName(e.target.value)}
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600" />
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)}
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600" />
        <textarea placeholder="Message" value={message} onChange={e => setMessage(e.target.value)}
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600" />
        <button className="bg-indigo-600 text-white p-3 rounded-lg mt-2 hover:bg-indigo-700 transition-colors">
          Envoyer
        </button>
      </form>
    </section>
  )
}