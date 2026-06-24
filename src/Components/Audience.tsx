import image from '../assets/img1.png'
import image2 from '../assets/img2.png'
import {
  ChartColumn,
  ScanSearch,
  Lightbulb,
  Palette,
  SendHorizontal,
  ChevronsRight
} from "lucide-react";

const Audience = () => {
  return (
    <div>

    {/* Target Audience */}
<div className="flex flex-col-reverse lg:flex-row justify-between items-center mt-20 lg:mt-10 px-5 sm:px-10 lg:px-20 gap-10">

  <div className="lg:mt-20 text-center sm:mt-0   lg:text-left">
    <h1 className="text-3xl font-bold">
      Target <span className="text-lime-700">Audience</span>
    </h1>

    <div className="w-full max-w-xs h-20 rounded-xl mt-7 py-3 flex flex-col items-center bg-lime-200 mx-auto lg:mx-0">
      <li>Admin</li>
      <li>Employees</li>
    </div>
  </div>

  <div className="w-full lg:w-1/2">
    <img
      src={image}
      alt="Target Audience"
      className="w-full h-auto  mt-140 sm:mt-10 object-contain"
    />
  </div>
</div>

{/* Approach */}
<div className="mt-12 flex flex-col lg:flex-row items-center gap-10 px-5 sm:px-10 lg:px-20">

  <div className="w-full lg:w-1/2">
    <img
      src={image2}
      alt="Approach"
      className="w-full  h-auto object-contain"
    />
  </div>

  <div className="w-full lg:w-1/2">
    <h1 className="text-3xl font-bold">
      The <span className="text-lime-700">Approach</span>
    </h1>

    <p className="mt-4 text-base leading-7 font-medium">
      Lorem ipsum dolor sit amet consectetur adipisicing elit.
      Accusantium iusto corrupti vitae consequuntur quos aperiam atque
      perspiciatis sunt ut, neque possimus quidem porro consectetur.
      Ipsum totam labore consequatur quis tempora.

      Lorem ipsum dolor sit amet consectetur adipisicing elit.
      Fugit enim recusandae eveniet sint nam illo eaque soluta magnam,
      mollitia quae dolores voluptas ut sapiente ea impedit repellendus
      architecto sunt magni.
    </p>
  </div>

</div>
            
            {/* role========================================================================== */}
            <div className='mt-10 flex py-10 items-center justify-center flex-col'>
                <h1 className='text-3xl font-bold'>My <span className='
                text-lime-700'>Role</span></h1>
                <div className='bg-lime-600 w-full h-260 sm:h-96  mt-12'>
                  <div className='flex sm:flex-row flex-col   gap-10 items-center justify-center mt-10 '>
                    <h1 className='py-3 font-medium px-4 bg-white rounded-xl flex items-center justify-center'>Design Strategy</h1>
                    <h1 className='py-3 px-4 font-medium bg-white rounded-xl flex items-center justify-center'>Problem Solution </h1>
                    <h1 className='py-3 px-4 bg-white font-medium rounded-xl flex items-center justify-center'>Information Architecture</h1>
                  </div>

                   <div className='flex sm:ml-5 sm:flex-row flex-col   gap-10 items-center justify-center mt-10 '>
                    <h1 className='py-3 font-medium px-4 bg-white rounded-xl flex items-center justify-center'>Empthay Maping</h1>
                    <h1 className='py-3 px-4 font-medium bg-white rounded-xl flex items-center justify-center'>Usability Testing </h1>
                    <h1 className='py-3 px-4 bg-white font-medium rounded-xl flex items-center justify-center'>User Flow</h1>
                  </div>

                  <div className='flex sm:flex-row flex-col   sm:-ml-10 gap-10 items-center justify-center mt-10 '>
                    <h1 className='py-3 font-medium px-4 bg-white rounded-xl flex items-center justify-center'>Wire Frames</h1>
                    <h1 className='py-3 px-4 font-medium bg-white rounded-xl flex items-center justify-center'>Competitive Analysis </h1>
                    <h1 className='py-3 px-4 bg-white font-medium rounded-xl flex items-center justify-center'>User Research</h1>
                  </div>
                      
                      <div className='flex sm:flex-row flex-col   gap-10 items-center justify-center mt-10 '>
                    <h1 className='py-3 font-medium px-4 bg-white rounded-xl flex items-center justify-center'>Visual Design</h1>
                    <h1 className='py-3 px-4 font-medium bg-white rounded-xl flex items-center justify-center'>User Persona </h1>
                  </div>
                </div>
            </div>

            {/* design thinking process================================================================ */}
            <div className='flex px-3 flex-col items-center justify-center '>
               <h1 className='font-bold text-3xl text-lime-700'>Design Thinking <span className='text-black font-medium'>Process</span></h1>
               <p className='w-full sm:w-4xl font-normal text-left mt-7 leading-6'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laudantium nihil totam nobis ipsum magnam recusandae dolor expedita a provident dolorem deleniti perferendis maxime dignissimos animi harum, inventore eius, incidunt veniam? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Amet harum neque vitae. Id alias facere quibusdam dolores quam fuga, molestias eius ea consequuntur veniam quis libero nemo nisi officiis provident?</p>
             
            </div>
               

                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-10 px-5 sm:px-10 lg:px-20 mt-20">

  {/* Emphasize */}
  <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
    <div className="text-center md:text-left">
      <div className="h-20 w-20 rounded-full flex items-center justify-center bg-lime-200 mx-auto md:mx-0">
        <ChartColumn size={48} className="text-lime-500" />
      </div>
      <h1 className="text-2xl mt-3 font-bold">Emphasize</h1>
      <p className="mt-2">User Research</p>
      <p>User Review</p>
    </div>

    <div className="hidden xl:flex mt-3">
      <ChevronsRight size={36} color="#8CBF26" strokeWidth={2.5} />
      <ChevronsRight size={36} className="-ml-3" color="#8CBF26" strokeWidth={2.5} />
    </div>
  </div>

  {/* Define */}
  <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
    <div className="text-center md:text-left">
      <div className="h-20 w-20 rounded-full flex items-center justify-center bg-lime-200 mx-auto md:mx-0">
        <ScanSearch size={48} className="text-lime-500" />
      </div>
      <h1 className="text-2xl mt-3 font-bold">Define</h1>
      <p className="mt-2">User Persona</p>
      <p>User Journey Map</p>
      <p>Goal Statement</p>
      <p>Empathy Map</p>
    </div>

    <div className="hidden xl:flex mt-3">
      <ChevronsRight size={36} color="#8CBF26" strokeWidth={2.5} />
      <ChevronsRight size={36} className="-ml-3" color="#8CBF26" strokeWidth={2.5} />
    </div>
  </div>

  {/* Ideate */}
  <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
    <div className="text-center md:text-left">
      <div className="h-20 w-20 rounded-full flex items-center justify-center bg-lime-200 mx-auto md:mx-0">
        <Lightbulb size={48} className="text-lime-500" />
      </div>
      <h1 className="text-2xl mt-3 font-bold">Ideate</h1>
      <p className="mt-2">Brainstorming</p>
      <p>Card Sorting</p>
      <p>User Flow</p>
    </div>

    <div className="hidden xl:flex mt-3">
      <ChevronsRight size={36} color="#8CBF26" strokeWidth={2.5} />
      <ChevronsRight size={36} className="-ml-3" color="#8CBF26" strokeWidth={2.5} />
    </div>
  </div>

  {/* Design */}
  <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
    <div className="text-center md:text-left">
      <div className="h-20 w-20 rounded-full flex items-center justify-center bg-lime-200 mx-auto md:mx-0">
        <Palette size={48} className="text-lime-500" />
      </div>
      <h1 className="text-2xl mt-3 font-bold">Design</h1>
      <p className="mt-2">Paper Wireframes</p>
      <p>Visual Design</p>
    </div>

    <div className="hidden xl:flex mt-3">
      <ChevronsRight size={36} color="#8CBF26" strokeWidth={2.5} />
      <ChevronsRight size={36} className="-ml-3" color="#8CBF26" strokeWidth={2.5} />
    </div>
  </div>

  {/* Test */}
  <div className="flex flex-col items-center xl:items-start">
    <div className="text-center md:text-left">
      <div className="h-20 w-20 rounded-full flex items-center justify-center bg-lime-200 mx-auto md:mx-0">
        <SendHorizontal size={48} className="text-lime-500" />
      </div>
      <h1 className="text-2xl mt-3 font-bold">Test</h1>
      <p className="mt-2">Check Usability</p>
      <p>Improvements</p>
    </div>
  </div>

</div>
      
            

    </div>

  )
}

export default Audience