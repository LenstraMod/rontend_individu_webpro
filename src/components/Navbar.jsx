import { Search, ShoppingCart, Bell, Mail, Store, User } from "lucide-react";

export default function Navbar() {
  return (
    <>
      <nav className="flex sticky top-0 bg-white w-full px-5 py-5">
        <div className="left-side flex flex-1 px-5 items-center gap-10">
          {/* <button
            className="burger"
            id="burger"
            aria-label="Buka Menu"
            aria-expanded="false"
          >
            <span className="material-symbols-outlined">menu</span>
          </button> */}
          <a href="#">
            <img
              src="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Tokopedia.svg/1280px-Tokopedia.svg.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=thumbnail"
              alt="Tokopedia Logo"
              className="w-50 object-contain"
            />
          </a>
          <p>Kategori</p>
          <div className="search flex flex-1 items-center">
            <Search className="absolute ml-3" />
            <input
              type="text"
              placeholder="Cari di Tokopedia"
              className="border pl-10 py-3 rounded-lg w-full"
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
    </>
  );
}
