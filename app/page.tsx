import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white px-4 py-8 sm:px-8 sm:py-12">
      <section className="mx-auto flex min-h-[84vh] w-full max-w-5xl items-center justify-center p-6 sm:p-10 lg:p-14">
        <div className="flex w-full max-w-3xl flex-col items-center gap-8">
          <div className="relative w-full">
            <Image
              src="/under.jpeg"
              alt="Developer illustration"
              width={1200}
              height={900}
              priority
              className="h-auto w-full rounded-xl object-cover"
            />
          </div>

          <a
            href="https://wa.me/618404215"
            className="inline-flex h-10 items-center justify-center rounded-full border border-[#017BFF] bg-[#017BFF] px-8 text-sm font-semibold tracking-wide text-white transition hover:bg-[#0068d8]"
          >
            WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
