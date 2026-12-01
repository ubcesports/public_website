import TeamCard from "../../teams_page/TeamCard";
import { COMP_TEAMS } from "../../teams_page/compTeams";

export default function Teams({ department }: { department: string }) {
  const teams = COMP_TEAMS.filter((team) => team.department === department);
  if (teams.length === 0) return null;

  return (
    <section id="competitive-teams" className="w-full">
      <div className="flex items-center justify-center overflow-hidden bg-linear-to-r from-teal to-darker-light-blue px-5 py-10 sm:py-12 lg:py-14">
        {/* The three layers share one grid cell and sit +/-0.45em from the middle one, so the stack
            stays vertically centred whatever the font size. */}
        <h2
          className="relative grid max-w-full place-items-center text-center font-hollow text-[clamp(1.75rem,3.704vw,4rem)] uppercase leading-[1] md:whitespace-nowrap"
          style={{ letterSpacing: "0px" }}
        >
          <span
            aria-hidden="true"
            className="col-start-1 row-start-1 translate-y-[0.45em] font-hollow text-bg-gray opacity-[0.59]"
          >
            Competitive Play
          </span>
          <span
            aria-hidden="true"
            className="col-start-1 row-start-1 -translate-y-[0.45em] text-transparent [-webkit-text-stroke:1px_var(--accent-blue)]"
          >
            Competitive Play
          </span>
          <span className="col-start-1 row-start-1 font-header text-bg-dark-blue">
            Competitive Play
          </span>
        </h2>
      </div>

      {/* Same cards as the Teams page; two per row on desktop, centred when there's only one */}
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-start justify-center gap-8 px-5 py-10 sm:px-8 sm:py-14">
        {teams.map((team) => (
          <div key={team.teamName} className="w-full lg:w-[calc(50%-1rem)]">
            <TeamCard team={team} />
          </div>
        ))}
      </div>
    </section>
  );
}
