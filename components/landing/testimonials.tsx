import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    quote:
      "Nexus completely transformed my small business. I went from selling locally to shipping products worldwide in just a few months.",
    author: "Sarah Chen",
    role: "Vintage Clothing Seller",
    avatar: "SC",
  },
  {
    quote:
      "The seller tools are incredible. The analytics helped me understand my customers better and double my sales.",
    author: "Marcus Johnson",
    role: "Electronics Vendor",
    avatar: "MJ",
  },
  {
    quote:
      "As a buyer, I love the secure payment system. I always feel confident that my purchases are protected.",
    author: "Emma Rodriguez",
    role: "Collector & Buyer",
    avatar: "ER",
  },
];

export function Testimonials() {
  return (
    <section className="bg-card px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Loved by thousands
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            See what our community has to say about their experience on Nexus
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.author}
              className="border-border/50 bg-background"
            >
              <CardContent className="p-6">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="size-4 fill-accent text-accent"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="mb-6 text-foreground">
                  &quot;{testimonial.quote}&quot;
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
