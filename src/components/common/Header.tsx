import { ShoppingCart } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 bg-white">
      <div>
        <h1 className="text-xl font-bold text-orange-500">
          Campus Bites
        </h1>

        <p className="text-sm text-gray-500">
          Smart Canteen Ordering
        </p>
      </div>

      <button>
        <ShoppingCart size={24} />
      </button>
    </header>
  );
}