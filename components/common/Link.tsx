"use client";
import { useRouter } from "next/navigation";

interface Props {
    text: string;
    goTo: string;
    background: string;
    textColor: string;
    border: string;
}

const Link = (props: Props) => {
  const { text, goTo, background = 'bg-(--white-bg)', textColor = 'text-(--primary-text)', border = '' } = props;
  const router = useRouter()
  const navigationHandler = () => {
    router.push(goTo)
  }
  return (
    <div
      className={`h-11 flex items-center px-4 text-[14px] font-bold ${background} ${textColor} ${border} rounded-lg cursor-pointer`}
      onClick={navigationHandler}
      >
        {text}
    </div>
  )
}

export default Link