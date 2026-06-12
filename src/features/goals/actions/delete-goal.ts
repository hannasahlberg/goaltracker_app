"use server";

import { deleteGoal } from "@/features/goals/mutations";
import { revalidatePath } from "next/cache";
import { DeleteGoalInput } from "../types";

export async function deleteGoalAction(id: DeleteGoalInput) {
  try {
    await deleteGoal(id);

    revalidatePath("/goals");

    return { success: true };
  } catch (error) {
    console.error("deleteGoalAction failed:", error);

    return {
      success: false,
      error: "Could not delete goal",
    };
  }
}