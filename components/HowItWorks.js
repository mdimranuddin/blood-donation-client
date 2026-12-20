const steps = [
  {
    number: "01",
    title: "Join as a donor",
    text: "Create a free account with your blood group and area so people nearby can find you.",
  },
  {
    number: "02",
    title: "Request or search",
    text: "Need blood? Post a request or search active donors by blood group and location.",
  },
  {
    number: "03",
    title: "Donate and save a life",
    text: "Confirm a pending request, visit the hospital, and give someone another chance.",
  },
];

export default function HowItWorks() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold">
          How <span className="text-primary">it works</span>
        </h2>
        <p className="mt-3 opacity-70 max-w-2xl mx-auto">
          Three simple steps connect people who can give with people who need.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((s) => (
          <div key={s.number} className="glass rounded-box p-6 h-full flex flex-col">
            <span className="text-5xl font-bold text-primary/40">{s.number}</span>
            <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 opacity-70 text-sm flex-1">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
