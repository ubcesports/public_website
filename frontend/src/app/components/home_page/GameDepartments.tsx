import Link from "next/link";
import { DEPARTMENTS } from "../../departments/departmentData";
import GameDepartmentCard from "./GameDepartmentCard";

const GameDepartments = () => {
  return (
    <section
      id="game-departments"
      className="relative min-h-[calc(100svh-var(--header-height))] w-full overflow-hidden"
    >
      {/* Background Base */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(135deg,var(--accent-blue)_0%,var(--header-light-blue)_50%,var(--accent-blue)_100%)]"
      />

      {/* Diagonal band */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-bg-dark-blue [clip-path:polygon(82%_0,100%_0,18%_100%,0_100%)]"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-20 pb-10 sm:px-10 lg:px-10">
        {/* Title */}
        <div className="mb-8 grid w-full place-items-center pb-6 md:mb-5 md:w-fit md:place-items-start md:pb-4">
          <span
            aria-hidden="true"
            className="
              font-hollow
              col-start-1 row-start-1
              translate-y-[-0.3em] md:-translate-y-5
              text-center text-[clamp(1.375rem,7.5vw,2.25rem)] uppercase
              leading-[1.65] md:whitespace-nowrap md:text-[clamp(2.25rem,5vw,3.75rem)] md:leading-none
              text-white
            "
          >
            <span className="block md:inline">Game</span>{" "}
            <span className="block md:inline">Departments</span>
          </span>

          <h2
            id="game-departments-heading"
            className="
              font-header
              relative z-10
              col-start-1 row-start-1
              text-center text-[clamp(1.375rem,7.5vw,2.25rem)] uppercase
              leading-[1.65] md:whitespace-nowrap md:text-[clamp(2.25rem,5vw,3.75rem)] md:leading-none
              text-bg-dark-blue
            "
          >
            <span className="block md:inline">Game</span>{" "}
            <span className="block md:inline">Departments</span>
          </h2>

          <span
            aria-hidden="true"
            className="
              font-hollow
              col-start-1 row-start-1
              translate-y-[0.3em] md:translate-y-5
              text-center text-[clamp(1.375rem,7.5vw,2.25rem)] uppercase
              leading-[1.65] md:whitespace-nowrap md:text-[clamp(2.25rem,5vw,3.75rem)] md:leading-none
              text-bg-gray
            "
          >
            <span className="block md:inline">Game</span>{" "}
            <span className="block md:inline">Departments</span>
          </span>
        </div>

        {/* Dept cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {DEPARTMENTS.map((item) => (
            <GameDepartmentCard
              key={item.href}
              title={item.title}
              href={item.href}
              imageSrc={item.imageSrc}
            />
          ))}
        </div>

        <h3 className="mt-10 font-sans lg:text-2xl text-lg font-semibold text-gray-100 [text-shadow:1px_1px_3px_rgba(0,0,0,0.4)]">
          Don’t see your game on the list? Apply to be a{" "}
          {/* TODO: Add link for community lead applications */}
          <Link href="/" className="font-bold underline text-white">
            community lead
          </Link>{" "}
          and host events for your game! Hiring rounds are in the fall, winter, and summer.
        </h3>
      </div>
    </section>
  );
};

export default GameDepartments;
