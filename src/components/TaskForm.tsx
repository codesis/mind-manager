import React, { useState } from "react";

type Props = {
  onAdd: (text: string) => void;
};

export default function TaskForm({ onAdd }: Props) {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 justify-start pt-3 pb-3 bg-transparent max-w-2xl min-w-xl">
      <label htmlFor="task-input">Task to do</label>
      <input
        id="task-input"
        className="min-h-12 rounded-lg border-gray-500 border-2 p-2 bg-white"
        value={text}
        onChange={(e) => setText(e.target.value)}
        autoComplete="off"
        placeholder="Add task..."
      />
      <button className="self-end" type="submit">Add</button>
    </form>
  );
}
