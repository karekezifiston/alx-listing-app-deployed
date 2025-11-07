// types/index.ts
export type Property = {
  id: string | number;
  title: string;
  location?: string;
  price?: number;
  images?: string[];
  rating?: number;
  description?: string;
  // add any other fields your API returns
};

export type Review = {
  id: string | number;
  user: string;
  rating: number;
  comment: string;
  createdAt?: string;
};

export type BookingPayload = {
  propertyId: string | number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  checkIn?: string;
  checkOut?: string;
  // payment fields if required
};
