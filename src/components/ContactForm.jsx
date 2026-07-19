import { useState } from 'react';
import { Send } from 'lucide-react';

const initialForm = {
  name: '',
  email: '',
  interest: 'General inquiry',
  message: '',
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('');

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus(
      'This demonstration form is not connected yet. Please publish the official contact details or connect a form service before launch.',
    );
    setForm(initialForm);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field-row">
        <label>
          Full name
          <input name="name" value={form.name} onChange={updateField} required placeholder="Your name" />
        </label>
        <label>
          Email address
          <input name="email" type="email" value={form.email} onChange={updateField} required placeholder="you@example.com" />
        </label>
      </div>
      <label>
        I am interested in
        <select name="interest" value={form.interest} onChange={updateField}>
          <option>General inquiry</option>
          <option>Making a donation</option>
          <option>Volunteering</option>
          <option>Community partnership</option>
          <option>Project sponsorship</option>
          <option>Requesting humanitarian support</option>
        </select>
      </label>
      <label>
        Message
        <textarea name="message" rows="5" value={form.message} onChange={updateField} required placeholder="How can we help?" />
      </label>
      <button className="button button--primary" type="submit">
        Send message <Send size={17} />
      </button>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  );
}
