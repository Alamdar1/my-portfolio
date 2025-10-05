import { Mail, Linkedin, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";

export function Contact() {
  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "alamdarali.900@gmail.com",
      href: "mailto:alamdarali.900@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 917-244-2683",
      href: "tel:+19172442683",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/alamdar-ali",
      href: "https://linkedin.com/in/alamdar-ali",
      target: "_blank",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Bronx, NY",
    },
  ];

  return (
    <section id="contact" className="pt-20 pb-5 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12">Get In Touch</h2>

        <p className="text-center text-lg text-slate-300 mb-12 max-w-2xl mx-auto">
          I'm open to new opportunities and interesting projects. Whether you
          have a question or just want to say hi, feel free to reach out!
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <motion.a
                key={index}
                href={contact.href || "#"}
                target={contact.target || "_self"}
                className="flex items-center gap-4 p-6 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                whileHover={{ scale: 1.02 }}
              >
                <div className="p-3 bg-blue-600 rounded-lg flex items-center justify-center shadow-md">
                  <Icon size={24} />
                </div>
                <div>
                  <div className="text-sm text-slate-400 mb-1">
                    {contact.label}
                  </div>
                  <div className="font-semibold">{contact.value}</div>
                </div>
              </motion.a>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <motion.a
            href="mailto:alamdarali.900@gmail.com"
            className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all hover:scale-105 shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            Send Me an Email
          </motion.a>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 text-center text-slate-400 text-sm">
          <p>Built with React, TypeScript, and Tailwind CSS</p>
          <p className="mt-2">© 2025 Alamdar Ali. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}
