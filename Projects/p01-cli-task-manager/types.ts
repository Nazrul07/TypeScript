export interface Task {
    readonly id: number;        // System-owned, cannot be overwritten
    title: string;
    completed: boolean;
    readonly createdAt: string; // Immutable creation timestamp
    dueDate?: string;           // Optional property (string | undefined)
}

export interface NewTaskInput {
    title: string;              // Only what the caller supplier
    dueDate?: string;
}

export type TaskList = readonly Task[]; // Forces pure, non-mutating functions
