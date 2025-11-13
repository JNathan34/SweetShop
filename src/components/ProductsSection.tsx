import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ProductCard, Product } from "./ProductCard";
import { motion } from "motion/react";

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Premium Dark Chocolate",
    description: "Rich, smooth dark chocolate with 70% cocoa",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYW5keXxlbnwxfHx8fDE3NjExODkyMDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Chocolates",
  },
  {
    id: 2,
    name: "Rainbow Gummy Bears",
    description: "Soft, chewy gummies bursting with fruity flavors",
    price: 5.49,
    image: "https://images.unsplash.com/photo-1606939733655-fb169c7d11db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndW1teSUyMGJlYXJzJTIwY29sb3JmdWx8ZW58MXx8fHwxNzYxMjE1Mzc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Gummies",
  },
  {
    id: 3,
    name: "Colorful Lollipops",
    description: "Handcrafted swirl lollipops in assorted flavors",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1687499466474-df90c4d7a54a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2xsaXBvcCUyMGNhbmR5fGVufDF8fHx8MTc2MTE2MzkwNXww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Candies",
  },
  {
    id: 4,
    name: "Deluxe Cupcakes",
    description: "Moist vanilla cupcakes with buttercream frosting",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1690584177253-58e128f05ceb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXBjYWtlcyUyMGRlc3NlcnR8ZW58MXx8fHwxNzYxMjE1Mzc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Desserts",
  },
  {
    id: 5,
    name: "Caramel Popcorn",
    description: "Crunchy popcorn coated with sweet caramel",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1682970468783-0cc45cfdd1b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3Bjb3JuJTIwc25hY2t8ZW58MXx8fHwxNzYxMDk1NDk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Snacks",
  },
  {
    id: 6,
    name: "Chocolate Chip Cookies",
    description: "Classic cookies loaded with chocolate chips",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1606406305144-0e2d8f91e61a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raWVzJTIwY2hvY29sYXRlJTIwY2hpcHxlbnwxfHx8fDE3NjExMjc2OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Desserts",
  },
  {
    id: 7,
    name: "Fudge Brownies",
    description: "Dense, chocolatey brownies with a fudgy center",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1628655386653-acd9ac2c4e98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm93bmllJTIwZGVzc2VydHxlbnwxfHx8fDE3NjExMjgwMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Desserts",
  },
  {
    id: 8,
    name: "Caramel Delights",
    description: "Soft caramel candies wrapped in gold foil",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1575906234795-d2e7bc4f2fc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJhbWVsJTIwc3dlZXRzfGVufDF8fHx8MTc2MTIxNTM3N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Candies",
  },
  {
    id: 9,
    name: "Jelly Beans Mix",
    description: "Assorted jelly beans in 20 different flavors",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1581798269145-7512508289b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZWxseSUyMGJlYW5zfGVufDF8fHx8MTc2MTIxNTM3OHww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Candies",
  },
  {
    id: 10,
    name: "Milk Chocolate Bar",
    description: "Creamy milk chocolate bar, perfect for sharing",
    price: 6.49,
    image: "https://images.unsplash.com/photo-1597781379202-efa830a6c5c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxrJTIwY2hvY29sYXRlJTIwYmFyfGVufDF8fHx8MTc2MTIxNTM3OHww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Chocolates",
  },
  {
    id: 11,
    name: "Sour Worms",
    description: "Tangy, sour gummy worms for thrill-seekers",
    price: 5.49,
    image: "https://images.unsplash.com/photo-1499195333224-3ce974eecb47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb3VyJTIwY2FuZHl8ZW58MXx8fHwxNzYxMjE1Mzc4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Gummies",
  },
  {
    id: 12,
    name: "French Macarons",
    description: "Delicate almond cookies with creamy filling",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1684039629979-38d508162166?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNhcm9uJTIwcGFzdHJ5fGVufDF8fHx8MTc2MTIxNTM3OHww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Desserts",
  },
  {
    id: 13,
    name: "Candy Canes",
    description: "Classic peppermint candy canes, perfect for any season",
    price: 3.49,
    image: "https://images.unsplash.com/photo-1637286284068-f65d9e9d239b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW5keSUyMGNhbmV8ZW58MXx8fHwxNzYxMjE1OTU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Candies",
  },
  {
    id: 14,
    name: "Fluffy Marshmallows",
    description: "Soft, pillowy marshmallows perfect for s'mores",
    price: 4.29,
    image: "https://images.unsplash.com/photo-1613549421877-6db464752da5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJzaG1hbGxvd3xlbnwxfHx8fDE3NjEyMTU5NTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Candies",
  },
  {
    id: 15,
    name: "English Toffee",
    description: "Buttery toffee with crunchy almond bits",
    price: 7.49,
    image: "https://images.unsplash.com/photo-1633964913707-0bed7de47021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b2ZmZWUlMjBjYW5keXxlbnwxfHx8fDE3NjEyMTU5NTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Candies",
  },
  {
    id: 16,
    name: "Peanut Butter Cups",
    description: "Chocolate cups filled with creamy peanut butter",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1597781349108-ad99823f9fb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFudXQlMjBidXR0ZXIlMjBjdXBzfGVufDF8fHx8MTc2MTIxNTk1NXww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Chocolates",
  },
  {
    id: 17,
    name: "Licorice Twists",
    description: "Classic black licorice in twisted ropes",
    price: 4.79,
    image: "https://images.unsplash.com/photo-1601923915513-f751fc6425ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaWNvcmljZSUyMGNhbmR5fGVufDF8fHx8MTc2MTIxNTk1Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Candies",
  },
  {
    id: 18,
    name: "Cotton Candy",
    description: "Fluffy, melt-in-your-mouth spun sugar clouds",
    price: 5.29,
    image: "https://images.unsplash.com/photo-1693122070191-277d7274cf46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjBjYW5keXxlbnwxfHx8fDE3NjEyMTU5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Candies",
  },
  {
    id: 19,
    name: "Glazed Donuts",
    description: "Fresh donuts with sweet vanilla glaze",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1714887087959-3b84ae9f2d66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb251dCUyMGRlc3NlcnR8ZW58MXx8fHwxNzYxMjE1OTYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Desserts",
  },
  {
    id: 20,
    name: "Ice Cream Cones",
    description: "Premium ice cream in crispy waffle cones",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1559703248-dcaaec9fab78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcmVhbSUyMGNvbmV8ZW58MXx8fHwxNzYxMTY4ODY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Desserts",
  },
  {
    id: 21,
    name: "New York Cheesecake",
    description: "Rich and creamy classic cheesecake",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1609577737938-fb2139fa4c78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVlc2VjYWtlJTIwZGVzc2VydHxlbnwxfHx8fDE3NjEyMDE2MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Desserts",
  },
  {
    id: 22,
    name: "Chocolate Truffles",
    description: "Handmade truffles with ganache centers",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1582493255270-b3844e2a63c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cnVmZmxlJTIwY2hvY29sYXRlfGVufDF8fHx8MTc2MTIxNTk1OXww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Chocolates",
  },
  {
    id: 23,
    name: "Salted Pretzels",
    description: "Crunchy pretzels with sea salt",
    price: 5.49,
    image: "https://images.unsplash.com/photo-1607103058032-1cdebc101eb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmV0emVsJTIwc25hY2t8ZW58MXx8fHwxNzYxMTQxMjA1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Snacks",
  },
  {
    id: 24,
    name: "Chocolate Fudge",
    description: "Creamy chocolate fudge cut into perfect squares",
    price: 8.49,
    image: "https://images.unsplash.com/photo-1559817991-b58139114938?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdWRnZSUyMGNhbmR5fGVufDF8fHx8MTc2MTIxNTk1OXww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Chocolates",
  },
  {
    id: 25,
    name: "Rock Candy Sticks",
    description: "Crystallized sugar on a stick in fun colors",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1629984627353-a8580d9a1a92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrJTIwY2FuZHl8ZW58MXx8fHwxNzYxMjE1OTYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Candies",
  },
  {
    id: 26,
    name: "Wafer Cookies",
    description: "Light and crispy wafer cookies with cream filling",
    price: 6.29,
    image: "https://images.unsplash.com/photo-1627388483909-3c712c62d834?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YWZlciUyMGNvb2tpZXxlbnwxfHx8fDE3NjEyMTU5NjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Snacks",
  },
  {
    id: 27,
    name: "Peppermint Patties",
    description: "Cool peppermint covered in dark chocolate",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1640310820557-248ea182a387?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXBwZXJtaW50JTIwY2FuZHl8ZW58MXx8fHwxNzYxMjE1OTYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Candies",
  },
  {
    id: 28,
    name: "Cinnamon Rolls",
    description: "Warm, gooey cinnamon rolls with cream cheese frosting",
    price: 10.99,
    image: "https://images.unsplash.com/photo-1645995575875-ea6511c9d127?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5uYW1vbiUyMHJvbGx8ZW58MXx8fHwxNzYxMjE1OTYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Desserts",
  },
  {
    id: 29,
    name: "Tiramisu",
    description: "Italian coffee-soaked dessert with mascarpone",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1714385905983-6f8e06fffae1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMGRlc3NlcnR8ZW58MXx8fHwxNzYxMTkwMDE3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Desserts",
  },
  {
    id: 30,
    name: "Blueberry Muffins",
    description: "Fresh-baked muffins bursting with blueberries",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdWZmaW4lMjBibHVlYmVycnl8ZW58MXx8fHwxNzYxMTI3MzYxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Desserts",
  },
  {
    id: 31,
    name: "Churros",
    description: "Crispy fried dough coated in cinnamon sugar",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1578554813309-8196f50f6811?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVycm9zJTIwZGVzc2VydHxlbnwxfHx8fDE3NjExODMxMTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Desserts",
  },
  {
    id: 32,
    name: "Caramel Apples",
    description: "Crisp apples dipped in smooth caramel",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1661179737616-95a38a48d9b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJhbWVsJTIwYXBwbGV8ZW58MXx8fHwxNzYxMjE1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Candies",
  },
];

const CATEGORIES = ["All", "Chocolates", "Gummies", "Candies", "Desserts", "Snacks"];

interface ProductsSectionProps {
  onAddToCart: (product: Product) => void;
}

export function ProductsSection({ onAddToCart }: ProductsSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-chewy mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Our Sweet Collection
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse our delicious selection of treats, from classic chocolates to
            gourmet desserts
          </p>
        </motion.div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search for treats..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-input-background"
            />
          </div>

          <div className="flex items-center justify-center gap-2 flex-wrap">
            <Filter className="w-5 h-5 text-muted-foreground" />
            {CATEGORIES.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className={`cursor-pointer transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground">
              No products found. Try adjusting your search or filter.
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProductCard product={product} onAddToCart={onAddToCart} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
