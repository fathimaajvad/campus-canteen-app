import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="px-4">
      <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 shadow-sm">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search food items..."
          className="w-full outline-none"
        />
      </div>
    </div>
  );
}