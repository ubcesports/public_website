import Image from "next/image";
import Link from "next/link";
import React from "react";

const HeaderLogo = () => {
  return (
    <Link
      href="/"
      className="
        group flex flex-row items-center justify-center rounded-sm
        focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal
      "
    >
      <Image
        src="/logo/logo_variant_1.png"
        alt="ubcea logo"
        width={322}
        height={313}
        priority
        className="
          object-contain mr-3 lg:size-15 size-11
          transition-[filter] duration-200
          group-hover:drop-shadow-[0_0_4px_#ffffff]
          group-focus-visible:drop-shadow-[0_0_4px_#ffffff]
        "
      />
      <span className="relative font-wordmark font-extrabold lg:text-3xl text-xl tracking-widest">
        {/* Default: white "UBC" + blue "EA" */}
        <span className="flex flex-row transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0">
          <span className="text-white">UBC</span>
          <span className="text-accent-blue">EA</span>
        </span>

        {/* Hover: teal-blue gradient with a white glow (Figma) */}
        <span
          aria-hidden
          className="
            absolute inset-0 opacity-0
            transition-opacity duration-200
            group-hover:opacity-100 group-focus-visible:opacity-100
            drop-shadow-[0_0_3px_rgba(255,255,255,0.45)]
          "
        >
          <span className="bg-linear-to-r from-darker-light-blue to-teal bg-clip-text text-transparent">
            UBCEA
          </span>
        </span>
      </span>
    </Link>
  );
};

export default HeaderLogo;
