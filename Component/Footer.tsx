export default function Footer() {
  return (
    <footer className="bg-black text-white py-8">
      <div className="max-w-6xl mx-auto px-5 flex flex-col md:flex-row justify-between items-center">
        {/* Left */}
        <div className="mb-4 md:mb-0">
          <h2 className="text-xl font-bold">TaskFlow</h2>
          <p className="text-gray-400">© 2026 TaskFlow. All rights reserved.</p>
        </div>

        {/* Center Links */}
        <ul className="flex gap-6 mb-4 md:mb-0">
          <li>
            <a href="/" className="hover:text-gray-300 transition">
              Home
            </a>
          </li>
          <li>
            <a href="/about" className="hover:text-gray-300 transition">
              About
            </a>
          </li>
          <li>
            <a href="/contact" className="hover:text-gray-300 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a href="#" className="hover:text-gray-300 transition">
            🐦
          </a>
          <a href="#" className="hover:text-gray-300 transition">
            📘
          </a>
          <a href="#" className="hover:text-gray-300 transition">
            📸
          </a>
        </div>
      </div>
    </footer>
  );
}
