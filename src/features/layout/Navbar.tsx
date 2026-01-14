export default function Navbar() {
  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <span className="text-white font-bold text-xl">Tech Launch</span>
        </div>
        <div>
          <a href="/" className="text-gray-300 hover:text-white mx-2">
            Ana Sayfa
          </a>
          <a href="/products" className="text-gray-300 hover:text-white mx-2">
            Ürünler
          </a>
          <a href="/about" className="text-gray-300 hover:text-white mx-2">
            Hakkımızda
          </a>
          <a href="/contact" className="text-gray-300 hover:text-white mx-2">
            İletişim
          </a>
        </div>
      </div>
    </nav>
  );
}
