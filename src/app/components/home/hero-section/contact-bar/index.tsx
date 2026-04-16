"use client";
import { getImgPath } from "@/utils/image";
import Image from "next/image";
import Link from "next/link";

const ContactBar = () => {
  const contactItems = [
    { icon: "/images/home/contact-bar/email.svg", type: "email", label: "saji2000928@gmail.com", link: "mailto:saji2000928@gmail.com" },
    { icon: "/images/home/contact-bar/phone.svg", type: "phone", label: "+94 76 132 2172", link: "tel:+94761322172" },
    { icon: "/images/home/contact-bar/location.svg", type: "location", label: "Sri Lanka", link: "#" },
  ];

  const socialItems = [
    { icon: "/images/home/contact-bar/linkedin.svg", platform: "LinkedIn", link: "https://linkedin.com/in/mr-saji" },
    { icon: "/images/home/contact-bar/github.svg", platform: "GitHub", link: "https://github.com/Saji59" },
  ];

  return (
    <section>
      <div className="border-t border-softGray">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 md:py-7">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 md:gap-5 lg:gap-11">
              {contactItems.map((value, index) => (
                <Link
                  key={index}
                  href={value.link}
                  target="_blank"
                  className="flex items-center gap-2 lg:gap-4 text-sm md:text-base"
                >
                  <Image
                    src={getImgPath(value.icon)}
                    alt={value.type}
                    width={24}
                    height={24}
                    className="min-w-[24px] min-h-[24px]"
                  />
                  <h6 className="text-sm md:text-base xl:text-xl hover:text-primary">
                    {value.label}
                  </h6>
                </Link>
              ))}
            </div>

            <div className="flex items-center justify-center md:justify-end gap-4 md:gap-2.5">
              {socialItems.map((value, index) => (
                <Link key={index} href={value.link} target="_blank">
                  <Image
                    src={getImgPath(value.icon)}
                    alt={value.platform}
                    width={30}
                    height={30}
                    className="hover:opacity-80"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactBar;