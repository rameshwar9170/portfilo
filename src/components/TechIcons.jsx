export function ReactLogo({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="2.1" fill="#F97316" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#F97316" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" stroke="#F97316" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" stroke="#F97316" strokeWidth="1.5" />
    </svg>
  );
}

export function NextJsLogo({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 15.5V8.5L16.5 17.5M15 8.5V13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TypeScriptLogo({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="#3178C6" strokeWidth="1.6" />
      <path d="M8 11H13M10.5 11V17M14.5 16.2C15 16.7 15.8 17 16.6 17C17.6 17 18.2 16.4 18.2 15.6C18.2 14.8 17.5 14.5 16.5 14.2C15.5 13.9 14.8 13.5 14.8 12.7C14.8 11.8 15.5 11.2 16.5 11.2C17.2 11.2 17.8 11.4 18.2 11.8" stroke="#3178C6" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function NodeJsLogo({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z" stroke="#22C55E" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9.5 14.5V9.5L14.5 14.5V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TailwindLogo({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M6.5 10.5C7.3 7.5 9.2 6 12 6C15.6 6 16.5 8.7 18.3 9.2C19.5 9.5 20.6 9 21.5 7.8C20.7 10.8 18.8 12.3 16 12.3C12.4 12.3 11.5 9.6 9.7 9.1C8.5 8.8 7.4 9.3 6.5 10.5ZM2.5 16.2C3.3 13.2 5.2 11.7 8 11.7C11.6 11.7 12.5 14.4 14.3 14.9C15.5 15.2 16.6 14.7 17.5 13.5C16.7 16.5 14.8 18 12 18C8.4 18 7.5 15.3 5.7 14.8C4.5 14.5 3.4 15 2.5 16.2Z" stroke="#38BDF8" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function MongoDbLogo({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M12 3C12 3 17 8.2 17 13.2C17 16.8 14.6 19.3 12 20.5C9.4 19.3 7 16.8 7 13.2C7 8.2 12 3 12 3Z" stroke="#22C55E" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12 10V21" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function PostgresLogo({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="#60A5FA" strokeWidth="1.5" />
      <path d="M5 6.5V12C5 13.7 8.1 15 12 15C15.9 15 19 13.7 19 12V6.5M5 12V17.5C5 19.2 8.1 20.5 12 20.5C15.9 20.5 19 19.2 19 17.5V12" stroke="#60A5FA" strokeWidth="1.5" />
    </svg>
  );
}

export function FirebaseLogo({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M5.5 17.5L8.2 4.5L12.5 11.5L16.5 6.5L18.5 17.5L12 21L5.5 17.5Z" stroke="#F59E0B" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function ElectronLogo({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="2" fill="#38BDF8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(35 12 12)" stroke="#38BDF8" strokeWidth="1.4" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(-35 12 12)" stroke="#38BDF8" strokeWidth="1.4" />
    </svg>
  );
}

export function GitLogo({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="7" cy="6" r="2" stroke="#F97316" strokeWidth="1.6" />
      <circle cx="7" cy="18" r="2" stroke="#F97316" strokeWidth="1.6" />
      <circle cx="17" cy="9" r="2" stroke="#F97316" strokeWidth="1.6" />
      <path d="M7 8V16M9 7L15 8.5" stroke="#F97316" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
