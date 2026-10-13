import Card from "../common/Card";
import { OtherEditIcon, OtherSearchIcon, OtherUploadIcon } from "../icons/OtherIcons";

const stepsMap = {
    Upload: 'Upload',
    Analyze: 'Analyze',
    Improve: 'Improve'
}

const cardMapping = [
    { title: 'Upload', description: 'Add your resume and the job description you are targeting.'},
    { title: 'Analyze', description: 'The text is extracted and compared with the role to find matches and gaps.'},
    { title: 'Improve', description: 'Get a score, missing skills and specific rewrites you can apply right away.'},
]

const OtherDetails = () => {
  const cardIconMapping = {
    [stepsMap.Upload]: <OtherUploadIcon />,
    [stepsMap.Analyze]: <OtherSearchIcon />,
    [stepsMap.Improve]: <OtherEditIcon />
  }
  return (
    <section className="mx-auto pt-14 px-6 pb-14">
        <h2 className="text-2xl font-extrabold mb-6">How it works</h2>
        <div className="flex gap-6">
            {
              cardMapping.map((card) => {
                return (
                    <Card className="max-w-92" key={card.title}>
                        {cardIconMapping[card.title]}
                        <h3 className="font-bold text-[18px] mb-2 mt-4">{card.title}</h3>
                        <p className="font-medium text-[15px] text-(--secondary-text)">{card.description}</p>
                    </Card>
                )
              })
            }
        </div>
    </section>
  )
}

export default OtherDetails