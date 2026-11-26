import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-primary mb-4">Get in Touch</h1>
          <p className="text-slate-600 max-w-xl mx-auto">We are here to help you. Reach out to us for any queries or emergencies.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="p-8 md:p-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="First Name" />
                <Input placeholder="Last Name" />
              </div>
              <Input type="email" placeholder="Email Address" />
              <Input type="tel" placeholder="Phone Number" />
              <Textarea placeholder="Your Message" className="h-32" />
              <Button className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-lg">Send Message</Button>
            </form>
          </div>

          <div className="bg-primary text-white p-8 md:p-12 flex flex-col justify-center space-y-8">
            <div className="flex items-start gap-4">
              <MapPin className="h-8 w-8 text-green-200 shrink-0" />
              <div>
                <h3 className="font-bold text-xl mb-1">Our Location</h3>
                <p className="text-green-50">Khare Complex, Sangam Gali Gudri Chowk, Ambikapur - 497001</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="h-8 w-8 text-green-200 shrink-0" />
              <div>
                <h3 className="font-bold text-xl mb-1">Phone Number</h3>
                <p className="text-green-50">+91 83059 60517</p>
                <p className="text-green-50">+91 82510 71106</p>
                <p className="text-green-50">07774-356715</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="h-8 w-8 text-green-200 shrink-0" />
              <div>
                <h3 className="font-bold text-xl mb-1">Email Address</h3>
                <p className="text-green-50">care@lnhospital.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}