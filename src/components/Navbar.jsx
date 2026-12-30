import { memo } from "react";
import { Search, ShoppingCart, Bell, Mail, Store, User } from "lucide-react";

const Navbar = memo(function Navbar({ searchQuery = "", onSearchChange }) {
  return (
    <nav className="flex sticky top-0 z-10 bg-white w-full px-5 py-5 shadow-xs">
      <div className="left-side flex flex-1 px-5 items-center gap-10">
        <a href="#">
          <img
            src="/tokopedia-logo.svg"
            alt="Tokopedia Logo"
            width={200}
            height={43}
            decoding="async"
            fetchPriority="high"
            className="w-50 object-contain"
          />
        </a>
        <p>Kategori</p>
        <div className="search relative flex flex-1 items-center">
          <Search className="absolute left-3 text-gray-500" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Cari di Tokopedia"
            aria-label="Cari produk"
            className="border pl-10 pr-4 py-3 rounded-lg w-full"
          />
        </div>
        <div className="more-nav flex gap-3">
          <ShoppingCart />
          <Bell />
          <Mail />
        </div>
      </div>
      <div className="h-6 w-px bg-gray-300 self-center" />
      <div className="right-side gap-5 flex shrink-0 items-center ml-3">
        <div className="shop-section flex gap-2 items-center">
          <Store />
          <p className="section-title">Toko</p>
        </div>
        <div className="profile-section flex gap-2 items-center">
          <User className="shadow rounded-3xl p-2" size={40} />
          <p className="section-title">Profil</p>
        </div>
      </div>
    </nav>
  );
});

export default Navbar;
