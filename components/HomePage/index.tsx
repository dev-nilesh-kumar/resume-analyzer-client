import OtherDetails from "./OtherDetails";
import UploadSection from "./UploadSection";

const HomePage = () => {
  return (
    <div className="flex flex-col">
        <section className="max-w-300 mx-auto my-0 px-6 pt-16 pb-2">
          {/* <div className="max-w-195"> */}
            <p className="text-[14px] mb-2 text-(--primary-color) font-bold">AI RESUME ANALYZER</p>
            <h1 className="tracking-[-0.03em] max-w-195 leading-[1.08] text-[52px] font-extrabold p-0">See how your resume matches the job, before a recruiter does.</h1>
            <p className="max-w-160 mt-4 text-[18px] text-(--secondary-text)">Upload your resume, add the job description, and get a match score, the skills you are missing, and edits you can make today.</p>
          {/* </div> */}
        </section>
        <UploadSection />
        <OtherDetails />
    </div>
  )
}

export default HomePage