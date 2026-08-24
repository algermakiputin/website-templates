import { Truck, RotateCcw, MessageCircle } from "lucide-react";

export default function ShoppingAssistance() {
  return (
    <div className="bg-white border border-[#E5E5E2] rounded-lg p-4 space-y-3">
      <h3 className="text-sm font-bold text-[#1A1A1A]">Need help?</h3>
      <ul className="space-y-2.5">
        <li className="flex items-start gap-3 text-xs text-[#686868]">
          <Truck size={15} className="text-[#EF233C] flex-shrink-0 mt-0.5" aria-hidden />
          <div>
            <p className="font-semibold text-[#1A1A1A]">Free delivery ₱2,500+</p>
            <p>Nationwide, 3–7 business days.</p>
          </div>
        </li>
        <li className="flex items-start gap-3 text-xs text-[#686868]">
          <RotateCcw size={15} className="text-[#EF233C] flex-shrink-0 mt-0.5" aria-hidden />
          <div>
            <p className="font-semibold text-[#1A1A1A]">30-day returns</p>
            <p>Unused items in original packaging.</p>
          </div>
        </li>
        <li className="flex items-start gap-3 text-xs text-[#686868]">
          <MessageCircle size={15} className="text-[#EF233C] flex-shrink-0 mt-0.5" aria-hidden />
          <div>
            <p className="font-semibold text-[#1A1A1A]">PH support team</p>
            <p>Email support@martiva.ph or call +63 2 8888 1234.</p>
          </div>
        </li>
      </ul>
    </div>
  );
}
