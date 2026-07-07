import logo from "../assets/logo.png"
import image from "../assets/header.png"
import icons from '../assets/icons.png'

const Hero = () => {
  return (
     <div>
        <div className="px-10 mt-10 border border-gray-200 flex 
        items-center justify-center rounded-r-full h-25 shadow   w-40  sm:w-50">
          <img className="w-20 sm:w-20 ml-10 sm:ml-20" src={logo} alt="Logo" />
        </div> 

    <div className="flex sm:flex-row px-5  flex-col justify-between items-center">
        <div className="mt-30 sm:mt-20 ml-10">
            <h1 className="bg-lime-100 flex items-center justify-center text-xl font-bold text-lime-600
             rounded-full px-3 py-2 sm:mt-0 mt-18 -ml-6" >UI/UX Case Study</h1>
            <h1 className="text-3xl font-bold text-lime-700 mt-8">Good Earth Builders</h1>
             <p className="text-lime-900 mt-3 text-lg">
                Keep yourself healthy by <br /> purchasing organic milk from <br /> biotic
             </p>
               <div className="w-70">
                <img src={icons} className="" alt="Icons" />
               </div>
        </div>
        <div className="w-full  sm:w-250 top-0 right-0 absolute mt-28 sm:-mt-15">
            <img src={image} className="w-full h-full object-cover" alt="Header" />
        </div>
    </div>
            </div>
  )
}

export default Hero