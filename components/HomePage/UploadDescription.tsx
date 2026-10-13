import { uploadType } from "@/constants";
import Card from "../common/Card";
import FileUpload from "../common/FileUpload";

const UploadDescription = () => {
  return (
    <Card className="max-w-141 flex flex-col gap-5">
        <h2 className="text-xl font-bold">2. Job Description</h2>
        <FileUpload type={uploadType.secondary} fileDetails="PDF · 182 KB" fileName="resume_final.pdf"/>
        <p className="text-sm">Paste the full posting, including requirements and responsibilities, for the most accurate result.</p>
    </Card>
  )
}

export default UploadDescription