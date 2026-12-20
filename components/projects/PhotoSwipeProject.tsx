'use client';

import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { photoSwipe } from '@/config/portfolio';
import { useI18n } from '@/lib/i18n/I18nProvider';

export default function PhotoSwipeProject() {
  const { t } = useI18n();

  return (
    <section id={photoSwipe.id} className="scroll-mt-24 bg-orange-50/60 px-6 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <Image src={photoSwipe.icon} alt="" width={72} height={72} className="mb-6 rounded-2xl shadow-sm" />
          <p className="text-xs font-bold uppercase tracking-widest text-orange-700">{t('photoSwipe.status')}</p>
          <h2 className="mt-2 text-4xl font-black tracking-tight text-slate-950">{photoSwipe.name}</h2>
          <p className="mt-4 max-w-lg leading-relaxed text-slate-700">{t('photoSwipe.description')}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{t('photoSwipe.privacy')}</p>
          <a
            href={photoSwipe.storeUrl}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-bold text-white hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-950"
          >
            {t('photoSwipe.download')}
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {photoSwipe.screenshots.map(({ key, src }) => (
            <figure key={key} className="min-w-0">
              <a
                href={src}
                className="block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
              >
                <Image
                  src={src}
                  alt={t(`photoSwipe.screenshots.${key}.alt`)}
                  width={552}
                  height={1200}
                  sizes="(max-width: 1023px) 30vw, 235px"
                  className="h-auto w-full rounded-xl shadow-sm ring-1 ring-slate-900/10"
                />
              </a>
              <figcaption className="mt-3 text-center text-xs font-semibold text-slate-700 sm:text-sm">
                {t(`photoSwipe.screenshots.${key}.caption`)}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
