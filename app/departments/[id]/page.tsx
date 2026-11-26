import { departments, doctors } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight, Stethoscope } from "lucide-react";

export default async function DepartmentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // Next.js 15 mein params ko await karna hota hai
  const resolvedParams = await params;
  const deptId = parseInt(resolvedParams.id);
  
  const dept = departments.find((d) => d.id === deptId);

  // Agar galat ID daali toh 404 page dikhao
  if (!dept) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-primary py-16 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{dept.name}</h1>
          <p className="text-green-100 max-w-2xl mx-auto text-lg">{dept.desc}</p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16 grid md:grid-cols-3 gap-8">
        {/* Left Side - Details */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">About the Department</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              The {dept.name} department at LN Hospital is equipped with state-of-the-art technology and staffed by highly experienced medical professionals. We are dedicated to providing accurate diagnosis, advanced treatment, and compassionate care to all our patients.
            </p>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Treatments & Facilities:</h3>
            <ul className="space-y-3">
              {["Advanced Diagnostic Tests", "Minimally Invasive Procedures", "24/7 Emergency Support", "Dedicated Post-Care & Follow-up"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="h-5 w-5 text-primary" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Side - Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-4 border-b pb-2">Meet Our Specialists</h3>
            <div className="space-y-4">
              {doctors.slice(0, 3).map((doc) => (
                <Link href={`/doctors/${doc.id}`} key={doc.id} className="flex items-center gap-3 group">
                  <img src={doc.image} alt={doc.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-slate-800 group-hover:text-primary transition-colors">{doc.name}</p>
                    <p className="text-xs text-slate-500">{doc.specialty}</p>
                  </div>
                </Link>
              ))}
            </div>
            <Link href="/doctors">
              <Button variant="outline" className="w-full mt-6 text-primary border-primary hover:bg-primary hover:text-white">
                View All Doctors
              </Button>
            </Link>
          </div>

          <div className="bg-primary text-white p-6 rounded-3xl shadow-sm">
            <h3 className="text-xl font-bold mb-2">Need Help?</h3>
            <p className="text-green-100 text-sm mb-4">Book an appointment with our {dept.name} expert today.</p>
            <Link href="/appointment">
              <Button className="w-full bg-white text-primary hover:bg-slate-100 font-bold">
                Book Appointment
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}