import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { SAREES } from "../data/sarees";
import { PeacockDivider } from "../components/PeacockDivider";
import { ProductCard } from "../components/ProductCard";

export function WishlistPage() {
  const { wishlist } = useStore();

  const savedProducts = wishlist
    .map((entry) => {
      const product = SAREES.find((s) => s.id === entry.productId);
      if (!product) return null;
      const colorIndex = Math.max(
        0,
        product.colors.findIndex((c) => c.id === entry.defaultColorId)
      );
      return { product, colorIndex };
    })
    .filter((x): x is { product: (typeof SAREES)[number]; colorIndex: number } => x !== null);

  return (
    <div className="bg-[#FFFDF7] min-h-screen">
      <section className="peacock-mesh-bg text-[#FFFDF7] border-b border-[#C5A059]/60 py-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-semibold text-[#E5C98B] mb-2">
            Your Wishlist
          </h1>
          <PeacockDivider tone="light" className="mb-3" />
          <p className="text-sm text-[#E2ECEB]/90">
            Your saved saree designs, stored privately in your browser.
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {savedProducts.length === 0 ? (
          <div className="max-w-lg mx-auto text-center bg-white border border-[#C5A059]/40 rounded-sm p-10">
            <div className="h-14 w-14 mx-auto rounded-full border border-[#C5A059] flex items-center justify-center text-[#005F60] mb-4">
              <Heart className="w-6 h-6" />
            </div>
            <h2 className="font-serif-luxury text-3xl text-[#003F46] mb-2">
              No saved sarees yet
            </h2>
            <p className="text-sm text-[#4A5A5C] mb-6">
              Tap the heart icon on any saree card to keep your favourite weaves close while you compare colours.
            </p>
            <Link
              to="/collections"
              className="inline-flex items-center justify-center px-7 py-3 rounded-sm bg-[#005F60] hover:bg-[#003F46] text-[#FFFDF7] text-sm font-medium border border-[#C5A059]"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {savedProducts.map(({ product, colorIndex }) => (
              <ProductCard
                key={product.id}
                product={product}
                initialColorIndex={colorIndex}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
