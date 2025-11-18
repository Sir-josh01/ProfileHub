import React from "react";

export const metadata = {
  title: "About | ProfileHub",
};

export default function About() {
  return (
    <div className="container about-page">
      <h1 className="main-heading text-center font-bold mb-5">About ProfileHub</h1>
      
      <div className="content-section">
        <h2 className="section-title">💡 Project Focus</h2>
        <p className="section-body">
          This **ProfileHub** application serves as a dynamic directory built with **Next.js**. 
          It demonstrates modern web development concepts including file-based routing and static data fetching for performance.
        </p>
        
        {/* 2. Personal Context Section (Correlated with user instruction) */}
        <h2 className="section-title">👤 About the Developer</h2>
        <p className="section-body">
          I am a dedicated problem solver and efficiency enthusiast. My focus is leveraging technology 
          to simplify complex processes, aligning with my professional interests in financial technology and 
          improving management efficiency. 
        </p>
      </div>
    </div>
  );
}
