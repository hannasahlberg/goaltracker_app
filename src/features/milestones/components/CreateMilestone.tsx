"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import createMilestone from "@/features/milestones/actions/create-milestone";

export default function CreateMilestone({
  goalId,
}: {
  goalId: number;
}) {
  const [title, setTitle] = useState("");

  const handleSubmit = async () => {
    if (!title.trim()) return;
  
    await createMilestone({ goalId, title });
  
    setTitle("");
  };

  return (
    <div className="flex flex-row justify-between">
      <input
        value={title}
        placeholder="Lägg till delmål"
        onChange={(e) => setTitle(e.target.value)}
      />

      <Button
        title="Lägg till"
        onClick={handleSubmit}
      />
    </div>
  );
}