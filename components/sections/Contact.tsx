"use client";

import { motion } from "framer-motion";

import {
  Mail,
  Download,
  FaGithub,
  FaLinkedin,
} from "@/components/ui/Icons";

import {
  personal,
  contact,
  social,
} from "@/data";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import BackgroundBlob from "@/components/ui/BackgroundBlob";
import GridPattern from "@/components/ui/GridPattern";

import ContactCard from "@/components/ui/ContactCard";
import ContactButton from "@/components/ui/ContactButton";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F8FAF5] py-28"
    >
      <GridPattern />

      <BackgroundBlob className="top-0 left-0 h-[420px] w-[420px]" />

      <BackgroundBlob className="bottom-0 right-0 h-[420px] w-[420px]" />

      <Container>
        <SectionTitle
          eyebrow="Contact"
          title="Let's Build Something Together"
          description="I'm currently available for full-time opportunities. If you'd like to discuss a project, collaborate, or simply connect, I'd be happy to hear from you."
        />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-20 max-w-6xl"
        >
          {/* Contact Cards */}

          <div className="grid gap-6 md:grid-cols-3">
            <ContactCard
              icon={<Mail size={30} />}
              title="Email"
              value={personal.email}
            />

            <ContactCard
              icon={<span className="text-3xl">📍</span>}
              title="Location"
              value={contact.location}
            />

            <ContactCard
              icon={<span className="text-3xl">💼</span>}
              title="Availability"
              value={contact.availability}
            />
          </div>

          {/* CTA */}

          <div className="mt-14 flex flex-wrap justify-center gap-5">
            <ContactButton
              href={personal.resume}
              icon={<Download size={20} />}
            >
              Download Resume
            </ContactButton>

            <ContactButton
              href={`mailto:${personal.email}`}
              variant="secondary"
              icon={<Mail size={20} />}
            >
              Send Email
            </ContactButton>
          </div>

          {/* Social */}

          <div className="mt-14 flex justify-center gap-5">
            <motion.a
              whileHover={{ y: -5 }}
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-gray-200 bg-white p-4 text-slate-700 shadow-sm transition hover:border-green-600 hover:bg-green-600 hover:text-white"
            >
              <FaGithub size={24} />
            </motion.a>

            <motion.a
              whileHover={{ y: -5 }}
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-gray-200 bg-white p-4 text-slate-700 shadow-sm transition hover:border-green-600 hover:bg-green-600 hover:text-white"
            >
              <FaLinkedin size={24} />
            </motion.a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}