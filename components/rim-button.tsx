import type { ComponentProps, ReactNode } from "react";

type Props = Omit<ComponentProps<"button">, "children"> & {
  children: ReactNode;
  href?: string;
  white?: boolean;
};

export function RimButton({ children, href, white = true, className, ...props }: Props) {
  const classes = ["dh-rim-button", white ? "dh-rim-button--white" : "", className]
    .filter(Boolean)
    .join(" ");
  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener" : undefined}
        aria-label={props["aria-label"]}
        title={props.title}
      >
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
