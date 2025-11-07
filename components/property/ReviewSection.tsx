// components/property/ReviewSection.tsx
import React, { useEffect, useState } from "react";
import api from "@/lib/api";
import { Review } from "@/types";

type Props = {
  propertyId: string;
};

export default function ReviewSection({ propertyId }: Props) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!propertyId) return;
    let cancelled = false;
    const fetchReviews = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get<Review[]>(`/properties/${propertyId}/reviews`);
        if (!cancelled) setReviews(res.data);
      } catch (err: any) {
        console.error(err);
        if (!cancelled) setError("Unable to load reviews.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchReviews();
    return () => {
      cancelled = true;
    };
  }, [propertyId]);

  if (loading) return <p>Loading reviews...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (reviews.length === 0) return <p>No reviews yet.</p>;

  return (
    <div className="space-y-4">
      {reviews.map((r) => (
        <div key={r.id} className="border p-3 rounded">
          <div className="flex justify-between">
            <strong>{r.user}</strong>
            <span>{r.rating} ★</span>
          </div>
          <p className="mt-2">{r.comment}</p>
          {r.createdAt && <p className="text-xs text-gray-500 mt-1">{new Date(r.createdAt).toLocaleString()}</p>}
        </div>
      ))}
    </div>
  );
}
