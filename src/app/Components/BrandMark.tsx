import Image from "next/image";

type BrandMarkProps = {
  className?: string;
};

export default function BrandMark({ className = "" }: BrandMarkProps) {
  return (
    <span className={`brand-wordmark ${className}`} role="img" aria-label="BIM">
      <Image
        src="/bim-africa-logo.png"
        alt=""
        width={434}
        height={194}
        className="brand-wordmark-image"
      />
    </span>
  );
}
