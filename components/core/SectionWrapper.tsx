interface SectionWrapperProps {
  label?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

export default function SectionWrapper({
  label,
  title,
  description,
  children,
  className = "",
  dark = false,
}: SectionWrapperProps) {
  return (
    <section className={`py-24 lg:py-32 ${dark ? "bg-neutral-900 text-white" : "bg-white"} ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {(label || title) && (
          <div className="mb-16">
            {label && (
              <p className={`text-xs font-medium tracking-[0.3em] uppercase mb-4 ${dark ? "text-secondary-400" : "text-primary-600"}`}>
                {label}
              </p>
            )}
            {title && (
              <h2 className={`text-4xl lg:text-5xl font-serif font-semibold ${dark ? "text-white" : "text-neutral-900"}`}>
                {title}
              </h2>
            )}
            {description && (
              <p className={`mt-4 text-lg max-w-2xl ${dark ? "text-neutral-300" : "text-neutral-600"}`}>
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
