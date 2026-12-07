'use client';

import { useRef, useState, type FormEvent } from 'react';
import { contact } from '@/lib/content';
import { text, type Locale } from '@/lib/i18n';

export function ContactForm({ locale }: { locale: Locale }) {
  const [draftUrl, setDraftUrl] = useState('');
  const resultRef = useRef<HTMLDivElement>(null);

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get('name') ?? '').trim();
    const email = String(fields.get('email') ?? '').trim();
    const service = String(fields.get('service') ?? '');
    const message = String(fields.get('message') ?? '').trim();
    const draft = text(locale, `مرحبًا أركاز، أنا ${name}.\nالبريد: ${email}\nالخدمة: ${service}\n\n${message}`, `Hello ARCHAZ, I'm ${name}.\nEmail: ${email}\nService: ${service}\n\n${message}`);
    setDraftUrl(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(draft)}`);
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  return <form className="contact-form" onSubmit={prepareDraft} onChange={() => setDraftUrl('')}>
    <div className="form-row"><label>{text(locale, 'اسمك', 'Your name')}<input name="name" required maxLength={100} autoComplete="name" placeholder={text(locale, 'الاسم بالكامل', 'Full name')} /></label><label>{text(locale, 'البريد الإلكتروني', 'Email address')}<input name="email" type="email" required maxLength={200} autoComplete="email" dir="ltr" placeholder="you@example.com" /></label></div>
    <label>{text(locale, 'إزاي نقدر نساعدك؟', 'How can we help?')}<select name="service" required defaultValue=""><option value="" disabled>{text(locale, 'اختر الخدمة المناسبة', 'Select a service')}</option><option>{text(locale, 'تصميم معماري وداخلي', 'Architecture & interior design')}</option><option>{text(locale, 'تنفيذ وتشطيبات', 'Fit-out & finishes')}</option><option>{text(locale, 'أثاث وأعمال خشبية', 'Furniture & joinery')}</option><option>{text(locale, 'مشروع متكامل', 'A complete project')}</option></select></label>
    <label>{text(locale, 'احكِ لنا عن مشروعك', 'Tell us about your project')}<textarea name="message" rows={5} required maxLength={2000} minLength={10} placeholder={text(locale, 'نوع المساحة، الموقع، والفكرة اللي في بالك…', 'The space, the location and what you have in mind…')} /></label>
    <p className="form-note">{text(locale, 'هنجهّز لك رسالة واتساب بالبيانات دي. أنت بتراجعها وبتضغط إرسال بنفسك، والبيانات مش بتتحفظ على الموقع.', 'We will prepare a WhatsApp draft with these details. You review and send it yourself. This website does not store your form entries.')}</p>
    <button type="submit" className="button button-gold">{text(locale, 'جهّز رسالة واتساب', 'Prepare WhatsApp message')}</button>
    {draftUrl && <div className="form-result" ref={resultRef} tabIndex={-1}><p>{text(locale, 'رسالتك جاهزة للمراجعة. افتح واتساب لإكمال الإرسال.', 'Your draft is ready. Open WhatsApp to review and send it.')}</p><a className="text-link" href={draftUrl} target="_blank" rel="noreferrer">{text(locale, 'افتح الرسالة في واتساب', 'Open draft in WhatsApp')}</a></div>}
  </form>;
}
