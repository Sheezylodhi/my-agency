
"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Quote, Star } from "lucide-react";

const ease = [0.16, 1, 0.3, 1];

const reveal = {
  initial: {
    opacity: 0,
    y: 28,
  },
  whileInView: {
    opacity: 1,
    y: 0,
  },
  viewport: {
    once: true,
    margin: "-70px",
  },
};

const testimonials = [

{
  quote:
    "WebMash Labs completely transformed our online presence. They built our ZS Digitizing website from scratch with a clean, professional design that makes our embroidery digitizing, vector art and patch services much easier for customers to explore. The attention to detail and overall quality of the website exceeded our expectations.",
  name: "ZS Digitizing",
  role: "Business Owner",
  company: "ZS Digitizing",
  service: "Custom Website Development",
  location: "International Client",
  verified: true,
},



  {
    quote:
      "WebMash Labs gave our seed business a much more professional online presence. The store is easy to use, looks clean and makes it much easier for customers to understand our products.",
    name: "Seedra Store",
    role: "Business Owner",
    company: "Seedra Store",
    service: "eCommerce Development",
    location: "Pakistan",
    verified: true,
  },

  {
    quote:
      "The new website gave Royal Tees a much stronger digital presence. The design feels professional, the products are presented clearly, and the overall experience is much easier for customers.",
    name: "Royal Tees",
    role: "Business Owner",
    company: "Royal Tees",
    service: "Website Design & Development",
    location: "International Client",
    verified: true,
  },
{
  quote:
    "WebMash Labs did an excellent job creating our complete menu design. They designed our trifold menu from scratch and also created separate, professionally laid-out pages for our different menu sections. Everything was clean, easy to read and matched the look we wanted for our business. The final result was exactly what we needed.",
  name: "Arthur Ave",
  role: "Restaurant",
  company: "Arthur Ave",
  service: "Menu Design",
  location: "International Client",
  verified: true,
},



  {
    quote:
      "The team understood what we needed from the beginning. The website looks professional, works smoothly and finally gives our business the online presence it was missing.",
    name: "Client Review",
    role: "Business Owner",
    company: "Business Website",
    service: "Custom Website",
    location: "United Kingdom",
    verified: false,
  },

  {
    quote:
      "Very easy to work with and the communication throughout the project was clear. The final website feels much more polished and professional than what we had before.",
    name: "Client Review",
    role: "Founder",
    company: "Growing Business",
    service: "Website Redesign",
    location: "Europe",
    verified: false,
  },

  {
    quote:
      "From design to development, everything was handled professionally. The website is fast, responsive and much easier for our customers to navigate.",
    name: "Client Review",
    role: "Company Director",
    company: "Online Business",
    service: "Web Development",
    location: "United Kingdom",
    verified: false,
  },

  {
    quote:
      "We needed more than just a good-looking website. WebMash Labs helped us create a clearer customer journey and a stronger digital foundation for the business.",
    name: "Client Review",
    role: "Founder",
    company: "Service Business",
    service: "Digital Development",
    location: "Europe",
    verified: false,
  },

  {
    quote:
      "The attention to detail made a real difference. The website feels modern, professional and much more aligned with the quality of our business.",
    name: "Client Review",
    role: "Business Owner",
    company: "Local Business",
    service: "Website Design",
    location: "International",
    verified: false,
  },
];

function Stars() {
  return (
    <div
      className="flex items-center gap-1"
      aria-label="5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className="h-4 w-4 fill-[#2563EB] text-[#2563EB]"
          strokeWidth={0}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#F8FAFC] py-24 sm:py-28 lg:py-36"
      aria-labelledby="testimonials-heading"
    >
      {/* Subtle background glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-[-180px] h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#2563EB]/[0.035] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">

        {/* HEADER */}
        <motion.header
          {...reveal}
          transition={{
            duration: 0.9,
            ease,
          }}
          className="mx-auto max-w-[760px] text-center"
        >
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-[#2563EB]">
            Client Reviews
          </p>

          <h2
            id="testimonials-heading"
            className="mt-5 text-balance text-[clamp(2.3rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.045em] text-[#0F172A]"
          >
            Trusted by businesses worldwide.
          </h2>

          <p className="mx-auto mt-6 max-w-[650px] text-base leading-7 text-[#64748B] sm:text-lg">
            See what businesses say about working with WebMash Labs for
            professional websites, eCommerce development, custom web
            solutions and digital growth.
          </p>

          {/* Rating */}
          <div className="mt-7 flex items-center justify-center gap-3">
            <Stars />

            <span className="text-sm font-medium text-[#475569]">
              Client satisfaction
            </span>
          </div>
        </motion.header>

        {/* FEATURED REVIEW */}
        <motion.article
          {...reveal}
          transition={{
            duration: 0.95,
            ease,
            delay: 0.1,
          }}
          className="mx-auto mt-16 max-w-[1050px] rounded-[28px] border border-[#E2E8F0] bg-white p-8 shadow-[0_15px_50px_rgba(15,23,42,0.05)] sm:mt-20 sm:p-10 lg:p-14"
        >
          <Quote
            className="h-9 w-9 text-[#2563EB]/20"
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <blockquote className="mt-7">
            <p className="text-[clamp(1.35rem,2.5vw,2rem)] font-medium leading-[1.45] tracking-[-0.025em] text-[#0F172A]">
              “The ZS Digitizing quality is top-notch! My logos look crisp on
              every towel and shirt. Highly recommended.”
            </p>
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-[#E2E8F0] pt-7">
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-[#0F172A]">
                  ZS Digitizing Client
                </p>

                <BadgeCheck
                  className="h-4 w-4 text-[#2563EB]"
                  strokeWidth={2}
                  aria-label="Verified client"
                />
              </div>

              <p className="mt-1 text-sm text-[#64748B]">
                Business Owner · ZS Digitizing
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Stars />

              <span className="text-sm text-[#64748B]">
                Verified client
              </span>
            </div>
          </div>
        </motion.article>

        {/* REVIEW GRID */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {testimonials.slice(1).map((testimonial, index) => (
            <motion.article
              key={`${testimonial.company}-${index}`}
              initial={{
                opacity: 0,
                y: 25,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                margin: "-50px",
              }}
              transition={{
                duration: 0.75,
                ease,
                delay: index * 0.05,
              }}
              whileHover={{
                y: -4,
              }}
              className="group flex h-full flex-col rounded-[24px] border border-[#E2E8F0] bg-white p-7 shadow-[0_8px_30px_rgba(15,23,42,0.035)] transition-all duration-300 hover:border-[#CBD5E1] hover:shadow-[0_16px_45px_rgba(15,23,42,0.07)]"
            >
              {/* Stars + Service */}
              <div className="flex items-center justify-between gap-4">
                <Stars />

                <span className="rounded-full bg-[#EFF6FF] px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.13em] text-[#2563EB]">
                  {testimonial.service}
                </span>
              </div>

              {/* Review */}
              <blockquote className="mt-7 flex-1">
                <p className="text-[15px] leading-7 text-[#334155]">
                  “{testimonial.quote}”
                </p>
              </blockquote>

              {/* Client information */}
              <div className="mt-8 border-t border-[#F1F5F9] pt-6">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    {testimonial.name}
                  </p>

                  {testimonial.verified && (
                    <BadgeCheck
                      className="h-3.5 w-3.5 text-[#2563EB]"
                      strokeWidth={2}
                      aria-label="Verified client"
                    />
                  )}
                </div>

                <p className="mt-1 text-xs text-[#64748B]">
                  {testimonial.role} · {testimonial.company}
                </p>

                <p className="mt-3 text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
                  {testimonial.location}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* BOTTOM TRUST */}
        <motion.div
          {...reveal}
          transition={{
            duration: 0.9,
            ease,
            delay: 0.15,
          }}
          className="mx-auto mt-16 max-w-[700px] text-center lg:mt-20"
        >
          <p className="text-sm leading-6 text-[#64748B]">
            From website design and development to eCommerce, SEO and custom
            web applications, we build digital experiences around real
            business needs.
          </p>

          <p className="mt-2 text-sm font-medium text-[#0F172A]">
            Your business deserves a website that works as hard as you do.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

