import {prisma } from "@/lib/prisma";
import type { CreateMilestoneInput } from "@/features/milestones/types";
import type { DeleteMilestoneInput } from "@/features/milestones/types";

export async function createMilestone({goalId, title}: CreateMilestoneInput) {
    return prisma.milestone.create({
        data: {
            goalId,
            title,
        },
    });

}

export async function deleteMilestone({id}: DeleteMilestoneInput) {
    return prisma.milestone.delete({
        where: {
            id,
        },
    });
}