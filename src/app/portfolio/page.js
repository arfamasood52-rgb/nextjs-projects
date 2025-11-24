// import React from 'react' //file name

// function Abc() {
//   return (
//     //called JSX
//     <div className="bg-red-500 text-white text-[17px]">
//       Abc
//     </div>
//   )
// }

//  export default Abc;

//  document.createElement("div")
/* <div>
  <div>
    <p></p>
  </div>
</div> */

// bootstrap
// tailwind
// crtl+space bg open
// use brakets [] for custom design
// py px instead of top left 
// npm install react-icons
//self closing tab ky baad / lagan hai
// ./ means current folder
// grid: classname=" sm:grid-cols1 md: lg: grid grids-cols-3 gap 5"
//pass dynamically and catch 
// <section title="title1 discription="paragraph" subtitle="subtitle1"/>
//funtion section3({title,discription,subtitle}){
//return(
// <h2>
// )
// pass icons through props : icon={fafacebook}
//medium screen width 70% 
//samll 95%
//import First from "../components/First"

import React from 'react'
import { FaFacebook } from "react-icons/fa6";
import { FaSquareYoutube } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { FaBriefcaseMedical } from "react-icons/fa";
import { GiGears } from "react-icons/gi";
import { FaDice } from "react-icons/fa";
import First from '@/components/First';
function Homepage() {
  return (
    // /* section 1*
    <div className='bg-[#050522] text-white'>  
    {/* change */}
        <div className=' flex items-center justify-between  p-5 md:px-16'>
        <h3>NEXT.JS</h3>
        <button className='bg-blue-500 py-[2px] px-[20px] rounded-[30px] hover:bg-blue-400 hover:text-yellow-100'>CV</button>
        </div> 
        {/* change*/}
     <div className=' w-11/12 sm:w-3/4 md:w-2/3 lg:w-2/5 mx-auto flex gap-5 flex-col items-center py-10'>
          <h1 className='font-bold text-3xl italic'>JHON WICK</h1>
          <h3 className='italic'>Actor And Artist</h3>
          <p className='text-center'>Art and Artist explores the human urge to create in all its complex aspects, in terms not only of individual works of art but of religion, mythology, and social institutions as well. Based firmly on Rank's knowledge of psychology and psychoanalysis, it ranges widely through anthropology and cultural history, reaching beyond psychology to a broad understanding of human nature.</p>
          <div className=' w-[240px] flex items-center justify-between'>
          <FaFacebook />
          <FaSquareYoutube />
          <FaInstagramSquare />
          </div>
        <img src="MHM7491.jpg" alt="" className=' h-[200px] w-[200px] rounded-[100px]' / >
      </div>


{/* change */}
       <div className='bg-[#050522] px-5 md:px-16 py-12 '>
            <h2 className='text-2xl font-semibold mb-4 text-white text-[18px]'>Services I Offer
            </h2>
            <p  className='text-gray-400 mb-10 max-w-8xl text-[14px] font-sans'>
                Legendary assassin John Wick (Keanu Reeves) retired from his violent career after marrying the love of his life. Her sudden death leaves John in deep mourning. When sadistic mobster Iosef Tarasov (Alfie Allen) and his thugs steal John's prized car and kill the puppy that was a last gift from his wife, John unleashes the remorseless killing machine within and seeks vengeance. Meanwhile, Iosef's father (Michael Nyqvist) – John's former colleague – puts a huge bounty on John's head.
            </p>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
           {/* card1 */}
           {/* <div className='bg-white text-[#050522] p-8 rounded-lg shadow-lg flex-1 '>
                    <div className='text-4xl mb-4 flex items-center justify-center'>
                        <FaDice />
                    </div>
                    <h3 className='font-bold text-lg mb-2 flex items-center justify-center'>Dummy Text</h3>
                    <p className='text-sm mb-4 leading-relaxed text-gray-700'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti suscipit iure corporis temporibus ipsa exercitationem nesciunt impedit modi, est quae harum eaque cumque provident sit maiores enim corrupti aspernatur dolores.
                    </p>
                    <h3 className='font-light text-sm mb-2 flex items-center justify-center'>Dummy Text</h3>
                </div> */}
                   {/* card2 */}
                  {/* <div className='bg-white text-[#050522] p-8 rounded-lg shadow-lg flex-1'>
                    <div className='text-4xl mb-4 flex items-center justify-center'>
                       <FaBriefcaseMedical />
                    </div>
                    <h3 className='font-bold text-lg mb-2 flex items-center justify-center'>Dummy Text</h3>
                    <p className='text-sm mb-4 leading-relaxed text-gray-700'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti suscipit iure corporis temporibus ipsa exercitationem nesciunt impedit modi, est quae harum eaque cumque provident sit maiores enim corrupti aspernatur dolores.
                    </p>
                     <h3 className='font-light text-sm mb-2 flex items-center justify-center'>Dummy Text</h3>
                    
                </div> */}
                {/*card3 */}
                {/* <div className='bg-white text-[#050522] p-8 rounded-lg shadow-lg flex-1'>
                    <div className='text-4xl mb-4 flex items-center justify-center'>
                        <GiGears />
                    </div>
                    <h3 className='font-bold text-lg mb-2 flex items-center justify-center'>Dummy Text</h3>
                    <p className='text-sm mb-4 leading-relaxed text-gray-700'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti suscipit iure corporis temporibus ipsa exercitationem nesciunt impedit modi, est quae harum eaque cumque provident sit maiores enim corrupti aspernatur dolores.
                    </p>
                     <h3 className='font-light text-sm mb-2 flex items-center justify-center'>Dummy Text</h3>
                </div>
            </div>
        </div>  */}

             {/* card1 */}
        <First
          Icon={FaDice}
          title="Dummy Text"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti suscipit iure corporis temporibus ipsa exercitationem nesciunt impedit modi, est quae harum eaque cumque provident sit maiores enim corrupti aspernatur dolores."
          subtitle="Dummy Text"
        />

        {/* card2 */}
        <First
          Icon={FaBriefcaseMedical}
          title="Dummy Text"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti suscipit iure corporis temporibus ipsa exercitationem nesciunt impedit modi, est quae harum eaque cumque provident sit maiores enim corrupti aspernatur dolores."
          subtitle="Dummy Text"
        />

        {/* card3 */}
        <First
          Icon={GiGears}
          title="Dummy Text"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti suscipit iure corporis temporibus ipsa exercitationem nesciunt impedit modi, est quae harum eaque cumque provident sit maiores enim corrupti aspernatur dolores."
          subtitle="Dummy Text"
        />
      </div>
    </div>
            {/*image section */}
             <div className=" bg-[#050522] px-5 md:px-16 pt-5 pb-0 text-white">
               <h2 className="text-2xl font-bold mb-4">Services I Offer</h2>
               <p className="text-[15px] " >John Wick is a retired assassin who returns to his old ways after a group of Russian gangsters steal his car and kill his puppy which was given to him by his late wife Helen. The film was developed in 2012. Principal photography began September 25, 2013, and wrapped on December 20, 2013.</p>
            </div> 
            <div className=' bg-[#050522] flex flex-col md:flex-row items-center justify-between py-5 px-5 md:px-16 gap-5'> 
                <img 
                    src="2.jpg" 
                    className='w-full md:w-1/2 h-60 md:h-80 object-cover rounded-lg'
                />
                 <img 
                    src="1image.jpg" 
                    className='w-full md:w-1/2 h-60 md:h-80 object-cover rounded-lg'
                />
            </div>
           
           <div className="  bg-[#050522] flex flex-col md:flex-row items-center justify-between py-5 px-5 md:px-16 gap-5">
                 <img 
                 src="AS039_Mockup.jpg" 
                 className="w-full md:w-1/2 h-60 md:h-80 object-cover rounded-lg"
                 /> 

                 <img
                 src="MHM7491.jpg" 
                 className="w-full md:w-1/2 h-60 md:h-80 object-cover rounded-lg"
                 /> 
           </div> 
            <div className=" bg-[#050522] flex flex-col md:flex-row items-center justify-between py-5 px-5 md:px-16 gap-5">
                <img 
                src="5.jpg"
                className="w-full md:w-1/2 h-60 md:h-80 object-cover rounded-lg"
                />
               <img 
               src="6.jpg" 
               className="w-full md:w-1/2 h-60 md:h-80 object-cover rounded-lg"
               /> 
           </div>     
            
     </div>
     
  )
}

export default Homepage
