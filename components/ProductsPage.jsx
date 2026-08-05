"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, ShoppingBag, Plus, Minus, ArrowUpRight, X, Sparkles, Check } from "lucide-react";
import { Perfume1, Perfume2 } from '../assets/index'
// Fragrance Product Data
const initialProducts = [
  {
    id: 1,
    title: "Oud Royal Al Maghribi",
    description: "A deep, rich blend of aged Cambodian oud, amber, and subtle notes of Taif rose.",
    fullDetails: "Oud Royal Al Maghribi embodies royal elegance. Formulated using 25-year aged Cambodian agarwood resin mixed with steam-distilled Taif rose petals and warm Baltic amber.",
    notes: { top: "Taif Rose, Bergamot", heart: "Cambodian Oud, Saffron", base: "Amber, Sandalwood" },
    tag: "Best Seller",
    price: 120.0,
    size: "100 ml / 3.4 oz",
    image: Perfume1,
  },
  {
    id: 2,
    title: "Musk Intense",
    description: "Velvety white musk complemented by warm vanilla bean and soft floral accents.",
    fullDetails: "An enveloping skin scent designed for longevity. Musk Intense pairs purest white musk crystals with madagascar vanilla bean and delicate jasmine blossom.",
    notes: { top: "White Jasmine, Citrus", heart: "Crystal Musk, Lily", base: "Vanilla Bean, Powdered Amber" },
    tag: "New Arrival",
    price: 85.0,
    size: "100 ml / 3.4 oz",
    image: Perfume2,
  },
  {
    id: 3,
    title: "Sandalwood Noir",
    description: "Smoky Mysore sandalwood paired with spicy cardamom and dark cedarwood.",
    fullDetails: "Ethically sourced Mysore sandalwood infused with crushed black pepper and roasted cardamom pods, leaving an unforgettable woodsy trail.",
    notes: { top: "Cardamom, Nutmeg", heart: "Mysore Sandalwood, Patchouli", base: "Cedarwood, Tonka Bean" },
    tag: "Limited Edition",
    price: 150.0,
    size: "100 ml / 3.4 oz",
    image: Perfume1,
  },
  {
    id: 4,
    title: "Attar Sultan",
    description: "Concentrated perfume oil featuring saffron, ambergris, and rare Arabian spices.",
    fullDetails: "Alcohol-free concentrated perfume oil (Attar). A single drop provides 24-hour radiance featuring Grade-A Kashmiri saffron and aged frankincense.",
    notes: { top: "Kashmiri Saffron, Cardamom", heart: "Omani Frankincense, Rose", base: "Dark Wood, Myrrh" },
    tag: "Trending",
    price: 95.0,
    size: "12 ml / 0.4 oz Oil",
    image: Perfume2,
  },
];

export default function ProductsPage() {
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null); // Selected product state for details modal

  // Tracks quantity for each product: e.g., { 1: 1, 2: 3 }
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
        delete copy[id]; // Removes interactive control if decreased below 1
        return copy;
      }
      return { ...prev, [id]: current - 1 };
    });
  };

  // Toggle Wishlist Item
  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  return (
    <main className="min-h-screen bg-neutral-800 text-neutral-100 py-12 px-4 sm:px-6 lg:px-8 mt-[1px]">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <div className="text-center mb-12">
          <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-2">
            Signature Fragrances
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-wider uppercase mb-3">
            Our Fragrance Collection
          </h1>
          <p className="text-neutral-400 text-sm max-w-2xl mx-auto leading-relaxed">
            Explore our handcrafted luxury perfumes and rare oriental essences.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {initialProducts.map((product) => {
            const isWishlisted = wishlist.includes(product.id);
            const qtyInCart = quantities[product.id]; // undefined if not added yet

            return (
              <div
                key={product.id}
                className="group bg-neutral-800/80 border border-neutral-700/60 rounded-2xl overflow-hidden hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between shadow-lg"
              >
                {/* 1. Card Header Bar (Badges & Wishlist) */}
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

                {/* 2. Image Area */}
                <div
                  onClick={() => setSelectedProduct(product)}
                  className="relative w-full h-64 bg-neutral-950 cursor-pointer overflow-hidden"
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                </div>

                {/* 3. Product Details */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      onClick={() => setSelectedProduct(product)}
                      className="font-serif text-lg font-bold text-white mb-1 cursor-pointer hover:text-amber-400 transition-colors"
                    >
                      {product.title}
                    </h3>
                    <p className="text-neutral-400 text-xs line-clamp-2 leading-relaxed mb-4">
                      {product.description}
                    </p>
                  </div>

                  <div>
                    {/* Price & Size */}
                    <div className="flex items-center justify-between border-t border-neutral-700/60 pt-4 mb-4">
                      <span className="text-xs uppercase text-neutral-500 tracking-wider">
                        {product.size}
                      </span>
                      <span className="text-lg font-bold text-amber-400">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Action Area */}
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
                          className="flex-1 bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold uppercase tracking-wider py-2.5 px-3 rounded-xl flex items-center justify-center space-x-1.5 transition-colors"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          <span>Add to Cart</span>
                        </button>
                      )}

                      {/* Detail Inspection Arrow */}
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="p-2.5 bg-neutral-700/80 hover:bg-neutral-700 text-white rounded-xl transition-colors"
                        aria-label="View Full Product Details"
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

      {/* --- Full Item Details Modal --- */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-neutral-900 border border-neutral-700/80 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative text-neutral-100 flex flex-col md:flex-row">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="relative w-full md:w-1/2 h-64 md:h-auto bg-neutral-950">
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.title}
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Modal Content */}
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

                {/* Fragrance Olfactory Pyramid */}
                <div className="bg-neutral-800/60 p-3 rounded-xl border border-neutral-700/50 space-y-1.5 text-[11px]">
                  <div className="flex items-center text-amber-300 font-semibold mb-1">
                    <Sparkles className="w-3.5 h-3.5 mr-1" /> Olfactory Pyramid
                  </div>
                  <p><span className="text-neutral-400">Top Notes:</span> {selectedProduct.notes.top}</p>
                  <p><span className="text-neutral-400">Heart Notes:</span> {selectedProduct.notes.heart}</p>
                  <p><span className="text-neutral-400">Base Notes:</span> {selectedProduct.notes.base}</p>
                </div>
              </div>

              {/* Modal Quantity & Interactive Control */}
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