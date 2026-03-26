'use client'

import { useState } from 'react'

type FormData = {
  name: string
  email: string
  phone: string
  type: string
  budget: string
  message: string
}

type Status = 'idle' | 'sending' | 'success' | 'error'

const projectTypes = [
  { value: '',        label: 'Type de projet' },
  { value: 'vitrine', label: 'Site vitrine' },
  { value: 'landing', label: 'Landing page' },
  { value: 'app',     label: 'Application web' },
  { value: 'refonte', label: 'Refonte' },
  { value: 'autre',   label: 'Autre' },
]

const budgets = [
  { value: '',       label: 'Budget estimé' },
  { value: '<2k',    label: '< 2 000€' },
  { value: '2k-5k',  label: '2 000€ – 5 000€' },
  { value: '5k-10k', label: '5 000€ – 10 000€' },
  { value: '10k+',   label: '10 000€+' },
]

const inputCls = `
  w-full bg-hd-bg border border-white/[0.08] rounded-xl px-4 py-3.5
  text-hd-text placeholder:text-hd-subtle text-[14px] tracking-[-0.01em]
  focus:outline-none focus:border-hd-accent/40 focus:bg-hd-surface focus:ring-1 focus:ring-hd-accent/15
  transition-all duration-200
`

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: '', email: '', phone: '', type: '', budget: '', message: '',
  })
  const [status, setStatus] = useState<Status>('idle')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    await new Promise(r => setTimeout(r, 1500))
    setStatus('success')
  }

  return (
    <section id="contact" className="py-28 md:py-36 bg-hd-bg relative overflow-hidden">
      <div className="absolute inset-0 mesh-section pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-24 items-start">

          {/* ── Left — Pitch ── */}
          <div className="flex flex-col gap-8">
            <div>
              <span className="text-hd-accent text-[11px] font-semibold uppercase tracking-[0.2em]">
                Contact
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-hd-text mt-4 mb-5 leading-tight tracking-[-0.04em]">
                Parlons de votre projet
              </h2>
              <p className="text-hd-muted text-[17px] leading-relaxed tracking-[-0.01em]">
                Vous avez une idée, un projet à lancer, ou un site à refondre ? On vous répond
                sous 24h avec une première analyse gratuite. Aucun engagement.
              </p>
            </div>

            {/* Process steps */}
            <div className="flex flex-col gap-4">
              {[
                { step: '01', title: 'Envoyez votre brief', desc: 'Décrivez votre projet en quelques lignes. Pas besoin d\'être technique.' },
                { step: '02', title: 'On analyse ensemble', desc: 'Appel découverte gratuit de 30 min pour cerner vos besoins.' },
                { step: '03', title: 'Devis clair sous 48h', desc: 'Proposition technique + devis détaillé, sans surprise.' },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex items-start gap-4">
                  <div className="shrink-0 w-9 h-9 rounded-xl bg-hd-accent/[0.08] border border-hd-accent/[0.15] flex items-center justify-center">
                    <span className="text-hd-accent text-xs font-bold">{step}</span>
                  </div>
                  <div>
                    <p className="text-hd-text font-medium text-[14px] tracking-[-0.02em]">{title}</p>
                    <p className="text-hd-muted text-[13px] mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact info */}
            <div className="flex flex-col gap-3 pt-1">
              <a
                href="mailto:hello@hdevs.fr"
                className="flex items-center gap-3 text-hd-muted hover:text-hd-text transition-colors duration-200 group"
              >
                <div className="w-9 h-9 rounded-xl bg-hd-surface border border-white/[0.07] flex items-center justify-center group-hover:border-hd-accent/25 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-[14px] font-medium tracking-[-0.01em]">hello@hdevs.fr</span>
              </a>
              <div className="flex items-center gap-3 text-hd-muted">
                <div className="w-9 h-9 rounded-xl bg-hd-surface border border-white/[0.07] flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-[14px] font-medium tracking-[-0.01em]">Paris, France — Remote worldwide</span>
              </div>
            </div>
          </div>

          {/* ── Right — Form ── */}
          <div className="card-border p-7 md:p-8 rounded-2xl bg-hd-surface">
            {status === 'success' ? (
              <div className="flex flex-col items-center text-center gap-5 py-10">
                <div className="w-14 h-14 rounded-2xl bg-hd-accent/[0.12] border border-hd-accent/[0.25] flex items-center justify-center shadow-[0_0_24px_rgba(52,211,153,0.12)]">
                  <svg className="w-6 h-6 text-hd-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-hd-text font-bold text-[19px] mb-2 tracking-[-0.03em]">Message envoyé !</h3>
                  <p className="text-hd-muted text-[14px] leading-relaxed">
                    Merci pour votre message. On vous répond dans les 24h avec une première analyse de votre projet.
                  </p>
                </div>
                <button
                  onClick={() => { setStatus('idle'); setForm({ name:'', email:'', phone:'', type:'', budget:'', message:'' }) }}
                  className="text-hd-accent hover:text-hd-text text-[13px] font-medium transition-colors duration-200"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="text-hd-text font-semibold text-[17px] mb-1 tracking-[-0.03em]">Décrivez votre projet</h3>

                {/* Name + email */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    name="name"
                    placeholder="Votre nom"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className={inputCls}
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email professionnel"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className={inputCls}
                  />
                </div>

                {/* Phone */}
                <input
                  type="tel"
                  name="phone"
                  placeholder="Téléphone (optionnel)"
                  value={form.phone}
                  onChange={handleChange}
                  className={inputCls}
                />

                {/* Type + budget */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <select
                    name="type"
                    required
                    value={form.type}
                    onChange={handleChange}
                    className={`${inputCls} appearance-none cursor-pointer`}
                  >
                    {projectTypes.map(o => (
                      <option key={o.value} value={o.value} className="bg-[#0D0D16]">
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className={`${inputCls} appearance-none cursor-pointer`}
                  >
                    {budgets.map(o => (
                      <option key={o.value} value={o.value} className="bg-[#0D0D16]">
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <textarea
                  name="message"
                  placeholder="Décrivez votre projet, vos objectifs, vos contraintes..."
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputCls} resize-none`}
                />

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="relative inline-flex items-center justify-center gap-2 w-full bg-hd-accent hover:bg-hd-accent-dark disabled:opacity-50 disabled:cursor-not-allowed text-black font-semibold py-3.5 rounded-full text-[15px] tracking-[-0.01em] transition-all duration-200 shadow-[0_0_24px_rgba(52,211,153,0.2)] hover:shadow-[0_0_36px_rgba(52,211,153,0.35)] overflow-hidden group"
                >
                  <span className="btn-shimmer absolute inset-0 pointer-events-none" />
                  {status === 'sending' ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      Envoyer ma demande
                      <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </>
                  )}
                </button>

                <p className="text-center text-hd-subtle text-[12px]">
                  Réponse garantie sous 24h — Aucun engagement
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
