"use server";

import { prisma } from "@/lib/prisma";
import type { DeleteMilestoneInput } from "../types";

export default async function deleteMilestone({id}: DeleteMilestoneInput) {
    return prisma.milestone.delete({
        where: {
            id,
        },
    });
}