import { useState, type FormEvent } from 'react';
import { CheckCircle2, MessageSquare, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MEMBERSHIP_PLANS, buildWhatsAppUrl } from '../data/clubData';

interface VisitModalProps {
  isOpen: boolean;
  initialPlan?: string;
  onClose: () => void;
}

export function VisitModal({
  isOpen,
  initialPlan = 'Black Legend',
  onClose,
}: VisitModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(initialPlan);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hola Legends Fit, soy ${name || 'atleta interesado'}. Me gustaría agendar una visita privada y conocer el plan ${selectedPlan}.`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="visit-modal-title"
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
            className="relative z-10 w-full max-w-lg bg-[#0a0a0a] text-[#f4f4f5] border border-[#2e2e32] p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute top-4 right-4 w-9 h-9 border border-[#2e2e32] text-[#ffffff] hover:bg-[#ffffff] hover:text-[#0a0a0a] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="inline-block text-[10px] font-bold tracking-[0.2em] uppercase text-[#d4d4d8] mb-2">
              EXPERIENCIA PRIVADA · LEGENDS FIT
            </span>
            <h2
              id="visit-modal-title"
              className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#ffffff] mb-3"
            >
              AGENDA TU VISITA VIP
            </h2>
            <p className="text-xs sm:text-sm uppercase tracking-wider text-[#f4f4f5]/75 mb-6 leading-relaxed">
              RECORRE NUESTRAS ZONAS DE ACERO CALIBRADO Y RECIBE UNA SESIÓN DE PRUEBA CON UN COACH CERTIFICADO.
            </p>

            {submitted ? (
              <div className="border border-[#ffffff]/40 bg-[#141414] p-6 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#ffffff] mx-auto" />
                <div className="space-y-1">
                  <p className="font-display text-2xl uppercase text-[#ffffff]">
                    SOLICITUD RECIBIDA
                  </p>
                  <p className="text-xs uppercase tracking-wider text-[#f4f4f5]/80">
                    NUESTRO CONCIERGE VIP TE CONTACTARÁ EN MENOS DE 2 HORAS PARA CONFIRMAR TU HORARIO.
                  </p>
                </div>
                <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ffffff] text-[#0a0a0a] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#d4d4d8] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    CONFIRMAR POR WHATSAPP
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      onClose();
                    }}
                    className="rounded-full border border-[#2e2e32] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#f4f4f5] hover:border-[#ffffff] cursor-pointer"
                  >
                    CERRAR
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#a1a1aa] mb-1.5">
                    NOMBRE COMPLETO
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Carlos Mendoza"
                    className="w-full bg-[#141414] border border-[#2e2e32] px-4 py-3 text-sm text-[#f4f4f5] placeholder:text-[#f4f4f5]/30 focus:outline-none focus:border-[#ffffff]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#a1a1aa] mb-1.5">
                      CORREO ELECTRÓNICO
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="carlos@ejemplo.com"
                      className="w-full bg-[#141414] border border-[#2e2e32] px-4 py-3 text-sm text-[#f4f4f5] placeholder:text-[#f4f4f5]/30 focus:outline-none focus:border-[#ffffff]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#a1a1aa] mb-1.5">
                      TELÉFONO / WHATSAPP
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+55 555 019 2834"
                      className="w-full bg-[#141414] border border-[#2e2e32] px-4 py-3 text-sm text-[#f4f4f5] placeholder:text-[#f4f4f5]/30 focus:outline-none focus:border-[#ffffff]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#a1a1aa] mb-1.5">
                    MEMBRESÍA DE INTERÉS
                  </label>
                  <select
                    value={selectedPlan}
                    onChange={(e) => setSelectedPlan(e.target.value)}
                    className="w-full bg-[#141414] border border-[#2e2e32] px-4 py-3 text-sm text-[#f4f4f5] focus:outline-none focus:border-[#ffffff]"
                  >
                    {MEMBERSHIP_PLANS.map((plan) => (
                      <option key={plan.id} value={plan.id}>
                        {plan.name} — {plan.monthlyPrice}/mes
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 rounded-full bg-[#ffffff] text-[#0a0a0a] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#d4d4d8] transition-colors cursor-pointer"
                  >
                    SOLICITAR VISITA PRIVADA
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#ffffff] text-[#ffffff] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#ffffff] hover:text-[#0a0a0a] transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    WHATSAPP
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
