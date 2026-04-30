import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white px-4 py-8 sm:px-8 sm:py-12">
      <section className="mx-auto flex min-h-[84vh] w-full max-w-6xl items-center rounded-3xl p-6 sm:p-10 lg:p-14">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#cfe5ff] bg-[#f5faff] px-4 py-2 text-sm font-semibold tracking-wide text-[#017BFF]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#66b2ff]" />
              AtlasX
            </div>

            <h1 className="mt-6 text-5xl font-extrabold leading-tight tracking-tight text-[#017BFF] sm:text-6xl">
              AtlasX Digital Agency
            </h1>

            <p className="mt-4 text-base font-medium text-[#017BFF]">
              Creative Digital Solutions for Modern Brands
            </p>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#017BFF]/80 lg:mx-0">
              We&apos;re currently building our digital experience. Our new
              website will be launching soon.
            </p>

            <a
              href="https://wa.me/618404215"
              className="mt-10 inline-flex h-8 items-center justify-center rounded-full border border-[#017BFF] bg-[#017BFF] px-8 text-xs font-semibold tracking-wide text-white shadow-[0_12px_30px_rgba(1,123,255,0.35)] transition hover:bg-[#0068d8]"
            >
              Get In Touch
            </a>
          </div>

          <div className="lg:scale-110">
            <div className="relative">
              <Image
                src="/under.jpeg"
                alt="Developer illustration"
                width={1200}
                height={900}
                priority
                className="h-auto w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
