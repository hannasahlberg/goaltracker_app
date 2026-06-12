import IconCard from "./IconCard"
import { House } from "lucide-react"
import { Goal} from "lucide-react"
import { CircleCheckBig } from "lucide-react";
import { ChartNoAxesCombined } from "lucide-react";
import { Settings } from "lucide-react";

export default function IconCardList(){
    return(

        <div className="border-b flex flex-col gap-4 w-full py-7">
        <IconCard icon={<House/>} title= "Dashboard"/>
        <IconCard icon={<Goal/>} title="Mina mål"/> 
        <IconCard icon={<CircleCheckBig/>} title="Avklarade mål" />
        <IconCard icon={<ChartNoAxesCombined/>} title="Statistik"  />
        <IconCard icon={<Settings />} title="Inställningar"/>
        </div>



    )
}