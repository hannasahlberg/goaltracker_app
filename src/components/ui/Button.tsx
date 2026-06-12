
import { ReactNode } from "react";

type ButtonProps = {
  title?: string;
  children?: ReactNode;
  onClick?: () => void;
  className?: string;
};

export const Button = ({
    title,
  children,
  onClick,
  className = "",
}: ButtonProps) => {
  return (
    <button
    
      onClick={onClick}
      className={`bg-[#5d2b65] hover:bg-[#341639] text-white font-medium py-1 px-3 rounded focus:outline-none focus:shadow-outline ${className}`}
    >
        <h2>{title}</h2>
      {children}
    </button>
  );
};