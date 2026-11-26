import Link from "next/link";
import { departments } from "@/lib/data";
import { Stethoscope, ChevronRight } from "lucide-react";

export default function DepartmentsPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-4">Our Departments</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Comprehensive medical care across a wide range of specialties.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <div key={dept.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Stethoscope className="h-7 w-7 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">{dept.name}</h2>
              <p className="text-slate-600 mb-6">{dept.desc}</p>
              <Link href={`/departments/${dept.id}`} className="inline-flex items-center text-primary font-semibold hover:underline">
                View Department <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}