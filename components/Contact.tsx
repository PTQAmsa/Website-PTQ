import IkonKontak from './IkonKontak';
import { tampilWhatsApp, type Pengaturan } from '@/lib/cms/pengaturan';
import { linkWhatsApp } from '@/lib/psb/pilihan';

export default function Contact({ pengaturan }: { pengaturan: Pengaturan }) {
  const kontak = [
    { ikon: 'whatsapp', label: 'WhatsApp', isi: tampilWhatsApp(pengaturan.whatsapp), href: linkWhatsApp(pengaturan.whatsapp) },
    { ikon: 'email', label: 'Email', isi: pengaturan.email, href: `mailto:${pengaturan.email}` },
    { ikon: 'instagram', label: 'Instagram', isi: `@${pengaturan.instagram}`, href: `https://www.instagram.com/${pengaturan.instagram}` },
    { ikon: 'youtube', label: 'YouTube', isi: "Pesantren Tadabbur Al-Qur'an Amsa", href: pengaturan.youtube },
    { ikon: 'facebook', label: 'Facebook', isi: 'PTQ Amsa001', href: pengaturan.facebook },
  ] as const;

  return (
    <section id="contact" className="py-16 px-4 bg-blue-900 text-white">
      <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <h2 className="text-4xl font-bold mb-4">Kunjungi Kami</h2>
          <div className="w-24 h-1 bg-yellow-400 mb-6"></div>
          <address className="text-lg not-italic leading-relaxed text-blue-100">{pengaturan.alamat}</address>
          <ul className="mt-6 divide-y divide-blue-700 border-y border-blue-700">
            {kontak.map((k) => (
              <li key={k.label}>
                <a
                  href={k.href}
                  {...(k.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="flex min-h-14 items-center gap-4 py-2 hover:bg-blue-800 transition-colors"
                >
                  <IkonKontak nama={k.ikon} className="h-6 w-6 text-blue-200" />
                  <span className="min-w-0">
                    <span className="block text-sm text-blue-200">{k.label}</span>
                    <span className="block break-words font-semibold">{k.isi}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.870797276373!2d106.8781296!3d-6.662929799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69c90d0e8acedb%3A0xfd02b98f6c862ca!2sPesantren%20Tadabbur%20Al-Qur&#39;an%20Amsa001%20Gadog%20Bogor!5e0!3m2!1sid!2sid!4v1772463586528!5m2!1sid!2sid"
            width={640}
            height={420}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokasi Pesantren Tadabbur Al-Qur'an Amsa001 Gadog Bogor"
            className="min-h-80 w-full flex-1 rounded-xl border-0 bg-blue-800"
          />
          <a
            href={pengaturan.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start bg-yellow-400 text-blue-900 px-6 py-3 rounded-xl font-bold hover:bg-yellow-300 transition shadow-lg"
          >
            <IkonKontak nama="lokasi" className="h-5 w-5" />
            Buka di Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
