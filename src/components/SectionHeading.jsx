import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, description, className = 'mb-10 sm:mb-12' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`max-w-2xl ${className}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#F97316]">
          <span className="h-[2px] w-4 rounded-full bg-[#F97316]" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-2.5 font-heading text-2xl font-bold tracking-[-0.03em] text-zinc-900 dark:text-white sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
