import Image from "next/image";
import Link from "next/link";

import {
  footerBrand,
  footerColumns,
  footerLegal,
  footerReachOut,
  footerSocial,
  type FooterSocialLink,
} from "@/constant/footer";

function SocialIcon({ icon }: { icon: FooterSocialLink["icon"] }) {
  if (icon === "x") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-4 fill-current"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.261 5.391zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  if (icon === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-4 fill-current"
      >
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5zm8.75 1.75a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12M7.12 20.45H3.56V9h3.56z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-white">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  );
}

export function Footer() {
  return (
    <>
      <div className="mx-auto mb-4 flex w-full max-w-6xl flex-col gap-6 bg-transparent px-6 py-10 sm:flex-row sm:items-center sm:justify-between md:px-10 md:py-14">
        <Link
          href={footerBrand.href}
          aria-label={footerBrand.label.alt}
          className="inline-flex items-center bg-transparent"
        >
          <Image
            src={footerBrand.label.src}
            alt={footerBrand.label.alt}
            width={footerBrand.label.width}
            height={footerBrand.label.height}
            className="h-7 w-auto md:h-8"
            priority
            unoptimized
          />
        </Link>

        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-foreground">
            {footerSocial.label}
          </span>
          <div className="flex items-center gap-2">
            {footerSocial.links.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="inline-flex size-9 items-center justify-center rounded-md border border-black/10 text-foreground/80 transition-colors hover:border-black/20 hover:bg-black/[0.03] hover:text-foreground"
              >
                <SocialIcon icon={item.icon} />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <footer className="relative overflow-hidden border-t border-black/5 bg-white">
        <div className="relative mx-auto w-full max-w-6xl px-6 py-10 md:px-10 md:py-14">
          <div className="relative mt-12 md:mt-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 flex translate-y-1/4 justify-center select-none"
            >
              <Image
                src={footerBrand.watermark.src}
                alt=""
                width={footerBrand.watermark.width}
                height={footerBrand.watermark.height}
                className="h-auto w-[92%] max-w-5xl opacity-[0.12]"
                priority={false}
                unoptimized
              />
            </div>

            <div className="relative z-10 grid gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] md:gap-16">
              <div className="space-y-4">
                <h2 className="text-sm font-semibold text-foreground">
                  {footerReachOut.title}
                </h2>
                <Link
                  href={footerReachOut.card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-[#25D366]/20 bg-[#25D366]/[0.08] px-4 py-3 transition-colors hover:bg-[#25D366]/[0.14]"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-[#25D366]">
                    <WhatsAppIcon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-foreground">
                      {footerReachOut.card.title}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {footerReachOut.card.description}
                    </span>
                  </span>
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
                {footerColumns.map((column) => (
                  <div key={column.id} className="space-y-4">
                    <h3 className="text-sm font-semibold text-foreground">
                      {column.title}
                    </h3>
                    <ul className="space-y-3">
                      {column.links.map((link) => (
                        <li key={link.id}>
                          <Link
                            href={link.href}
                            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-20 flex flex-col gap-4 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:mt-28">
              <p>{footerLegal.copyright}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {footerLegal.links.map((link) => (
                  <Link
                    key={link.id}
                    href={link.href}
                    className="transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
