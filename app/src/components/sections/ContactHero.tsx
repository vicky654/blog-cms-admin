import Container from "../layout/Container";

export default function ContactHero() {
  return (
    <section className="bg-[#06152B] py-24 text-white">
      <Container>
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold mb-6">
            Let’s Talk About Your
            <span className="text-blue-400"> Compliance Journey</span>
          </h1>

          <p className="text-gray-300 text-lg">
            Our privacy experts are ready to help you implement
            DPDP compliance solutions tailored to your business.
          </p>
        </div>
      </Container>
    </section>
  );
}
