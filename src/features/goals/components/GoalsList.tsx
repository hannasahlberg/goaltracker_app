"use client";

import { useState } from "react";
import type { Goal } from "@/features/goals/types";
import GoalItem from "./GoalItem";
import GoalModal from "./GoalModal";
import { deleteGoalAction } from "@/features/goals/actions/delete-goal";
import deleteMilestone from "@/features/milestones/actions/delete-milestone";
import { toggleMilestone } from "@/features/milestones/actions/toggle-milestone";

import { Card } from "@/components/ui/Card";

type Props = {
  goals: Goal[];
  className?: string;
};

export default function GoalsList({ goals }: Props) {
  const [localGoals, setLocalGoals] = useState<Goal[]>(goals);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);

  const handleDelete = async (goalId: number) => {
    await deleteGoalAction({ id: goalId });

    setLocalGoals((prev) =>
      prev.filter((goal) => goal.id !== goalId)
    );
  };

  const handleDeleteMilestone = (milestoneId: number) => {
    deleteMilestone({ id: milestoneId });
  
    setLocalGoals((prev) =>
      prev.map((goal) => ({
        ...goal,
        milestones: goal.milestones.filter(
          (m) => m.id !== milestoneId
        ),
      }))
    );
  };

  const handleToggleMilestone = async (milestoneId: number) => {
    await toggleMilestone(milestoneId);
  
    setLocalGoals((prev) =>
      prev.map((goal) => ({
        ...goal,
        milestones: goal.milestones.map((m) =>
          m.id === milestoneId
            ? { ...m, done: !m.done }
            : m
        ),
      }))
    );
  };

  return (
    <>
      <Card
        title="Aktiva mål"
        className="h-100 flex gap-4 flex-col overflow-hidden"
      >
        {localGoals.map((goal) => (
          <GoalItem
            key={goal.id}
            goal={goal}
            onDeleteMilestone={handleDeleteMilestone}
            onShowInfo={() => setSelectedGoal(goal)}
          />
        ))}
      </Card>

      <GoalModal
        open={selectedGoal !== null}
        onClose={() => setSelectedGoal(null)}
        goal={selectedGoal}
        onDeleteMilestone={handleDeleteMilestone}
        onToggleMilestone={handleToggleMilestone}
        onDeleteGoal={handleDelete}
      />
    </>
  );
}