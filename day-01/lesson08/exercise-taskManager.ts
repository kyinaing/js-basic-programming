//Task 10: Building a Mini App with TypeScript (Hardest)
//Goal: Combine everything you've learned and add basic TypeScript types.
console.log("Hello! The script is definitely running.");

interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  dueDate?: string;
}

interface GroupTasksByPriority {
  high: Task[];
  medium: Task[];
  low: Task[];
}

interface Summary {
  total: number;
  completed: number;
  pending: number;
}

const taskManager = {
  tasks: [] as Task[], // TypeScript: array of Task objects
  nextId: 1,

  addTask(
    title: string,
    priority: "low" | "medium" | "high",
    dueDate?: string
  ): void {
    const task: Task = {
      id: this.nextId++,
      title,
      completed: false,
      priority,
    };
    if (dueDate) {
      task.dueDate = dueDate;
    }
    this.tasks.push(task);
    const dueInfo = dueDate ? `due: ${dueDate}` : "";
    console.log(`Added: ${task.title} (${task.priority} priority ${dueInfo})`);
    // if (dueDate) {
    //   console.log(
    //     `Added: ${this.task.title} (${this.task.priority} priority, due: ${dueDate})`
    //   );
    // } else console.log(`Added: ${this.task.title} (${this.task.priority} priority)`);
  },
  completeTask(title: string): void {
    const searchName = title.trim().toLowerCase();
    const task = this.tasks.find((t: Task) => t.title.toLowerCase() === searchName);
    if (task) {
      task.completed = true;
      console.log(`Completed task: ${task.title}`);
    } else {
      console.log(`Task "${title}" not found.`);
    }
  },
  getTasksByPriority(priority: "low" | "medium" | "high"): Task[] {
    const filterTask = this.tasks.filter(
      (task: Task) => task.priority === priority && !task.completed
    );
    const capitalizedPriority =
      priority.charAt(0).toUpperCase() + priority.slice(1);
    console.log(
      `${capitalizedPriority} priority tasks: ${JSON.stringify(filterTask)}`
    );
    return filterTask;
  },
  groupTasksByPriority(): GroupTasksByPriority {
    const initialGroups: GroupTasksByPriority = {
      high: [],
      medium: [],
      low: [],
    };
    return this.tasks.reduce((acc: GroupTasksByPriority, task: Task) => {
      //   let priority = "high";
      //   if (task.priority === "medium") priority = "medium";
      //   else if (task.priority === "low") priority = "low";

      //   if (!acc[priority]) {
      //     acc[priority] = [];
      //   }

      acc[task.priority].push(task);
      return acc;
    }, initialGroups);
  },
  getSummary(): Summary {
    return this.tasks.reduce(
      (acc: Summary, task: Task) => {
        acc.total++;
        task.completed ? acc.completed++ : acc.pending++;
        return acc;
      },
      { total: 0, completed: 0, pending: 0 }
    );
  },
};
console.log("This is my Task");

taskManager.addTask("Buy groceries", "high");
console.log(taskManager.tasks, taskManager.nextId)
taskManager.addTask("Read book", "low");
console.log(taskManager.tasks, taskManager.nextId)
taskManager.addTask("Call mom", "medium", "2024-01-15");
console.log(taskManager.tasks, taskManager.nextId)
taskManager.completeTask("Buy groceries");
taskManager.getTasksByPriority("high");
taskManager.getTasksByPriority("low");
console.log(taskManager.groupTasksByPriority());
console.log("Summary: ", taskManager.getSummary());
