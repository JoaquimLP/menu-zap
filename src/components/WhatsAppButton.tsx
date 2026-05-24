'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { incrementWhatsappClicks } from '@/data/mockData';

interface WhatsAppButtonProps {
  phone: string;
  message?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * A reusable button that redirects the user to WhatsApp with a pre-configured message.
 * It also tracks click metrics in localStorage.
 * 
 * @param {WhatsAppButtonProps} props The props of the component.
 */
export default function WhatsAppButton({
  phone,
  message = '',
  className = '',
  children,
}: WhatsAppButtonProps) {
  
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Increment the click counter for WhatsApp redirect metrics
    incrementWhatsappClicks();
  };

  const formattedPhone = phone.replace(/\D/g, '');
  const url = `https://api.whatsapp.com/send?phone=${formattedPhone}&text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded-xl bg-brand-green-500 hover:bg-brand-green-600 active:bg-brand-green-700 text-white transition-all duration-300 shadow-md shadow-brand-green-500/10 hover:shadow-brand-green-500/20 transform hover:-translate-y-0.5 cursor-pointer ${className}`}
      id="whatsapp-button"
    >
      <MessageCircle size={20} className="fill-current animate-pulse-slow" />
      {children || 'Pedir no WhatsApp'}
    </a>
  );
}
