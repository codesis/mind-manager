export type Task = {
  id: string;
  text: string;
  done: boolean;
  priority: "low" | "medium" | "high";
};

export function filterTasks(tasks: Task[], status: "all" | "done" | "not-done") {
  if (status === "done") return tasks.filter((t) => t.done);
  if (status === "not-done") return tasks.filter((t) => !t.done);
  return tasks;
}
