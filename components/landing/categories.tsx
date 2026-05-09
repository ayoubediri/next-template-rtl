import { Card, CardContent } from "@/components/ui/card";
import { ShoppingBag, Shirt, Home, Laptop, Sparkles, Gamepad2 } from "lucide-react";

const categories = [
  {
    name: "Electronics",
    description: "Gadgets, devices & tech",
    icon: Laptop,
    count: "12.5k+ items",
  },
  {
    name: "Fashion",
    description: "Clothing & accessories",
    icon: Shirt,
    count: "28.3k+ items",
  },
  {
    name: "Home & Living",
    description: "Furniture & decor",
    icon: Home,
    count: "9.8k+ items",
  },
  {
    name: "Collectibles",
    description: "Rare & unique finds",
    icon: Sparkles,
    count: "5.2k+ items",
  },
  {
    name: "Gaming",
    description: "Games & consoles",
    icon: Gamepad2,
    count: "7.1k+ items",
  },
  {
    name: "Vintage",
    description: "Retro & antique items",
    icon: ShoppingBag,
    count: "4.6k+ items",
  },
];

export function Categories() {
  return (
    <section id="categories" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Explore Categories
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            Discover millions of products across dozens of categories
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Card
              key={category.name}
              className="group cursor-pointer border-border/50 bg-card transition-all hover:border-border hover:shadow-lg"
            >
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <category.icon className="size-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {category.description}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {category.count}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
