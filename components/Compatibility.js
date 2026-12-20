const groups = [
  { type: "O-", gives: "All blood groups" },
  { type: "O+", gives: "O+, A+, B+, AB+" },
  { type: "A-", gives: "A-, A+, AB-, AB+" },
  { type: "A+", gives: "A+, AB+" },
  { type: "B-", gives: "B-, B+, AB-, AB+" },
  { type: "B+", gives: "B+, AB+" },
  { type: "AB-", gives: "AB-, AB+" },
  { type: "AB+", gives: "AB+" },
];

export default function Compatibility() {
  return (
    <section className="max-w-7xl mx-auto px-4 pb-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold">
          Who can <span className="text-primary">receive your blood</span>
        </h2>
        <p className="mt-3 opacity-70 max-w-2xl mx-auto">
          A quick guide to red blood cell donation compatibility.
        </p>
      </div>

      <div className="grid gap-5 grid-cols-2 lg:grid-cols-4">
        {groups.map((g) => (
          <div key={g.type} className="glass rounded-box p-5 h-full flex flex-col items-center text-center">
            <span className="w-14 h-14 rounded-full bg-primary/15 text-primary flex items-center justify-center text-xl font-bold">
              {g.type}
            </span>
            <p className="mt-3 text-xs opacity-60">can donate to</p>
            <p className="mt-1 font-medium text-sm">{g.gives}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-center text-xs opacity-60">
        General information only. For personal medical advice, please consult a healthcare professional.
      </p>
    </section>
  );
}
