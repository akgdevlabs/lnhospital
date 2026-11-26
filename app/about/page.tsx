import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-accent py-20 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Healing with Heart</h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          More than a hospital, we are a family dedicated to your well-being. Experience care that touches your life.
        </p>
      </section>

      <section className="py-20 container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000&auto=format&fit=crop" alt="Hospital Building" className="rounded-3xl shadow-xl" />
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-slate-900">Lakshmi Narayan Hospital</h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            A fast-growing healthcare beacon in the region, committed to redefining medical standards. Established with a vision to bring world-class healthcare within the reach of every individual, Lakshmi Narayan Hospital has grown from a specialized clinic to a multi-specialty powerhouse.
          </p>
          <p className="text-slate-600 text-lg leading-relaxed italic">
            "We believe that technology should heal, but compassion should cure."
          </p>
          <ul className="space-y-4">
            {["Patient-First Approach", "Advanced Technology", "Affordable Care", "Ethical Practices"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                <CheckCircle2 className="h-6 w-6 text-primary" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 max-w-3xl text-center">
           <h2 className="text-3xl font-bold text-slate-900 mb-6">Message from the Director</h2>
           <p className="text-lg text-slate-600 italic mb-6">
             "We realized that being in a hospital can be an uneasy experience. Therefore, our values of Compassion, Attitude, Respect, Excellence, and Service drive us to create an environment that enables recovery in the truest sense."
           </p>
           <h3 className="text-xl font-bold text-primary">Mr. Prayank Khare</h3>
           <p className="text-slate-500">Managing Director</p>
        </div>
      </section>
    </div>
  );
}