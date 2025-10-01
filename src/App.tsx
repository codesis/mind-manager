import React, { useState } from "react";
import TaskForm from "./components/TaskForm";
import JournalForm from "./components/JournalForm";
import { Task } from "./utils/filterTasks";

export default function App() {
  const [showJournalForm, setShowJournalForm] = useState(false)
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([])

  type JournalEntry = {
    id: string
    text: string
    date: string
  }

  const handleAddEntry = (entry: JournalEntry) => {
    setJournalEntries(entries => [entry, ...entries])
  }

  function downloadJournalAsText(entries: JournalEntry[]) {
    if (!entries.length) return

    const textContent = entries
      .map(
        entry =>
          `🕓 ${new Date(entry.date).toLocaleString()}\n${entry.text}\n\n---\n`
      )
      .join("")

    const blob = new Blob([textContent], { type: "text/plain" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = "journal-notes.txt"
    link.click()
  }


  const [tasks, setTasks] = useState<Task[]>([
  {
    id: "1",
    text: "Take a walk in the park",
    done: false,
    priority: "medium",
  },
  {
    id: "2",
    text: "Start journaling",
    done: false,
    priority: "high",
  },
  {
    id: "3",
    text: "Read a book",
    done: false,
    priority: "low",
  },
])

  const handleAdd = (text: string) => {
    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, done: false, priority: "medium" },
    ]);
  };

  const handleToggleDone = (id: string) => {
    setTasks(tasks =>
      tasks.map(task =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    )
  }

  const handleDeleteTask = (id: string, isTask: boolean) => {

    isTask ? setTasks(tasks => tasks.filter(task => task.id !== id))
    : setJournalEntries(entries => entries.filter(entry => entry.id !== id))
  }

  function copyTasksToClipboardForAppleNotes(tasks: Task[]) {
    const text = tasks
      .map(task => `${task.text}`)
      .join("\n")

    navigator.clipboard.writeText(text)
      .then(() => alert("Tasks copied! Paste into Notes and press Cmd + Shift + L to convert to checklist."))
      .catch(err => console.error("Clipboard write failed", err))
  }

  return (
    <main className="flex flex-col items-center gap-7 pt-10 pb-10">
      <h1 className="text-4xl">Mind Manager</h1>
      <button
        onClick={() => setShowJournalForm(prev => !prev)}
        >
        {showJournalForm ? "Switch to Task Form" : "Switch to Journal Form"}
      </button>

      {showJournalForm ? (
        <>
          <JournalForm onAddEntry={handleAddEntry} />

          <ul className="space-y-2 mt-4">
            {journalEntries.map(entry => (
              <li
                key={entry.id}
                className="p-2 border rounded-lg bg-yellow-50 text-gray-800 w-2xl flex flex-col"
              >
                <div className="text-sm text-gray-500">
                  {new Date(entry.date).toLocaleString()}
                </div>
                <p className="whitespace-pre-wrap">{entry.text}</p>
                <button onClick={() => handleDeleteTask(entry.id, false)} className="remove self-end mt-5">Remove</button>
              </li>
            ))}
          </ul>
          {journalEntries.length != 0 ? 
            <button
              onClick={() => downloadJournalAsText(journalEntries)}
              >
              Download Journal entries
            </button>
            : null
          }

        </>
      ) : (
      <>
        <TaskForm onAdd={handleAdd} />
          <ul className="min-w-xl">
            {tasks.map((task) => (
              <li key={task.id} className="flex justify-between items-center mb-2">
                <input
                  type="checkbox"
                  id="task-checkbox"
                  checked={task.done}
                  onChange={() => handleToggleDone(task.id)}
                  className="h-7 w-7 accent-cyan-950"
                />
                <span className="text-2xl">{task.text}</span>
                <div className="space-x-2">
                  <button onClick={() => handleToggleDone(task.id)}>Mark as done</button>
                  <button onClick={() => handleDeleteTask(task.id, true)} className="remove">Remove</button>
                </div>
              </li>
            ))}
          </ul>
          {tasks.length != 0 ? 
            <button
              onClick={() => copyTasksToClipboardForAppleNotes(tasks)}
              >
              Copy Task list
            </button>
            : null
          }
        </>
      )}
    </main>
  );
}
