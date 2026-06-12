import {prisma } from "@/lib/prisma";
import type { CreateGoalInput, DeleteGoalInput } from "./types";

export async function deleteGoal({ id }: DeleteGoalInput) {
  return prisma.goal.delete({
    where: {
      id,
    },
  });
}

export async function createGoal({
  user_id,
  title,
  description,
  milestones,
}: CreateGoalInput & {
  milestones?: { title: string }[];
}) {
  return prisma.goal.create({
    data: {
      user_id,
      title,
      description,
      milestones: milestones?.length
        ? {
            create: milestones.map((milestone) => ({
              title: milestone.title,
            })),
          }
        : undefined,
    },
    include: {
      milestones: true,
    },
  });
}