"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useState } from "react";
import { createGoalAction } from "@/features/goals/actions/create-goal";

type CreateGoalProps = {
  user_id: number;
};

export default function CreateGoalForm({
  user_id,
}: CreateGoalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [milestones, setMilestones] = useState<string[]>([]);
  const [milestoneInput, setMilestoneInput] = useState("");

  const [success, setSuccess] = useState(false);

  const addMilestone = () => {
    if (!milestoneInput.trim()) return;

    setMilestones((prev) => [...prev, milestoneInput]);
    setMilestoneInput("");
  };

  const removeMilestone = (index: number) => {
    setMilestones((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    await createGoalAction({
      user_id,
      title,
      description,
      milestones: milestones.map((m) => ({
        title: m,
      })),
    });

    setTitle("");
    setDescription("");
    setMilestones([]);
    setMilestoneInput("");
    setSuccess(true);
  };

  return (
    <Card
      title="Skapa ett nytt mål"
      description="Skapa ditt mål och lägg till milstolpar för att hålla koll på dina framsteg."
      className="flex flex-col gap-5 text-black"
    >
      <div className="gap-5 flex flex-col">
        {/* GOAL INPUTS */}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Titel"
          className="mb-3 w-100 border border-[#4e4e4e] bg-white/30 rounded-lg p-2"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Beskrivning"
          className="mb-3 w-100 border border-[#4e4e4e] bg-white/30 rounded-lg p-2"
        />

        <h2>Dela upp dina mål i små delar, skapa milestones! </h2>

        {/* MILESTONE INPUT */}
        <div className="flex gap-2 mb-2 ">
          <input
            value={milestoneInput}
            onChange={(e) => setMilestoneInput(e.target.value)}
            placeholder="Lägg till delmål"
            className="flex-1 border border-[#4e4e4e] bg-white/30 rounded-lg p-2"
          />

          <Button onClick={addMilestone}>
            Lägg till
          </Button>
        </div>


        <ul className="list-disc pl-5 space-y-1 mb-3">
          {milestones.map((m, i) => (
            <li
              key={i}
              className="flex justify-between items-center"
            >
              <span>{m}</span>

              <Button onClick={() => removeMilestone(i)}>
                X
              </Button>
            </li>
          ))}
        </ul>


        <Button onClick={handleSubmit}>
          Skapa mål
        </Button>

        {success && (
          <p className="text-green-600 mt-2">
            Goal created!
          </p>
        )}
      </div>
    </Card>
  );
}