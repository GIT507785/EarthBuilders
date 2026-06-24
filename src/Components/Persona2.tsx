import image2 from '../assets/person2.jpg'


 export interface peron2{
    prosondetail: {
         image:string;
        name: string;
        age: string;
        Education: string;
        occuppation: string;
        location: string;
        personality: string[];
        Briefstory: string;
    };
    goals: {
        goal1: string;
        goal2: string;
    };
    frustration: {
        fr1: string;
        fr2: string;
        fr3: string;
    };
    Needs: {
        need1: string;
        need2: string;
        need3: string;
    };
    Motivation: {
        motivation1: string;
        motivation2: string;
        motivation3: string;
    };
}[]

const Persona2 = () => {

  const prosona2: peron2[] = [
  {
    prosondetail: {
      image: image2,
      name: "Alice Hawkins",
      age: "24",
      Education: "Bachelors in Civil Engineering",
      occuppation: "Project Manager",
      location: "New York",
      personality: ["Resourceful", "Adaptable", "Results-Driven"],
      Briefstory:
        "Alice is a Project Manager at Good Earth Builders, responsible for overseeing construction projects from inception to completion. She has a background in Civil Engineering and is skilled at managing project timelines, budgets, and resources effectively."
    },

    goals: {
      goal1:
        "Efficiently track project expenses and monitor budgets to ensure profitability.",
      goal2:
        "Maintain quality standards while managing construction projects within financial constraints."
    },

    frustration: {
      fr1:
        "Manual tracking of project expenses is time-consuming and prone to errors.",
      fr2:
        "Lack of visibility into project financials leads to uncertainty in budget management.",
      fr3:
        "Difficulty in aligning project budgets with actual expenditures due to disjointed accounting processes."
    },

    Needs: {
      need1:
        "User-friendly accounting solution that integrates seamlessly with project management tools.",
      need2:
        "Detailed budget tracking features to monitor project expenses and identify cost-saving opportunities.",
      need3:
        "Mobile accessibility for on-the-go access to project financial data."
    },

    Motivation: {
      motivation1:
        "Desire to successfully manage projects within budget constraints while delivering high-quality results.",
      motivation2:
        "Satisfaction in effectively utilizing resources and optimizing project financial performance.",
      motivation3:
        "Access real-time insights into project financials for informed decision-making."
    }
  }
];

  return (
    <div>
        <h1 className="flex items-center justify-center text-3xl font-medium">Persona 2</h1>
           
           <div className='py-10 flex sm:gap-30 gap-1  flex-col sm:flex-row sm:px-20 px-8'>
            {prosona2.map((item , index)=>{
                return(
                    <div key={index}>
                    {/* left side */}
                        <div className='w-70 px-5  bg-gray-50/10 rounded-md border border-gray-300'>
                           <div className='flex items-center justify-c'>
                               <img src={item.prosondetail.image} className='h-30 w-30 object-cover  rounded-full mt-5 object-[100%_5%] sm:ml-10' alt="" />
                           </div>
                            <div>
                                <h1 className='mt-4 text-2xl -ml-9 text-lime-600 flex items-center justify-center'>{item.prosondetail.name}</h1>
                                <div className='mt-5 gap-10 flex'>
                                  <h1 className='font-bold'>Age</h1>
                                  <h1 className='sm:ml-10'>{item.prosondetail.age}</h1>
                                </div>
                                <div className='mt-5 gap-8 flex'>
                                  <h1 className='font-bold '>Education</h1>
                                  <h1 className=''>{item.prosondetail.Education}</h1>
                                </div>
                                <div className='mt-5 gap-8 flex'>
                                  <h1 className='font-bold '>Occuption</h1>
                                  <h1 className=''>{item.prosondetail.occuppation}</h1>
                                </div>
                                <div className='mt-3 gap-14 flex'>
                                  <h1 className='font-bold'>Location</h1>
                                  <h1 className=''>{item.prosondetail.location}</h1>
                                </div>
                                 <div>
                                    <h1 className='text-2xl mt-10 flex items-center justify-center text-lime-600'>Personality</h1>
                                    <div className='flex items-center justify-center flex-col mt-4'>
                                    <p className='py-1 mt-3 rounded-full w-35 bg-lime-100 flex items-center justify-center'>Detail Oriented</p>
                                    <p className='py-1 mt-3 rounded-full w-30 bg-lime-100 flex items-center justify-center'>Orgnaized</p>
                                    <p className='py-1 mt-3 rounded-full w-30 bg-lime-100 flex items-center justify-center'> Analytical</p>
                                 </div>
                                    </div>
                                   <h1 className='mt-8 text-2xl -ml-9 text-lime-600 flex items-center justify-center'>Brief Story</h1>
                                
                                 <h1 className='pb-20 text-left mt-8  leading-6 '>{item.prosondetail.Briefstory}</h1>
                                 
                            </div>
                        </div>
                        {/* right side */}
                        <div></div>
                    </div>
                )
            })}
                  <div>
                    {prosona2.map((item, index)=>{
                        return (
                             <div>

                            <div key={index} className='bg-lime-100 sm:mt-1 mt-3 sm:min-w-xl px-10 rounded-md py-3'>
                                <h1 className='text-lime-600 text-xl'>Goals</h1>
                                <div>
                                    <p className='mt-3 sm:w-md flex gap-1'> <span>1.</span> {item.goals.goal1}</p>
                                    <p className='mt-3 sm:w-md flex gap-1'> <span>2.</span> {item.goals.goal2}</p>

                                </div>
                            </div>

                            <div key={index}  className='bg-lime-100 sm:mt-6 mt-3 sm:min-w-xl px-10 rounded-md py-3'>
                                <h1 className='text-lime-600 text-xl'>Frustrations</h1>
                                <div>
                                    <p className='mt-3 sm:w-md flex gap-1'> <span>1.</span> {item.frustration.fr1}</p>
                                    <p className='mt-3 sm:w-md flex gap-1'> <span>2.</span> {item.frustration.fr2}</p>
                                     <p className='mt-3 sm:w-md flex gap-1'> <span>3.</span> {item.frustration.fr3}</p>

                                </div>
                            </div>

                               <div key={index} className='bg-lime-100 sm:mt-6 mt-3 sm:min-w-xl px-10 rounded-md py-3'>
                                <h1 className='text-lime-600 text-xl'>Needs</h1>
                                <div>
                                    <p className='mt-3 sm:w-md flex gap-1'> <span>1.</span> {item.Needs.need1}</p>
                                    <p className='mt-3 sm:w-md flex gap-1'> <span>2.</span> {item.Needs.need2}</p>
                                    <p className='mt-3 sm:w-md flex gap-1'> <span>3.</span> {item.Needs.need3}</p>

                                </div>
                            </div>

                                <div key={index} className='bg-lime-100 sm:mt-6 mt-3 sm:min-w-xl px-10 rounded-md py-3'>
                                <h1 className='text-lime-600 text-xl'>Motivations</h1>
                                <div>
                                    <p className='mt-3 sm:w-md flex gap-1'> <span>1.</span> {item.Motivation.motivation1}</p>
                                    <p className='mt-3 sm:w-md flex gap-1'> <span>2.</span> {item.Motivation.motivation2}</p>
                                    <p className='mt-3 sm:w-md flex gap-1'> <span>3.</span> {item.Motivation.motivation3}</p>

                                </div>
                            </div>

                             </div>
                        )
                    })}
                  </div>
           </div>
    </div>
  )
}

export default Persona2