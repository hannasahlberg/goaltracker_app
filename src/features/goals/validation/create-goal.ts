

export function validateCreateGoal(input: unknown) {
  if (!input || typeof input !== "object") {
    return { error: "Invalid input" };
  }

  const data = input as Record<string, unknown>;

  // user_id
  if (typeof data.user_id !== "number") {
    return { error: "user_id must be a number" };
  }

  // title
  if (typeof data.title !== "string" || data.title.trim().length < 1) {
    return { error: "title is required" };
  }

  // description (optional)
  if (
    data.description !== undefined &&
    typeof data.description !== "string"
  ) {
    return { error: "description must be a string" };
  }

  // milestones (optional)
  if (data.milestones !== undefined) {
    if (!Array.isArray(data.milestones)) {
      return { error: "milestones must be an array" };
    }

    for (const m of data.milestones) {
      if (!m || typeof m !== "object") {
        return { error: "invalid milestone" };
      }

      const mm = m as Record<string, unknown>;

      if (typeof mm.title !== "string" || mm.title.trim() === "") {
        return { error: "milestone title is required" };
      }
    }
  }

  return {
    data: data as {
      user_id: number;
      title: string;
      description?: string;
      milestones?: { title: string }[];
    },
  };
}