import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, Mail, Phone, User, X } from 'lucide-react';
import { siteData } from '../data/siteData';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  service: siteData.services[0]?.title || 'Business Strategy',
  date: '',
  message: '',
};

export default function BookingModal({ isOpen, onClose, defaultService }) {
  const [form, setForm] = useState({
    ...initialForm,
    service: defaultService || initialForm.service,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setForm({
      ...initialForm,
      service: defaultService || initialForm.service,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-charcoal/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="relative bg-brand-emerald px-6 py-5 text-white">
              <p className="text-[11px] font-bold tracking-[0.2em] text-brand-gold uppercase">
                Free Discovery Call
              </p>
              <h3 className="mt-1 text-xl font-extrabold">
                Book a Consultation
              </h3>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-gold hover:text-brand-charcoal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {submitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-emerald/10 text-brand-emerald">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="mt-4 text-xl font-bold text-brand-charcoal">
                    Request Received!
                  </h4>
                  <p className="mt-2 text-sm text-brand-charcoal/75">
                    Thanks, <span className="font-semibold">{form.name}</span>. Our
                    Chennai consulting team will reach out regarding{' '}
                    <span className="font-semibold">{form.service}</span> within
                    24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 rounded-full bg-brand-burgundy px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#560d27]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-brand-charcoal">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-brand-charcoal/45" />
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g., Karthik R"
                        className="w-full rounded-xl border border-brand-charcoal/15 bg-brand-cream/40 py-2.5 pr-4 pl-10 text-sm text-brand-charcoal outline-none transition-colors focus:border-brand-emerald focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-brand-charcoal">
                        Work Email *
                      </label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-brand-charcoal/45" />
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-brand-charcoal/15 bg-brand-cream/40 py-2.5 pr-4 pl-10 text-sm text-brand-charcoal outline-none transition-colors focus:border-brand-emerald focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-brand-charcoal">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-brand-charcoal/45" />
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-xl border border-brand-charcoal/15 bg-brand-cream/40 py-2.5 pr-4 pl-10 text-sm text-brand-charcoal outline-none transition-colors focus:border-brand-emerald focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-brand-charcoal">
                        Service Needed
                      </label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-brand-charcoal/15 bg-brand-cream/40 px-3.5 py-2.5 text-sm text-brand-charcoal outline-none transition-colors focus:border-brand-emerald focus:bg-white"
                      >
                        {siteData.services.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-brand-charcoal">
                        Preferred Date
                      </label>
                      <div className="relative">
                        <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-brand-charcoal/45" />
                        <input
                          type="date"
                          name="date"
                          value={form.date}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-brand-charcoal/15 bg-brand-cream/40 py-2.5 pr-3 pl-10 text-sm text-brand-charcoal outline-none transition-colors focus:border-brand-emerald focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-brand-charcoal">
                      Brief Project Details
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your business goals or challenges..."
                      className="w-full resize-none rounded-xl border border-brand-charcoal/15 bg-brand-cream/40 px-3.5 py-2.5 text-sm text-brand-charcoal outline-none transition-colors focus:border-brand-emerald focus:bg-white"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="rounded-full px-5 py-2.5 text-sm font-semibold text-brand-charcoal/70 transition-colors hover:bg-brand-cream"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-full bg-brand-burgundy px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#560d27]"
                    >
                      Confirm Booking
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}