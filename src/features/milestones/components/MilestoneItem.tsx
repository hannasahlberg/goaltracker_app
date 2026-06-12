import { Card } from "@/components/ui/Card";
import {Button } from "@/components/ui/Button";
import type { Milestone } from "@/features/milestones/types";

type Props = {
    milestone: Milestone;
    onToggle: () => void;
    onDelete: () => void;
  };


export function MilestoneItem({ milestone, onToggle, onDelete }: Props) {
    return (
      <Card title={milestone.title} description="">
        <Button
          title={milestone.done ? "✓ Done" : "○ Not done"}
          onClick={onToggle}
        />
        <Button title="x" onClick={onDelete} />
      </Card>
    );
  }