import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message sent!", description: "We'll get back to you within 24 hours." });
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="font-serif text-4xl font-bold text-foreground text-center">Contact Us</h1>
        <p className="text-muted-foreground text-center mt-3 max-w-xl mx-auto">
          Have questions about our teas, bulk orders, or export inquiries? Reach out to us!
        </p>

        <div className="grid md:grid-cols-2 gap-10 mt-12">
          <div className="space-y-6">
            <div className="bg-card rounded-lg p-6 shadow-card space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="text-secondary shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-card-foreground">Address</h3>
                  <p className="text-sm text-muted-foreground">59/1/1 Satchasi Para Road, Matri Sakti School, Para Road, Satchasipara, Kolkata-700002, West Bengal</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-secondary shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-card-foreground">Phone</h3>
                  <p className="text-sm text-muted-foreground">+91-XXXXX-XXXXX</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="text-secondary shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-card-foreground">Email</h3>
                  <p className="text-sm text-muted-foreground">info@seasonking.in</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="text-secondary shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-card-foreground">Business Hours</h3>
                  <p className="text-sm text-muted-foreground">Mon–Sat: 9:00 AM – 6:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-card rounded-lg p-6 shadow-card space-y-4">
            <h2 className="font-serif text-xl font-bold text-card-foreground">Send us a Message</h2>
            <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
            <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
            <div><Label>Subject</Label><Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required /></div>
            <div><Label>Message</Label><Textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required /></div>
            <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold" size="lg">Send Message</Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
