import { getImgPath } from "@/utils/image";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative hero-section overflow-hidden pt-35 md:pt-40 pb-12 lg:pb-30 xl:pt-52">
      <div className="container">
        <div className="lg:flex grid grid-cols-1 sm:grid-cols-2 gap-7 md:gap-4 items-center">
          <div className="flex flex-col gap-4 md:gap-7 max-w-2xl">
            <div>
              <div className="flex items-center gap-8">
                <h1>I'm RAJU SAJINATH</h1>
                <div className="wave">
                  <Image
                    src={getImgPath("/images/home/banner/wave-icon.svg")}
                    alt="wave-icon"
                    width={50}
                    height={50}
                  />
                </div>
              </div>
              <h1>Software Engineer</h1>
            </div>
            <p className="text-secondary font-normal max-w-md xl:max-w-xl">
              Motivated Software Engineer with experience in full-stack development, 
              React, .NET, SQL, and SEO analytics. Passionate about AI/ML systems 
              and data-driven decision making.
            </p>
            
            {/* Smaller PDF Download Button */}
            <div className="mt-2">
              <a 
                href="/resume.pdf" 
                download
                className="inline-flex items-center gap-1.5 bg-primary text-white px-3 py-1.5 text-sm rounded-md hover:bg-primary/80 transition-colors"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </a>
            </div>
          </div>
          
          {/* Mobile/Tablet Image */}
          <div className="block lg:hidden flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary shadow-xl">
              <Image
                src={getImgPath("/images/home/banner/my-photo.jpg.JPG")}
                alt="Raju Sajinath"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Desktop Image */}
      <div className="absolute right-0 top-0 hidden h-auto w-1/2 lg:block 2xl:h-171.5 2xl:w-187.5">
        <div className="relative w-full h-full min-h-[500px]">
          <Image
            src={getImgPath("/images/home/banner/my-photo.jpg.JPG")}
            alt="Raju Sajinath"
            fill
            className="object-contain object-right"
          />
        </div>
      </div>
    </section>
  );
}