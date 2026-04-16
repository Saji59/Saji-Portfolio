import AboutMe from "./components/home/about-me"
import Contact from "./components/home/contact"
import EducationSkills from "./components/home/education-skills"
import ExperienceSec from "./components/home/experience-sec"
import HeroSection from "./components/home/hero-section"
// import ContactBar from "./components/home/hero-section/contact-bar"  // COMMENT THIS LINE
import LatestWork from "./components/home/latest-work"

const page = () => {
  return (
    <>
      <main>
        <HeroSection />
        {/* <ContactBar /> */}  {/* REMOVE THIS LINE */}
        <AboutMe />
        <ExperienceSec />
        <EducationSkills />
        <LatestWork />
        <Contact />
      </main>
    </>
  )
}

export default page