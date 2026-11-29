interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary: dark pill · secondary: outline pill · light: off-white pill for dark backgrounds */
  variant?: "primary" | "secondary" | "light";
  size?: "md" | "lg";
  children: React.ReactNode;
}

const VARIANT_CLASS = {
  primary: "btn",
  secondary: "btn-outline",
  light: "btn-light",
} as const;

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${VARIANT_CLASS[variant]} ${size === "lg" ? "btn-lg" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
