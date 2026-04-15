import { useState, useEffect, useCallback } from "react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreditCard, Smartphone, QrCode, CheckCircle, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type PaymentMethod = "upi" | "card" | "qr";

const Checkout = () => {
  const { items, totalAmount, clearCart } = useCart();
  const { toast } = useToast();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [step, setStep] = useState<"details" | "payment" | "processing" | "success">("details");
  const [timer, setTimer] = useState(300); // 5 min
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", address: "", city: "", state: "", pincode: "",
    upiId: "", cardNumber: "", cardExpiry: "", cardCvv: "", cardName: "",
  });

  const gst = totalAmount * 0.18;
  const grandTotal = totalAmount + gst;

  // Timer for payment
  useEffect(() => {
    if (step !== "payment") return;
    if (timer <= 0) {
      setStep("details");
      toast({ title: "Payment timed out", description: "Please try again.", variant: "destructive" });
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [step, timer, toast]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.pincode) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }
    setStep("payment");
    setTimer(300);
  };

  const handlePayment = useCallback(() => {
    setStep("processing");
    setTimeout(() => {
      setStep("success");
      clearCart();
    }, 2500);
  }, [clearCart]);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  if (items.length === 0 && step !== "success") {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-background">
        <p className="text-muted-foreground">Your cart is empty. Add items before checkout.</p>
        <Button asChild className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90">
          <a href="/shop">Shop Now</a>
        </Button>
      </div>
    );
  }

  if (step === "success") {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-background text-center px-4">
        <CheckCircle size={80} className="text-secondary animate-fade-in-up" />
        <h2 className="font-serif text-3xl font-bold text-foreground mt-6">Payment Successful!</h2>
        <p className="text-muted-foreground mt-3 max-w-md">
          Thank you for your order. A confirmation email will be sent to {formData.email}. Our team will contact you for shipping details.
        </p>
        <p className="font-serif text-xl font-bold text-primary mt-4">
          Order Total: ₹{grandTotal.toLocaleString("en-IN")}
        </p>
        <Button asChild className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90">
          <a href="/">Back to Home</a>
        </Button>
      </div>
    );
  }

  if (step === "processing") {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-background">
        <div className="w-16 h-16 border-4 border-secondary border-t-transparent rounded-full animate-spin" />
        <p className="text-foreground font-serif text-xl font-bold mt-6">Processing Payment...</p>
        <p className="text-muted-foreground mt-2">Please do not close this page.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="font-serif text-4xl font-bold text-foreground mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Form */}
          <div className="lg:col-span-2">
            {step === "details" && (
              <form onSubmit={handleDetailsSubmit} className="bg-card rounded-lg p-6 shadow-card space-y-5">
                <h2 className="font-serif text-xl font-bold text-card-foreground">Billing & Shipping Details</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><Label>Full Name *</Label><Input name="name" value={formData.name} onChange={handleChange} required /></div>
                  <div><Label>Email *</Label><Input name="email" type="email" value={formData.email} onChange={handleChange} required /></div>
                  <div><Label>Phone *</Label><Input name="phone" type="tel" value={formData.phone} onChange={handleChange} required /></div>
                  <div><Label>Pincode *</Label><Input name="pincode" value={formData.pincode} onChange={handleChange} required /></div>
                </div>
                <div><Label>Address *</Label><Input name="address" value={formData.address} onChange={handleChange} required /></div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><Label>City *</Label><Input name="city" value={formData.city} onChange={handleChange} required /></div>
                  <div><Label>State</Label><Input name="state" value={formData.state} onChange={handleChange} /></div>
                </div>
                <Button type="submit" className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold" size="lg">
                  Continue to Payment
                </Button>
              </form>
            )}

            {step === "payment" && (
              <div className="bg-card rounded-lg p-6 shadow-card space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-xl font-bold text-card-foreground">Payment</h2>
                  <div className="flex items-center gap-2 text-destructive font-medium text-sm">
                    <Clock size={16} />
                    <span>{formatTime(timer)}</span>
                  </div>
                </div>

                {/* Payment method tabs */}
                <div className="flex gap-2">
                  {[
                    { id: "upi" as const, icon: Smartphone, label: "UPI" },
                    { id: "card" as const, icon: CreditCard, label: "Card" },
                    { id: "qr" as const, icon: QrCode, label: "QR Code" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setPaymentMethod(m.id)}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                        paymentMethod === m.id
                          ? "border-secondary bg-secondary/10 text-secondary-foreground"
                          : "border-border text-muted-foreground hover:border-secondary/50"
                      }`}
                    >
                      <m.icon size={18} /> {m.label}
                    </button>
                  ))}
                </div>

                {/* UPI */}
                {paymentMethod === "upi" && (
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">Enter your UPI ID to complete the payment.</p>
                    <div><Label>UPI ID</Label><Input name="upiId" placeholder="yourname@paytm" value={formData.upiId} onChange={handleChange} /></div>
                    <Button onClick={handlePayment} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold" size="lg" disabled={!formData.upiId}>
                      Pay ₹{grandTotal.toLocaleString("en-IN")} via UPI
                    </Button>
                  </div>
                )}

                {/* Card */}
                {paymentMethod === "card" && (
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">Credit or Debit card payment.</p>
                    <div><Label>Card Holder Name</Label><Input name="cardName" value={formData.cardName} onChange={handleChange} /></div>
                    <div><Label>Card Number</Label><Input name="cardNumber" placeholder="1234 5678 9012 3456" value={formData.cardNumber} onChange={handleChange} maxLength={19} /></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><Label>Expiry</Label><Input name="cardExpiry" placeholder="MM/YY" value={formData.cardExpiry} onChange={handleChange} maxLength={5} /></div>
                      <div><Label>CVV</Label><Input name="cardCvv" type="password" placeholder="***" value={formData.cardCvv} onChange={handleChange} maxLength={4} /></div>
                    </div>
                    <Button onClick={handlePayment} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold" size="lg" disabled={!formData.cardNumber || !formData.cardExpiry || !formData.cardCvv}>
                      Pay ₹{grandTotal.toLocaleString("en-IN")} via Card
                    </Button>
                  </div>
                )}

                {/* QR Code */}
                {paymentMethod === "qr" && (
                  <div className="space-y-4 text-center">
                    <p className="text-sm text-muted-foreground">Scan this QR code with any UPI app to pay.</p>
                    <div className="inline-flex items-center justify-center w-48 h-48 bg-foreground/5 rounded-xl border-2 border-dashed border-border mx-auto">
                      <div className="text-center">
                        <QrCode size={80} className="text-primary mx-auto" />
                        <p className="text-xs text-muted-foreground mt-2">QR Code</p>
                      </div>
                    </div>
                    <p className="font-serif text-2xl font-bold text-foreground">₹{grandTotal.toLocaleString("en-IN")}</p>
                    <p className="text-xs text-muted-foreground">Scan and pay within {formatTime(timer)}</p>
                    <Button onClick={handlePayment} className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold" size="lg">
                      I've Completed the Payment
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Summary */}
          <div>
            <div className="bg-card rounded-lg p-6 shadow-card sticky top-20">
              <h3 className="font-serif text-lg font-bold text-card-foreground mb-4">Order Summary</h3>
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.product.name} × {item.quantity} kg</span>
                    <span className="text-card-foreground font-medium">₹{(item.product.pricePerKg * item.quantity).toLocaleString("en-IN")}</span>
                  </div>
                ))}
              </div>
              <hr className="my-4 border-border" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>₹{totalAmount.toLocaleString("en-IN")}</span></div>
                <div className="flex justify-between text-muted-foreground"><span>GST (18%)</span><span>₹{gst.toLocaleString("en-IN")}</span></div>
              </div>
              <hr className="my-4 border-border" />
              <div className="flex justify-between font-serif text-xl font-bold text-card-foreground">
                <span>Total</span>
                <span>₹{grandTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
