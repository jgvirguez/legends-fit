import { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-2xl bg-[#0a0a0a] text-[#f4f4f5] border border-[#2e2e32] shadow-2xl flex flex-col max-h-[85vh]"
          >
            <div className="px-6 py-5 border-b border-[#2e2e32] bg-[#141414] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#ffffff]" aria-hidden="true" />
                <h2
                  id="privacy-modal-title"
                  className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-[#ffffff]"
                >
                  PRIVACIDAD & REGLAMENTO VIP
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar política de privacidad"
                className="w-9 h-9 border border-[#2e2e32] text-[#ffffff] hover:bg-[#ffffff] hover:text-[#0a0a0a] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto phive-scroll space-y-6 text-xs sm:text-sm leading-relaxed text-[#f4f4f5]/85">
              <section className="space-y-2">
                <h3 className="font-display text-xl uppercase text-[#ffffff]">
                  1. Tratamiento de Datos Personales
                </h3>
                <p>
                  Este sitio web estático de <strong>Legends Fit</strong> no recopila, almacena ni procesa datos personales en servidores propios, ni utiliza cookies de rastreo, analítica invasiva o almacenamiento persistente en el navegador (<code className="text-[#ffffff]">localStorage</code> / <code className="text-[#ffffff]">sessionStorage</code>).
                </p>
                <p>
                  La información que ingreses voluntariamente en el formulario de visita (nombre, membresía de interés y franja horaria) se utiliza únicamente en tu navegador para preparar el mensaje de contacto. Al pulsar el enlace de WhatsApp, inicias voluntariamente una conversación externa sujeta a la política de privacidad de WhatsApp / Meta.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-xl uppercase text-[#ffffff]">
                  2. Servicios de Terceros e Infraestructura
                </h3>
                <p>
                  La página se entrega mediante cifrado HTTPS desde <strong>GitHub Pages</strong> y utiliza <strong>Google Fonts</strong> para cargar la tipografía de visualización, por lo que tu navegador establece conexión directa con dichos proveedores estándar de infraestructura web.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-xl uppercase text-[#ffffff]">
                  3. Derechos del Titular (ARCO / GDPR)
                </h3>
                <p>
                  Si nos contactas por nuestros canales oficiales de atención, puedes solicitar en cualquier momento el acceso, rectificación, actualización o eliminación de tus datos de contacto comunicándote directamente con el concierge oficial de Legends Fit.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-xl uppercase text-[#ffffff]">
                  4. Reglamento Básico del Club VIP
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-[#d4d4d8]">
                  <li>Las sesiones grupales tienen un cupo estricto máximo de 12 atletas para garantizar espacio y seguridad.</li>
                  <li>El uso de toalla personal en bancas, colchonetas y equipamiento es obligatorio.</li>
                  <li>Se solicita puntualidad (mínimo 5 minutos antes de cada clase) y descarga de discos tras finalizar el entrenamiento.</li>
                  <li>Las membresías están sujetas a capacidad máxima del club para evitar esperas.</li>
                </ul>
              </section>
            </div>

            <div className="px-6 py-4 border-t border-[#2e2e32] bg-[#141414] flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-[#ffffff] text-[#0a0a0a] px-7 py-2.5 text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#d4d4d8] transition-colors cursor-pointer"
              >
                ENTENDIDO
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
