import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  className?: string;
};

export function BrandLogo({ className = "" }: BrandLogoProps) {
  const classes = ["brand", className].filter(Boolean).join(" ");

  return (
    <Link href="/" className={classes} aria-label="NFcare inicio">
      <Image src="/logo-nfcare.svg" alt="NFcare" width={140} height={46} />
    </Link>
  );
}
