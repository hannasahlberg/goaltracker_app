
import UserProfile from "@/features/users/components/UserProfile"
import { Card } from "./Card";
import { Heart } from "lucide-react";

import IconCardList from "@/components/ui/IconCardList"
type SidebarProps = {
    className?: string;
    userId: number;
}


export const Sidebar = ({className, userId }: SidebarProps) => {
    return(
        <div className={className}>


        <div className="h-[80vh] bg-[#341639]/50 flex flex-col rounded-2xl p-5 gap-2 items-start">
            <UserProfile userId = {userId}/>
            <IconCardList/>
            <Card className="mt-7 w-full flex items-center flex-col text-white text-sm">
                <p>Små steg varje dag </p>
                <p className="mb-5">leder till stora resultat</p>
                <Heart />

            </Card>


        </div>
        
        </div>
    )
}