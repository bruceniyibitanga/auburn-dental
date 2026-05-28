import type { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
  className?: string;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  href,
  className = "",
}: ServiceCardProps) {
  return (
    <article
      className={[
        "group p-6 lg:p-8 transition-colors hover:bg-secondary/30",
        className,
      ].join(" ")}
    >
      <div className="mb-6 flex h-12 w-12 items-center justify-center border border-text/20 bg-accent text-text">
        <Icon size={26} strokeWidth={2} />
      </div>
      <h3 className="text-text font-medium text-lg mb-2">{title}</h3>
      <p className="text-text/60 text-sm leading-relaxed">{description}</p>
      {href ? (
        <a
          href={href}
          className="mt-6 inline-block text-xs font-medium uppercase tracking-[0.15em] text-text hover:text-text/60"
        >
          Learn more
        </a>
      ) : null}
    </article>
  );
}
