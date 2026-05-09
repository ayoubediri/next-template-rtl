import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Globe, Zap, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "Grow Your Business",
    description:
      "Reach millions of potential customers worldwide and scale your business effortlessly.",
    icon: TrendingUp,
  },
  {
    title: "Global Reach",
    description:
      "Sell to customers in 190+ countries with automatic currency conversion and translation.",
    icon: Globe,
  },
  {
    title: "Fast Payouts",
    description:
      "Get paid quickly with our streamlined payment system. Weekly payouts to your bank account.",
    icon: Zap,
  },
  {
    title: "Powerful Analytics",
    description:
      "Track your sales, understand your customers, and optimize your store with detailed insights.",
    icon: BarChart3,
  },
];

export function ForSellers() {
  return (
    <section id="sellers" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Built for sellers
              <br />
              <span className="text-muted-foreground">who want to grow.</span>
            </h2>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              Join over 50,000 sellers who have grown their business on Nexus.
              Our platform provides everything you need to succeed in the modern
              marketplace.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button size="lg">Open Your Store</Button>
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8">
              <div>
                <p className="text-3xl font-bold text-foreground">50K+</p>
                <p className="text-sm text-muted-foreground">Active Sellers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">$2.5M+</p>
                <p className="text-sm text-muted-foreground">Monthly Sales</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">190+</p>
                <p className="text-sm text-muted-foreground">Countries</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="border-border/50 bg-card"
              >
                <CardContent className="p-6">
                  <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-muted">
                    <feature.icon className="size-5 text-foreground" />
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
