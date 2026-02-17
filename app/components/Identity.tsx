'use client';

import { forwardRef, useState } from "react";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import { Mail, ChevronUp } from "lucide-react";
import Visuals from "./Visuals";
import GitHubStatusCompact from "./GithubStatusCompact";

type SocialLink =
  | { name: string; url: string; iconKind: 'fa'; icon: IconDefinition }
  | { name: string; url: string; iconKind: 'lucide'; icon: typeof Mail };

const Identity = forwardRef<HTMLElement>((_props, ref) => {
  const [isSocialSheetOpen, setIsSocialSheetOpen] = useState(false);
  
  const socialLinks: SocialLink[] = [
    { name: 'LinkedIn', iconKind: 'fa', icon: faLinkedin, url: '#' },
    { name: 'GitHub', iconKind: 'fa', icon: faGithub, url: '#' },
    { name: 'X (Twitter)', iconKind: 'fa', icon: faXTwitter, url: '#' },
    { name: 'Email', iconKind: 'lucide', icon: Mail, url: 'mailto:your@email.com' },
  ];

  const links = [
    { name: 'GitHub', icon: faGithub },
    { name: 'LinkedIn', icon: faLinkedin },
    { name: 'X (Twitter)', icon: faXTwitter },
    { name: 'Email Me', icon: null },
    { name: 'Download CV', icon: faDownload }
  ];

  return (
    <>
      {/* Mobile: Fixed social icons at bottom */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-gray-50/80 backdrop-blur-md z-50 flex items-center justify-center border-t-2 border-black">
        <div className="flex items-center justify-evenly gap-4 p-4 ui-card w-full max-w-md">
          {socialLinks.map((item, i) => (
            <a 
              key={i} 
              href={item.url} 
              className="ui-icon-button"
              aria-label={item.name}
            >
              {item.iconKind === 'lucide' ? (
                <item.icon className="w-8 h-8 text-black" />
              ) : (
                <FontAwesomeIcon 
                  icon={item.icon} 
                  className="w-8 h-8 text-black"
                />
              )}
            </a>
          ))}
        </div>
      </div>

      <aside 
      ref={ref as React.Ref<HTMLElement>}
      className="col-span-1 border-b-2 border-black lg:border-b-0 lg:border-r-2 xl:sticky xl:top-0 xl:h-screen xl:overflow-y-auto bg-gray-50 hide-scrollbar"
    >
      <div className="p-6 lg:p-12 flex flex-col min-h-full hide-scrollbar">
        <header>
          {/* Mobile: Name on left, Open to Work on right */}
          <div className="lg:hidden mb-12 flex items-start justify-between gap-6">
            <div className="shrink-0">
              <h1 className="text-2xl font-extrabold uppercase leading-[0.95] tracking-tighter mb-1">
                Neeraj<br />Kushwaha.
              </h1>
              <div className="font-mono text-[0.8rem] bg-yellow-300 border-2 border-black px-2 py-1 w-fit">
                Full Stack Developer<br />who loves design too
              </div>
              <div className="ui-card font-mono text-[0.8rem] mt-1 flex items-center gap-1.5 px-2 py-1 w-fit">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                <span>present: mumbai</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 items-end">
              <div className="ui-button ui-button-solid ui-button-sm w-fit">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                OPEN FOR WORK
              </div>
            </div>
          </div>

          {/* Desktop: Name */}
          <h1 className="hidden lg:block text-2xl font-extrabold uppercase leading-[0.95] tracking-tighter mb-2">
            Neeraj<br />Kushwaha.
          </h1>
          <div className="hidden lg:block font-mono text-[0.8rem] bg-yellow-300 border-2 border-black px-2 py-1 w-fit mb-6 mt-0">
            Full Stack Developer<br />who loves design too
          </div>
          <div className="hidden lg:flex items-center gap-1.5 font-mono text-[0.8rem] ui-card px-2 py-1 w-fit mb-6">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
            <span>present: mumbai</span>
          </div>

          <p className="font-serif text-base leading-relaxed text-neutral-800 mb-12">
            <span className="font-bold font-sans text-black">ABSTRACT.</span> I build full-stack software and try not to make future me hate present me.
          </p>
        </header>

        <div className="mt-auto">
          {/* Mobile: GitHub status */}
          <div className="lg:hidden mb-3">
            <div className="ui-card ui-card-pad">
              <GitHubStatusCompact />
            </div>
          </div>

          {/* Button to toggle socials sheet */}
          <button
            onClick={() => setIsSocialSheetOpen(!isSocialSheetOpen)}
            className="lg:hidden w-full font-semibold flex items-center justify-between gap-2 py-2 px-3 border-t-2 border-black bg-white hover:bg-black hover:text-white transition-colors group"
          >
            <span className="flex items-center gap-2">
              <span className="font-serif italic group-hover:translate-x-1 transition-transform">↗</span>
              <span>See All Socials</span>
            </span>
            <ChevronUp 
              className={`w-4 h-4 transition-transform duration-300 ${
                isSocialSheetOpen ? 'rotate-180' : ''
              }`} 
            />
          </button>

          {/* Rolling Sheet for Mobile */}
          <div 
            className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
              isSocialSheetOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <ul className="font-semibold flex flex-col gap-0 w-full pt-2">
              {links.map((item, i) => (
                <li key={i} className="border-t border-black/20 w-full">
                  <a href="#" className="flex items-center gap-2 py-2 px-2 hover:pl-1 transition-all group whitespace-nowrap">
                    {item.icon ? (
                      <FontAwesomeIcon 
                        icon={item.icon} 
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      />
                    ) : (
                      <span className="font-serif italic group-hover:translate-x-1 transition-transform">↗</span>
                    )}
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Desktop: Always visible */}
          <ul className="hidden lg:flex mt-auto font-semibold flex-col gap-0 w-full">
            {links.map((item, i) => (
              <li key={i} className="border-t border-black/20 first:border-t lg:w-full">
                <a href="#" className="flex items-center gap-2 py-2 px-0 hover:pl-1 transition-all group whitespace-nowrap">
                  {item.icon ? (
                    <FontAwesomeIcon 
                      icon={item.icon} 
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    />
                  ) : (
                    <span className="font-serif italic group-hover:translate-x-1 transition-transform">↗</span>
                  )}
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Include the client-side animation component */}
        <Visuals />
      </div>
    </aside>
    </>
  );
});

Identity.displayName = "Identity";

export default Identity;
