import type { Goal } from "@/features/goals/types";
import { Button } from "@/components/ui/Button";
import CreateMilestone from "@/features/milestones/components/CreateMilestone";

type GoalModalProps = {
  open: boolean;
  onClose: () => void;
  goal: Goal | null;
  onToggleMilestone: (milestoneId: number) => void;
  onDeleteMilestone: (milestoneId: number) => void;
  onDeleteGoal: (goalId: number) => void;
};

export default function GoalModal({
  open,
  onClose,
  goal,
  onToggleMilestone,
  onDeleteMilestone,
  onDeleteGoal
}: GoalModalProps) {
  if (!open || !goal) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-white/80 p-6 rounded-lg w-full max-w-md flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div>
          <h2 className="font-bold text-xl">{goal.title}</h2>
          <p className="text-sm text-gray-600">{goal.description}</p>
        </div>

        {/* MILESTONES */}
        <ul className="space-y-2">
          {goal.milestones.map((milestone) => (
            <li
              key={milestone.id}
              className="flex justify-between items-center"
            >
              <div className="flex items-center gap-3 w-full">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-blue-500"
                  checked={milestone.done}
                  onChange={() => onToggleMilestone(milestone.id)}
                />

                <span
                  className={
                    milestone.done
                      ? "line-through opacity-50"
                      : ""
                  }
                >
                  {milestone.title}
                </span>
              </div>

              <Button onClick={() => onDeleteMilestone(milestone.id)}>
                X
              </Button>
            </li>
          ))}
        </ul>

        {/* CREATE MILESTONE */}
        <CreateMilestone goalId={goal.id} />

        {/* CLOSE */}
        <div className="flex justify-between w-full gap-2">
          <Button onClick={() => onDeleteGoal(goal.id)} className="mt-2 px-4 py-2 border rounded w-1/2">
            Radera mål

          </Button>
        <Button
          className="mt-2 px-4 py-2 border rounded w-1/2"
          onClick={onClose}
        >
          Stäng
        </Button>
        </div>
      </div>
    </div>
  );
}