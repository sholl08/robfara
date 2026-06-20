import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menus = [
    { name: "Beranda", href: "#hero" },
    { name: "Produk", href: "#products" },
    { name: "Tentang", href: "#about" },
    { name: "Kontak", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-[#8B5E3C]">
          RobFara
        </h1>

        <ul className="hidden md:flex gap-8">
          {menus.map((menu) => (
            <li key={menu.name}>
              <a
                href={menu.href}
                className="hover:text-[#D4A373] transition-colors"
              >
                {menu.name}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden"
        >
          ☰
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden px-6 pb-4 bg-white">
          {menus.map((menu) => (
            <a
              key={menu.name}
              href={menu.href}
              className="block py-2"
            >
              {menu.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;