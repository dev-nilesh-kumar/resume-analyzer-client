import React from "react";

interface Props {
  children: React.ReactNode;
  className?: string;
}

const Card = ({ children, className = "" }: Props) => {
  return (
    <div className={`rounded-2xl border-(--border-color) border bg-(--white-bg) p-7 ${className}`}>
      {children}
    </div>
  );
};

export default Card;