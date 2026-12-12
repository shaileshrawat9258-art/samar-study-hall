import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import { SCHOOL_CONTACT_CHANNELS } from '../lib/school';

const CHANNEL_CARDS = [
  {
    id: 'gmail',
    label: 'Official School Gmail',
    value: SCHOOL_CONTACT_CHANNELS.gmail,
    detail: 'Send admission documents, transfer letters, or formal parent inquiries.',
    ctaLabel: 'Compose Email',
    href: SCHOOL_CONTACT_CHANNELS.gmailHref,
    external: false,
    accent: 'border-[#F59E0B]/40 hover:border-[#FBBF24]',
    icon: Mail,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Parent Desk',
    value: SCHOOL_CONTACT_CHANNELS.whatsappDisplay,
    detail: 'Message our admissions desk on WhatsApp for quick fee and schedule updates.',
    ctaLabel: 'Chat on WhatsApp',
    href: SCHOOL_CONTACT_CHANNELS.whatsappHref,
    external: true,
    accent: 'border-slate-700 hover:border-[#FBBF24]',
    icon: MessageCircle,
  },
  {
    id: 'instagram',
    label: 'Instagram Handle',
    value: SCHOOL_CONTACT_CHANNELS.instagramHandle,
    detail: 'Follow student science showcases, recitals, sports highlights, and campus life.',
    ctaLabel: 'Follow on Instagram',
    href: SCHOOL_CONTACT_CHANNELS.instagramHref,
    external: true,
    accent: 'border-[#8B1E2B]/70 hover:border-[#FBBF24]',
    icon: Instagram,
  },
  {
    id: 'mobile',
    label: 'Direct Mobile Number',
    value: SCHOOL_CONTACT_CHANNELS.mobileDisplay,
    detail: 'Call Monday through Saturday during school hours for immediate assistance.',
    ctaLabel: 'Call School Office',
    href: SCHOOL_CONTACT_CHANNELS.mobileHref,
    external: false,
    accent: 'border-[#F59E0B]/40 hover:border-[#FBBF24]',
    icon: Phone,
  },
] as const;

export function DirectChannelsSection() {
  return (
    <section
      id="connect"
      aria-labelledby="connect-channels-heading"
      className="relative bg-[#0F172A]/82 text-white py-24 lg:py-28 px-6 lg:px-12 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 45%, rgba(139,30,43,0.22) 0%, rgba(245,158,11,0.08) 52%, transparent 82%)',
        }}
      />

      <div className="relative z-20 max-w-[1320px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#FBBF24] mb-4">
            07 · Direct Communication &amp; Socials
          </p>
          <h2
            id="connect-channels-heading"
            className="font-display font-bold text-white text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.5rem)', lineHeight: 1.08 }}
          >
            Gmail, WhatsApp &amp; Social Channels
          </h2>
          <p className="mt-4 text-lg sm:text-[19px] font-medium leading-[1.6] text-slate-300">
            Stay connected with Samar Study Hall across our official email, WhatsApp support line,
            Instagram community, and school reception number.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {CHANNEL_CARDS.map((channel, index) => {
            const Icon = channel.icon;
            return (
              <motion.a
                key={channel.id}
                data-testid={`channel-card-${channel.id}`}
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, scale: 1.03 }}
                className={`ssh-glow-dark-card group bg-slate-900/86 backdrop-blur-sm border ${channel.accent} p-7 flex flex-col justify-between min-h-[250px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 flex items-center justify-center bg-[#8B1E2B] text-[#FBBF24] border border-[#F59E0B]/35 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#FBBF24]/70 group-hover:text-[#FBBF24] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-[#FBBF24]">
                    {channel.label}
                  </p>
                  <p
                    className={`mt-1.5 font-display font-bold text-white ${
                      channel.id === 'gmail'
                        ? 'text-[15px] sm:text-base xl:text-[15.5px] whitespace-nowrap'
                        : 'text-xl break-words'
                    }`}
                  >
                    {channel.value}
                  </p>
                  <p className="mt-3 text-sm leading-[1.55] text-slate-300">
                    {channel.detail}
                  </p>
                </div>

                <span className="mt-6 inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#FBBF24] group-hover:underline">
                  {channel.ctaLabel} →
                </span>
              </motion.a>
            );
          })}
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-semibold uppercase tracking-[0.1em] text-slate-300">
          <a
            href={SCHOOL_CONTACT_CHANNELS.officialEmailHref}
            className="hover:text-[#FBBF24] transition-colors"
          >
            Official Mail: {SCHOOL_CONTACT_CHANNELS.officialEmail}
          </a>
          <a
            href={SCHOOL_CONTACT_CHANNELS.officePhoneHref}
            className="hover:text-[#FBBF24] transition-colors"
          >
            Kashipur Desk: {SCHOOL_CONTACT_CHANNELS.officePhoneDisplay}
          </a>
          <a
            href={SCHOOL_CONTACT_CHANNELS.facebookHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FBBF24] transition-colors"
          >
            Facebook Community Page ↗
          </a>
        </div>
      </div>
    </section>
  );
}
