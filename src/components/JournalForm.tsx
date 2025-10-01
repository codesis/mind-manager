import React, { useState } from "react"

type JournalEntry = {
  id: string
  text: string
  date: string
}

type Props = {
  onAddEntry: (entry: JournalEntry) => void
}

const JournalForm = ({ onAddEntry }: Props) => {
  const [text, setText] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return

    onAddEntry({
      id: crypto.randomUUID(),
      text,
      date: new Date().toISOString(),
    })
    setText("")
  }

  return (
    <form className="space-y-2 flex flex-col" onSubmit={handleSubmit}>
      <h2 className="text-xl font-bold">Journal Entry</h2>
      <textarea
        id="journal-entry"
        className="w-full border p-2 rounded bg-white min-w-xl"
        placeholder="What’s on your mind?"
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button type="submit" className="self-end">
        Save Entry
      </button>
    </form>
  )
}

export default JournalForm
