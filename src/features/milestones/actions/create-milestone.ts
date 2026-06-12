"use server";

import {prisma } from "@/lib/prisma";
import type { CreateMilestoneInput } from "../types";

export default async function createMilestone({goalId, title}: CreateMilestoneInput) {
    return prisma.milestone.create({
        data: {
            goalId,
            title,
        },
    });

}