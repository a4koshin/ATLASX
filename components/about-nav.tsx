import Link from "next/link";

import { aboutNav } from "@/constant/about";
import { cn } from "@/lib/utils";

export function AboutNav({ current }: { current: string }) {
  return (
    <nav aria-label="About" className="flex flex-wrap gap-2">
      {aboutNav.map((item) => {
        const active = item.href === current;

        return (
          <Link
            key={item.id}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex h-8 items-center rounded-[4px] border px-3 text-sm font-medium transition-colors",
              active
                ? "border-[#017BFF]/20 bg-[#017BFF]/8 text-[#017BFF]"
                : "border-black/8 bg-white text-[#121715] hover:border-[#017BFF]/30 hover:text-[#017BFF]",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
