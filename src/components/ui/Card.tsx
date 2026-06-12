
type CardProps = {
    title?: string | null | undefined;
    description?: string | null | undefined;
    children?: React.ReactNode;
    className?: string;
}

export const Card = ({
  title,
  description,
  children,
  className,
}: CardProps) => {
  return (
    <div
      className={`
        rounded-2xl
        p-5
        bg-white/25
        backdrop-blur-xl
        border border-white/20
        shadow-xl
        text-black
        ${className}
      `}
    >
      {title && (
        <h2 className="text-2xl font-bold mb-1 text-black">
          {title}
        </h2>
      )}

      {description && (
        <p className="text-md text-black">
          {description}
        </p>
      )}

      {children}
    </div>
  );
};