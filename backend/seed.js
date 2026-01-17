import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Task from "./models/Task.js";
import TaskTransaction from "./models/TaskTransaction.js";

dotenv.config();

const roles = ["ADMIN", "MANAGER", "EMPLOYEE"];
const statuses = ["CREATED", "IN_PROGRESS", "REVIEW", "COMPLETED"];

const taskTitles = [
  "Refactor Dashboard Layout",
  "Implement Task History",
  "Design Landing Page",
  "Analytics Summary API",
  "Optimize MongoDB Queries",
  "Role-Based Access Control",
  "Add Task Filters",
  "Improve Task UI Cards",
  "Setup CI Pipeline",
  "Bug Fix: Status Transition",
  "Create Admin Dashboard",
  "Improve Auth Middleware",
  "Add Activity Feed",
  "Socket.io Presence",
  "Meeting Module Skeleton",
  "Performance Optimization",
  "Pagination for Tasks",
  "Task Search Feature",
  "UI Polish Pass",
  "Deployment Script"
];

const firstNames = ["John", "Jane", "Michael", "Sarah", "David", "Emily", "Robert", "Lisa", "William", "Jessica", "James", "Mary", "Christopher", "Patricia", "Daniel", "Linda", "Matthew", "Barbara", "Anthony", "Elizabeth", "Mark", "Jennifer", "Donald", "Susan", "Steven", "Margaret", "Paul", "Dorothy", "Andrew", "Lisa", "Joshua", "Nancy", "Kenneth", "Karen", "Kevin", "Betty", "Brian", "Helen", "George", "Sandra", "Timothy", "Donna", "Ronald", "Carol", "Jason", "Ruth", "Edward", "Sharon", "Jeffrey", "Michelle"];

const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson", "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores", "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell", "Carter", "Roberts"];

const random = (arr) => arr[Math.floor(Math.random() * arr.length)];


async function seed() {
  try {
    console.log("🔌 Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URL);

    console.log("🧹 Clearing existing data...");
    await User.deleteMany();
    await Task.deleteMany();
    await TaskTransaction.deleteMany();

    console.log("👤 Creating users...");

    const hashedPassword = await bcrypt.hash("password123", 10);

    const users = [];
    for (let i = 1; i <= 50; i++) {
      users.push({
        name: `${firstNames[i-1]} ${lastNames[i-1]}`,
        email: `${firstNames[i-1].toLowerCase()}${lastNames[i-1].toLowerCase()}@kaamkaj.com`,
        password: hashedPassword,
        role:
          i <= 5
            ? "ADMIN"
            : i <= 15
            ? "MANAGER"
            : "EMPLOYEE"
      });
    }

    const createdUsers = await User.insertMany(users);

    const admins = createdUsers.filter(u => u.role === "ADMIN");
    const employees = createdUsers.filter(u => u.role === "EMPLOYEE");

    console.log("📋 Creating tasks...");

    const tasks = [];
    for (let i = 0; i < 20; i++) {
      tasks.push({
        title: taskTitles[i],
        description: `This task focuses on ${taskTitles[i].toLowerCase()} to improve KaamKaj.`,
        status: random(statuses),
        assignedTo: random(employees)._id,
        createdBy: random(admins)._id,
        createdAt: new Date(
          Date.now() - Math.floor(Math.random() * 10) * 86400000
        )
      });
    }

    const createdTasks = await Task.insertMany(tasks);

    console.log("🕒 Creating task transactions...");

    const transactions = [];

    createdTasks.forEach(task => {
      let currentStatus = "CREATED";

      if (task.status !== "CREATED") {
        transactions.push({
          taskId: task._id,
          fromStatus: "CREATED",
          toStatus: "IN_PROGRESS",
          changedBy: task.assignedTo,
          changedAt: new Date(task.createdAt.getTime() + 3600000)
        });
        currentStatus = "IN_PROGRESS";
      }

      if (task.status === "REVIEW" || task.status === "COMPLETED") {
        transactions.push({
          taskId: task._id,
          fromStatus: currentStatus,
          toStatus: "REVIEW",
          changedBy: random(admins)._id,
          changedAt: new Date(task.createdAt.getTime() + 7200000)
        });
        currentStatus = "REVIEW";
      }

      if (task.status === "COMPLETED") {
        transactions.push({
          taskId: task._id,
          fromStatus: "REVIEW",
          toStatus: "COMPLETED",
          changedBy: random(admins)._id,
          changedAt: new Date(task.createdAt.getTime() + 10800000)
        });
      }
    });

    await TaskTransaction.insertMany(transactions);

    console.log("✅ SEEDING COMPLETE");
    console.log("👤 Users:", createdUsers.length);
    console.log("📋 Tasks:", createdTasks.length);
    console.log("🕒 Transaction logs:", transactions.length);

    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
}

seed();