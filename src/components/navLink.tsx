"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = { link: { url: string; title: string } };

const NavLink = ({ link }: NavLinkProps) => {
  const pathName = usePathname();
  const isActive = pathName === link.url;

  return (
    <Link
      className={`rounded p-1 hover:bg-gray-700 hover:text-white transition-colors duration-100 ${
        isActive ? "bg-black text-white" : ""
      }`}
      href={link.url}
      aria-current={isActive ? "page" : undefined}
    >
      {link.title}
    </Link>
  );
};

export default NavLink;
