import {
  Globe,
  LayoutGrid,
  Smartphone,
  Server,
  Monitor,
  Wrench,
  ArrowRight,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { StaggerContainer, StaggerItem } from './Motion';
import { services } from '../data/portfolio';

const SERVICE_ICONS = {
  'website-development': Globe,
  'custom-software-crm': LayoutGrid,
  'mobile-app-development': Smartphone,
  'api-backend-development': Server,
  'desktop-application-development': Monitor,
  'maintenance-bug-fixing': Wrench,
};

export default function Services({ onSelectService }) {
  const handleDiscuss = (projectType) => {
    if (onSelectService) {
      onSelectService(projectType);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="border-b border-zinc-200/80 bg-[#FAFAFA] py-14 dark:border-white/10 dark:bg-[#07090E] sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Development Services for Your Business"
          description="From business websites to custom software and mobile applications, I provide end-to-end development services tailored to your project requirements."
          className="mb-8 sm:mb-10"
        />

        <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || Globe;
            return (
              <StaggerItem key={service.id} className="flex">
                <SpotlightCard className="flex w-full flex-col p-6 hover:bg-zinc-50/50 dark:hover:bg-[#121722]">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F97316]/25 bg-[#F97316]/10 text-[#F97316] transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-white">
                        {service.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {service.description}
                      </p>

                      {service.deliverables?.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {service.deliverables.map((item) => (
                            <span
                              key={item}
                              className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 border-t border-zinc-200/80 pt-4 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => handleDiscuss(service.projectType)}
                        className="group/btn inline-flex items-center gap-1.5 text-xs font-semibold text-[#ea580c] transition-colors hover:text-[#c2410c] dark:text-[#F97316] dark:hover:text-[#fb923c]"
                      >
                        <span>Discuss Requirements</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
