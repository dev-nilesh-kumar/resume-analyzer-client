
import { uploadType } from "@/constants";
import Card from "../common/Card";
import FileUpload from "../common/FileUpload";

const UploadResume = () => {
  return (
    <Card className="max-w-141 flex flex-col gap-5">
        <h2 className="text-xl font-bold">1. Your Resume</h2>
        <FileUpload type={uploadType.primary} fileDetails="PDF · 182 KB" fileName="resume_final.pdf"/>
        <p className="text-sm">Accepted formats: PDF or DOCX, up to 5 MB. Drag a file onto the box or use the button</p>
    </Card>
  )
}

export default UploadResume