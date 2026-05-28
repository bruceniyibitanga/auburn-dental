import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import Link from "next/link";

type ButtonVariant = "accent" | "outline" | "ghost";

interface SharedProps {
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
}

type AsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsAnchor = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = AsButton | AsAnchor;

const variantStyles: Record<ButtonVariant, string> = {
  accent: "bg-accent text-text hover:bg-accent/80",
  outline: "border border-text text-text hover:bg-text hover:text-primary",
  ghost: "text-text hover:bg-secondary",
};

export default function Button({
  variant = "accent",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const classes = [
    "inline-flex items-center justify-center px-8 py-3",
    "text-sm font-medium uppercase tracking-[0.15em]",
    "transition-colors cursor-pointer",
    variantStyles[variant],
    className,
  ].join(" ");

  if ("href" in props && props.href) {
    const { href, ...anchorProps } = props as AsAnchor;

    if (href.startsWith("/")) {
      return (
        <Link className={classes} href={href} {...anchorProps}>
          {children}
        </Link>
      );
    }

    return (
      <a className={classes} href={href} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(props as AsButton)}>
      {children}
    </button>
  );
}
