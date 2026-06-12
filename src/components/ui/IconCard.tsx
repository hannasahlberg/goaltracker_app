import { ReactNode } from "react";

type IconCardProps = {
  icon: ReactNode;
  title: string;
};

export default function IconCard({ icon, title}: IconCardProps) {
    return (
      <div className="w-full p-3 flex items-center flex-row font-semibold text-sm gap-6 bg-white/20 rounded-lg">
        {icon}
        {title}
      </div>
    );
  }