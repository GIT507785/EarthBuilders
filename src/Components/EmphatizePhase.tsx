
const EmphatizePhase = () => {
  return (
    <div>

    <div className="sm:px-15 px-4 py-10">
        <div className="flex mt-10 gap-3 items-center justify-center">
            <h1 className= "text-4xl text-lime-700 font-bold">Emphatize
                 <span className="text-black font-medium">  Phase</span> </h1>
        </div> 
        <div>
            <div className="mt-10 flex gap-4 "> 
                <div className="h-4 w-4 mt-3 bg-lime-800 rounded-full"></div>
                <h1 className="font-medium text-3xl">Qualitative Research</h1>
            </div>

             <div>
              <h1 className="mt-8 w-full text-md sm:w-3/4 text-left">I conducted one-on-one interviews with employees at Good Earth Builders to delve into their experiences and perspectives regarding financial management processes. These interviews provided valuable insights into their <br /> daily  tasks, challenges with existing accounting software, and preferences for an ideal solution.</h1> 
            </div>   
                
                   <div className="mt-10 flex gap-4 "> 
                <div className="h-4 w-4 mt-3 bg-lime-800 rounded-full"></div>
                <h1 className="font-medium text-3xl">Interview Questions</h1>
            </div>
               
               <div className="sm:px-13 px-3">
                <ul className="mt-5 list-disc text-md">
                    <li>Can you describe your typical day-to-day financial management tasks at Good Earth <br />Builders, particularly any tasks that involve using accounting software?</li>
                </ul>

                <ul className="mt-5 list-disc text-md">
                    <li>What are some of the biggest challenges you face when working with our current accounting software, especially in an online or remote setting?</li>
                </ul>

                <ul className="mt-5 list-disc text-md">
                    <li>Are there any specific features or functionalities you feel are missing from our current online accounting system that would improve your productivity and efficiency?</li>
                </ul>

                <ul className="mt-5 list-disc text-md">
                    <li>From your perspective, what would be the most important considerations for implementing a new online accounting software solution at Good Earth Builders, and how do you envision this software enhancing your day-to-day workflow and collaboration with colleagues?</li>
                </ul>
               </div>

                  <h1 className="mt-10 text-3xl font-medium text-lime-500">Key Insight Derived</h1>
        </div>
    </div>
            
            <div className="sm:h-90 h-200 w-full px-7 sm:px-20 bg-lime-100">
                        <div>
                <ul className=" list-disc text-md">
                    <li className="pt-10  font-medium">Employees regularly engage in diverse financial management activities, ranging from  expense tracking to <br /> budget monitoring, underscoring the need for a comprehensive accounting solution</li>
                </ul>

                <ul className="mt-5 list-disc text-md">
                    <li className="font-medium">The current accounting software poses significant challenges, including complexity, lack of specific functionalities, <br /> and difficulties in remote usage, indicating a clear need for an improved online solution.</li>
                </ul>

                <ul className="mt-5 list-disc font-medium text-md">
                    <li>Employees express a desire for specific features and functionalities in an online accounting system, emphasizing the importance <br /> of user-friendly interfaces, remote accessibility, and tools tailored to their workflow needs.</li>
                </ul>

                <ul className="mt-5 list-disc font-medium text-md">
                    <li>There is a shared vision among employees for an ideal online accounting software solution that prioritizes simplicity, <br /> efficiency, remote collaboration, and tailored features to enhance productivity and streamline financial management processes.</li>
                </ul>
               </div>
            </div>

    </div>
  )
}

export default EmphatizePhase