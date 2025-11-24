import React from "react";
import MyCard from '../components/Mycard'
function page() {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center p-10">
      <MyCard
        image="/01212022-1047259374-coding-classes_scanrail.webp"
        heading="Programming for everyone"
        date="May 12, 2021"
        address="Somerset St 23, 12345 San Somewhereo"
      />

      <MyCard
        image="/5 Best Coding Programs for Aspiring Programmers1650304687858345.avif"
        heading="Networking for introverts"
        date="May 30, 2021"

        address="Somerset St 23, 12345 San Somewhereo"
      />

      <MyCard
        image="/shutterstock_535124956-scaled.jpg"
        heading="Networking for extroverts"
        date="April 10, 2022"
        address="Somerset St 23, 12345 San Somewhereo"
      />
    </div>
  );
}

export default page;
