import { useState } from 'react';

const fields = [
  { name: 'name', label: 'Your name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'mobile', label: 'Mobile number', type: 'tel', autoComplete: 'tel-national', maxLength: 10, hint: '10 digits' },
  { name: 'message', label: 'What do you need to keep running?', area: true },
];
const blank = { name: '', email: '', mobile: '', message: '' };

function check(data) {
  const errors = {};
  if (!data.name.trim()) errors.name = 'Enter your name';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter an email address we can reply to';
  if (!/^\d{10}$/.test(data.mobile)) errors.mobile = 'Enter a 10-digit mobile number';
  if (!data.message.trim()) errors.message = 'Tell us a little about the project';
  return errors;
}

export function Contact() {
  const [data, setData] = useState(blank);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const submit = async (e) => {
    e.preventDefault();
    const found = check(data);
    setErrors(found);
    const first = fields.find((f) => found[f.name]);
    if (first) { document.getElementById(`f-${first.name}`)?.focus(); return; }
    setStatus('sending');
    try {
      const res = await fetch('/api/send-email', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setData(blank);
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('failed');
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-lead">
        <div className="eyebrow">Contact</div>
        <h2>What are you building?</h2>
        <p>Write a few lines about the business and the problem. We reply within 24 hours.</p>
        <a href="mailto:contact@prashanvitech.com">contact@prashanvitech.com</a>
        <a href="tel:+917760437800">+91 77604 37800</a>
      </div>
      <form onSubmit={submit} noValidate>
        {fields.map(({ name, label, area, hint, ...rest }) => {
          const Tag = area ? 'textarea' : 'input';
          return (
            <div className="field" key={name}>
              <label htmlFor={`f-${name}`}>{label}{hint && <small>{hint}</small>}</label>
              <Tag id={`f-${name}`} name={name} value={data[name]} rows={area ? 4 : undefined} {...rest}
                aria-invalid={errors[name] ? true : undefined} aria-describedby={errors[name] ? `e-${name}` : undefined}
                onChange={(e) => { setData({ ...data, [name]: e.target.value }); if (errors[name]) setErrors({ ...errors, [name]: undefined }); }} />
              {errors[name] && <p className="error" id={`e-${name}`}>{errors[name]}</p>}
            </div>
          );
        })}
        <button className="button" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Send message'}</button>
        <p className="status" role="status">
          {status === 'sent' && 'Message sent. We will reply within 24 hours.'}
          {status === 'failed' && 'The message did not send. Try again, or email contact@prashanvitech.com.'}
        </p>
      </form>
    </section>
  );
}
