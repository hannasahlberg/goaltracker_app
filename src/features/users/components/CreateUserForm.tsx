import { Button } from "@/components/ui/Button";
import { createUser } from "@/features/users/actions/create-user";


export default function CreateUserForm (){
    return(
        <form action={createUser}>
            <div className="gap-2 flex">
            <input name="name" placeholder="name" className="border-b"/>
            <input name="email" placeholder="email" className="border-b"/>
            
            <div className="ml-10">
            <Button title="Create"/>
            </div>
            </div>
            </form>
    )

}
