import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { addTask, completeTask, deleteTask, getStats } from "./manager.ts";
import { loadTasks, saveTasks } from "./storage.ts";
import type { TaskList } from "./types.ts";

describe("Project 1 — manager.ts (pure task logic)", () => {
  it("adds a trimmed task with sequential IDs without mutating the original list", () => {
    const initial: TaskList = [];
    const afterFirst = addTask(initial, { title: "  Finish Project 1  " });
    const afterSecond = addTask(afterFirst, {
      title: "Write tests",
      dueDate: "2026-12-25",
    });

    expect(initial).toHaveLength(0);
    expect(afterFirst).toHaveLength(1);
    expect(afterFirst[0]?.id).toBe(1);
    expect(afterFirst[0]?.title).toBe("Finish Project 1");
    expect(afterFirst[0]?.completed).toBe(false);
    expect(afterFirst[0]?.dueDate).toBeUndefined();

    expect(afterSecond[1]?.id).toBe(2);
    expect(afterSecond[1]?.dueDate).toBe("2026-12-25");
  });

  it("rejects empty or whitespace-only titles", () => {
    expect(() => addTask([], { title: "" })).toThrow("Task title cannot be empty");
    expect(() => addTask([], { title: "    " })).toThrow("Task title cannot be empty");
  });

  it("marks a task as completed without mutating the input array", () => {
    const tasks = addTask([], { title: "Learn TS" });
    const updated = completeTask(tasks, 1);

    expect(tasks[0]?.completed).toBe(false);
    expect(updated[0]?.completed).toBe(true);
  });

  it("throws when completing or deleting a non-existent ID", () => {
    const tasks = addTask([], { title: "Only task" });

    expect(() => completeTask(tasks, 99)).toThrow("Task #99 not found");
    expect(() => deleteTask(tasks, 99)).toThrow("Task #99 not found");
  });

  it("deletes a task by ID and computes accurate stats", () => {
    let tasks = addTask([], { title: "Task 1" });
    tasks = addTask(tasks, { title: "Task 2" });
    tasks = completeTask(tasks, 1);

    expect(getStats(tasks)).toEqual({ total: 2, completed: 1, pending: 1 });

    const remaining = deleteTask(tasks, 1);
    expect(remaining).toHaveLength(1);
    expect(remaining[0]?.id).toBe(2);
    expect(getStats(remaining)).toEqual({ total: 1, completed: 0, pending: 1 });
  });
});

describe("Project 1 — storage.ts (safe JSON persistence)", () => {
  const tempDirs: string[] = [];

  function createTempFile(name: string): string {
    const dir = mkdtempSync(join(tmpdir(), "p01-tasks-"));
    tempDirs.push(dir);
    return join(dir, name);
  }

  afterEach(() => {
    while (tempDirs.length > 0) {
      const dir = tempDirs.pop();
      if (dir !== undefined) {
        rmSync(dir, { recursive: true, force: true });
      }
    }
  });

  it("returns an empty array when the JSON file does not exist yet", () => {
    const missingFile = createTempFile("missing.json");
    expect(loadTasks(missingFile)).toEqual([]);
  });

  it("saves and reloads valid tasks cleanly", () => {
    const file = createTempFile("tasks.json");
    const tasks = addTask([], { title: "Persist me", dueDate: "2026-12-31" });

    saveTasks(file, tasks);
    const loaded = loadTasks(file);

    expect(loaded).toEqual(tasks);
  });

  it("rejects corrupted JSON payloads that violate the Task shape", () => {
    const file = createTempFile("corrupted.json");
    writeFileSync(file, JSON.stringify([{ id: "not-a-number", title: 123 }]), "utf-8");

    expect(() => loadTasks(file)).toThrow();
  });
});
