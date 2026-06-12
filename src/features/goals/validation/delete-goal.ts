export function validateDeleteGoal(input: unknown) {
    if (!input || typeof input !== "object") {
      return { error: "Invalid input" };
    }
  
    const data = input as Record<string, unknown>;
  
    if (typeof data.id !== "number") {
      return { error: "id must be a number" };
    }
  
    return {
      data: {
        id: data.id,
      },
    };
  }