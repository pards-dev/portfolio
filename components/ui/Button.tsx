import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-green-700 text-white hover:bg-green-800"
      : "border border-green-700 text-green-700 hover:bg-green-50";

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-xl px-6 py-3 font-medium transition ${styles}`}
    >
      {children}
    </Link>
  );
}