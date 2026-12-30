import { MessageCircle } from 'lucide-react';

// Click-to-chat only. Without a configured number WhatsApp asks the user to pick a contact.
export const waLink = (number, text) => `https://wa.me/${(number || '').replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

export default function WhatsAppButton({ number, text = 'Hello Pulse Health Care, I have an enquiry.', floating = true }) {
  return (
    <a className={floating ? 'wa-float' : 'btn btn-green'} href={waLink(number, text)} target="_blank" rel="noreferrer">
      <MessageCircle size={18} /> WhatsApp
    </a>
  );
}
