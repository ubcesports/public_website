import { UserRound } from "lucide-react";
import { ExecSocials } from "../../execs_page/ExecCard";
import { getDepartmentDirectors } from "../../execs_page/execProfiles";

export default async function Directors({ department }: { department: string }) {
  const directors = await getDepartmentDirectors(department);
  if (directors.length === 0) return null;

  return (
    <section id="directors" className="w-full bg-bg-dark-blue pb-10 sm:pb-14">
      <h2 className="flex min-h-24 w-full items-center justify-center bg-bg-dark-blue px-5 py-6 text-center font-game text-[clamp(1.75rem,2.778vw,3rem)] leading-none font-bold uppercase text-white lg:h-[134px] lg:px-[50px] lg:py-[37px]">
        Directors
      </h2>
      {/* Each card spans 4 rows of the parent grid via subgrid, so photos, names,
          titles and socials line up across cards even when a name wraps onto two lines. */}
      <div className="grid w-full grid-cols-[repeat(auto-fit,16rem)] justify-center gap-x-16 gap-y-12 px-4 py-8 lg:gap-x-24">
        {directors.map((director) => (
          <article
            key={director.fullName}
            className="row-span-4 grid min-w-0 grid-rows-subgrid justify-items-center gap-y-[10px] text-center text-white"
          >
            <div className="relative size-48 shrink-0 overflow-hidden rounded-full bg-space-purple/80 sm:size-56">
              {director.avatarUrl ? (
                // Plain img instead of next/image since avatars may be external URLs.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={director.avatarUrl} alt="" className="size-full object-cover" />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex size-full items-center justify-center text-white/70"
                >
                  <UserRound className="size-1/2" strokeWidth={1.5} />
                </div>
              )}
            </div>
            <h3 className="mx-auto w-fit max-w-full self-end font-game text-[clamp(1.25rem,1.852vw,2rem)] leading-[1] font-bold text-white">
              {director.fullName}
            </h3>
            <p className="self-start font-sans text-[clamp(1rem,1.389vw,1.5rem)] leading-[1.2] text-header-light-blue">
              {director.title}
            </p>
            <div className="self-start">
              <ExecSocials exec={director} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
