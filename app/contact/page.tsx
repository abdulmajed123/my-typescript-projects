export default function ContactPage() {
  return (
    <section className="py-20 bg-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-5">
        <h1 className="text-4xl font-bold text-center mb-10">Contact Us</h1>

        <div className="bg-white p-8 rounded-lg shadow">
          <form className="grid gap-5">
            <input
              type="text"
              placeholder="Your Name"
              className="border p-3 rounded outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="border p-3 rounded outline-none"
            />

            <input
              type="text"
              placeholder="Subject"
              className="border p-3 rounded outline-none"
            />

            <textarea
              placeholder="Your Message"
              rows={5}
              className="border p-3 rounded outline-none"
            ></textarea>

            <button
              type="submit"
              className="bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
