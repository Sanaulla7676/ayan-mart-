"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

type ProductCategory = {
  name: string;
  image: string;
  imageAlt: string;
  products: string[];
};

type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
  imageFit: string;
};

type CartLine = { product: Product; quantity: number };

const categories: ProductCategory[] = [
  { name: "Cookware & Cookers", image: "/images/ayanmart-categories/cookware.jpg", imageAlt: "Cookware and pots arranged in a kitchen", products: ["Pumpkin Teapot", "Bamboo Teapot", "Soup Pan", "Serving Pan", "Biryani Pot", "Cookers (1L–7L)"] },
  { name: "Tumblers & Dispensers", image: "/images/ayanmart-categories/drinkware.jpg", imageAlt: "Glass pitcher and drinking glass", products: ["Tumblers", "Korean Tumblers", "Juice Dispenser", "Juice Jug Set", "3-in-1 Juice Dispenser", "Tea Dispenser"] },
  { name: "Tableware & Containers", image: "/images/ayanmart-categories/tableware.jpg", imageAlt: "Ceramic plates and bowls", products: ["7-Piece Bowl Set", "Glass Items", "Ceramic Items", "Tea, Sugar & Coffee Containers", "Dry-Fruit Containers"] },
  { name: "Kitchen Appliances", image: "/images/ayanmart-categories/kitchen-appliances.jpg", imageAlt: "Modern kitchen with appliances", products: ["Stove", "Induction Stove", "Oven", "Mixer", "Kitchen Appliances", "Kitchen Items"] },
  { name: "Home Appliances & Cleaning", image: "/images/ayanmart-categories/home-utility.jpg", imageAlt: "Home appliances and household essentials", products: ["Aquaguard", "Fans", "Vacuum Cleaner", "Massager"] },
  { name: "Electronics & Mobile", image: "/images/ayanmart-categories/electronics.jpg", imageAlt: "Consumer electronics and accessories", products: ["Electronic Items", "Headphones", "Speakers", "Speaker Boxes", "Mobile Accessories"] },
  { name: "Beauty & Personal Care", image: "/images/ayanmart-categories/beauty.jpg", imageAlt: "Skincare and personal care products", products: ["Hair & Skincare Products", "Makeup Products", "Cosmetics", "Shaving Machine", "Electric Shaving Machine"] },
  { name: "Home, Furniture, Décor & Bedding", image: "/images/ayanmart-categories/home-furniture.jpg", imageAlt: "Comfortable modern bedroom", products: ["Home Décor", "Chair", "Kitchen Stools", "Study Table", "Mattress", "Bed Covers", "Bed Sheets", "Bathtub"] },
  { name: "Storage & Utility", image: "/images/ayanmart-categories/kitchen-storage.jpg", imageAlt: "Kitchen storage jars and containers", products: ["Racks", "Shoe Rack", "Files", "Chinese Items"] },
  { name: "Bags & Travel", image: "/images/ayanmart-categories/bags-travel.jpg", imageAlt: "Travel bags and luggage", products: ["Trolley Bags", "Leather Bags", "Women's Bags", "Purses", "Kids' Bags"] },
  { name: "Footwear", image: "/images/ayanmart-categories/footwear.jpg", imageAlt: "Shoes and sandals displayed in a store", products: ["Men's Shoes", "Men's Sandals", "Women's Sandals", "Ladies' Footwear", "Kids' Slippers", "Shoes"] },
  { name: "Watches & Accessories", image: "/images/ayanmart-categories/fashion-accessories.jpg", imageAlt: "Watches and fashion accessories", products: ["Watches", "Sunglasses", "Goggles", "Helmet"] },
  { name: "Kids & Baby", image: "/images/ayanmart-categories/kids-toys.jpg", imageAlt: "Toys and children's room accessories", products: ["Kids' Toys", "Walker", "Baby Cot", "Feeding Table"] },
];

const productImageByName: Record<string, string> = {
  "Pumpkin Teapot": "/images/ayanmart-products/tea-set.jpg",
  "Bamboo Teapot": "/images/ayanmart-products/tea-set.jpg",
  "Soup Pan": "/images/ayanmart-products/pressure-cooker.jpg",
  "Serving Pan": "/images/ayanmart-products/pressure-cooker.jpg",
  "Biryani Pot": "/images/ayanmart-products/pressure-cooker.jpg",
  "Cookers (1L–7L)": "/images/ayanmart-products/pressure-cooker.jpg",
  "Tumblers": "/images/ayanmart-categories/drinkware.jpg",
  "Korean Tumblers": "/images/ayanmart-categories/drinkware.jpg",
  "Juice Dispenser": "/images/ayanmart-products/juice-dispenser.png",
  "Juice Jug Set": "/images/ayanmart-products/juice-dispenser.png",
  "3-in-1 Juice Dispenser": "/images/ayanmart-products/juice-dispenser.png",
  "Tea Dispenser": "/images/ayanmart-products/tea-set.jpg",
  "7-Piece Bowl Set": "/images/ayanmart-categories/tableware.jpg",
  "Glass Items": "/images/ayanmart-products/tea-set.jpg",
  "Ceramic Items": "/images/ayanmart-categories/tableware.jpg",
  "Tea, Sugar & Coffee Containers": "/images/ayanmart-categories/kitchen-storage.jpg",
  "Dry-Fruit Containers": "/images/ayanmart-categories/kitchen-storage.jpg",
  "Stove": "/images/ayanmart-categories/kitchen-appliances.jpg",
  "Induction Stove": "/images/ayanmart-categories/kitchen-appliances.jpg",
  "Oven": "/images/ayanmart-categories/kitchen-appliances.jpg",
  "Mixer": "/images/ayanmart-products/mixer-grinder.jpeg",
  "Kitchen Appliances": "/images/ayanmart-categories/kitchen-appliances.jpg",
  "Kitchen Items": "/images/ayanmart-categories/kitchen-appliances.jpg",
  "Aquaguard": "/images/ayanmart-categories/home-utility.jpg",
  "Fans": "/images/ayanmart-products/fan.jpg",
  "Vacuum Cleaner": "/images/ayanmart-categories/home-utility.jpg",
  "Massager": "/images/ayanmart-categories/home-utility.jpg",
  "Electronic Items": "/images/ayanmart-categories/electronics.jpg",
  "Headphones": "/images/ayanmart-products/audio-kit.jpg",
  "Speakers": "/images/ayanmart-products/speaker.jpg",
  "Speaker Boxes": "/images/ayanmart-products/speaker.jpg",
  "Mobile Accessories": "/images/ayanmart-categories/electronics.jpg",
  "Hair & Skincare Products": "/images/ayanmart-products/cosmetics.jpg",
  "Makeup Products": "/images/ayanmart-products/cosmetics.jpg",
  "Cosmetics": "/images/ayanmart-products/cosmetics.jpg",
  "Shaving Machine": "/images/ayanmart-categories/electronics.jpg",
  "Electric Shaving Machine": "/images/ayanmart-categories/electronics.jpg",
  "Trolley Bags": "/images/ayanmart-products/trolley-bag.jpg",
  "Men's Shoes": "/images/ayanmart-products/sandals.jpg",
  "Men's Sandals": "/images/ayanmart-products/sandals.jpg",
  "Women's Sandals": "/images/ayanmart-products/sandals.jpg",
  "Ladies' Footwear": "/images/ayanmart-products/sandals.jpg",
  "Kids' Slippers": "/images/ayanmart-categories/footwear.jpg",
  "Shoes": "/images/ayanmart-categories/footwear.jpg",
  "Baby Cot": "/images/ayanmart-products/baby-cot.png",
};

const whatsappNumber = "917760576805";
const popularCategoryNames = [
  "Cookware & Cookers",
  "Tumblers & Dispensers",
  "Tableware & Containers",
  "Kitchen Appliances",
  "Home Appliances & Cleaning",
];

const products: Product[] = categories.flatMap((category) =>
  category.products.map((name) => ({
    id: category.name + "-" + name,
    name,
    category: category.name,
    image: productImageByName[name] ?? category.image,
    imageFit: productImageByName[name] ? "contain" : "cover",
  }))
);

function buildCheckoutUrl(cart: CartLine[]) {
  const lines = cart.map((line) => "- " + line.product.name + " (" + line.product.category + ") x " + line.quantity);
  const message = "Hi Ayan Mart! I would like to place an order:\n\n" + lines.join("\n") + "\n\nPlease confirm the total price, availability and delivery details.";
  return "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
}

export function FeaturedProductsSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.06 });
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesSearch = !query || product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current.find((line) => line.product.id === product.id);
      if (existing) return current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line);
      return [...current, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, change: number) => {
    setCart((current) => current
      .map((line) => line.product.id === productId ? { ...line, quantity: line.quantity + change } : line)
      .filter((line) => line.quantity > 0));
  };

  const selectCategory = (category: string, scrollToCatalog = false) => {
    setActiveCategory(category);
    if (scrollToCatalog) {
      window.setTimeout(() => {
        document.getElementById("ayanmart-catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  };

  const visibleCategories = categories.filter((category) =>
    (activeCategory === "All" ? popularCategoryNames.includes(category.name) : category.name === activeCategory) &&
    (!searchQuery.trim() || category.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      category.products.some((name) => name.toLowerCase().includes(searchQuery.trim().toLowerCase())))
  );

  return (
    <section id="shop" ref={ref} className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className={"mb-10 transition-all duration-700 " + (isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
          <p className="text-[#737373] text-xs sm:text-sm uppercase tracking-[0.16em] font-body mb-3">A little bit of everything</p>
          <h2 className="font-body text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] mb-4">Shop Ayan Mart</h2>
          <p className="text-[#737373] text-base font-body max-w-2xl leading-relaxed">Discover useful finds for your kitchen, home, family, style and everyday life.</p>
        </div>

        <div className="ayanmart-budget-section mb-14 sm:mb-16">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-7">
            <div>
              <p className="text-[#858585] text-xs uppercase tracking-[0.18em] font-body mb-3">Good finds. Clear budgets.</p>
              <h3 className="font-body text-3xl sm:text-4xl lg:text-5xl text-[#1A1A1A] leading-tight">Shop by your budget</h3>
              <p className="text-[#737373] text-sm sm:text-base font-body mt-3 max-w-xl leading-relaxed">Explore collections with products starting at these price points. Final price depends on the product and variant.</p>
            </div>
            <span className="font-body text-xs text-[#888]">Pick a starting price</span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { price: "₹199", label: "Everyday essentials", note: "Small useful finds" },
              { price: "₹299", label: "Kitchen & dining", note: "Useful home picks" },
              { price: "₹499", label: "Home & lifestyle", note: "More to explore" },
              { price: "₹699", label: "Bigger everyday buys", note: "Selected products" },
            ].map((tier) => (
              <a key={tier.price} href="#ayanmart-catalog" className="ayanmart-budget-tile group">
                <span className="font-body text-xs text-[#888] uppercase tracking-[0.12em]">Starting from</span>
                <span className="font-body text-3xl sm:text-4xl text-[#1A1A1A] mt-3">{tier.price}</span>
                <span className="font-body text-sm font-medium text-[#333] mt-3">{tier.label}</span>
                <span className="font-body text-xs text-[#888] mt-1">{tier.note}</span>
                <span className="ayanmart-budget-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          <p className="text-[11px] text-[#999] font-body mt-4">Starting prices are indicative. Confirm the current product price, variant and availability with Ayan Mart before ordering.</p>
        </div>

        <div className="mb-12">
          <div className="flex items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-sm text-[#737373] uppercase tracking-wider font-body mb-2">Browse departments</p>
              <h3 className="font-body text-2xl sm:text-3xl text-[#1A1A1A]">Shop by Category</h3>
            </div>
            <button type="button" onClick={() => selectCategory("All", true)} className="text-xs sm:text-sm font-body text-[#1A1A1A] underline underline-offset-4 whitespace-nowrap">View popular</button>
          </div>
          <div className="ayanmart-department-grid grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-x-3 sm:gap-x-6 gap-y-7">
            {categories.map((category) => {
              const isActive = activeCategory === category.name;
              return (
                <button key={category.name} type="button" onClick={() => selectCategory(isActive ? "All" : category.name, true)} aria-pressed={isActive} className="group flex flex-col items-center text-center min-w-0">
                  <span className={"relative block w-[88px] h-[88px] sm:w-[104px] sm:h-[104px] lg:w-[116px] lg:h-[116px] rounded-full overflow-hidden bg-[#F5F5F5] border transition-all duration-300 " + (isActive ? "border-[#1A1A1A] ring-4 ring-[#1A1A1A]/10 scale-[1.04]" : "border-[#E5E5E5] group-hover:border-[#1A1A1A] group-hover:scale-[1.04]")}>
                    <Image src={category.image} alt={category.imageAlt} fill sizes="(max-width: 640px) 88px, (max-width: 1024px) 104px, 116px" className="object-cover" />
                  </span>
                  <span className={"mt-3 text-xs sm:text-sm leading-snug font-body max-w-[140px] transition-colors " + (isActive ? "text-[#1A1A1A] font-semibold" : "text-[#737373] group-hover:text-[#1A1A1A]")}>{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div id="ayanmart-catalog" className="scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 border-b border-[#E5E5E5] pb-6 mb-8">
            <div>
              <p className="text-[#737373] text-xs uppercase tracking-[0.16em] font-body mb-2">Curated departments</p>
              <h3 className="font-body text-3xl sm:text-4xl text-[#1A1A1A]">{activeCategory === "All" ? "Popular categories" : activeCategory}</h3>
              <p className="text-[#737373] text-sm font-body mt-2">Add your favourites to the cart. Confirm prices and availability on WhatsApp.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="ayanmart-search-wrap">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 text-[#737373]"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="m16 16 4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                <input type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search products" aria-label="Search Ayan Mart products" className="w-full bg-transparent outline-none text-sm text-[#1A1A1A] placeholder:text-[#A0A0A0] font-body" />
              </div>
              <button type="button" onClick={() => setCartOpen(true)} className="ayanmart-cart-trigger">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5"><path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.4L22 8H6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><circle cx="10" cy="20" r="1.2" fill="currentColor" /><circle cx="18" cy="20" r="1.2" fill="currentColor" /></svg>
                Cart <span>{cartCount}</span>
              </button>
            </div>
          </div>

          {visibleCategories.length > 0 ? (
            <div className="space-y-10 sm:space-y-12">
              {visibleCategories.map((category) => {
                const categoryProducts = products.filter((product) => product.category === category.name && (!searchQuery.trim() || product.name.toLowerCase().includes(searchQuery.trim().toLowerCase())));
                return (
                  <section key={category.name} className="ayanmart-category-row">
                    <div className="ayanmart-category-intro">
                      <div className="ayanmart-category-photo">
                        <Image src={category.image} alt={category.imageAlt} fill sizes="(max-width: 640px) 100vw, 260px" className="object-cover" />
                      </div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#888888] font-body mt-4">Explore department</p>
                      <h4 className="font-body text-xl sm:text-2xl text-[#1A1A1A] mt-1">{category.name}</h4>
                    </div>
                    <div className="ayanmart-category-products">
                      {categoryProducts.map((product) => {
                        const inCart = cart.find((line) => line.product.id === product.id);
                        return (
                          <article key={product.id} className="ayanmart-product-card group">
                            <div className="ayanmart-product-image">
                              <Image src={product.image} alt={product.name} fill sizes="210px" className={product.imageFit === "contain" ? "object-contain p-4" : "object-cover"} />
                            </div>
                            <div className="px-3 sm:px-4 pt-3 pb-4">
                              <p className="text-[10px] uppercase tracking-[0.08em] text-[#999999] font-body mb-1">{product.category}</p>
                              <h5 className="text-sm leading-snug font-medium text-[#1A1A1A] font-body min-h-[40px]">{product.name}</h5>
                              <p className="text-[11px] text-[#737373] font-body mt-1">Price confirmed on WhatsApp</p>
                              <button type="button" onClick={() => addToCart(product)} className="ayanmart-product-cta">
                                {inCart ? "Add another · " + inCart.quantity + " in cart" : "Add to Cart"}
                                <span aria-hidden="true">+</span>
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                    <div className="ayanmart-see-all-wrap">
                      <button type="button" onClick={() => selectCategory(category.name, false)} className="ayanmart-see-all-button">See all {category.name} <span aria-hidden="true">→</span></button>
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="border border-[#E5E5E5] px-6 py-14 text-center">
              <p className="font-body text-xl text-[#1A1A1A]">No products found</p>
              <p className="text-sm text-[#737373] font-body mt-2">Try another product name or category.</p>
              <button type="button" onClick={() => { setSearchQuery(""); setActiveCategory("All"); }} className="mt-5 text-sm underline underline-offset-4 font-body">Clear filters</button>
            </div>
          )}
          <p className="text-[11px] text-[#999999] font-body mt-7 leading-relaxed">Product photos are representative illustrations. Actual models, colours, sizes and availability may vary by current store stock. Prices are confirmed on WhatsApp.</p>
        </div>

        {cartOpen && (
          <div className="ayanmart-cart-backdrop" role="presentation" onClick={() => setCartOpen(false)}>
            <aside className="ayanmart-cart-panel" role="dialog" aria-modal="true" aria-label="Shopping cart" onClick={(event) => event.stopPropagation()}>
              <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-5">
                <div><p className="text-[10px] uppercase tracking-[0.16em] text-[#888888]">Your selection</p><h3 className="font-body text-2xl text-[#1A1A1A] mt-1">Shopping Cart ({cartCount})</h3></div>
                <button type="button" onClick={() => setCartOpen(false)} aria-label="Close cart" className="text-2xl leading-none text-[#555555]">×</button>
              </div>
              {cart.length ? (
                <>
                  <div className="ayanmart-cart-items">
                    {cart.map((line) => (
                      <div key={line.product.id} className="flex gap-3 py-4 border-b border-[#EEEEEE]">
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-[#F5F5F5] shrink-0"><Image src={line.product.image} alt={line.product.name} fill sizes="64px" className="object-contain p-1" /></div>
                        <div className="min-w-0 flex-1"><p className="text-sm font-medium text-[#1A1A1A]">{line.product.name}</p><p className="text-xs text-[#888888] mt-1">{line.product.category}</p><div className="flex items-center gap-3 mt-2"><button type="button" onClick={() => updateQuantity(line.product.id, -1)} className="ayanmart-qty-button" aria-label={"Remove one " + line.product.name}>−</button><span className="text-sm tabular-nums">{line.quantity}</span><button type="button" onClick={() => updateQuantity(line.product.id, 1)} className="ayanmart-qty-button" aria-label={"Add one " + line.product.name}>+</button></div></div>
                      </div>
                    ))}
                  </div>
                  <div className="pt-5 mt-auto"><p className="text-xs text-[#777777] leading-relaxed mb-4">Your selected items and quantities will be sent to Ayan Mart on WhatsApp. The team will confirm prices, stock and delivery charges.</p><a href={buildCheckoutUrl(cart)} target="_blank" rel="noopener noreferrer" className="ayanmart-checkout-button">Checkout on WhatsApp <span>↗</span></a><button type="button" onClick={() => setCart([])} className="w-full text-xs text-[#777777] underline underline-offset-4 mt-4">Clear cart</button></div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center"><p className="font-body text-xl text-[#1A1A1A]">Your cart is empty</p><p className="text-sm text-[#777777] mt-2">Add a few products to get started.</p><button type="button" onClick={() => setCartOpen(false)} className="mt-5 text-sm underline underline-offset-4">Continue shopping</button></div>
              )}
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
