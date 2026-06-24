import image1 from '../assets/frame2.png'
import image2 from '../assets/frame1.png'
import image from '../assets/person.png'
import { BiCommentDots } from 'react-icons/bi'



const Fidelity = () => {
  return (
    <div className="mt-10 px-4 sm:px-20">  
        <h1 className="text-2xl sm:text-3xl  flex gap-3 font-bold items-center justify-center text-lime-700">High-Fidelity 
            <span className="text-black font-medium">Wireframes</span></h1>
             <div>
                <img src={image1} alt="" className='w-full mt-10'/>
             </div>
              <div>
                <img src={image2} alt="" className='w-full mt-20'/>
              </div>

              <h1 className='text-3xl font-medium mt-10 flex items-center gap-3 justify-center'>Typhography& <span className='font-bold text-lime-600'>Colors</span></h1>
          
           <div className='flex mt-10 sm:px-10 gap-2'>
            <div className='w-4 h-4 mt-2 rounded-full bg-lime-600'></div>
            <h1 className='font-medium text-2xl'>Font Used</h1>
           </div>

            <div className='flex mt-10 gap-10 sm:flex-row flex-col'>
              <div className='sm:px-20'>
                 <div className='border px-2 py-2 w-33 mt-7'>
                   <h1 className='text-2xl font-bold  text-lime-600'>Poppins <span className= 'font-extralight text-black'>|</span></h1>
                 </div>
                   <p className='mt-5'> ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
                   <p className='mt-1'>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
                      <p className='mt-1'> 1234567890</p>
              </div> 
              <div>
                <h1 className='mt-5'> <span className='font-medium'>Poppins</span> font is a elegant and modern sans <br /> serif font. It is very neat and clean. It have <br /> more readability and variety of options. That’s <br /> why I used this font.</h1>
                 <div className='px-5 py-2 mt-8 bg-lime-200 rounded-md'>
                   <div className='flex justify-between'>
                     <h1 className='font-bold'>Poppins Bold</h1>
                     <h1 className='font-medium'>Poopins Medium</h1>
                   </div>
                   <div className='flex justify-between mt-4'>
                    <p className='font-normal'>Poopins Regular</p>
                    <p className='font-light'>Poopins Light</p>
                   </div>
                 </div>
              </div>
            </div>

                <div className='flex mt-10 sm:px-10 gap-2'>
            <div className='w-4 h-4 mt-2 rounded-full bg-lime-600'></div>
            <h1 className='font-medium text-2xl'>Colors Used</h1>
           </div>  

           <div className='grid gap-10  sm:px-10 items-center justify-center sm:ml-30 sm:grid-cols-5 grid-cols-2'>
             <div className='mt-15'>
              <div className="w-32 h-32 bg-[#538576] rounded-[42%_58%_52%_48%/45%_40%_60%_55%]"></div>
                <p className='font-bold mt-2'>Primary Color</p>
                <p className='font-medium'>#538576</p>
             </div>

               <div className='mt-4'>
              <div className="w-32 h-32 bg-[#94C960] rounded-[42%_58%_52%_48%/45%_40%_60%_55%]"></div>
                <p className='mt-2'>Secondary Color</p>
                <p>#94C960</p>
             </div>


               <div className='mt-4'>
              <div className="w-32 h-32 bg-[#1E1E1E] rounded-[42%_58%_52%_48%/45%_40%_60%_55%]"></div>
                <p className='mt-2'>Text Color</p>
                <p>#1E1E1E</p>
             </div>


               <div className='mt-4'>
             <div className="w-32 h-32 bg-[#595959] rounded-[42%_58%_52%_48%/45%_40%_60%_55%]"></div>
                <p className='mt-2'>Text Color</p>
                <p>#538576</p>
             </div>

               <div className='mt-4'>
             <div className="w-32 h-32 border border-gray-300 bg-white rounded-[42%_58%_52%_48%/45%_40%_60%_55%]"></div>
                <p className='mt-2'>BG Color</p>
                <p>#FFFFFF</p>
             </div>
             

              
             

            </div>             
                 <div className='flex items-center justify-center'>
                 <img src={image} className='sm:w-130 w-100 h-100 sm:h-130' alt="" />
                 </div>

                 <h1 className='text-3xl  font-bold flex items-center justify-center'>Thank You for Your time :) </h1>

                  <h1 className='text-lime-500 mt-3 mb-6 text-xl flex items-center justify-center gap-3 font-medium'>Feel free to provide your valuable suggestion and comments <BiCommentDots className='mt-1'/> </h1> 

        </div>
  )
}

export default Fidelity