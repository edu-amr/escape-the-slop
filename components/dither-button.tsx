import type { ComponentProps, ReactNode } from "react";

type Props = Omit<ComponentProps<"button">, "children"> & {
  children: ReactNode;
  quiet?: boolean;
  arrow?: boolean;
  href?: string;
};

function Arrow() {
  return (
    <svg
      viewBox="0 0 14 14"
      width={14}
      height={14}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 7h9M7.5 3.5 11 7l-3.5 3.5" />
    </svg>
  );
}

export function DitherButton({
  children,
  quiet = false,
  arrow = true,
  href,
  className,
  ...props
}: Props) {
  const classes = className ? `dh-dbutton ${className}` : "dh-dbutton";
  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        data-quiet={quiet ? "" : undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener" : undefined}
      >
        {children}
        {arrow ? <Arrow /> : null}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={classes}
      data-quiet={quiet ? "" : undefined}
      {...props}
    >
      {children}
      {arrow ? <Arrow /> : null}
    </button>
  );
}
