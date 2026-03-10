import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-gray-100 min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto  flex justify-between items-center">
        {/* Left Content */}
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Welcome to TaskFlow
          </h1>
          <p className="text-gray-700 mb-5">
            Manage your tasks efficiently and boost your productivity with
            TaskFlow. Easy, fast, and intuitive.
          </p>
          <button className="bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition">
            Get Started
          </button>
        </div>

        {/* Right Image */}
        <div className="md:w-2xl relative w-full h-64 md:h-96">
          <Image
            src="https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=800&q=80"
            alt="Hero Image"
            fill
            className="object-cover rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
