export default function AboutPage() {
  return (
    <section className="py-20 bg-gray-100 min-h-screen">
      <div className="max-w-5xl mx-auto px-5">
        <h1 className="text-4xl font-bold text-center mb-8">About Us</h1>

        <p className="text-gray-600 text-lg text-center mb-12">
          We are a passionate team dedicated to building high-quality digital
          products that help businesses grow and succeed in the modern world.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-3">Our Mission</h3>
            <p className="text-gray-600">
              Our mission is to create innovative solutions that simplify work,
              increase productivity, and provide great user experiences.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-3">Our Vision</h3>
            <p className="text-gray-600">
              We aim to become a trusted technology partner for businesses
              around the world by delivering reliable and scalable solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
