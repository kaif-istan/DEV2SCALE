import assets from "../assets/assets";
import ServiceCard from "./ServiceCard";
import Title from "./Title";
import { motion } from "motion/react";

const Services = () => {
  const servicesData = [
    {
      title: "Full-Stack Web Development",
      description:
        "We build fast, scalable, and modern web applications — from backend architecture to stunning front-end experiences that drive results.",
      icon: assets.content_icon,
    },
    {
      title: "E-commerce Development",
      description:
        "We create high-converting e-commerce stores on Shopify and custom platforms — built to boost sales, performance, and brand experience.",
      icon: assets.ads_icon,
    },
    {
      title: "Performance Marketing",
      description:
        "We drive D2C growth with data-backed performance marketing — turning ad spend into measurable sales and loyal customers.",
      icon: assets.ads_icon,
    },
    {
      title: "SEO & Content Marketing",
      description: "We help brands rank higher and grow organically through smart SEO strategies and engaging, conversion-focused content.",
      icon: assets.marketing_icon,
    },
    {
      title: "Automation & AI Features",
      description: "We streamline your workflows and boost efficiency by integrating custom automation and AI-powered solutions tailored to your business and task needs.",
      icon: assets.marketing_icon,
    },
    {
      title: "Maintenance & Growth Retainers",
      description:
        "We provide ongoing support, optimization, and strategy to ensure your website and campaigns keep performing, scaling, and growing month after month.",
      icon: assets.social_icon,
    },
  ];

  return (
    <motion.div
      initial='hidden'
      whileInView='visible'
      viewport={{once: true}}
      transition={{staggerChildren: 0.2}}
      id="services"
      className="relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <img
        src={assets.bgImage2}
        alt=""
        className="absolute -top-110 -left-70 -z-1 dark:hidden"
      />

      <Title
        title="How can we help?"
        desc="From strategy to execution, we craft digital solutions that move your business forward."
      />

      <div className="flex flex-col md:grid grid-cols-2">
        {servicesData.map((service, index) => (
          <ServiceCard key={index} service={service} index={index} />
        ))}
      </div>
    </motion.div>
  );
};

export default Services;
