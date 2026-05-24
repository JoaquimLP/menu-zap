'use client';

import React, { useState, useEffect } from 'react';
import { 
  QrCode, 
  Copy, 
  Download, 
  ExternalLink, 
  Check, 
  Info,
  Smartphone,
  Printer
} from 'lucide-react';
import { getRestaurant, Restaurant } from '@/data/mockData';
import AdminLayout from '@/components/AdminLayout';

/**
 * Admin view for managing and downloading the digital menu QR Code.
 * Generates a real interactive QR Code pointing to the public menu URL.
 */
export default function AdminQRCodeGenerator() {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [copied, setCopied] = useState(false);
  const [originUrl, setOriginUrl] = useState('');

  useEffect(() => {
    setRestaurant(getRestaurant());
    if (typeof window !== 'undefined') {
      setOriginUrl(window.location.origin);
    }
  }, []);

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <span className="text-sm font-semibold text-slate-500">Carregando gerador...</span>
      </div>
    );
  }

  const publicMenuUrl = `${originUrl}/r/${restaurant.slug}`;
  const qrCodeImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(publicMenuUrl)}&color=0f172a&bgcolor=ffffff&qzone=1`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicMenuUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy link: ', err);
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header information */}
        <div>
          <h3 className="font-display font-extrabold text-slate-800 text-xl">
            QR Code do Cardápio
          </h3>
          <p className="text-slate-400 text-xs">
            Gere, imprima ou baixe o código exclusivo para seus clientes acessarem o cardápio digital das mesas.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 items-start">
          
          {/* QR Code visual card */}
          <div className="md:col-span-1 bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col items-center justify-center text-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
              Mesa / Balcão
            </span>

            {/* Simulated Frame */}
            <div className="p-4 bg-slate-900 rounded-3xl border-4 border-slate-800 shadow-lg relative flex flex-col items-center">
              <div className="bg-white p-3 rounded-2xl">
                <img
                  src={qrCodeImageUrl}
                  alt={`QR Code para ${restaurant.name}`}
                  className="w-48 h-48 object-contain"
                  loading="lazy"
                />
              </div>
              <span className="font-display font-black text-white text-xs mt-3 tracking-widest uppercase">
                {restaurant.name}
              </span>
              <span className="text-slate-400 text-[8px] font-semibold mt-0.5 uppercase">
                Acesse o Cardápio Digital
              </span>
            </div>

            {/* Actions for local files */}
            <div className="mt-6 w-full space-y-2">
              <a
                href={qrCodeImageUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={`qrcode-${restaurant.slug}.png`}
                className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 bg-brand-orange-500 hover:bg-brand-orange-600 text-white font-bold rounded-xl text-xs transition-colors shadow-sm cursor-pointer"
              >
                <Download size={14} />
                Baixar QR Code
              </a>
              <button
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold rounded-xl text-xs transition-colors cursor-pointer"
              >
                <Printer size={14} />
                Imprimir Display
              </button>
            </div>
          </div>

          {/* Quick link & usage details card */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Link copier card */}
            <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-4">
              <h4 className="font-display font-bold text-slate-800 text-base">
                Link de Acesso Direto
              </h4>
              <p className="text-slate-500 text-xs leading-relaxed">
                Este é o link direto do seu cardápio. Você também pode compartilhá-lo na bio do Instagram, botões do Facebook ou enviar diretamente no chat do WhatsApp.
              </p>

              {/* Copy action field */}
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-xl p-2 pl-4">
                <span className="text-xs text-slate-500 font-medium truncate flex-grow">
                  {publicMenuUrl}
                </span>
                
                <div className="flex items-center gap-1">
                  <button
                    onClick={handleCopyLink}
                    className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      copied 
                        ? 'bg-brand-orange-50 text-brand-orange-600' 
                        : 'bg-white border border-slate-200 hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check size={14} />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        Copiar
                      </>
                    )}
                  </button>

                  <a
                    href={publicMenuUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors"
                    title="Testar Link"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>

            {/* Instruction info box */}
            <div className="bg-orange-50 border border-brand-orange-100 rounded-3xl p-6 flex gap-4">
              <div className="p-2 bg-white rounded-2xl text-brand-orange-500 border border-brand-orange-100 flex-shrink-0 h-10 w-10 flex items-center justify-center">
                <Info size={18} />
              </div>
              <div className="space-y-1">
                <h5 className="font-display font-bold text-slate-800 text-sm">
                  Dicas para uso nos pilotos
                </h5>
                <ul className="list-disc list-inside text-slate-600 text-xs space-y-2 mt-2 leading-relaxed">
                  <li>
                    <strong className="text-slate-800">Mesa do cliente:</strong> Coloque displays acrílicos ou adesivos de mesa contendo o QR Code MenuZap.
                  </li>
                  <li>
                    <strong className="text-slate-800">Suportes de cardápios:</strong> Imprima displays triangulares e posicione-os no balcão de atendimento e caixas.
                  </li>
                  <li>
                    <strong className="text-slate-800">Link na Bio:</strong> Aproveite o mesmo link público do restaurante para colocar no perfil comercial do Instagram.
                  </li>
                </ul>
              </div>
            </div>

          </div>

        </div>

      </div>
    </AdminLayout>
  );
}
