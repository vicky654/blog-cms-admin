import Container from "../layout/Container";

const services = [
  "Gap Assessment Review",
  "Consulting & Audit",
  "DPO as a Service",
  "DPDP Training",
  "Contract Review"
];

export default function Services() {
  return (
    <section className="py-24 bg-[#071B36]">
      <Container>

        <h2 className="text-4xl font-bold mb-12">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div
              key={i}
              className="bg-[#0B2344] p-8 rounded-xl hover:scale-105 transition"
            >
              <h3 className="text-xl font-semibold">{s}</h3>
              <p className="text-gray-400 mt-2">
                Professional privacy consulting service.
              </p>
            </div>
          ))}
        </div>

      </Container>
    </section>
  );
}
