
import { Sidebar } from "@/components/ui/Sidebar";
import GoalsList from "@/features/goals/components/GoalsList";
import { getGoalsByUser } from "@/features/goals/queries";
import { getUniqueUser } from "@/features/users/actions/get-users";
import CreateGoalForm from "@/features/goals/components/CreateGoalForm";
import { Card } from "@/components/ui/Card";
import ActiveGoalsCard from "@/features/goals/components/ActiveGoalsCard";
import { CompletedGoals } from "@/features/goals/components/CompletedGoals";

export default async function DashboardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const userId = Number(id);
  const user = await getUniqueUser(userId);
  console.log(user);

  if (Number.isNaN(userId)) {
    return <div>Invalid user id</div>;
  }

  const goalData = await getGoalsByUser(userId);
  console.log(goalData);

  return (
    <div className="min-h-screen flex  px-8">
      <div className="flex-1 flex flex-row items-center py-2 justify-center gap-4">
      <Sidebar userId={userId} />

        <div className="h-[80vh] w-280 bg-white/20 flex flex-row rounded-2xl p-9 gap-9 justify-center items-start">
        
        <div className="w-1/2 flex flex-col gap-4 text-black justify-center ">
        <Card title={`Hej ${user?.name ?? "användare"} 👋`} description="Skapa dina nya mål idag!" />
        <div className="flex flex-row gap-4">
        <ActiveGoalsCard user_id = {userId}/>
        <CompletedGoals userId={userId}/>
        </div>
        <GoalsList goals={goalData} className="w-full"/>
        </div>
          <div className="w-1/2 flex flex-col ">
          <CreateGoalForm user_id={userId} />
            

          </div>

        </div>
      </div>
    </div>
  );
}