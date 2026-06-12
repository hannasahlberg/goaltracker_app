"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useState } from "react";
import { createGoalAction } from "@/features/goals/actions/create-goal";
import Image from "next/image";
import goalImage from "@/assets/images/264950d7-d7d6-4744-8bb6-6071b3160513.png";
import { Plus } from "lucide-react";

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
      title="Skapa dina mål"
      className="relative flex flex-col  text-black h-158"
    >
       <p className="w-80 mt-1">Skapa ditt mål och lägg till delmål för att hålla koll på dina framsteg.</p>
      <div className=" absolute ">

    <Image
      src={goalImage}
      alt="A mountain"
      className="ml-10 object-cover opacity-90 -z-20 [mask-image:radial-gradient(circle,black_1%,transparent_70%)] overflow-hidden"
    />
    

    <div className="relative z-10">
      {/* Dina formulärelement */}
    </div>
  </div>
      <div className="gap-4 flex flex-col mt-40">
      
        {/* GOAL INPUTS */}
    <div>
      <p className="font-bold mb-1">Titel</p>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="T.ex. Springa ett maraton"
          className=" w-full border border-[#4e4e4e] bg-white/30 rounded-lg p-2 z-10"
        />
        </div>

      <div >
        <p className="font-bold mb-1">Beskrivning</p>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Beskriv ditt mål och varför det är viktigt för dig"
          className=" w-full border border-[#4e4e4e] bg-white/30 rounded-lg p-2"
        />
        </div>

      

        {/* MILESTONE INPUT */}

    
        <div className="flex flex-col ">

        <p className="font-bold mb-1">Delmål</p>

          <div className="flex-row flex gap-2 justify-between">
          <input
            value={milestoneInput}
            onChange={(e) => setMilestoneInput(e.target.value)}
            placeholder="Lägg till delmål"
            className="flex-1 border border-[#4e4e4e] bg-white/30 rounded-lg p-2 w-full"
          />



          <Button onClick={addMilestone} className= "w-14 flex justify-center items-center">
          <Plus />
          </Button>
          </div>

          <ul className="list-disc pl-5 space-y-1 ">
          {milestones.map((m, i) => (
            <li
              key={i}
              className="flex items-center justify-between"
            >
              <span>{m}</span>

              <Button onClick={() => removeMilestone(i)}>
              X
              </Button>
            </li>
          ))}
        </ul>


        

        {success && (
          <p className="text-green-600 mt-2">
            Goal created!
          </p>
        )}
      </div>

        <Button onClick={handleSubmit} className="py-3 z-10 ">
          Skapa mål
        </Button>
        </div>



        
    </Card>
  );
}