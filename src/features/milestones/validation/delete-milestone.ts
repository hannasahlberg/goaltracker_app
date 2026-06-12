"use server";

import { deleteMilestone } from "../migrations";

export async function deleteMilestoneAction(id: number) {
  if (typeof id !== "number") {
    return { success: false, error: "Invalid id" };
  }

  try {
    await deleteMilestone({ id });

    return { success: true };
  } catch (error) {
    return { success: false, error: "Could not delete milestone" + error};
  }
}