import { forwardRef } from "react";
import GitHubStatus from "./GithubStatus";
import TimeDateStatus from "./TimeDateStatus";

interface DocsSystemProps {}

const DocsSystem = forwardRef<HTMLElement, DocsSystemProps>((_props, ref) => {
  const spacing = [['XS', '8px'], ['SM', '16px'], ['MD', '24px'], ['LG', '48px']];

  return (
    <aside 
      ref={ref as React.Ref<HTMLElement>}
      className="hidden xl:flex col-span-1 bg-gray-50 border-l-2 border-black sticky top-0 h-screen overflow-y-auto hide-scrollbar flex-col"
    >
      <div className="p-12 flex flex-col min-h-full hide-scrollbar relative">

      {/* STATUS */}
      <div className="mb-6">
        <span className="font-mono text-xs tracking-wider text-neutral-500 uppercase block mb-3">
          Status
        </span>

        <div className="ui-button ui-button-solid w-fit">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          OPEN FOR WORK
        </div>
      </div>

      {/* SYSTEM SIGNALS (GitHub and Time) */}
      <div className="mb-6 space-y-3">
        <GitHubStatus />
        <TimeDateStatus/>
      </div>

      {/* SPACING SCALE */}
      <div className="mb-6">
        <span className="font-mono text-xs tracking-wider text-neutral-500 uppercase block mb-4">
          Spacing Scale
        </span>

        {spacing.map(([label, val]) => (
          <div
            key={label}
            className="flex justify-between items-baseline border-b border-neutral-200 py-1 text-[0.8rem]"
          >
            <span className="font-bold">{label}</span>
            <span className="font-mono text-neutral-500">{val}</span>
          </div>
        ))}
      </div>

      {/* VERSION */}
      <div className="mt-auto">
        <span className="font-mono text-xs tracking-wider text-neutral-500 uppercase block mb-1">
          Version
        </span>
        <span className="font-mono text-[0.7rem]">
          BUILD 2026.02.17
        </span>
      </div>
      </div>
    </aside>
  );
});

DocsSystem.displayName = "DocsSystem";

export default DocsSystem;
