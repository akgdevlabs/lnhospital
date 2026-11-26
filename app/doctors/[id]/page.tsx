import { doctors } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CalendarCheck, Clock, Award, BookOpen } from "lucide-react";

export default async function DoctorDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const docId = parseInt(resolvedParams.id);
  
  const doctor = doctors.find((d) => d.id === docId);

  if (!doctor) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="grid md:grid-cols-5">
            
            {/* Left - Image */}
            <div className="md:col-span-2 bg-slate-100">
              <img 
                src={doctor.image} 
                alt={doctor.name} 
                className="w-full h-full object-cover min-h-[400px]"
              />
            </div>

            {/* Right - Details */}
            <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary font-semibold rounded-full text-sm mb-4 w-max">
                {doctor.specialty}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{doctor.name}</h1>
              <p className="text-slate-500 mb-6 flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" /> {doctor.exp} of Experience
              </p>

              <p className="text-slate-600 mb-8 leading-relaxed">
                {doctor.name} is a highly skilled specialist dedicated to providing exceptional medical care. With a patient-first approach, they ensure the best possible outcomes for every individual.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-slate-500">Availability</p>
                    <p className="text-sm font-semibold text-slate-800">Mon - Sat, 10AM - 4PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-slate-500">Qualifications</p>
                    <p className="text-sm font-semibold text-slate-800">MBBS, MD (Specialist)</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                {/* Yahan doctor ka naam query param mein pass ho raha hai */}
                <Link href={`/appointment?doctor=${encodeURIComponent(doctor.name)}`} className="flex-1">
                  <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold text-lg rounded-xl">
                    <CalendarCheck className="mr-2 h-5 w-5" /> Book Appointment
                  </Button>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}