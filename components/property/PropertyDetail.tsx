// components/property/PropertyDetail.tsx
import React from "react";
import Link from "next/link";
import { Property } from "@/types";
import ReviewSection from "./ReviewSection";

type Props = {
  property: Property;
};

export default function PropertyDetail({ property }: Props) {
  const img = property.images?.[0] ?? "/placeholder.png";

  return (
    <main className="p-4">
      <div className="mb-4">
        <img src={img} alt={property.title} className="w-full h-72 object-cover rounded" />
      </div>

      <h1 className="text-2xl font-bold">{property.title}</h1>
      <p className="text-sm text-gray-600 mb-2">{property.location}</p>
      <p className="mb-4">{property.description}</p>

      <div className="flex gap-4 mb-6">
        <Link href={`/booking?propertyId=${property.id}`}>
          <a className="px-4 py-2 rounded bg-green-600 text-white">Book now</a>
        </Link>
        <span className="px-4 py-2 border rounded">${property.price ?? "N/A"}</span>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-3">Reviews</h2>
        <ReviewSection propertyId={String(property.id)} />
      </section>
    </main>
  );
}
