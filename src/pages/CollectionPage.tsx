import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { CategorySlug } from "../types/saree";
import { SAREE_CATEGORIES, getCategoryBySlug } from "../data/categories";
import { SAREES, getSareesByCategory } from "../data/sarees";
import { ProductCard } from "../components/ProductCard";
import { PeacockDivider } from "../components/PeacockDivider";

interface CollectionPageProps {
  categorySlug?: CategorySlug;
}

type SortOption = "featured" | "price-asc" | "price-desc" | "newest";

export function CollectionPage({ categorySlug }: CollectionPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [localQuery, setLocalQuery] = useState(urlQuery);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  useEffect(() => {
    setLocalQuery(urlQuery);
  }, [urlQuery]);

  const activeCategory = categorySlug ? getCategoryBySlug(categorySlug) : undefined;
  const pageTitle = activeCategory ? activeCategory.name : "All Sarees";
  const pageDescription = activeCategory
    ? activeCategory.description
    : "Browse every saree design in our curated collection. Each saree includes three matching colour variations you can preview and order directly via WhatsApp.";

  const effectiveQuery = urlQuery || localQuery;

  const filteredProducts = useMemo(() => {
    const baseList = categorySlug ? getSareesByCategory(categorySlug) : SAREES;
    const q = effectiveQuery.trim().toLowerCase();

    const matched = q
      ? baseList.filter((s) => {
          const colorHit = s.colors.some((c) => c.name.toLowerCase().includes(q));
          return (
            s.name.toLowerCase().includes(q) ||
            s.categoryLabel.toLowerCase().includes(q) ||
            s.fabric.toLowerCase().includes(q) ||
            s.description.toLowerCase().includes(q) ||
            s.occasion.toLowerCase().includes(q) ||
            colorHit
          );
        })
      : baseList;

    const sorted = [...matched];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        sorted.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
        break;
      default:
        break;
    }
    return sorted;
  }, [categorySlug, effectiveQuery, sortBy]);

  const handleSearchChange = (value: string) => {
    setLocalQuery(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set("q", value);
    } else {
      next.delete("q");
    }
    setSearchParams(next, { replace: true });
  };

  const clearSearch = () => {
    setLocalQuery("");
    const next = new URLSearchParams(searchParams);
    next.delete("q");
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="bg-[#FFFDF7] min-h-screen">
      {/* Category Header Banner */}
      <section className="peacock-mesh-bg text-[#FFFDF7] border-b border-[#C5A059]/60 py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav aria-label="Breadcrumb" className="text-xs text-[#E5C98B]/85 mb-3">
            <Link to="/home" className="hover:text-[#E5C98B]">
              Home
            </Link>
            <span className="mx-2">/</span>
            {activeCategory ? (
              <>
                <Link to="/collections" className="hover:text-[#E5C98B]">
                  All Sarees
                </Link>
                <span className="mx-2">/</span>
                <span className="text-[#FFFDF7]">{activeCategory.name}</span>
              </>
            ) : (
              <span className="text-[#FFFDF7]">All Sarees</span>
            )}
          </nav>

          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-semibold text-[#E5C98B] mb-3">
            {pageTitle}
          </h1>
          <PeacockDivider tone="light" className="mb-4" />
          <p className="text-sm sm:text-base text-[#E2ECEB]/90 max-w-2xl mx-auto leading-relaxed">
            {pageDescription}
          </p>
        </div>
      </section>

      {/* Category Links Strip + Search & Sort Toolbar */}
      <section className="border-b border-[#C5A059]/30 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4">
          {/* Interactive Category Filter Links (real route navigation!) */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <Link
              to="/collections"
              className={`px-3.5 py-2 text-xs font-medium rounded-sm border whitespace-nowrap shrink-0 luxury-transition ${
                !categorySlug
                  ? "bg-[#005F60] text-[#E5C98B] border-[#C5A059]"
                  : "bg-[#FFFDF7] text-[#003F46] border-[#C5A059]/35 hover:border-[#C5A059]"
              }`}
            >
              All Sarees
            </Link>
            {SAREE_CATEGORIES.map((cat) => {
              const isActive = cat.slug === categorySlug;
              return (
                <Link
                  key={cat.slug}
                  to={cat.route}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm border whitespace-nowrap shrink-0 luxury-transition ${
                    isActive
                      ? "bg-[#005F60] text-[#E5C98B] border-[#C5A059]"
                      : "bg-[#FFFDF7] text-[#003F46] border-[#C5A059]/35 hover:border-[#C5A059]"
                  }`}
                >
                  {cat.shortName}
                </Link>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#C5A059]/20">
            <div className="relative w-full sm:max-w-sm">
              <Search className="w-4 h-4 text-[#6B7A7C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={effectiveQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Filter by saree name, fabric, or colour..."
                className="w-full h-10 pl-9 pr-9 rounded-sm bg-[#FFFDF7] border border-[#C5A059]/45 text-sm text-[#172325] placeholder:text-[#6B7A7C] focus:border-[#005F60] focus:outline-none"
              />
              {effectiveQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7A7C] hover:text-[#003F46] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4">
              <span className="text-xs text-[#4A5A5C] tabular-nums whitespace-nowrap">
                Showing <strong className="text-[#003F46]">{filteredProducts.length}</strong>{" "}
                {filteredProducts.length === 1 ? "design" : "designs"} ({filteredProducts.length * 3} colour options)
              </span>

              <div className="flex items-center gap-2 shrink-0">
                <SlidersHorizontal className="w-4 h-4 text-[#8E6F31]" aria-hidden="true" />
                <label htmlFor="sort-sarees" className="sr-only">
                  Sort sarees
                </label>
                <select
                  id="sort-sarees"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-10 px-3 rounded-sm bg-[#FFFDF7] border border-[#C5A059]/45 text-xs font-medium text-[#003F46] focus:border-[#005F60] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="newest">Sort: New Arrivals</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 px-4 bg-white border border-[#C5A059]/35 rounded-sm">
            <h2 className="font-serif-luxury text-3xl text-[#003F46] mb-3">
              No sarees matched your search
            </h2>
            <p className="text-sm text-[#4A5A5C] max-w-md mx-auto mb-6">
              Try searching for Banarasi, Kanchipuram, Cotton, Peacock Blue, Emerald Green, or browse our full collection.
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <button
                type="button"
                onClick={clearSearch}
                className="px-5 py-2.5 rounded-sm bg-[#005F60] text-white text-xs font-semibold cursor-pointer"
              >
                Clear Search
              </button>
              <Link
                to="/collections"
                className="px-5 py-2.5 rounded-sm border border-[#C5A059] text-[#003F46] text-xs font-semibold"
              >
                View All Sarees
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
