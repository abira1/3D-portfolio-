import React from "react";
import { ContainerScroll } from "./ui/container-scroll-animation";

const ProjectShowcase = () => {
  return (
    <div className="flex flex-col overflow-hidden bg-black">
      <ContainerScroll
        titleComponent={
          <div className="mb-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-4">
              Featured Work
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
              Immersive 3D experiences and cutting-edge web development
            </p>
          </div>
        }
      >
        <img
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1400&q=80"
          alt="Featured Project - Nebula Interface"
          className="mx-auto rounded-2xl object-cover h-full w-full"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
};

export default ProjectShowcase;
