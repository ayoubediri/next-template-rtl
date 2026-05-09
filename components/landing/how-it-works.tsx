import { Card, CardContent } from "@/components/ui/card";
import { Search, ShieldCheck, CreditCard, Truck } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Discover",
    description:
      "Browse millions of products from verified sellers around the world. Use smart filters to find exactly what you need.",
    icon: Search,
  },
  {
    step: "02",
    title: "Connect",
    description:
      "Chat directly with sellers, ask questions, and negotiate prices. Build relationships with trusted vendors.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Purchase",
    description:
      "Pay securely with our protected checkout. Your payment is held safely until you confirm delivery.",
    icon: CreditCard,
  },
  {
    step: "04",
    title: "Receive",
    description:
      "Track your order in real-time and receive it at your doorstep. Rate your experience to help the community.",
    icon: Truck,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-card px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            Getting started is easy. Join thousands of happy buyers and sellers
            today.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => (
            <Card
              key={item.step}
              className="relative border-0 bg-transparent shadow-none"
            >
              <CardContent className="p-0">
                <div className="mb-4 flex items-center gap-4">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <item.icon className="size-5" />
                  </div>
                  <span className="text-4xl font-bold text-muted-foreground/30">
                    {item.step}
                  </span>
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                {index < steps.length - 1 && (
                  <div className="absolute -right-4 top-6 hidden h-0.5 w-8 bg-border lg:block" />
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
