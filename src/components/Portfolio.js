import React from "react";

function First({ Icon, title, description, subtitle }) {
  return (
    <div className="bg-white text-[#050522] p-8 rounded-lg shadow-lg flex-1">
      <div className="text-4xl mb-4 flex items-center justify-center">
        <Icon /> 
      </div>
      <h3 className="font-bold text-lg mb-2 flex items-center justify-center">{title}</h3>
      <p className="text-sm mb-4 leading-relaxed text-gray-700">{description}</p>
      <h3 className="font-light text-sm mb-2 flex items-center justify-center">{subtitle}</h3>
    </div>
  );
}

export default First;
