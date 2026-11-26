import { doctors } from "@/lib/data";
import { Button } from "@/components/ui/button";

export default function DoctorsPage() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-4">Our Expert Doctors</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Highly qualified specialists dedicated to providing the best care.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doc) => (
            <div key={doc.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg transition-all group">
              <div className="h-72 overflow-hidden bg-slate-100">
                <img src={doc.image} alt={doc.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-slate-900">{doc.name}</h3>
                <p className="text-primary font-medium mb-2">{doc.specialty}</p>
                <p className="text-slate-500 text-sm mb-6">Experience: {doc.exp}</p>
                <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-full">
                  Book Appointment
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}