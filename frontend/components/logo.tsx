import Image from "next/image";
import Link from "next/link";
import logoImg from "@/public/logo.png";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`logo ${light ? "logo-light" : ""}`}
      aria-label="Tokyo Isesaki International Education Foundation home"
    >
      <Image
        src={logoImg}
        alt="Tokyo Isesaki International Education Foundation"
        className="logo-img"
        loading={light ? "lazy" : "eager"}
        fetchPriority={light ? undefined : "high"}
        decoding="async"
        sizes="(max-width: 760px) 180px, 230px"
      />
    </Link>
  );
}
