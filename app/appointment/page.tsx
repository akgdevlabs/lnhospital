"use client";

import { useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CalendarCheck, Stethoscope } from "lucide-react";

// 1. Ye component useSearchParams hook use karta hai
function AppointmentFormContent() {
  const searchParams = useSearchParams();
  const doctorName = searchParams.get("doctor"); // e.g. ?doctor=Dr. Pratik Khare

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Yahan aap backend API call kar sakte ho (Supabase, etc.)
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-accent/30">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-md">
          <CalendarCheck className="h-16 w-16 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Appointment Requested!</h2>
          <p className="text-slate-600">Our team will contact you shortly to confirm your appointment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-accent/30 py-16 flex items-center">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CalendarCheck className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">
              {doctorName ? `Book Appointment with ${doctorName}` : "Book an Appointment"}
            </h1>
            <p className="text-slate-600 mt-2">
              Fill the form below and our team will contact you to confirm.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Doctor-specific field (read-only agar doctorName present ho) */}
            {doctorName && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Doctor</label>
                <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-md border">
                  <Stethoscope className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-slate-800">{doctorName}</span>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Patient Name</label>
                <Input placeholder="Enter full name" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone Number</label>
                <Input type="tel" placeholder="Enter mobile number" required />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Department</label>
                <select className="w-full h-10 rounded-md border border-slate-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" required>
                  <option value="">Select Department</option>
                  <option>Cardiology</option>
                  <option>Neurology</option>
                  <option>Orthopedics</option>
                  <option>Pediatrics</option>
                  <option>General Medicine</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Preferred Date</label>
                <Input type="date" required />
              </div>
            </div>

            {/* General form ke liye "Reason" field */}
            {!doctorName && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Reason for Visit</label>
                <Textarea placeholder="Briefly describe your symptoms or reason..." required />
              </div>
            )}

            <Button type="submit" className="w-full h-12 bg-primary hover:bg-primary/90 text-white text-lg font-bold">
              Confirm Booking
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

// 2. Main page component jo is content ko Suspense ke andar wrap karta hai
export default function AppointmentPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-accent/30">
        <div className="text-center">
          <p className="text-lg font-semibold text-slate-600">Loading appointment form...</p>
        </div>
      </div>
    }>
      <AppointmentFormContent />
    </Suspense>
  );
}