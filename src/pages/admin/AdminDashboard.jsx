import { Link } from 'react-router-dom';
import {
  UtensilsCrossed,
  Tag,
  Images,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export default function AdminDashboard() {
  const { menuItems, offers, gallery, inquiries, settings } = useRestaurant();

  const pendingInquiries = inquiries.filter((i) => i.status === 'Pending');
  const activeOffers = offers.filter((o) => o.active);
  const inStockMenu = menuItems.filter((m) => m.inStock);

  const cards = [
    {
      label: 'Menu Dishes',
      value: menuItems.length,
      sub: `${inStockMenu.length} available now`,
      icon: UtensilsCrossed,
      to: '/admin/menu',
      color: 'bg-amber-100 text-amber-700',
    },
    {
      label: 'Active Offers',
      value: activeOffers.length,
      sub: `${offers.length} total campaigns`,
      icon: Tag,
      to: '/admin/offers',
      color: 'bg-emerald-100 text-emerald-700',
    },
    {
      label: 'Gallery Photos',
      value: gallery.length,
      sub: 'Food, Ambience & Events',
      icon: Images,
      to: '/admin/gallery',
      color: 'bg-sky-100 text-sky-700',
    },
    {
      label: 'Customer Inquiries',
      value: inquiries.length,
      sub: `${pendingInquiries.length} pending`,
      icon: MessageSquare,
      to: '/admin/inquiries',
      color: 'bg-rose-100 text-rose-700',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900">
          Welcome back, {settings.restaurantName}
        </h1>
        <p className="text-sm text-stone-500 mt-1">
          Manage your menu, seasonal offers, gallery photos, and customer inquiries from one place.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.to}
              className="rounded-2xl bg-white p-6 border border-stone-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-stone-500">
                  {card.label}
                </span>
                <span
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.color}`}
                >
                  <Icon className="w-5 h-5" />
                </span>
              </div>
              <div className="mt-4">
                <div className="text-3xl font-bold text-stone-900">
                  {card.value}
                </div>
                <div className="text-xs text-stone-500 mt-1 flex items-center justify-between">
                  <span>{card.sub}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-stone-400" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Inquiries */}
      <div className="rounded-2xl bg-white border border-stone-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-stone-900">
            Recent Table &amp; Contact Inquiries
          </h2>
          <Link
            to="/admin/inquiries"
            className="text-xs font-semibold text-amber-700 hover:underline"
          >
            View all →
          </Link>
        </div>

        {inquiries.length === 0 ? (
          <p className="p-6 text-sm text-stone-500">No inquiries yet.</p>
        ) : (
          <div className="divide-y divide-stone-100">
            {inquiries.slice(0, 5).map((inq) => (
              <div
                key={inq.id}
                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-semibold text-stone-900 text-sm">
                      {inq.name}
                    </span>
                    <span className="text-xs text-stone-500">{inq.phone}</span>
                    {inq.guests && (
                      <span className="text-xs bg-stone-100 text-stone-700 px-2 py-0.5 rounded-full">
                        {inq.guests}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-stone-600 mt-1 line-clamp-1">
                    {inq.message || 'Table reservation request'}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 self-start sm:self-center text-xs font-semibold px-3 py-1 rounded-full ${
                    inq.status === 'Resolved'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {inq.status === 'Resolved' ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <Clock className="w-3.5 h-3.5" />
                  )}
                  {inq.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

