import { motion } from 'framer-motion';
import { Code, Palette, Rocket, Video, TextSearchIcon } from 'lucide-react';

  const services = [
  {
    icon: <Code size={40} />,
    title: "Web Development",
    description: "Crafting high-performance websites that are user-friendly and drive results."
  },
  {
    icon: <Palette size={40} />,
    title: "Graphic Designing",
    // description: "Crafting beautiful and intuitive user experiences"
    description: " Visually stunning designs that capture attention and leave a lasting impression."
  },
  {
    icon: <Rocket size={40} />,
    title: "Digital Marketing",
    description: "Boost your online visibility and reach your target audience with impactful digital marketing strategies."
  },
  {
    icon: <Video size={40} />,
    title: "Video Editing",
    // write something on video editing
    description: "Transform your footage into captivating stories. Our expert video editing services bring your vision to life."
  },
  {
    icon: <Palette size={40} />,
    title: "UI/UX",
    // write something on video editing
    description: "Seamless user experiences that are both beautiful and intuitive."
  },
  {
    icon: <TextSearchIcon size={40} />,
    title: "Search Engine Optimization",
    // write something on video editing
    description: "Elevate your online presence with our expert SEO services. We help you reach more customers and grow your business"
  }
];

export const Services = () => {
  return (
    <section className="py-20 px-4" id="services">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Our Services
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-gray-900 p-8 rounded-2xl"
            >
              <div className="text-white mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};