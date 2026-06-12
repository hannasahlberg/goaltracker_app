"use server";

import { createGoal } from "@/features/goals/mutations"
import { revalidatePath } from "next/cache";
import { validateCreateGoal } from "@/features/goals/validation/create-goal";

export async function createGoalAction(input: unknown) {
  const result = validateCreateGoal(input);

  if ("error" in result) {
    return {
      success: false,
      error: result.error,
    };
  }

  try {
    const goal = await createGoal(result.data);

    revalidatePath("/goals");

    return {
      success: true,
      data: goal,
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      error: "Could not create goal",
    };
  }
}