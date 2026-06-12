"use server";

import { createMilestone } from "../migrations"
import { revalidatePath } from "next/cache";

export async function createMilestoneAction(input: unknown) {
  if (
    !input ||
    typeof input !== "object"
  ) {
    return { success: false, error: "Invalid input" };
  }

  const data = input as Record<string, unknown>;

  if (typeof data.goalId !== "number") {
    return { success: false, error: "Invalid goalId" };
  }

  if (typeof data.title !== "string" || data.title.trim() === "") {
    return { success: false, error: "Title is required" };
  }

  try {
    const milestone = await createMilestone({
      goalId: data.goalId,
      title: data.title,
    });

    revalidatePath("/goals");

    return { success: true, data: milestone };
  } catch (error) {
    return { success: false, error: "Could not create milestone" + error};
  }
}