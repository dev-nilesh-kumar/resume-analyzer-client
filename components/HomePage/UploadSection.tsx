'use client';

import { buttonType } from "@/constants";
import Button from "../common/Button";
import UploadDescription from "./UploadDescription";
import UploadResume from "./UploadResume";
import ForwardArrow from "../icons/ForwardArrow";

const UploadSection = () => {
  return (
    <>
      <section className="flex gap-6 py-10 px-6 mx-auto">
        <UploadResume />
        <UploadDescription />
      </section>

      <div className="flex flex-col items-center gap-3.5 mx-auto">
        <Button className="flex items-center gap-3 text-[17px]" type={buttonType.primary} clickHandler={() => {}}>
          <span>
            Analyze the resume
          </span>
          <span>
            <ForwardArrow />
          </span>
        </Button>
        <p className="text-sm">You need a resume and a job description to continue.</p>
      </div>
    </>
  )
}

export default UploadSection