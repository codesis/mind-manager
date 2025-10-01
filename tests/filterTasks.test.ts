import { filterTasks, Task } from "../src/utils/filterTasks";
import { expect, test } from "vitest";

const mockTasks: Task[] = [
  { id: "1", text: "Test 1", done: true, priority: "high" },
  { id: "2", text: "Test 2", done: false, priority: "low" },
];

test("filters done tasks", () => {
  const result = filterTasks(mockTasks, "done");
  expect(result).toHaveLength(1);
  expect(result[0].id).toBe("1");
});

test("filters not-done tasks", () => {
  const result = filterTasks(mockTasks, "not-done");
  expect(result).toHaveLength(1);
  expect(result[0].id).toBe("2");
});

test("returns all tasks when status is all", () => {
  const result = filterTasks(mockTasks, "all");
  expect(result).toHaveLength(2);
});
