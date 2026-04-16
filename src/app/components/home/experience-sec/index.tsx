import React from 'react';

const ExperienceSec = () => {
    const experiences = [
        {
            year: "2024",
            title: "Software Engineer Intern",
            company: "DAITONN - Colombo",
            type: "Internship (On-site)",
            description: "Developed full-stack features for SaaS e-commerce platform using React and .NET. Implemented secure user authentication, role-based access control, RESTful APIs, and SQL Server database management."
        },
        {
            year: "2025",
            title: "SEO & Data Analyst / AI Enthusiast",
            company: "FMBS - UK-based Company",
            type: "Remote (Work From Home)",
            description: "Applied technical SEO strategies including site audits and performance optimization. Automated SEO data analysis using Python and Excel. Analyzed Google Analytics and Search Console data."
        },
        {
            year: "2025-2026",
            title: "Associate Front End React Developer",
            company: "AEIOUVA Company",
            type: "Fulltime (On-site)",
            description: "Developed dynamic frontend components using React. Built backend features with PHP. Collaborated on scalable web solutions and optimized application performance."
        }
    ];

    return (
        <section>
            <div className="py-16 md:py-32">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16">
                        <h2>Experience</h2>
                        <p className="text-xl text-primary">( 03 )</p>
                    </div>

                    <div className="space-y-7 md:space-y-12">
                        {experiences.map((exp, index) => (
                            <div key={index} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 md:gap-4 xl:gap-8 items-start relative">
                                <div className="">
                                    <h3 className="font-bold mb-2 text-black">{exp.year}</h3>
                                    <h4 className="text-lg font-normal">{exp.title}</h4>
                                </div>

                                <div className="relative">
                                    {index < experiences.length && (
                                        <div className={`absolute left-0 top-3 w-px ${index < experiences.length - 1 ? 'h-40' : 'h-30'} bg-softGray`}></div>
                                    )}

                                    <div className="no-print absolute left-0 top-0 transform -translate-x-1/2">
                                        <div className={`no-print w-3.5 h-3.5 rounded-full border-1 bg-white flex items-center justify-center ${index === 0 ? 'border-primary' : 'border-black'
                                            }`}>
                                            {index === 0 && (
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="pl-4 lg:pl-7">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xl text-black font-normal">{exp.company}</span>
                                        </div>
                                        <p className="text-base font-normal">
                                            <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                                                exp.type.includes("Remote") 
                                                    ? "bg-green-100 text-green-600" 
                                                    : "bg-blue-100 text-blue-600"
                                            }`}>
                                                {exp.type}
                                            </span>
                                        </p>
                                    </div>
                                </div>

                                <div className="pl-8 sm:pl-0">
                                    <p className="leading-relaxed text-base">{exp.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExperienceSec;