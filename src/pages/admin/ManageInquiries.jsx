import { CheckCircle2, Clock, MessageCircle, Trash2 } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export default function ManageInquiries() {
  const { inquiries, updateInquiryStatus, deleteInquiry, settings } =
    useRestaurant();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-stone-900">
          Customer Inquiries &amp; Reservations
        </h1>
        <p className="text-sm text-stone-500">
          Messages submitted from the website&apos;s Contact Us form appear here automatically.
        </p>
      </div>

      {inquiries.length === 0 ? (
        <div className="rounded-2xl bg-white border border-stone-200 p-12 text-center text-stone-500">
          No customer inquiries yet.
        </div>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inq) => {
            const replyUrl = buildWhatsAppUrl(
              inq.phone,
              `Hi ${inq.name}, thank you for contacting ${settings.restaurantName}! Regarding your request (${inq.guests || 'reservation'}):`
            );

            return (
              <div
                key={inq.id}
                className="rounded-2xl bg-white border border-stone-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-semibold text-stone-900 text-base">
                      {inq.name}
                    </h3>
                    <span className="text-xs font-mono text-stone-600 bg-stone-100 px-2.5 py-0.5 rounded-full">
                      {inq.phone}
                    </span>
                    {inq.guests && (
                      <span className="text-xs bg-amber-50 text-amber-800 font-medium px-2.5 py-0.5 rounded-full">
                        {inq.guests}
                      </span>
                    )}
                    {inq.date && (
                      <span className="text-xs text-stone-500">
                        Date: {inq.date}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {inq.message || 'No additional notes provided.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      updateInquiryStatus(
                        inq.id,
                        inq.status === 'Resolved' ? 'Pending' : 'Resolved'
                      )
                    }
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                      inq.status === 'Resolved'
                        ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                    }`}
                  >
                    {inq.status === 'Resolved' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" />
                    )}
                    {inq.status}
                  </button>

                  <a
                    href={replyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#25D366]/15 text-emerald-800 hover:bg-[#25D366]/25 text-xs font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                    Reply on WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={() => deleteInquiry(inq.id)}
                    aria-label="Delete inquiry"
                    className="p-2 rounded-full text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

