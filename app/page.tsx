"use client"
import Navbar from "./components/navbar";
import bulb from "@/public/Overlay+Border+Shadow.svg"
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
export default function Home() {

const stages = [
  { number: "01", label: "Idea stage" },
  { number: "02", label: "Launch Stage" },
  { number: "03", label: "Growth Stage" },
  { number: "04", label: "Maturity Stage" },
];
    const [activeStage, setActiveStage] = useState(0);
  return (
  <section className="px-40">
      <Navbar />
      <section className="mt-15">
        <div className="flex items-center">
          <div className=" w-2/5">
            <p className="text-6xl font-bold">Every <span className="text-[#ABDB06]">Startup</span> Begins With an Idea</p>
            <p className="text-md mt-8">You notice a problem, think of a solution, and start shaping your first plan.</p>
            <div className="mt-6 flex items-center gap-5">
                            <button className="flex items-center justify-center capitalize  gap-1 text-sm font-medium rounded-2xl w-40 h-10 bg-[#ABDB06]">
                get started
                <ArrowRight size={16} />
              </button>
                            <button className="flex items-center justify-center capitalize  gap-1 text-sm font-medium border rounded-2xl w-40 h-10 bg-white">
    watch demo
              </button>
            </div>
          </div>
          <div className="w-3/5  flex items-end justify-end">
<Image src={bulb} alt="idea bulb"/>
          </div>
        </div>
        <div>
       <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <div className="flex  overflow-hidden">
        {stages.map((stage, index) => (
          <button
            key={index}
            onClick={() => setActiveStage(index)}
            className={`flex-1 border-b-3 px-6 py-4 text-left transition-colors ${
              activeStage === index
                ? " border-[#ABDB06]"
                : "bg-white hover:border-b-3  border-white"
            }`}
          >
            <div
              className={`text-4xl font-extrabold mb-1 ${
                activeStage === index ? "text-lime-500" : "text-gray-300"
              }`}
            >
              {stage.number}
            </div>
            <div className="text-sm text-gray-700">{stage.label}</div>
          </button>
        ))}
      </div>
    </div>
        </div>
      </section>
</section>
  );
}
