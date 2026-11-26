import { Activity, Ambulance, Droplet, HeartPulse, Microscope, Pill } from "lucide-react";
import { services } from "@/lib/data";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-primary mb-4">Our Services</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Comprehensive medical services to cater to all your healthcare needs.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv, idx) => {
            // Icon map to dynamically render icons
            const Icon = srv.icon === "Ambulance" ? Ambulance : srv.icon === "Activity" ? Activity : srv.icon === "Droplet" ? Droplet : srv.icon === "HeartPulse" ? HeartPulse : srv.icon === "Microscope" ? Microscope : Pill;
            
            return (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">{srv.title}</h2>
                <p className="text-slate-600">{srv.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}