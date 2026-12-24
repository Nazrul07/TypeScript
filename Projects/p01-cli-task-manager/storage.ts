import { existsSync, readFileSync, writeFileSync } from "node:fs";
import type { Task, TaskList } from "./types.ts";

export function saveTasks(filePath: string, tasks: TaskList): void {
    writeFileSync(filePath, JSON.stringify(tasks, null, 2), "utf-8");
}

function parseTask(item: unknown): Task {
    if (typeof item !== "object" ||
        item === null ||
        !("id" in item) ||
        !("title" in item) ||
        !("completed" in item) ||
        !("createdAt" in item)
    ) {
        throw new Error("Invalid Task!");
    }

    if (typeof item.id !== "number" ||
        typeof item.title !== "string" ||
        typeof item.completed !== "boolean" ||
        typeof item.createdAt !== "string"
    ) {
        throw new Error("Invalid task data in JSON file...!");
    }

    const task: Task = {
        id: item.id,
        title: item.title,
        completed: item.completed,
        createdAt: item.createdAt
    };

    if ("dueDate" in item && typeof item.dueDate === "string") {
        task.dueDate = item.dueDate;
    }

    return task;
}

export function loadTasks(filePath: string): TaskList {
    if (!existsSync(filePath)) {
        return [];
    }

    const raw = readFileSync(filePath, "utf-8");
    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
        throw new Error("Invalid tasks file: expected an array");
    }

    return parsed.map(parseTask);
}