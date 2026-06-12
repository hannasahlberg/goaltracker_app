import { Card } from "@/components/ui/Card";
import { getActiveGoalCount } from "@/features/goals/queries"
import { Goal} from "lucide-react"

export default async function ActiveGoalsCard({user_id}: {user_id: number}) {
  const count = await getActiveGoalCount(user_id);

  return (

    <Card className="w-1/2 flex items-center flex-row">
      <div>
    <Goal className="w-10 h-10"/>
    </div>
    <div className="flex flex-col 
     justify-center ml-4">
      <h2 className="text-2xl font-bold">{count}</h2>
      <p>Aktiva mål</p>
    </div>
    </Card>

  );
}