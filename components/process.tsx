import { processContent, processSteps } from "@/constant/process";

export function Process() {
  return (
    <section className="border-t border-black/6 bg-white py-16 md:py-24">
      <div className="site-container">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#017BFF]">{processContent.eyebrow}</p>
          <h2 className="font-flare mt-3 text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-[#121715] md:text-[2.15rem]">
            {processContent.title}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-black/60 md:text-[0.95rem] md:leading-7">
            {processContent.description}
          </p>
        </div>

        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id} className="rounded-xl border border-black/6 bg-[#FAF8F5] p-5">
                <div className="flex items-center justify-between">
                  <span className="flex size-9 items-center justify-center rounded-[6px] bg-white text-[#017BFF] shadow-[0_0_0_1px_rgba(0,0,0,0.04)]">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-medium tracking-[0.08em] text-black/35">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-medium text-[#121715]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-black/60">{item.detail}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
