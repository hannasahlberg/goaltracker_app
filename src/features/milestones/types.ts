export type Milestone = {
    id: number;
    title: string;
    done: boolean;
  };
  
  export type CreateMilestoneInput = {
    goalId: number;
    title: string;
  };
  
  export type DeleteMilestoneInput = {
    id: number;
  };