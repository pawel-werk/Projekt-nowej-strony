import React, { useState, useMemo } from 'react';
import { TranslationSchema } from '../data/translations';

interface ContactProps {
  tr: TranslationSchema;
  lang: 'pl' | 'en';
}

type ContactStep = 'form' | 'preferences' | 'done';
type ContactMethod = 'phone' | 'email' | 'showroom';

const TIME_SLOTS = [
  '10:00–12:00',
  '12:00–15:00',
  '15:00–18:00',
  '18:00–20:00',
];

const formatIsoLocal = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export const Contact: React.FC<ContactProps> = ({ tr, lang }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: '',
    message: '',
  });

  const [step, setStep] = useState<ContactStep>('form');
  const [prefMethod, setPrefMethod] = useState<ContactMethod>('phone');
  const [prefDay, setPrefDay] = useState<string>('any');
  const [customDate, setCustomDate] = useState<string>('');
  const [prefTime, setPrefTime] = useState<string>('any');
  const [phoneError, setPhoneError] = useState<boolean>(false);

  const isPolish = tr.contact.title === 'Napisz do nas' || lang === 'pl';
  const prefs = tr.contact.preferences;

  // 5 najbliższych dni roboczych (pon.–sob.) -> razem z "Inna data" daje równy układ 3×2
  const upcomingDays = useMemo(() => {
    const days: { value: string; weekday: string; dateStr: string }[] = [];
    const cursor = new Date();
    let offset = 0;

    const weekdaysPl = ['Nd', 'Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob'];
    const weekdaysEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    while (days.length < 5) {
      offset += 1;
      cursor.setDate(cursor.getDate() + 1);
      if (cursor.getDay() === 0) continue;

      const iso = formatIsoLocal(cursor);
      const dayNum = String(cursor.getDate()).padStart(2, '0');
      const monthNum = String(cursor.getMonth() + 1).padStart(2, '0');

      const weekday =
        offset === 1
          ? prefs.tomorrow
          : isPolish
            ? weekdaysPl[cursor.getDay()]
            : weekdaysEn[cursor.getDay()];

      const dateStr = isPolish
        ? `${dayNum}.${monthNum}`
        : `${monthsEn[cursor.getMonth()]} ${cursor.getDate()}`;

      days.push({ value: iso, weekday, dateStr });
    }

    return days;
  }, [isPolish, prefs.tomorrow]);

  const minCustomDate = useMemo(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return formatIsoLocal(tomorrow);
  }, []);

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneError(false);
    setStep('preferences');
  };

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    if (prefMethod === 'phone' && !formData.phone.trim()) {
      setPhoneError(true);
      return;
    }
    setPhoneError(false);
    setStep('done');
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      category: '',
      message: '',
    });
    setPrefMethod('phone');
    setPrefDay('any');
    setCustomDate('');
    setPrefTime('any');
    setPhoneError(false);
    setStep('form');
  };

  const getSelectedDayDisplay = () => {
    if (prefDay === 'any') return prefs.anyDay;
    if (prefDay === 'custom') {
      if (!customDate) return prefs.anyDay;
      const [y, m, d] = customDate.split('-');
      return isPolish ? `${d}.${m}.${y}` : customDate;
    }
    const found = upcomingDays.find((d) => d.value === prefDay);
    return found ? `${found.weekday}, ${found.dateStr}` : prefDay;
  };

  const getSelectedMethodDisplay = () => {
    if (prefMethod === 'phone') {
      return formData.phone.trim()
        ? `${prefs.methods.phone} · ${formData.phone.trim()}`
        : prefs.methods.phone;
    }
    if (prefMethod === 'showroom') {
      return prefs.methods.showroomHint;
    }
    return formData.email.trim() || prefs.methods.email;
  };

  return (
    <section id="contact" className="py-28 bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Lewa kolumna: Dane kontaktowe */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-6 h-[1px] bg-[#c5a880]" />
                <span className="text-[11px] tracking-[0.3em] uppercase text-[#c5a880] font-mono">
                  {isPolish ? 'KONTAKT' : 'CONTACT'}
                </span>
              </div>
              <h2
                className="font-serif text-white mb-6 leading-tight"
                style={{ fontSize: 'clamp(2.3rem, 3.8vw, 3.4rem)' }}
              >
                {tr.contact.title}
              </h2>
              <p className="text-neutral-400 text-sm md:text-base font-light mb-12">
                {tr.contact.sub}
              </p>

              <div className="space-y-8 border-t border-white/10 pt-8">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-neutral-400 shrink-0">
                    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-500 font-mono block mb-1">
                      {tr.contact.direct}
                    </span>
                    <a
                      href="mailto:biuro@werkmebel.pl"
                      className="text-white hover:text-[#c5a880] transition-colors text-sm md:text-base font-medium"
                    >
                      biuro@werkmebel.pl
                    </a>
                  </div>
                </div>

                {/* Telefon */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-neutral-400 shrink-0">
                    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-500 font-mono block mb-1">
                      {isPolish ? 'Telefon' : 'Phone'}
                    </span>
                    <a
                      href="tel:+48717789080"
                      className="text-white hover:text-[#c5a880] transition-colors text-sm md:text-base font-medium"
                    >
                      {tr.footer.phone}
                    </a>
                  </div>
                </div>

                {/* Salon */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-neutral-400 shrink-0">
                    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-500 font-mono block mb-1">
                      {isPolish ? 'Salon ekspozycyjny' : 'Showroom'}
                    </span>
                    <p className="text-white text-sm md:text-base font-medium mb-1">
                      Salon Aleja Bielany
                    </p>
                    <a
                      href="https://www.google.com/maps/place/Werk+Mebel/@51.0458333,16.959026,20z/data=!4m6!3m5!1s0x470fc36c4b6f72e5:0x5ff9cef353f07695!8m2!3d51.0458333!4d16.959335!16s%2Fg%2F11jcqlxy3b?entry=ttu&g_ep=EgoyMDI2MDkyMi4wIKXMDSoASAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-neutral-400 hover:text-[#c5a880] transition-colors inline-flex items-center gap-1"
                    >
                      ul. Czekoladowa 20, 55-040 Bielany Wrocławskie ↗
                    </a>
                  </div>
                </div>

                {/* Wzorcownia */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-neutral-400 shrink-0">
                    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-500 font-mono block mb-1">
                      {isPolish ? 'Wzorcownia' : 'Material library'}
                    </span>
                    <a
                      href="https://www.google.com/maps/place//data=!4m2!3m1!1s0x470fc3f4abef2f5b:0xe1594e460d5bc4da?sa=X&ved=1t:8290&ictx=111"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-neutral-400 hover:text-[#c5a880] transition-colors inline-flex items-center gap-1 block"
                    >
                      ul. Weigla 12, Wrocław ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social media */}
            <div className="pt-10 border-t border-white/10 mt-10">
              <span className="text-[10px] tracking-[0.25em] uppercase text-neutral-500 font-mono block mb-3">
                {tr.footer.social}
              </span>
              <div className="flex gap-6 text-xs tracking-widest text-neutral-400 uppercase font-mono">
                <a
                  href="https://www.instagram.com/werkmebel/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#c5a880] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="https://www.facebook.com/werkmebel/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#c5a880] transition-colors"
                >
                  Facebook
                </a>
                <a
                  href="https://www.youtube.com/@WerkMebel"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#c5a880] transition-colors"
                >
                  Youtube
                </a>
              </div>
            </div>
          </div>

          {/* Prawa kolumna: Formularz / Preferencje kontaktu / Podsumowanie */}
          <div className="lg:col-span-7 bg-[#121212] border border-white/10 p-8 md:p-12 flex flex-col justify-center">
            {step === 'form' && (
              <form onSubmit={handleInitialSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Imię i nazwisko */}
                  <div>
                    <label className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 font-mono block mb-2">
                      {tr.contact.labels.name} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full bg-[#171717] border border-white/15 px-4 py-3.5 text-white text-sm focus:border-[#c5a880] focus:outline-none transition-colors"
                      placeholder={isPolish ? 'Jan Kowalski' : 'John Doe'}
                    />
                  </div>

                  {/* Adres e-mail */}
                  <div>
                    <label className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 font-mono block mb-2">
                      {tr.contact.labels.email} *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-[#171717] border border-white/15 px-4 py-3.5 text-white text-sm focus:border-[#c5a880] focus:outline-none transition-colors"
                      placeholder="jan@kowalski.pl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Telefon */}
                  <div>
                    <label className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 font-mono block mb-2">
                      {tr.contact.labels.phone}
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full bg-[#171717] border border-white/15 px-4 py-3.5 text-white text-sm focus:border-[#c5a880] focus:outline-none transition-colors"
                      placeholder="+48 000 000 000"
                    />
                  </div>

                  {/* Kategoria mebla / Temat zgłoszenia */}
                  <div>
                    <label className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 font-mono block mb-2">
                      {tr.contact.labels.category}
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      className="w-full bg-[#171717] border border-white/15 px-4 py-3.5 text-white text-sm focus:border-[#c5a880] focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="">{tr.contact.labels.catPlaceholder}</option>
                      {tr.contact.categories.map((cat, idx) => (
                        <option key={idx} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Wiadomość */}
                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 font-mono block mb-2">
                    {tr.contact.labels.message} *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-[#171717] border border-white/15 p-4 text-white text-sm focus:border-[#c5a880] focus:outline-none transition-colors font-light leading-relaxed resize-y"
                    placeholder={
                      isPolish
                        ? 'Wymiary pomieszczenia, preferowane materiały, termin realizacji...'
                        : 'Room dimensions, desired materials, estimated schedule...'
                    }
                  />
                </div>

                {/* Klauzula informacyjna */}
                <div className="text-[10px] text-neutral-400 font-light leading-relaxed mb-4">
                  {isPolish ? (
                    <>
                      Administratorem Twoich danych osobowych jest Werk Mebel Anna Lewicka-Godula. Przekazane dane będą przetwarzane w celu obsługi Twojego zapytania (art. 6 ust. 1 lit. f RODO). Więcej informacji o tym, jak przetwarzamy Twoje dane oraz o przysługujących Ci prawach, znajdziesz w naszej <a href="/polityka-prywatnosci" className="text-[#c5a880] hover:underline">Polityce Prywatności</a>.
                    </>
                  ) : (
                    <>
                      The controller of your personal data is Werk Mebel Anna Lewicka-Godula. The provided data will be processed to handle your inquiry (Article 6(1)(f) GDPR). More information on how we process your data and your rights can be found in our <a href="/polityka-prywatnosci" className="text-[#c5a880] hover:underline">Privacy Policy</a>.
                    </>
                  )}
                </div>

                {/* Przycisk wysyłki */}
                <button
                  type="submit"
                  className="w-full py-4 bg-[#c5a880] hover:bg-[#d6bc96] text-black font-medium text-xs tracking-[0.25em] uppercase transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer shadow-lg mt-4"
                >
                  <span>{tr.contact.labels.submit}</span>
                  <span>→</span>
                </button>

                <p className="text-[10px] text-neutral-500 text-center font-mono tracking-wider pt-2">
                  {tr.contact.recaptcha}
                </p>
              </form>
            )}

            {step === 'preferences' && (
              <form onSubmit={handleSavePreferences} className="space-y-8">
                {/* Nagłówek w estetyce Werk Mebel (bez ciężkiego alert-boxa) */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-6 h-[1px] bg-[#c5a880]" />
                    <span className="text-[10px] tracking-[0.28em] uppercase text-[#c5a880] font-medium">
                      {prefs.sentBadge}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl md:text-[28px] text-white tracking-tight leading-snug mb-2">
                    {prefs.title}
                  </h3>
                  <p className="text-neutral-400 text-sm font-light leading-relaxed max-w-lg">
                    {prefs.sub}
                  </p>
                </div>

                {/* 01 · Forma kontaktu (równa siatka architektoniczna 3 kolumny) */}
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="text-[10px] tracking-[0.2em] text-[#c5a880] font-medium tabular-nums">
                      01
                    </span>
                    <span className="text-[10px] tracking-[0.24em] uppercase text-neutral-400 font-medium">
                      {prefs.methodLabel}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/10 border border-white/10">
                    {(
                      [
                        {
                          id: 'phone' as ContactMethod,
                          label: prefs.methods.phone,
                          hint: formData.phone.trim() || prefs.methods.phoneFallback,
                        },
                        {
                          id: 'email' as ContactMethod,
                          label: prefs.methods.email,
                          hint: formData.email.trim() || prefs.methods.emailFallback,
                        },
                        {
                          id: 'showroom' as ContactMethod,
                          label: prefs.methods.showroom,
                          hint: prefs.methods.showroomHint,
                        },
                      ] as const
                    ).map((option) => {
                      const isActive = prefMethod === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => {
                            setPrefMethod(option.id);
                            setPhoneError(false);
                          }}
                          className={`relative text-left px-5 py-4 transition-colors duration-200 cursor-pointer flex flex-col justify-between gap-2 ${
                            isActive
                              ? 'bg-[#1b1915] text-white'
                              : 'bg-[#141414] text-neutral-400 hover:bg-[#181818] hover:text-neutral-200'
                          }`}
                        >
                          {isActive && (
                            <span className="absolute inset-x-0 top-0 h-[2px] bg-[#c5a880]" />
                          )}
                          <span className="text-sm font-serif tracking-wide">
                            {option.label}
                          </span>
                          <span
                            className={`text-[11px] font-light truncate tabular-nums ${
                              isActive ? 'text-[#c5a880]' : 'text-neutral-500'
                            }`}
                          >
                            {option.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Pole na numer telefonu, jeśli nie został podany w kroku 1 */}
                  {prefMethod === 'phone' && (!formData.phone.trim() || phoneError) && (
                    <div className="mt-4">
                      <label className="text-[10px] tracking-[0.22em] uppercase text-neutral-400 block mb-2">
                        {prefs.phonePrompt} *
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (e.target.value.trim()) setPhoneError(false);
                        }}
                        className={`w-full bg-[#171717] border px-4 py-3 text-white text-sm tabular-nums focus:outline-none transition-colors ${
                          phoneError
                            ? 'border-red-400/80 focus:border-red-400'
                            : 'border-white/15 focus:border-[#c5a880]'
                        }`}
                        placeholder="+48 000 000 000"
                      />
                    </div>
                  )}
                </div>

                {/* 02 & 03 · Dzień i godziny (widoczne dla telefonu oraz spotkania) */}
                {prefMethod !== 'email' && (
                  <>
                    {/* 02 · Preferowany dzień (symetryczna siatka 3×2 bez sierot) */}
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="text-[10px] tracking-[0.2em] text-[#c5a880] font-medium tabular-nums">
                            02
                          </span>
                          <span className="text-[10px] tracking-[0.24em] uppercase text-neutral-400 font-medium">
                            {prefs.dayLabel}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setPrefDay('any')}
                          className={`text-[10px] tracking-[0.2em] uppercase transition-colors cursor-pointer bg-transparent border-0 pb-0.5 ${
                            prefDay === 'any'
                              ? 'text-[#c5a880] border-b border-[#c5a880]'
                              : 'text-neutral-500 hover:text-neutral-300'
                          }`}
                        >
                          {prefs.anyDay}
                        </button>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-white/10 border border-white/10">
                        {upcomingDays.map((day) => {
                          const isActive = prefDay === day.value;
                          return (
                            <button
                              key={day.value}
                              type="button"
                              onClick={() => setPrefDay(day.value)}
                              className={`relative px-4 py-3.5 text-left transition-colors duration-200 cursor-pointer flex items-baseline justify-between gap-2 ${
                                isActive
                                  ? 'bg-[#1b1915] text-white'
                                  : 'bg-[#141414] text-neutral-400 hover:bg-[#181818] hover:text-neutral-200'
                              }`}
                            >
                              {isActive && (
                                <span className="absolute inset-x-0 top-0 h-[2px] bg-[#c5a880]" />
                              )}
                              <span className="text-xs font-medium">{day.weekday}</span>
                              <span
                                className={`text-xs tabular-nums ${
                                  isActive ? 'text-[#c5a880]' : 'text-neutral-500'
                                }`}
                              >
                                {day.dateStr}
                              </span>
                            </button>
                          );
                        })}

                        <button
                          type="button"
                          onClick={() => {
                            setPrefDay('custom');
                            if (!customDate) setCustomDate(minCustomDate);
                          }}
                          className={`relative px-4 py-3.5 text-left transition-colors duration-200 cursor-pointer flex items-center justify-between gap-2 ${
                            prefDay === 'custom'
                              ? 'bg-[#1b1915] text-white'
                              : 'bg-[#141414] text-neutral-400 hover:bg-[#181818] hover:text-neutral-200'
                          }`}
                        >
                          {prefDay === 'custom' && (
                            <span className="absolute inset-x-0 top-0 h-[2px] bg-[#c5a880]" />
                          )}
                          <span className="text-xs font-medium">{prefs.customDay}</span>
                          <svg
                            className={`w-3.5 h-3.5 shrink-0 ${
                              prefDay === 'custom' ? 'text-[#c5a880]' : 'text-neutral-500'
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                        </button>
                      </div>

                      {prefDay === 'custom' && (
                        <div className="mt-3">
                          <input
                            type="date"
                            min={minCustomDate}
                            value={customDate}
                            onChange={(e) => setCustomDate(e.target.value)}
                            style={{ colorScheme: 'dark' }}
                            className="w-full sm:w-56 bg-[#171717] border border-white/15 px-3.5 py-2.5 text-white text-xs tabular-nums focus:border-[#c5a880] focus:outline-none transition-colors"
                          />
                        </div>
                      )}
                    </div>

                    {/* 03 · Przedział godzinowy (równa siatka 4×1 bez sierot) */}
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="text-[10px] tracking-[0.2em] text-[#c5a880] font-medium tabular-nums">
                            03
                          </span>
                          <span className="text-[10px] tracking-[0.24em] uppercase text-neutral-400 font-medium">
                            {prefs.timeLabel}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setPrefTime('any')}
                          className={`text-[10px] tracking-[0.2em] uppercase transition-colors cursor-pointer bg-transparent border-0 pb-0.5 ${
                            prefTime === 'any'
                              ? 'text-[#c5a880] border-b border-[#c5a880]'
                              : 'text-neutral-500 hover:text-neutral-300'
                          }`}
                        >
                          {prefs.anyTime}
                        </button>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 border border-white/10">
                        {TIME_SLOTS.map((slot) => {
                          const isActive = prefTime === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setPrefTime(slot)}
                              className={`relative px-3 py-3.5 text-center text-xs tabular-nums transition-colors duration-200 cursor-pointer ${
                                isActive
                                  ? 'bg-[#1b1915] text-white font-medium'
                                  : 'bg-[#141414] text-neutral-400 hover:bg-[#181818] hover:text-neutral-200'
                              }`}
                            >
                              {isActive && (
                                <span className="absolute inset-x-0 top-0 h-[2px] bg-[#c5a880]" />
                              )}
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {/* Główne CTA */}
                <button
                  type="submit"
                  className="w-full py-4 bg-[#c5a880] hover:bg-[#d6bc96] text-black font-medium text-xs tracking-[0.25em] uppercase transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
                >
                  <span>{prefs.submit}</span>
                  <span>→</span>
                </button>
              </form>
            )}

            {step === 'done' && (
              <div className="py-10 space-y-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-6 h-[1px] bg-[#c5a880]" />
                    <span className="text-[10px] tracking-[0.28em] uppercase text-[#c5a880] font-medium">
                      {prefs.doneEyebrow}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl text-white mb-2">
                    {prefs.doneTitle}
                  </h3>
                  <p className="text-neutral-400 text-sm font-light leading-relaxed max-w-md">
                    {prefs.doneSummary}
                  </p>
                </div>

                {/* Architektoniczna karta podsumowania */}
                <div
                  className={`grid gap-px bg-white/10 border border-white/10 ${
                    prefMethod === 'email' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
                  }`}
                >
                  <div className="bg-[#141414] p-5">
                    <span className="text-[10px] tracking-[0.22em] uppercase text-neutral-500 block mb-1.5">
                      {prefs.summaryMethod}
                    </span>
                    <span className="text-sm text-white font-light tabular-nums">
                      {getSelectedMethodDisplay()}
                    </span>
                  </div>

                  {prefMethod !== 'email' && (
                    <>
                      <div className="bg-[#141414] p-5">
                        <span className="text-[10px] tracking-[0.22em] uppercase text-neutral-500 block mb-1.5">
                          {prefs.summaryDay}
                        </span>
                        <span className="text-sm text-white font-light tabular-nums">
                          {getSelectedDayDisplay()}
                        </span>
                      </div>

                      <div className="bg-[#141414] p-5">
                        <span className="text-[10px] tracking-[0.22em] uppercase text-neutral-500 block mb-1.5">
                          {prefs.summaryTime}
                        </span>
                        <span className="text-sm text-white font-light tabular-nums">
                          {prefTime === 'any' ? prefs.anyTime : prefTime}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-neutral-400 hover:text-[#c5a880] transition-colors cursor-pointer bg-transparent border-0"
                  >
                    <span>{prefs.reset}</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;