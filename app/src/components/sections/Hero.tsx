import Container from "../layout/Container";


export default function Hero() {
  return (
    <section className="bg-[#06152B] py-32">
      <Container>

        <div className="grid md:grid-cols-2 gap-16 items-center">

          <div>
            <h1 className="text-6xl font-bold leading-tight mb-6">
              Empowering organisations with
              <span className="text-blue-400"> Data Privacy Compliance</span>
            </h1>

            <p className="text-gray-300 text-lg mb-8 max-w-lg">
              End-to-end compliance consulting with automated privacy tools
              for proactive risk management.
            </p>

            <div className="flex gap-4">
              <button className="bg-blue-500 px-7 py-3 rounded-lg">
                Get in Touch
              </button>

              <button className="border border-white/20 px-7 py-3 rounded-lg">
                Learn More
              </button>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1555949963-aa79dcee981c"
              className="rounded-xl shadow-2xl"
            />
          </div>

        </div>

      </Container>
    </section>
  );
}
