"use client";
import { getImgPath } from "@/utils/image";
import Image from "next/image";
import Link from "next/link";

const LatestWork = () => {
  const projects = [
    {
      id: 1,
      title: "React E-Commerce Store",
      category: "Frontend / E-Commerce",
      description: "Complete frontend e-commerce website built with React. Features include product listing, shopping cart, wishlist, product filtering, and responsive design.",
      technologies: ["React", "Redux", "Tailwind CSS", "REST API"],
      image: "/images/home/work/ecommerce.jpg.webp",
      emoji: "🛒",
      featured: true,
    },
    {
      id: 2,
      title: "IoT Smart Pot",
      category: "IoT / React",
      description: "IoT-Based Multifunctional Smart Pot for Plant Caring. Final year project at London Metropolitan University.",
      technologies: ["IoT", "React", "C++", "Sensors"],
      image: "/images/home/work/iot-pot.jpg.webp",
      emoji: "🪴",
      featured: false,
    },
    {
      id: 3,
      title: "Gas Distribution System",
      category: "Mobile App",
      description: "React Native mobile app for home gas delivery with real-time delivery location tracking.",
      technologies: ["React Native", "Firebase", "REST API"],
      image: "/images/home/work/gas-system.jpg.png",
      emoji: "⛽",
      featured: false,
    },
    {
      id: 4,
      title: "Chat Assistance",
      category: "AI / NLP",
      description: "AI-powered automated query-handling system using Python and NLP techniques.",
      technologies: ["Python", "NLP", "APIs"],
      image: "/images/home/work/chat-bot.jpg.webp",
      emoji: "💬",
      featured: false,
    },
    {
      id: 5,
      title: "Nike MERN App",
      category: "Full Stack",
      description: "E-commerce platform using MERN stack with authentication, product catalog, and cart system.",
      technologies: ["MongoDB", "Express.js", "React", "Node.js"],
      image: "/images/home/work/nike-app.jpg.png",
      emoji: "👟",
      featured: false,
    },
    {
      id: 6,
      title: "Java Projects",
      category: "Backend",
      description: "Collection of Java applications focusing on OOP, data structures, and file handling.",
      technologies: ["Java", "OOP", "Data Structures"],
      image: "/images/home/work/java.jpg.jpg",
      emoji: "☕",
      featured: false,
    },
  ];

  return (
    <section>
      <div className="border-t border-softGray">
        <div className="container py-16 md:py-32">
          <div className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16">
            <h2>Latest Works</h2>
            <p className="text-xl text-primary">( 06 )</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className={`card-hover group relative overflow-hidden rounded-xl border ${
                  project.featured 
                    ? "border-primary shadow-lg ring-1 ring-primary/20" 
                    : "border-softGray"
                } bg-white hover:shadow-xl transition-all duration-300`}
              >
                {project.featured && (
                  <div className="absolute top-3 right-3 z-20 bg-primary text-white text-xs px-2 py-1 rounded-full">
                    Featured
                  </div>
                )}
                
                {/* Project Image */}
                <div className="relative h-48 bg-gray-200 overflow-hidden">
                  <Image
                    src={getImgPath(project.image)}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      // If image fails, show emoji
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        const emojiDiv = document.createElement('div');
                        emojiDiv.className = 'w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-primary/20 to-primary/5';
                        emojiDiv.textContent = project.emoji;
                        parent.appendChild(emojiDiv);
                      }
                    }}
                  />
                </div>
                
                <div className="p-5">
                  <span className="text-xs text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  
                  <h3 className="text-xl font-bold mb-2 mt-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-secondary text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <Link
              href="https://github.com/Saji59"
              target="_blank"
              className="btn-click inline-flex items-center gap-2 border border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.192.69.8.57 4.765-1.587 8.199-6.085 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              View All Projects on GitHub
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestWork;