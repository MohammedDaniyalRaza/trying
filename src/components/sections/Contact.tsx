import { motion } from 'framer-motion';
import { Mail, Phone,Send, MapPin } from 'lucide-react';
import { Button } from '../ui/Button';
import { useState, FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import toast, { Toaster } from 'react-hot-toast';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.send(
        'service_utwukpf',
        'template_2is01qb',
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        'ff5h5kn4LEWB-R9s2'
      );

      toast.success('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="py-20 px-4" id="contact">
      <Toaster position="top-right" />
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Get in Touch
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Mail className="text-white" />
                <a href="mailto:sinceauraagency@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                  sinceauraagency@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-4">
                <Phone className="text-white" />
                <div className="text-gray-400">
                  <p>+92 347 2374272</p>
                  <p>+92 320 9269618</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <MapPin className="text-white" />
                <div className="text-gray-400">
                  <p>Main Azizabad Block 8, <br/> Karachi, PK</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
            onSubmit={handleSubmit}
          >
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full px-4 py-3 bg-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="w-full px-4 py-3 bg-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>
            <div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                required
                rows={4}
                className="w-full px-4 py-3 bg-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              ></textarea>
            </div>
            <Button className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'} <Send className="ml-2" size={18} />
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};