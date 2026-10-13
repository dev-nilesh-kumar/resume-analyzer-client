'use client';

import { buttonType, uploadType } from "@/constants";
import PrimaryUploadIcon from "../icons/PrimaryUploadIcon";
import SecondaryUploadIcon from "../icons/SecondaryUploadIcon";
import Button from "./Button";

interface Props {
    type: string;
    height?: string;
    fileName: string;
    fileDetails: string;
}

const typeMapping = {
    [uploadType.primary]: 'border-(--primary-color) bg-(--secondary-color)',
    [uploadType.secondary]: 'border-(--border-color) bg-(--primary-bg)'
}

const FileUpload = (props: Props) => {
  const { type, fileName, fileDetails, height = 220 } = props;
  const uploadTheme = typeMapping[type];

  const iconMapping = {
    [uploadType.primary]:
      (
        <div className="h-12 w-12 flex items-center justify-center rounded-xl border bg-(--white-bg) border-(--primary-color)">
            <PrimaryUploadIcon />
        </div>
      ),
    [uploadType.secondary]:
      (
        <div className="h-12 w-12 flex items-center justify-center rounded-xl border bg-(--white-bg) border-(--border-color)">
            <SecondaryUploadIcon />
        </div>
      ),
  }
  return (
    <div
      className={`rounded-xl border border-dashed ${uploadTheme} h-[${height}px] px-5 py-8 flex flex-col items-center gap-3.5`}
    >
      {iconMapping[type]}
      <div className="flex flex-col items-center">
        {fileName && <span className="font-bold text-[16px]"> {fileName} </span>}
        { fileDetails && <span className="font-medium text-sm text-(--secondary-text)"> { fileDetails } ·  ready to analyze</span>}
      </div>
      <Button clickHandler={() => {}} type={buttonType.secondary}>Replace file</Button>
    </div>
  )
}

export default FileUpload