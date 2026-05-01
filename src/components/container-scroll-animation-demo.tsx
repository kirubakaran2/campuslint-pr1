"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import Image from "next/image";

export default function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-slate-800">
              The dashboard for <br />
              <span className="text-4xl md:text-[5rem] font-extrabold mt-1 leading-none text-campus-blue tracking-tight">
                Modern Operations
              </span>
            </h1>
          </>
        }
      >
        <Image
          src={`/herosection.jpg`}
          alt="hero"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-left-top"
          draggable={false}
          priority
        />
      </ContainerScroll>
    </div>
  );
}
