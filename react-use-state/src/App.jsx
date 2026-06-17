import { useState } from 'react'

const languages = [
  {
    title: "HTML",
    description: "Struttura delle pagine web"
  },
  {
    title: "CSS",
    description: "Stile delle pagine web"
  },
  {
    title: "JavaScript",
    description: "Interattività delle pagine web"
  }
]

function App() {
  return (
    <>
      {languages.map((lang, index) => (
        <div key={index}>
          <button>{lang.title}</button>
          <p>{lang.description}</p>
        </div>
      ))}
    </>
  )
}

export default App
