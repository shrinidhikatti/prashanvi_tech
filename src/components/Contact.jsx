import { useRef, useState } from 'react';
import { ArrowUpRight, ArrowRight, CheckCircle2, LoaderCircle } from 'lucide-react';
import { Reveal } from './UI';
const initialForm = { name: '', email: '', mobile: '', message: '' };
export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const formRef = useRef(null);
  const change = (event) => {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: undefined }));
    if (status === 'error' || status === 'success') setStatus('idle');
  };
  const submit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (!/^\d{10}$/.test(form.mobile.trim())) next.mobile = 'Please enter a 10-digit Indian mobile number.';
    if (!form.message.trim()) next.message = 'Tell us a little about your project.';
    setErrors(next);
    if (Object.keys(next).length) { formRef.current.elements[Object.keys(next)[0]]?.focus(); return; }
    setStatus('sending');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('/api/send-email', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(Object.entries(form).map(([key, value]) => [key, value.trim()]))), signal: controller.signal });
      const result = await response.json();
      if (!response.ok || !result.id) throw new Error('Message could not be sent');
      setStatus('success'); setForm(initialForm);
    } catch { setStatus('error'); } finally { clearTimeout(timeout); }
  };
  return <section className="section contact-section" id="contact"><div className="shell contact-layout">
    <Reveal className="contact-intro"><p className="eyebrow"><span>06</span> / START A CONVERSATION</p><h2>Your next chapter<br />starts with<br /><span className="gradient-text">a hello.</span></h2><p>A new product, a better system, or an idea you’re still figuring out. Let’s talk about what’s possible.</p><a className="contact-email" href="mailto:contact@prashanvitech.com">contact@prashanvitech.com <ArrowUpRight size={20} /></a><a className="contact-phone" href="tel:+917760437800">+91 7760437800</a><span className="contact-response"><span className="status-dot" /> We aim to respond within 24 hours.</span></Reveal>
    <Reveal className="contact-form-wrap"><form ref={formRef} onSubmit={submit} noValidate><div className="form-title"><span>Tell us what you’re thinking.</span><ArrowUpRight size={24} /></div><div className="form-row">{[['name', 'Your name', 'text', 'Alex Kumar'], ['email', 'Email address', 'email', 'alex@company.com']].map(([name, label, type, placeholder]) => <div className="form-field" key={name}><label htmlFor={`contact-${name}`}>{label}</label><input id={`contact-${name}`} name={name} type={type} autoComplete={name} value={form[name]} onChange={change} placeholder={placeholder} required aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-error` : undefined} />{errors[name] && <span className="field-error" id={`${name}-error`}>{errors[name]}</span>}</div>)}</div><div className="form-field"><label htmlFor="contact-mobile">Mobile number <span>(India, +91)</span></label><input id="contact-mobile" type="tel" name="mobile" autoComplete="tel-national" inputMode="numeric" maxLength={10} value={form.mobile} onChange={change} placeholder="Your 10-digit number" required aria-invalid={Boolean(errors.mobile)} aria-describedby={errors.mobile ? 'mobile-error' : undefined} />{errors.mobile && <span id="mobile-error" className="field-error">{errors.mobile}</span>}</div><div className="form-field"><label htmlFor="contact-message">What would you like to build?</label><textarea id="contact-message" name="message" value={form.message} onChange={change} rows={4} placeholder="A little about your idea, goals or the problem you want to solve…" required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />{errors.message && <span id="message-error" className="field-error">{errors.message}</span>}</div>
      {status === 'success' && <p role="status" className="form-success"><CheckCircle2 size={18} />Message sent. We’ll be in touch soon.</p>}
      {status === 'error' && <p role="alert" className="form-error">We couldn’t send your message. Please try again or <a href="mailto:contact@prashanvitech.com">email us directly</a>.</p>}
      <button type="submit" className="form-submit" disabled={status === 'sending'}><span>{status === 'sending' ? 'Sending your message…' : 'Send your message'}</span>{status === 'sending' ? <LoaderCircle className="spinner" size={19} /> : <ArrowRight size={19} />}</button><p className="form-note">We’ll use these details to respond to your enquiry.</p>
    </form></Reveal>
  </div></section>;
}
