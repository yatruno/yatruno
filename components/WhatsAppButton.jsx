import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton({
  phone = '+916281570955',
  message = 'Hello School Yatra, I would like to enquire about school trip services.',
  label = 'Enquire on WhatsApp',
  className = '',
  variant = 'green',
}) {
  const cleanPhone = String(phone).replace(/\D/g, '');
  const href = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      className={`whatsapp-btn whatsapp-${variant} ${className}`}
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      <MessageCircle size={16} />
      <span>{label}</span>
    </a>
  );
}
