// pages/property/[id].tsx
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import api from "@/lib/api";
import { Property } from "@/types";
import PropertyDetail from "@/components/property/PropertyDetail";

export default function PropertyDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    const fetchProperty = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get<Property>(`/properties/${id}`);
        if (!cancelled) setProperty(res.data);
      } catch (err: any) {
        console.error(err);
        if (!cancelled) setError(err?.message || "Failed to load property");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchProperty();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <p>Loading property...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;
  if (!property) return <p>Property not found.</p>;

  return <PropertyDetail property={property} />;
}
