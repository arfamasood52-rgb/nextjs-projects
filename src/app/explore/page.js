
import Image from 'next/image';
import { FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'; 
export default function Page() {
    const eventDetails = {
        title: 'Programming for everyone',
        date: '2021-05-12',
        location: 'Somestreet 25, 12345 San Somewhereo',
        description: "Everyone can learn to code! Yes, everyone! In this live event, we are going to go through all the key basics and get you started with programming as well.",
        imageSrc: '/CodingSnowflakes_Dec2020_BlogCard_890x445.png',
    };

    return (
        <div className="min-h-screen bg-gray-100 font-sans">
            
            {/*Header Section */}
            <div className="bg-teal-500 pt-20 pb-40">
                <h1 className="text-4xl font-bold text-center text-white">
                    {eventDetails.title}
                </h1>
            </div>

            {/*Main Container */}
            <div className="flex justify-center -mt-24 px-4">
                <div className="w-full max-w-3xl bg-gray-800 rounded-xl shadow-2xl p-8 md:p-10">
                    
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                        
                        {/* image */}
                        <div className="relative w-full md:w-1/2 flex justify-center p-2">
                            <div className="w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white flex items-center justify-center bg-gray-900">
                                <Image
                                    src={eventDetails.imageSrc}
                                    alt="Programming Code Snippet"
                                    width={256}
                                    height={256}
                                    style={{ objectFit: 'cover' }}
                                     className="object-cover w-full h-full"
                                    
                                   
                                />
                            </div>
                        </div>

                        {/* Date Location*/}
                        <div className="w-full md:w-1/2 text-white space-y-4">
                            <div className="flex items-center space-x-3">
                                <FaCalendarAlt className="w-6 h-6 text-orange-500" />
                                <span className="text-lg">{eventDetails.date}</span>
                            </div>
                            <div className="flex items-start space-x-3">
                                <FaMapMarkerAlt className="w-6 h-6 text-orange-500 mt-1 flex-shrink-0" />
                                <span className="text-lg leading-relaxed">{eventDetails.location}</span>
                            </div>
                            
                        </div>
                        
                    </div>
                    
                </div>
            </div>

            {/*Description Section */}
            <div className="flex justify-center py-16 px-4">
                <p className="max-w-3xl text-center text-lg text-gray-700 leading-relaxed">
                    {eventDetails.description}
                </p>
            </div>
            
        </div>
    );
}

