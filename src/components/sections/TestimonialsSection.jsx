import { Quote, Star } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Rajesh Kumar',
    occasion: 'Family Dinner',
    quote:
      'Peaceful atmosphere surrounded by mango trees. Ideal for families and kids, with great privacy and delicious tandoori & curry dishes.',
  },
  {
    name: 'Priya Sharma',
    occasion: 'Birthday Celebration',
    quote:
      'Celebrated our daughter’s birthday here! The outdoor evening lights, warm hospitality, and fresh snacks made everyone feel right at home.',
  },
  {
    name: 'Amitabh Verma',
    occasion: 'Weekend Visit',
    quote:
      'One of the finest hidden gems near Kahalgaon. Loved the Butter Chicken, Paneer Tikka, and calm natural vibe away from city noise.',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="border-t border-stone-200/70 bg-[#FCF7F5] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-2 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-red-700/40" />
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-red-700">
              Guest Reviews
            </p>
            <span className="h-px w-8 bg-red-700/40" />
          </div>
          <h2 className="font-sans text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Loved by Families &amp; Guests
          </h2>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-red-200/80 bg-white px-4 py-1.5 text-xs font-bold text-stone-800 shadow-2xs">
            <span className="flex items-center gap-0.5 text-amber-500">
              <Star className="h-3.5 w-3.5 fill-current" />
              <Star className="h-3.5 w-3.5 fill-current" />
              <Star className="h-3.5 w-3.5 fill-current" />
              <Star className="h-3.5 w-3.5 fill-current" />
              <Star className="h-3.5 w-3.5 fill-current" />
            </span>
            <span>4.8 Rating on Google</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <div
              key={review.name}
              className="flex flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-6 shadow-xs transition hover:border-red-200 hover:shadow-md"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                  </div>
                  <Quote className="h-5 w-5 text-red-200" />
                </div>
                <p className="text-sm leading-relaxed text-stone-600">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4">
                <div>
                  <p className="text-sm font-bold text-stone-900">{review.name}</p>
                  <p className="text-xs text-stone-500">{review.occasion}</p>
                </div>
                <span className="rounded-full bg-red-50 px-3 py-1 text-[11px] font-semibold text-red-700">
                  Verified Guest
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

