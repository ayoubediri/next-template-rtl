import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Ready to get started?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
          Join millions of buyers and sellers on Nexus. Create your free account
          today and start exploring.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="w-full gap-2 sm:w-auto">
            Create Free Account
            <ArrowRight className="size-4" />
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto">
            Contact Sales
          </Button>
        </div>
      </div>
    </section>
  );
}
