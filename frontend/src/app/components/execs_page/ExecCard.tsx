import { UserRound } from "lucide-react";
import type { IconType } from "react-icons";
import { SiInstagram, SiTiktok, SiTwitch, SiX, SiYoutube } from "react-icons/si";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import type { ExecProfile, ExecSocialPlatform } from "./execProfiles";

const SOCIAL_ICONS: Record<ExecSocialPlatform, IconType> = {
  instagram: SiInstagram,
  x: SiX,
  twitch: SiTwitch,
  youtube: SiYoutube,
  tiktok: SiTiktok,
  linkedin: FaLinkedin,
  github: FaGithub,
};

const SOCIAL_LABELS: Record<ExecSocialPlatform, string> = {
  instagram: "Instagram",
  x: "X",
  twitch: "Twitch",
  youtube: "YouTube",
  tiktok: "TikTok",
  linkedin: "LinkedIn",
  github: "GitHub",
};

type ExecCardProps = {
  exec: ExecProfile;
};

export const ExecSocials = ({ exec }: ExecCardProps) => {
  if (exec.socials.length === 0) return null;

  return (
    <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
      {exec.socials.map((social) => {
        const Icon = SOCIAL_ICONS[social.platform];
        return (
          <a
            key={social.platform}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${exec.fullName} on ${SOCIAL_LABELS[social.platform]}`}
            className="
              flex size-7 items-center justify-center rounded-full
              bg-white/10 text-white
              transition-[background-color,transform] duration-200 ease-out
              hover:scale-110 hover:bg-accent-blue
              focus-visible:scale-110 focus-visible:bg-accent-blue
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue
            "
          >
            <Icon aria-hidden="true" className="size-3.5" />
          </a>
        );
      })}
    </div>
  );
};

const ExecCard = ({ exec }: ExecCardProps) => {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative size-28 shrink-0 overflow-hidden rounded-full sm:size-32">
        {exec.avatarUrl ? (
          // Plain img instead of next/image since avatars may be external URLs.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={exec.avatarUrl} alt="" className="size-full object-cover" />
        ) : (
          <div
            aria-hidden="true"
            className="flex size-full items-center justify-center bg-space-purple/80 text-white/70"
          >
            <UserRound className="size-1/2" strokeWidth={1.5} />
          </div>
        )}
      </div>

      <p className="mt-3 font-game text-sm font-bold tracking-wider text-white sm:text-base">
        {exec.fullName}
      </p>
      <p className="font-sans text-xs text-header-light-blue sm:text-sm">{exec.title}</p>

      <ExecSocials exec={exec} />
    </div>
  );
};

export default ExecCard;
