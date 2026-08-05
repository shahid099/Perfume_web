"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, ShoppingBag, ArrowUpRight, X, Sparkles, Plus, Minus, Check } from "lucide-react";
import { Perfume1, Perfume2 } from '../../assets/index'
const categories = [
  { id: "all", name: "All Fragrances" },
  { id: "oud", name: "Royal Oud" },
  { id: "musk", name: "Pure Musk" },
  { id: "attar", name: "Concentrated Attars" },
  { id: "limited", name: "Limited Edition" },
];

const products = [
  {
    id: 1,
    title: "Oud Royal Al Maghribi",
    category: "oud",
    description: "A deep blend of aged Cambodian oud, amber, and Taif rose.",
    fullDetails: "Oud Royal Al Maghribi embodies royal elegance. Formulated using 25-year aged Cambodian agarwood resin mixed with steam-distilled Taif rose petals and warm Baltic amber.",
    notes: { top: "Taif Rose, Bergamot", heart: "Cambodian Oud, Saffron", base: "Amber, Sandalwood" },
    tag: "Signature",
    price: 120.0,
    size: "100 ml / 3.4 oz",
    image: Perfume1,
  },
  {
    id: 2,
    title: "Musk Intense",
    category: "musk",
    description: "Velvety white musk complemented by warm vanilla bean.",
    fullDetails: "An enveloping skin scent designed for longevity. Musk Intense pairs purest white musk crystals with madagascar vanilla bean and delicate jasmine blossom.",
    notes: { top: "White Jasmine, Citrus", heart: "Crystal Musk, Lily", base: "Vanilla Bean, Powdered Amber" },
    tag: "Best Seller",
    price: 85.0,
    size: "100 ml / 3.4 oz",
    image: Perfume2,
  },
  {
    id: 3,
    title: "Attar Sultan",
    category: "attar",
    description: "Pure concentrated oil with saffron and rare Arabian spices.",
    tag: "Concentrated",
    price: 95.0,
    size: "12 ml / 0.4 oz Oil",
    fullDetails: "Alcohol-free concentrated perfume oil (Attar). A single drop provides 24-hour radiance featuring Grade-A Kashmiri saffron and aged frankincense.",
    notes: { top: "Kashmiri Saffron, Cardamom", heart: "Omani Frankincense, Rose", base: "Dark Wood, Myrrh" },
    image: Perfume1,
  },
  {
    id: 4,
    title: "Sandalwood Noir",
    category: "limited",
    description: "Smoky Mysore sandalwood paired with spicy cardamom.",
    tag: "Rare",
    price: 150.0,
    size: "100 ml / 3.4 oz",
    fullDetails: "Ethically sourced Mysore sandalwood infused with crushed black pepper and roasted cardamom pods, leaving an unforgettable woodsy trail.",
    notes: { top: "Cardamom, Nutmeg", heart: "Mysore Sandalwood, Patchouli", base: "Cedarwood, Tonka Bean" },
    image: Perfume2,
  },
  {
    id: 5,
    title: "Rose de Taif Oud",
    category: "oud",
    description: "Freshly harvested Taif roses infused with dark agarwood.",
    tag: "New Arrival",
    price: 135.0,
    size: "100 ml / 3.4 oz",
    fullDetails: "Hand-picked early morning Taif roses from Saudi Arabian highlands married to rich dark oud oil.",
    notes: { top: "Taif Rose Petals", heart: "Damask Rose, Geranium", base: "Agartree Oud, Musk" },
    image: Perfume1,
  },
  {
    id: 6,
    title: "Amber Sublime",
    category: "musk",
    description: "Warm golden amber accord layered over silky white musk.",
    tag: "Popular",
    price: 110.0,
    size: "100 ml / 3.4 oz",
    fullDetails: "Radiant resinous amber resin sweetened with honeyed benzoin notes and a velvety smooth musk base.",
    notes: { top: "Bergamot, Honey Accord", heart: "Golden Amber, Labdanum", base: "Benzoin, White Musk" },
    image: Perfume2,
  },
];

export default function CollectionsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Tracks quantity for each product: e.g. { 1: 1, 2: 3 }
  const [quantities, setQuantities] = useState({});

  // Initial Add to Cart click -> Activates quantity controls at count = 1
  const handleAddToCart = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: 1 }));
  };

  const increaseQuantity = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] || 1) + 1 }));
  };

  const decreaseQuantity = (id) => {
    setQuantities((prev) => {
      const current = prev[id] || 1;
      if (current <= 1) {
        const copy = { ...prev };
        delete copy[id]; // Removes item control if decreased below 1
        return copy;
      }
      return { ...prev, [id]: current - 1 };
    });
  };

  const filteredProducts =
    activeTab === "all"
      ? products
      : products.filter((p) => p.category === activeTab);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <main className="min-h-screen bg-neutral-800 text-neutral-100 pt-28 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-2">
            Curated Expressions
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-wider uppercase text-white mb-4">
            Our Collections
          </h1>
          <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
            Explore handcrafted scents formulated with rare oriental woods, rich ambers, and noble floral extracts.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12 border-b border-neutral-800 pb-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium transition-all ${
                activeTab === cat.id
                  ? "bg-amber-500 text-neutral-950 font-bold shadow-md shadow-amber-500/10"
                  : "bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlist.includes(product.id);
            const qtyInCart = quantities[product.id]; // undefined if not added yet

            return (
              <div
                key={product.id}
                className="group bg-neutral-800/80 border border-neutral-700/60 rounded-2xl overflow-hidden hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between shadow-lg"
              >
                {/* Header Bar */}
                <div className="px-5 pt-4 pb-2 flex items-center justify-between border-b border-neutral-700/40">
                  <span className="bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded-full">
                    {product.tag}
                  </span>

                  <button
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Add to Wishlist"
                    className="text-neutral-400 hover:text-amber-400 transition-colors p-1"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isWishlisted ? "fill-amber-400 text-amber-400" : ""
                      }`}
                    />
                  </button>
                </div>

                {/* Product Image */}
                <div
                  onClick={() => setSelectedProduct(product)}
                  className="relative w-full h-64 bg-neutral-950 cursor-pointer overflow-hidden"
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      onClick={() => setSelectedProduct(product)}
                      className="font-serif text-xl font-bold text-white mb-2 cursor-pointer hover:text-amber-400 transition-colors"
                    >
                      {product.title}
                    </h3>
                    <p className="text-neutral-400 text-xs line-clamp-2 leading-relaxed mb-6">
                      {product.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between border-t border-neutral-700/60 pt-4 mb-4">
                      <span className="text-xs uppercase text-neutral-500 tracking-wider">
                        {product.size}
                      </span>
                      <span className="text-lg font-bold text-amber-400">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Interactive Controls (Shows after clicking Add to Cart) */}
                      {qtyInCart ? (
                        <div className="flex-1 flex items-center justify-between bg-amber-500/10 border border-amber-500/40 rounded-xl p-1.5 transition-all">
                          <button
                            onClick={() => decreaseQuantity(product.id)}
                            className="p-1.5 text-amber-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>

                          <span className="text-xs font-bold text-amber-300 px-2 flex items-center gap-1">
                            <Check className="w-3 h-3 text-amber-400" />
                            {qtyInCart} in Cart
                          </span>

                          <button
                            onClick={() => increaseQuantity(product.id)}
                            className="p-1.5 text-amber-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        /* Initial Add to Cart Button */
                        <button
                          onClick={() => handleAddToCart(product.id)}
                          className="flex-1 bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold uppercase tracking-wider py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          <span>Add to Cart</span>
                        </button>
                      )}

                      {/* View Details */}
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="p-3 bg-neutral-700/80 hover:bg-neutral-700 text-white rounded-xl transition-colors"
                        aria-label="View Details"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-neutral-900 border border-neutral-700/80 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative text-neutral-100 flex flex-col md:flex-row">
            
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full md:w-1/2 h-64 md:h-auto bg-neutral-950">
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.title}
                fill
                className="object-cover object-center"
              />
            </div>

            <div className="p-6 md:w-1/2 flex flex-col justify-between space-y-4">
              <div>
                <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full inline-block mb-3">
                  {selectedProduct.tag}
                </span>

                <h2 className="font-serif text-2xl font-bold text-white mb-1">
                  {selectedProduct.title}
                </h2>

                <p className="text-xs text-neutral-400 mb-3">{selectedProduct.size}</p>

                <p className="text-amber-400 text-xl font-bold mb-4">
                  ${selectedProduct.price.toFixed(2)}
                </p>

                <p className="text-xs text-neutral-300 leading-relaxed mb-4">
                  {selectedProduct.fullDetails}
                </p>

                <div className="bg-neutral-800/60 p-3 rounded-xl border border-neutral-700/50 space-y-1.5 text-[11px]">
                  <div className="flex items-center text-amber-300 font-semibold mb-1">
                    <Sparkles className="w-3.5 h-3.5 mr-1" /> Olfactory Pyramid
                  </div>
                  <p><span className="text-neutral-400">Top Notes:</span> {selectedProduct.notes.top}</p>
                  <p><span className="text-neutral-400">Heart Notes:</span> {selectedProduct.notes.heart}</p>
                  <p><span className="text-neutral-400">Base Notes:</span> {selectedProduct.notes.base}</p>
                </div>
              </div>

              {/* Modal Button & Interactive Control */}
              <div className="pt-2">
                {quantities[selectedProduct.id] ? (
                  <div className="flex items-center justify-between bg-amber-500/10 border border-amber-500/40 rounded-xl p-2">
                    <button
                      onClick={() => decreaseQuantity(selectedProduct.id)}
                      className="p-1.5 text-amber-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>

                    <span className="text-sm font-bold text-amber-300 flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-amber-400" />
                      {quantities[selectedProduct.id]} in Cart
                    </span>

                    <button
                      onClick={() => increaseQuantity(selectedProduct.id)}
                      className="p-1.5 text-amber-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleAddToCart(selectedProduct.id)}
                    className="w-full bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center space-x-2 transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}