import { useRestaurant } from '../../context/RestaurantContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export default function WhatsAppFloat() {
  const { settings } = useRestaurant();
  const url = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hi ${settings.restaurantName}, I'd like to inquire about a table or visit.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-700/30 ring-2 ring-white transition-all duration-200 hover:scale-105 hover:bg-[#1EBE5D] hover:shadow-xl"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.67 8.636 2.67 16c0 2.348.613 4.64 1.778 6.66L2.56 29.333l6.842-1.795A13.28 13.28 0 0 0 16.004 29.333C23.368 29.333 29.337 23.364 29.337 16S23.368 2.667 16.004 2.667Zm0 24.333c-2.16 0-4.277-.58-6.125-1.676l-.439-.26-4.06 1.065 1.084-3.958-.286-.455A10.945 10.945 0 0 1 5.004 16c0-6.065 4.935-11 11-11s11 4.935 11 11-4.935 11-11 11Zm6.034-8.24c-.33-.165-1.954-.964-2.257-1.074-.303-.11-.523-.165-.744.165-.22.33-.854 1.074-1.047 1.295-.193.22-.386.248-.716.083-.33-.165-1.394-.514-2.656-1.64-.982-.876-1.645-1.958-1.838-2.288-.193-.33-.021-.509.145-.674.149-.148.33-.385.496-.578.165-.193.22-.33.33-.55.11-.22.055-.413-.028-.578-.083-.165-.744-1.793-1.02-2.454-.268-.644-.541-.557-.744-.567l-.634-.011c-.22 0-.578.083-.882.413-.303.33-1.157 1.13-1.157 2.755s1.185 3.196 1.35 3.416c.165.22 2.332 3.562 5.65 4.994.79.341 1.406.545 1.886.697.792.252 1.514.216 2.084.131.636-.095 1.954-.799 2.23-1.57.275-.77.275-1.431.193-1.57-.083-.138-.303-.22-.633-.385Z" />
      </svg>
    </a>
  );
}
