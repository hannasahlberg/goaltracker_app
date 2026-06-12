import { UserList } from "@/features/users/components/UserList";
import { getUsers } from "@/features/users/actions/get-users";
import CreateUserCard from "@/features/users/components/CreateUserCard";


export default async function Home() {
  const user = await getUsers();

  return (
    <div className="flex flex-col items-center justify-center  min-h-screen ">

      <div className="flex flex-col items-center gap-5 w-full mt-20">
        <UserList users={user}/>
        <CreateUserCard/>


      </div>

    </div>
  );
}