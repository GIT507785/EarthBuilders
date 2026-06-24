
import image1 from '../assets/person1.jpg'
import Persona2 from './Persona2';


 export interface peron1{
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




function DefinePhase() {

     const prosona1:peron1[] = [
        {
            prosondetail:{
                image:image1,
                name:"Elen Steve" ,
                age:"40",
                Education:"Bachelors in Business Administration",
               occuppation:"Administrative Manager",
               location:"New York",
               personality:["Organized" , "Analytical" , "Detail-Oriented"],
              Briefstory:"Elen is the administrative manager at Good Earth Builders with over a decade of experience in overseeing office operations. She handles payroll, vendor management, and financial reporting for the company."
        },
        goals:{
         goal1:"Streamline administrative tasks related to payroll, vendor management, and financial reporting",
         goal2:"Ensure accurate and up-to-date financial records for Good Earth Builders." 
        },
        frustration:{
            fr1:"Complexity of current accounting software makes tasks time-consuming and error-prone",
            fr2:"Lack of real-time visibility into financial data hampers decision-making processes.",
            fr3:"Difficulty in collaborating with other departments due to software limitations.",
        },
        Needs:{
            need1:"User-friendly accounting software that simplifies complex financial tasks",

            need2:"Robust reporting features to generate accurate financial statements and track company performance." ,
            need3:"Seamless integration with existing office systems for smooth workflow management.",
        },
        Motivation:{
            motivation1:"Desire to improve overall efficiency and productivity in administrative functions",
            motivation2:"Satisfaction in providing accurate financial information that contributes to the success of Good Earth Builders.",
            motivation3:"To streamline processes and implement innovative solutions for better workflow management.",
        }        
    }
     ] 

  return (
     <div>

    <div className="py-10 px-8 sm:px-10">
        <h1 className="text-3xl  font-medium flex gap-3 items-center justify-center">
            Define <span className="text-lime-600">Phase</span> </h1>
            <div className="flex gap-3 mt-10">
                <div className="w-4 mt-4 h-4 bg-lime-700 rounded-full"></div>
                <h1 className="mt-2 text-3xl font-bold">User Persona</h1>
            </div>
                <p className="mt-4  sm:ml-6 font-medium leading-6 text-gray-700">User personas represent various roles within the company, like project managers and accountants. <br className="hidden sm:block"/> These personas capture key characteristics and needs, guiding the design process to ensure <br className="hidden sm:block"/> the accounting software meets diverse user requirements.</p>
    </div>
          
          <h1 className="flex items-center justify-center text-3xl font-medium">Persona 1</h1>
           
           <div className='py-10 flex sm:gap-30 gap-1  flex-col sm:flex-row sm:px-20 px-5'>
            {prosona1.map((item , index)=>{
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
                    {prosona1.map((item, index)=>{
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
         
         <div>
            <Persona2/>
         </div>

     </div>
  )
}

export default DefinePhase