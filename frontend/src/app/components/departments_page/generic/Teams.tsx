import TeamCard from "../../teams_page/TeamCard";
import { COMP_TEAMS } from "../../teams_page/compTeams";

export default function Teams({ department }: { department: string }) {
  const teams = COMP_TEAMS.filter((team) => team.department === department);
  if (teams.length === 0) return null;

  return (
    <section id="competitive-teams" className="w-full">
      <div className="overflow-hidden bg-linear-to-r from-teal to-darker-light-blue px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-14">
        <h2
          className="relative grid h-[74px] w-[918px] max-w-full font-hollow text-[clamp(1.75rem,3.704vw,4rem)] uppercase leading-[1]"
          style={{ letterSpacing: "0px" }}
        >
          <span
            aria-hidden="true"
            className="col-start-1 row-start-1 translate-y-6 font-hollow text-bg-gray opacity-[0.59] sm:translate-y-12 lg:translate-y-[67px]"
          >
            Competitive Play
          </span>
          <span
            aria-hidden="true"
            className="col-start-1 row-start-1 translate-y-[7px] text-transparent [-webkit-text-stroke:1px_var(--accent-blue)]"
          >
            Competitive Play
          </span>
          <span className="col-start-1 row-start-1 translate-y-3 font-header text-bg-dark-blue sm:translate-y-6 lg:translate-y-[37px]">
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
