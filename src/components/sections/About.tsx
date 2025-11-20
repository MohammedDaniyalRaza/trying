import { motion } from 'framer-motion';
import { Users, Award, Zap } from 'lucide-react';

const stats = [
  { icon: <Users size={24} />, value: "100+", label: "Happy Clients" },
  { icon: <Award size={24} />, value: "50+", label: "Projects Completed" },
  { icon: <Zap size={24} />, value: "24/7", label: "Support" },
];

export const About = () => {
  return (
    <section className="py-20 px-4 bg-gray-900" id="about">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          About Us
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6">We Create Digital Excellence</h3>
            <p className="text-gray-400 mb-6">
              Since Aura Agency is a forward-thinking digital agency dedicated to transforming businesses through innovative digital solutions. Our team of experts combines creativity with technical expertise to deliver exceptional results.
            </p>
            <p className="text-gray-400">
              We believe in pushing boundaries and setting new standards in digital excellence. Our commitment to quality and innovation has made us a trusted partner for businesses worldwide.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-3 gap-6"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 bg-black rounded-2xl">
                <div className="text-white mb-4 flex justify-center">{stat.icon}</div>
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};