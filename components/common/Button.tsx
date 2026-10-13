import { buttonType } from "@/constants";
import React from "react";

interface Props {
    type: string;
    children: React.ReactNode;
    clickHandler: () => void;
    className?: string;
}

const Button = (props: Props) => {
  const {
    clickHandler,
    children,
    type, className = '' } = props;

  const buttonMapping = {
    [buttonType.basic]: 
        (<button
            onClick={clickHandler}
            className={`w-fit cursor-pointer text-[15px] px-6 py-3 font-bold text-(--primary-text) ${className}`}
          >
          {children}
        </button>),
    [buttonType.primary]:
        (<button
            onClick={clickHandler}
            className={`w-fit cursor-pointer text-[15px] px-6 py-3 font-bold bg-(--primary-color) text-(--white-bg) rounded-xl ${className}`}
          >
          {children}
        </button>),
    [buttonType.secondary]:
        (<button
            onClick={clickHandler}
            className={`w-fit cursor-pointer text-[15px] px-6 py-3 font-bold bg-(--white-bg) text-(--primary-text) border-(--border-color) rounded-xl ${className}`}
          >
          {children}
        </button>),
      
  }
  return buttonMapping[type]
}

export default Button