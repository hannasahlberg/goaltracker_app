import { prisma } from "@/lib/prisma";

const goalSelect = {
  id: true,
  title: true,
  description: true,
  status: true,
  createdAt: true,
  updatedAt: true,
  milestones: {
    select: {
      id: true,
      title: true,
      done: true,
    },
  },
} as const;

export async function getGoalById(goalId: number) {
  return prisma.goal.findUnique({
    where: {
      id: goalId,
    },
    select: goalSelect,
  });
}

export async function getGoalsByUser(userId: number) {
  return prisma.goal.findMany({
    where: {
      user_id: userId,
    },
    select: goalSelect,
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getCompletedGoalCount(userId: number) {
  return prisma.goal.count({
    where: {
      user_id: userId,
      status: "completed",
    },
  });
}

export async function getActiveGoalCount(userId: number) {
  return prisma.goal.count({
    where: {
      user_id: userId,
      status: "pending",
    },
  });
}