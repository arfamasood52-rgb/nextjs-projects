import Image from "next/image";
import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import { events } from "@/data";

export default function Page({ params }) {
  const event = events.find((e) => e.id == params.id);

  if (!event) {
    return <div className="text-center py-20 text-xl text-gray-600">Event not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Header Section */}
      <div className="bg-teal-500 pt-20 pb-40">
        <h1 className="text-4xl font-bold text-center text-white">{event.title}</h1>
      </div>

      {/* Main Container */}
      <div className="flex justify-center -mt-24 px-4">
        <div className="w-full max-w-3xl bg-gray-800 rounded-xl shadow-2xl p-8 md:p-10">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            {/* Image */}
            <div className="relative w-full md:w-1/2 flex justify-center p-2">
              <div className="w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white flex items-center justify-center bg-gray-900">
                <Image
                  src={event.image}
                  alt={event.title}
                  width={256}
                  height={256}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

            {/* Date & Location */}
            <div className="w-full md:w-1/2 text-white space-y-4">
              <div className="flex items-center space-x-3">
                <FaCalendarAlt className="w-6 h-6 text-orange-500" />
                <span className="text-lg">{event.date}</span>
              </div>
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="w-6 h-6 text-orange-500 mt-1 flex-shrink-0" />
                <span className="text-lg leading-relaxed">{event.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Description Section */}
      <div className="flex justify-center py-16 px-4">
        <p className="max-w-3xl text-center text-lg text-gray-700 leading-relaxed">
          Everyone can learn to code! Yes, everyone! This live event helps you start your journey.
        </p>
      </div>
    </div>
  );
}
