import Link from "next/link";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "whatsapp" | "ghost";
  className?: string;
};

const variants = {
  primary: "bg-primary text-white shadow-soft hover:bg-deep",
  secondary: "bg-white text-deep hover:bg-soft",
  whatsapp: "bg-whatsapp text-white hover:bg-[#1fb85a]",
  ghost: "border border-white/60 bg-white/10 text-white hover:bg-white/20"
};

export function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  const classes = `inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition ${variants[variant]} ${className}`;
  if (href) {
    if (href.startsWith("http")) {
      return (
        <a className={classes} href={href} rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    return (
      <Link className={classes} href={href}>
        {children}
      </Link>
    );
  }
  return <button type="button" className={classes}>{children}</button>;
}
