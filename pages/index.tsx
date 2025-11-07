// pages/index.tsx
import React, { useEffect, useState } from "react";
import api from "@/lib/api";
import { Property } from "@/types";
import PropertyCard from "@/components/property/PropertyCard";

export default function HomePage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const fetchProperties = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get<Property[]>("/properties");
        if (!cancelled) setProperties(res.data);
      } catch (err: any) {
        console.error(err);
        if (!cancelled) setError(err?.message || "Failed to load properties");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchProperties();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <p>Loading properties...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;
  if (properties.length === 0) return <p>No properties found.</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {properties.map((p) => (
        <PropertyCard key={p.id} property={p} />
      ))}
    </div>
  );
}
