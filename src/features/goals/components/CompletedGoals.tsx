import { getCompletedGoalCount } from "@/features/goals/queries";
import { CircleCheckBig } from "lucide-react";
import { Card } from "@/components/ui/Card";

export const CompletedGoals = ({ userId }: { userId: number }) => {
    
    const count = getCompletedGoalCount(userId);

return(
    <Card className="w-1/2 flex items-center flex-row ">
    <div>
    <CircleCheckBig className="w-10 h-10"/>
    </div>
    <div className="flex flex-col 
    justify-center ml-4">
        <h2 className="text-2xl font-bold">{count}</h2>
        <p>Avklarade mål</p>
    </div>
    </Card>

)

}