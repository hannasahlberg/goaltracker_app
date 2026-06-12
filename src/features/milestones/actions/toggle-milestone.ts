"use server";

import { prisma } from "@/lib/prisma";

export async function toggleMilestone(milestoneId: number) {
  const milestone = await prisma.milestone.findUnique({
    where: { id: milestoneId },
  });

  if (!milestone) {
    throw new Error("Milestone not found");
  }

  return await prisma.milestone.update({
    where: { id: milestoneId },
    data: {
      done: !milestone.done,
    },
  });
}