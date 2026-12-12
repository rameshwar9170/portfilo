import { motion } from 'framer-motion';
import { Monitor, LayoutGrid, Smartphone, Server, ChevronRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

const SERVICES = [
  {
    icon: Monitor,
    title: 'Website Development',
    description: 'Modern, responsive, and SEO-friendly web applications built with React.js & Tailwind.',
  },
  {
    icon: LayoutGrid,
    title: 'Custom Software / CRM',
    description: 'Tailored business management, billing, and CRM/ERP platforms built to scale.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Cross-platform Android & iOS applications powered by React Native.',
  },
  {
    icon: Server,
    title: 'API & Backend Systems',
    description: 'Secure, fast REST APIs with Node.js, Express.js, MongoDB, MySQL & Firebase.',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-16 dark:border-white/10 dark:bg-[#07090E] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="My Services"
          title="What I Do"
          description="I provide end-to-end web, mobile, and backend development to help products launch and scale."
          className="mb-8 sm:mb-10"
        />

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <SpotlightCard className="h-full p-5 sm:p-6">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F97316]/25 bg-[#F97316]/10 text-[#F97316]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 text-base font-bold text-zinc-900 dark:text-white">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-sm">
                        {service.description}
                      </p>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <a
                        href="#contact"
                        aria-label={`Inquire about ${service.title}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#F97316] transition-transform group-hover:translate-x-0.5"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
