"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PhoneCall, CalendarCheck, HeartPulse, Stethoscope, ShieldCheck, ChevronRight, Activity, Users, Award, Bed } from "lucide-react";
import { departments, doctors } from "@/lib/data";

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-accent py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm">
                <HeartPulse className="w-4 h-4" /> Modern healthcare with compassion.
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
                Advance Care. <br/><span className="text-primary">Trusted Hands.</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-lg">
                Experience world-class medical excellence combined with a patient-first approach. We bring precision technology and compassionate care together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/appointment">
                  <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white rounded-full px-8">
                    <CalendarCheck className="mr-2 h-5 w-5" /> Book Appointment
                  </Button>
                </Link>
                <Link href="tel:+918305960517">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-8 border-primary text-primary hover:bg-accent">
                    <PhoneCall className="mr-2 h-5 w-5" /> Emergency Call
                  </Button>
                </Link>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=2000&auto=format&fit=crop" alt="Hospital Doctors" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
             <motion.div {...fadeInUp} className="space-y-6">
               <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Welcome to Lakshmi Narayan Hospital</h2>
               <p className="text-slate-600 text-lg">
                 Lakshmi Narayan Hospital has been a pioneer in the field of health care. We combine top doctors and surgeons with the finest medical skills.
               </p>
               <p className="text-slate-600 text-lg">
                 Our mission is to provide affordable, accessible, and quality healthcare to all sections of society.
               </p>
               <Link href="/about">
                  <Button variant="link" className="text-primary p-0 text-lg font-semibold">
                    Read More About Us <ChevronRight className="h-5 w-5 ml-1" />
                  </Button>
               </Link>
             </motion.div>
             <div className="grid grid-cols-2 gap-6">
                <div className="bg-accent p-6 rounded-2xl text-center">
                  <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h3 className="text-3xl font-bold text-slate-900">10k+</h3>
                  <p className="text-sm text-slate-600">Happy Patients</p>
                </div>
                <div className="bg-accent p-6 rounded-2xl text-center">
                  <Bed className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h3 className="text-3xl font-bold text-slate-900">50+</h3>
                  <p className="text-sm text-slate-600">Beds</p>
                </div>
                <div className="bg-accent p-6 rounded-2xl text-center">
                  <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h3 className="text-3xl font-bold text-slate-900">6+</h3>
                  <p className="text-sm text-slate-600">Years Experience</p>
                </div>
                <div className="bg-accent p-6 rounded-2xl text-center">
                  <Stethoscope className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h3 className="text-3xl font-bold text-slate-900">10+</h3>
                  <p className="text-sm text-slate-600">Doctors</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* DEPARTMENTS SECTION */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Departments</h2>
            <p className="text-slate-600">Comprehensive healthcare & Advance procedures under one roof.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.slice(0, 6).map((dept, idx) => (
              <motion.div key={dept.id} {...fadeInUp} transition={{ delay: idx * 0.1 }} className="group p-6 rounded-2xl bg-white border border-slate-100 hover:border-primary/30 shadow-sm hover:shadow-md transition-all">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <Stethoscope className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{dept.name}</h3>
                <p className="text-slate-600 text-sm mb-4">{dept.desc}</p>
                <Link href={`/departments/${dept.id}`} className="text-primary text-sm font-semibold flex items-center">
                  Read More <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
             <Link href="/departments"><Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">View All Departments</Button></Link>
          </div>
        </div>
      </section>

      {/* DOCTORS SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Medical Experts</h2>
            <p className="text-slate-600">Meet our team of dedicated specialists.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.slice(0, 4).map((doc, idx) => (
              <motion.div key={doc.id} {...fadeInUp} transition={{ delay: idx * 0.1 }} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
                <div className="h-64 overflow-hidden bg-slate-100">
                  <img src={doc.image} alt={doc.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-lg font-bold text-slate-900">{doc.name}</h3>
                  <p className="text-primary font-medium text-sm mb-1">{doc.specialty}</p>
                  <p className="text-slate-500 text-xs mb-4">Experience: {doc.exp}</p>
                  <Link href={`/doctors/${doc.id}`}>
                    <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white rounded-full">
                      View Profile
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <motion.h2 {...fadeInUp} className="text-3xl md:text-4xl font-bold text-white mb-6">
            Medical Emergency?
          </motion.h2>
          <p className="text-green-50 mb-8 text-lg">Our trauma team is ready 24/7 with Advance life support.</p>
          <Link href="tel:+918305960517">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 rounded-full px-8 font-bold text-lg">
              <PhoneCall className="mr-2 h-5 w-5" /> Emergency Line: +91 83059 60517
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}