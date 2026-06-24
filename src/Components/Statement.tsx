import image from '../assets/lines.png'

const Statement = () => {
  return (
    <div>
        <div className='relative'>
          <img src={image} className='w-170  ' alt="" />
         <div className='flex items-center flex-col absolute left-0 right-0 sm:mt-0 -mt-40 sm:top-20 justify-center'>
         <h1 className='text-3xl px-4 font-bold '>Problem <span className='text-lime-600'>Statement</span></h1>
         <p className='w-full px-4 sm:w-2xl mt-4 leading-6 font-medium'>Good Earth Builders, a construction company, struggles with managing finances due to the complexity and high cost of QuickBooks. The generic nature of QuickBooks leads to inefficiencies and errors, and employees find it difficult to use. These challenges highlight the urgent need for an intuitive and cost-effective accounting solution tailored to their specific requirements.</p>

                  <h1 className='text-3xl font-bold mt-10 '>Possible<span className='text-lime-600'>Solution</span></h1>
         <p className='sm:w-3xl px-4 w-full mt-4 leading-6 font-medium'>To address their accounting challenges, we designed a bespoke accounting software, aptly named "Good Earth Builders," tailored precisely to their specific needs. This custom solution aims to streamline financial management processes, offering a user-friendly interface and functionalities aligned with the company's unique workflows in the construction industry. By creating their own software, Good Earth Builders can ensure that it addresses their challenges directly and provides a seamless and efficient accounting experience for their team.</p>
         </div>
        </div>

    </div>
  )
}

export default Statement