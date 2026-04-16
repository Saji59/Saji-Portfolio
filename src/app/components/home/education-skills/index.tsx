"use client";
import Image from "next/image";

const EducationSkills = () => {
  const educationData = {
    education: [
      { title: "BEng (Hons) in Software Engineering", description: "London Metropolitan University | Sep 2024 - Sep 2025" },
      { title: "BTEC Level 5 HND in Computing", description: "BCAS | Jan 2021 - Aug 2024" },
    ],
    skills: [
      // Frontend Skills
      { name: "React", icon: "⚛️", rating: 5, bg: "#61DAFB" },
      { name: "JavaScript", icon: "📜", rating: 5, bg: "#F7DF1E" },
      { name: "HTML/CSS", icon: "🌐", rating: 5, bg: "#E34F26" },
      { name: "React Native", icon: "📱", rating: 4, bg: "#61DAFB" },
      // Backend Skills
      { name: "Node.js", icon: "🟢", rating: 4, bg: "#339933" },
      { name: "Python", icon: "🐍", rating: 5, bg: "#3776AB" },
      { name: "Java", icon: "☕", rating: 4, bg: "#007396" },
      { name: "SQL", icon: "🗄️", rating: 5, bg: "#4479A1" },
      { name: ".NET", icon: "🔷", rating: 4, bg: "#512BD4" },
      // Tools
      { name: "Git/GitHub", icon: "📦", rating: 5, bg: "#F05032" },
      { name: "SEO", icon: "🔍", rating: 4, bg: "#4285F4" },
    ]
  };

  return (
    <section>
      <div className="border-t border-softGray overflow-hidden">
        <div className="container relative z-10 py-16 md:py-32">
          <div className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 xl:mb-16">
            <h2>Education & Skills</h2>
            <p className="text-xl text-orange-500">( 11 )</p>
          </div>
          <div className="flex flex-col lg:flex-row items-center gap-10 xl:gap-20">
            {/* Education Section */}
            <div className="w-full lg:max-w-md flex flex-col gap-0 xl:gap-8">
              {educationData.education.map((value, index) => (
                <div key={index} className="flex items-start gap-6">
                  <div className="no-print mt-2.5 w-3.5 h-3.5 rounded-full border-1 bg-white flex items-center justify-center border-black">
                    <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                  </div>
                  <div className="flex-1 flex flex-col gap-2">
                    <h5>{value.title}</h5>
                    <p className="font-normal">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Skills Section - Using Emoji Icons */}
            <div className="grid grid-cols-2 xs:grid-cols-3 gap-5 xl:gap-7 w-full">
              {educationData.skills.map((value, index) => (
                <div
                  key={index}
                  className="p-4 xl:p-6 border border-softGray rounded-lg flex flex-col gap-5 sm:gap-10 items-center justify-between hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex flex-col items-center gap-5">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gray-100 flex items-center justify-center text-4xl md:text-5xl">
                      {value.icon}
                    </div>
                    <p className="text-black font-normal text-sm md:text-base">{value.name}</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        width="9"
                        height="9"
                        viewBox="0 0 9 9"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect
                          width="9"
                          height="9"
                          rx="4.5"
                          fill={i < value.rating ? "#FE4300" : "#C0D8E0"}
                        />
                      </svg>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSkills;