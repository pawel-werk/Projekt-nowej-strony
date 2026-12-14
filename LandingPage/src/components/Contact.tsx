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

  // Generuje najbliższe 5 dni roboczych (pon.–sob., z pominięciem niedzieli)
  const upcomingDays = useMemo(() => {
    const days: { value: string; label: string }[] = [];
    const cursor = new Date();
    let offset = 0;

    const weekdaysPl = ['Nd', 'Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob'];
    const weekdaysEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    while (days.length < 5) {
      offset += 1;
      cursor.setDate(cursor.getDate() + 1);
      if (cursor.getDay() === 0) continue; // Niedziela - salon nieczynny

      const iso = formatIsoLocal(cursor);
      const dayNum = String(cursor.getDate()).padStart(2, '0');
      const monthNum = String(cursor.getMonth() + 1).padStart(2, '0');

      let label = '';
      if (offset === 1) {
        label = isPolish
          ? `${prefs.tomorrow} · ${dayNum}.${monthNum}`
          : `${prefs.tomorrow} · ${monthsEn[cursor.getMonth()]} ${cursor.getDate()}`;
      } else {
        label = isPolish
          ? `${weekdaysPl[cursor.getDay()]} · ${dayNum}.${monthNum}`
          : `${weekdaysEn[cursor.getDay()]} · ${monthsEn[cursor.getMonth()]} ${cursor.getDate()}`;
      }

      days.push({ value: iso, label });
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
    return found ? found.label : prefDay;
  };

  const getSelectedMethodDisplay = () => {
    if (prefMethod === 'phone') {
      return formData.phone.trim()
        ? `${prefs.methods.phone} (${formData.phone.trim()})`
        : prefs.methods.phone;
    }
    if (prefMethod === 'showroom') {
      return `${prefs.methods.showroom} (${prefs.methods.showroomHint})`;
    }
    return prefs.methods.email;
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

          {/* Prawa kolumna: Formularz / Krok 2 Preferencje / Podsumowanie */}
          <div className="lg:col-span-7 bg-[#121212] border border-white/10 p-8 md:p-12">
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
              <form onSubmit={handleSavePreferences} className="space-y-7">
                {/* Pasek potwierdzenia wysłania wiadomości */}
                <div className="flex items-center gap-3 px-4 py-3 bg-[#171717] border border-[#c5a880]/40 text-xs text-neutral-200">
                  <span className="w-5 h-5 shrink-0 border border-[#c5a880] text-[#c5a880] flex items-center justify-center text-[11px]">
                    ✓
                  </span>
                  <span className="font-light">{prefs.sentBadge}</span>
                </div>

                {/* Nagłówek kroku 2 */}
                <div className="border-b border-white/10 pb-5">
                  <h3 className="font-serif text-2xl md:text-3xl text-white mb-2">
                    {prefs.title}
                  </h3>
                  <p className="text-neutral-400 text-xs md:text-sm font-light leading-relaxed">
                    {prefs.sub}
                  </p>
                </div>

                {/* Preferowana forma kontaktu */}
                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 font-mono block mb-3">
                    {prefs.methodLabel}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(
                      [
                        {
                          id: 'phone' as ContactMethod,
                          label: prefs.methods.phone,
                          hint: formData.phone.trim() || undefined,
                        },
                        {
                          id: 'email' as ContactMethod,
                          label: prefs.methods.email,
                          hint: formData.email.trim() || undefined,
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
                          className={`text-left p-4 border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-1.5 ${
                            isActive
                              ? 'bg-[#c5a880]/12 border-[#c5a880] text-white'
                              : 'bg-[#171717] border-white/15 text-neutral-300 hover:border-white/35'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-medium tracking-wide">
                              {option.label}
                            </span>
                            <span
                              className={`w-2 h-2 rounded-full transition-colors ${
                                isActive ? 'bg-[#c5a880]' : 'bg-white/15'
                              }`}
                            />
                          </div>
                          {option.hint && (
                            <span className="text-[10px] text-neutral-400 font-mono truncate">
                              {option.hint}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Jeśli wybrano telefon, a klient nie podał go w pierwszym kroku */}
                  {prefMethod === 'phone' && (!formData.phone.trim() || phoneError) && (
                    <div className="mt-4">
                      <label className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 font-mono block mb-2">
                        {prefs.phonePrompt} *
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (e.target.value.trim()) setPhoneError(false);
                        }}
                        className={`w-full bg-[#171717] border px-4 py-3 text-white text-sm focus:outline-none transition-colors ${
                          phoneError
                            ? 'border-red-400/80 focus:border-red-400'
                            : 'border-white/15 focus:border-[#c5a880]'
                        }`}
                        placeholder="+48 000 000 000"
                      />
                    </div>
                  )}
                </div>

                {/* Wybór dnia i godzin (dla telefonu oraz spotkania w salonie) */}
                {prefMethod !== 'email' && (
                  <>
                    {/* Preferowany dzień */}
                    <div>
                      <label className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 font-mono block mb-3">
                        {prefs.dayLabel}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setPrefDay('any')}
                          className={`px-3.5 py-2.5 text-xs border transition-colors cursor-pointer ${
                            prefDay === 'any'
                              ? 'bg-[#c5a880]/15 border-[#c5a880] text-white font-medium'
                              : 'bg-[#171717] border-white/15 text-neutral-300 hover:border-white/35'
                          }`}
                        >
                          {prefs.anyDay}
                        </button>

                        {upcomingDays.map((day) => {
                          const isActive = prefDay === day.value;
                          return (
                            <button
                              key={day.value}
                              type="button"
                              onClick={() => setPrefDay(day.value)}
                              className={`px-3.5 py-2.5 text-xs border transition-colors cursor-pointer ${
                                isActive
                                  ? 'bg-[#c5a880]/15 border-[#c5a880] text-white font-medium'
                                  : 'bg-[#171717] border-white/15 text-neutral-300 hover:border-white/35'
                              }`}
                            >
                              {day.label}
                            </button>
                          );
                        })}

                        <button
                          type="button"
                          onClick={() => {
                            setPrefDay('custom');
                            if (!customDate) setCustomDate(minCustomDate);
                          }}
                          className={`px-3.5 py-2.5 text-xs border transition-colors cursor-pointer ${
                            prefDay === 'custom'
                              ? 'bg-[#c5a880]/15 border-[#c5a880] text-white font-medium'
                              : 'bg-[#171717] border-white/15 text-neutral-300 hover:border-white/35'
                          }`}
                        >
                          {prefs.customDay}
                        </button>
                      </div>

                      {prefDay === 'custom' && (
                        <div className="mt-3 max-w-xs">
                          <input
                            type="date"
                            min={minCustomDate}
                            value={customDate}
                            onChange={(e) => setCustomDate(e.target.value)}
                            style={{ colorScheme: 'dark' }}
                            className="w-full bg-[#171717] border border-white/15 px-3.5 py-2.5 text-white text-xs font-mono focus:border-[#c5a880] focus:outline-none transition-colors"
                          />
                        </div>
                      )}
                    </div>

                    {/* Preferowany przedział godzinowy */}
                    <div>
                      <label className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 font-mono block mb-3">
                        {prefs.timeLabel}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setPrefTime('any')}
                          className={`px-3.5 py-2.5 text-xs border transition-colors cursor-pointer ${
                            prefTime === 'any'
                              ? 'bg-[#c5a880]/15 border-[#c5a880] text-white font-medium'
                              : 'bg-[#171717] border-white/15 text-neutral-300 hover:border-white/35'
                          }`}
                        >
                          {prefs.anyTime}
                        </button>

                        {TIME_SLOTS.map((slot) => {
                          const isActive = prefTime === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setPrefTime(slot)}
                              className={`px-3.5 py-2.5 text-xs font-mono border transition-colors cursor-pointer ${
                                isActive
                                  ? 'bg-[#c5a880]/15 border-[#c5a880] text-white font-medium'
                                  : 'bg-[#171717] border-white/15 text-neutral-300 hover:border-white/35'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {/* Akcje */}
                <div className="pt-2 space-y-4">
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#c5a880] hover:bg-[#d6bc96] text-black font-medium text-xs tracking-[0.25em] uppercase transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer shadow-lg"
                  >
                    <span>{prefs.submit}</span>
                    <span>→</span>
                  </button>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-[11px] text-neutral-400 hover:text-white transition-colors underline underline-offset-4 decoration-white/20 cursor-pointer bg-transparent border-0 font-light"
                    >
                      {prefs.skip}
                    </button>
                  </div>
                </div>
              </form>
            )}

            {step === 'done' && (
              <div className="py-16 text-center space-y-5">
                <div className="w-14 h-14 mx-auto border border-[#c5a880] text-[#c5a880] flex items-center justify-center text-2xl font-serif">
                  ✓
                </div>
                <h3 className="font-serif text-2xl text-white">
                  {prefs.doneTitle}
                </h3>
                <p className="text-neutral-400 text-sm max-w-md mx-auto font-light leading-relaxed">
                  {prefs.doneSummary}
                </p>

                <div className="inline-flex flex-wrap items-center justify-center gap-2 px-5 py-3 bg-[#171717] border border-white/10 text-xs text-neutral-200 font-mono">
                  <span className="text-[#c5a880]">{getSelectedMethodDisplay()}</span>
                  {prefMethod !== 'email' && (
                    <>
                      <span className="text-neutral-600">·</span>
                      <span>{getSelectedDayDisplay()}</span>
                      <span className="text-neutral-600">·</span>
                      <span>{prefTime === 'any' ? prefs.anyTime : prefTime}</span>
                    </>
                  )}
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-[11px] uppercase tracking-[0.2em] text-neutral-400 hover:text-[#c5a880] transition-colors cursor-pointer bg-transparent border-0"
                  >
                    {prefs.reset} →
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