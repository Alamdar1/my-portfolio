import { Mail, Linkedin, MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-16">Get In Touch</h2>

        <div className="max-w-3xl mx-auto">
          <p className="text-xl text-center text-slate-300 mb-12 leading-relaxed">
            I'm currently open to new opportunities and interesting projects.
            Whether you have a question or just want to say hi, feel free to
            reach out!
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <a
              href="mailto:alamdarali.900@gmail.com"
              className="flex items-center gap-4 p-6 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
            >
              <div className="p-3 bg-blue-600 rounded-lg">
                <Mail size={24} />
              </div>
              <div>
                <div className="text-sm text-slate-400 mb-1">Email</div>
                <div className="font-semibold">alamdarali.900@gmail.com</div>
              </div>
            </a>

            <a
              href="tel:+19172442683"
              className="flex items-center gap-4 p-6 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
            >
              <div className="p-3 bg-blue-600 rounded-lg">
                <Phone size={24} />
              </div>
              <div>
                <div className="text-sm text-slate-400 mb-1">Phone</div>
                <div className="font-semibold">+1 917-244-2683</div>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/alamdar-ali"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
            >
              <div className="p-3 bg-blue-600 rounded-lg">
                <Linkedin size={24} />
              </div>
              <div>
                <div className="text-sm text-slate-400 mb-1">LinkedIn</div>
                <div className="font-semibold">linkedin.com/in/alamdar-ali</div>
              </div>
            </a>

            <div className="flex items-center gap-4 p-6 bg-slate-800 rounded-lg">
              <div className="p-3 bg-blue-600 rounded-lg">
                <MapPin size={24} />
              </div>
              <div>
                <div className="text-sm text-slate-400 mb-1">Location</div>
                <div className="font-semibold">Bronx, NY</div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <a
              href="mailto:alamdarali.900@gmail.com"
              className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all hover:scale-105 shadow-lg"
            >
              Send Me an Email
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 text-center text-slate-400">
          <p>Built with React, TypeScript, and Tailwind CSS</p>
          <p className="mt-2">2025 Alamdar Ali. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}
