"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Plus, Search, Trash2, Pencil } from "lucide-react";
import { Suspense, useEffect, useRef, useState } from "react";

function formatMoney(value: number, currency: string) {
  const code = (currency || "PKR").toUpperCase();
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: code,
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `Rs ${Math.round(value)}`;
  }
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<p className="text-sm text-gray-600">Loading…</p>}>
      <ProductsList />
    </Suspense>
  );
}

function ProductsList() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") || "";
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState(urlQuery);
  const [category, setCategory] = useState("");
  const [currency, setCurrency] = useState("PKR");
  // Remember every category seen so the filter dropdown doesn't shrink
  // to a single option once a category filter is applied.
  const [categories, setCategories] = useState<string[]>([]);
  const queryEffectInitialized = useRef(false);

  // Sync with the header search box when it navigates to ?q=...
  useEffect(() => {
    setQ(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    setCategories((current) => {
      const set = new Set(current);
      for (const p of products) if (p?.category) set.add(p.category);
      return set.size === current.length ? current : Array.from(set).sort();
    });
  }, [products]);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const url = new URL("/api/products", window.location.origin);
      if (q.trim()) url.searchParams.set("q", q.trim());
      if (category) url.searchParams.set("category", category);
      url.searchParams.set("includeHidden", "true");
      const res = await fetch(url.toString(), { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to load products");
      setProducts(data.products || []);
    } catch (e: any) {
      setError(e?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!queryEffectInitialized.current) {
      queryEffectInitialized.current = true;
      return;
    }

    const timer = window.setTimeout(() => {
      void load();
    }, 250);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, category]);

  useEffect(() => {
    async function loadCurrency() {
      try {
        const res = await fetch("/api/admin/settings", { cache: "no-store" });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) return;
        if (data?.settings?.currency) setCurrency(data.settings.currency);
      } catch {
        // ignore
      }
    }
    loadCurrency();
  }, []);

  async function onDelete(id: string) {
    if (!confirm("Delete this product?")) return;
    const res = await fetch(`/api/products/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert(data?.error || "Failed to delete product");
      return;
    }
    await load();
  }

  async function updateProduct(id: string, patch: Record<string, unknown>) {
    const res = await fetch(`/api/products/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert(data?.error || "Failed to update product");
      return false;
    }
    setProducts((current) =>
      current.map((product) =>
        product.id === id
          ? {
              ...product,
              ...patch,
            }
          : product,
      ),
    );
    return true;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-light text-gray-900">
            Products
          </h1>
          <p className="text-gray-600 font-light mt-1">
            Add, edit, or remove products
          </p>
        </div>
        <Link
          href="/admin/products/add"
          className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors font-light inline-flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </Link>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-xl bg-white capitalize focus:outline-none focus:ring-2 focus:ring-black"
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <button
              onClick={load}
              className="px-5 py-3 bg-gray-900 text-white rounded-xl hover:bg-black transition-colors"
            >
              Apply
            </button>
          </div>
          {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td className="px-6 py-8 text-sm text-gray-600" colSpan={5}>
                    Loading…
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td className="px-6 py-8 text-sm text-gray-600" colSpan={5}>
                    {q.trim() || category
                      ? "No products match your filters."
                      : "No products yet."}
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-12 h-12 shrink-0 bg-gray-200 rounded-lg flex items-center justify-center mr-4 overflow-hidden">
                          {product.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={product.image}
                              alt=""
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          ) : (
                            <span className="text-sm font-medium text-gray-600">
                              {(product.name || "?").charAt(0)}
                            </span>
                          )}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {product.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {product.id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {formatMoney(Number(product.price || 0), currency)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              product.manualOutOfStock ||
                              Number(product.stock || 0) <= 0
                                ? "bg-red-100 text-red-800"
                                : "bg-green-100 text-green-800"
                            }`}
                          >
                            {product.manualOutOfStock ||
                            Number(product.stock || 0) <= 0
                              ? "Out of stock"
                              : `Stock: ${product.stock ?? 0}`}
                          </span>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              product.showOnWebsite === false
                                ? "bg-gray-200 text-gray-700"
                                : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {product.showOnWebsite === false
                              ? "Hidden"
                              : "Visible"}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              updateProduct(product.id, {
                                manualOutOfStock: !product.manualOutOfStock,
                              })
                            }
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-sm"
                          >
                            {product.manualOutOfStock
                              ? "Mark In Stock"
                              : "Mark Out of Stock"}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateProduct(product.id, {
                                showOnWebsite: product.showOnWebsite === false,
                              })
                            }
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-sm"
                          >
                            {product.showOnWebsite === false
                              ? "Show on Website"
                              : "Hide from Website"}
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-3 py-1 bg-gray-100 text-xs rounded-full text-gray-800 font-medium capitalize">
                        {product.category || "—"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          href={`/admin/products/${encodeURIComponent(product.id)}/edit`}
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50"
                        >
                          <Pencil className="w-4 h-4" />
                          Edit
                        </Link>
                        <button
                          onClick={() => onDelete(product.id)}
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
