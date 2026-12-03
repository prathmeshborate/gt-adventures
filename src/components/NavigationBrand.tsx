import Image from "next/image";
import Link from "next/link";

export const navigationLinks = [
  { href: "/upcoming-treks", label: "Upcoming treks" },
  { href: "/past-treks", label: "Past treks" },
  { href: "/blog", label: "Trail guides" },
  { href: "/corporate", label: "Corporate outings" },
];

export default function NavigationBrand() {
  return (
    <Link href="/" aria-label="GT Adventures home" className="inline-flex w-fit items-center gap-2.5 whitespace-nowrap rounded-sm">
      <Image src="/gt-adventures.png" alt="" width={44} height={44} className="size-10 rounded-full object-cover sm:size-11" />
      <span className="text-[1.55rem] leading-none tracking-tight">
        <strong>GT</strong> <em className="font-serif font-medium">Adventures</em>
      </span>
    </Link>
  );
}
