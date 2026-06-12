import type { Milestone } from "@/features/milestones/types";


export type Goal = {
  id: number;
  title: string;
  description: string | null;
  milestones: Milestone[];
};
export type CreateGoalInput = {
  user_id: number;
  title: string;
  description?: string;
};

export type CreateGoalWithMilestonesInput =
  CreateGoalInput & {
    milestones?: {
      title: string;
    }[];
  };
export type DeleteGoalInput = {
  id: number;
};