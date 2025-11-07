// components/property/PropertyCard.tsx
import React from "react";
import Link from "next/link";
import { Property } from "@/types";

type Props = {
  property: Property;
};

export default function PropertyCard({ property }: Props) {
  const img = property.images?.[0] ?? "/placeholder.png";

  return (
    <article className="border rounded overflow-hidden shadow-sm">
      <Link href={`/property/${property.id}`}>
        <a>
          <div className="h-48 w-full object-cover">
            {/* Next/Image optional - keep simple */}
            <img src={img} alt={property.title} className="w-full h-48 object-cover" />
          </div>
          <div className="p-3">
            <h3 className="text-lg font-semibold">{property.title}</h3>
            <p className="text-sm text-gray-600">{property.location}</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-bold">${property.price ?? "N/A"}</span>
              <span className="text-yellow-600">{property.rating ?? "—"}</span>
            </div>
          </div>
        </a>
      </Link>
    </article>
  );
}
