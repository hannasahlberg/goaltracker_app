"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { Goal } from "@/features/goals/types";

type Props = {
  goal: Goal;

  onDeleteMilestone: (milestoneId: number) => void;
  onShowInfo: () => void;
};

export default function GoalItem({
  goal,

  onShowInfo,
}: Props) {
  return (
    <div>
      <Card
        className="flex items-center justify-between h-15"
      >
        <div className="flex gap-2 flex-row justify-between items-center w-full">
          <h2 className="font-bold text-xl">{goal.title}</h2>
          <Button onClick={onShowInfo}>
            Visa mer
          </Button>
        </div>
      </Card>
        </div>
      )}

