// pages/booking/index.tsx
import React, { useState } from "react";
import { useRouter } from "next/router";
import api from "@/lib/api";
import { BookingPayload } from "@/types";

export default function BookingPage() {
  const router = useRouter();
  const { propertyId } = router.query;

  const [formData, setFormData] = useState<BookingPayload>({
    propertyId: String(propertyId ?? ""),
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    checkIn: "",
    checkOut: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // simple validation
    if (!formData.firstName || !formData.email) {
      setError("Please provide first name and email.");
      return;
    }

    setLoading(true);
    try {
      const payload = { ...formData, propertyId: String(propertyId ?? formData.propertyId) };
      const res = await api.post("/bookings", payload);
      setSuccess("Booking confirmed!");
      // optional: redirect to confirmation page
      // router.push(`/booking/confirmation?id=${res.data.id}`);
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.message || "Failed to submit booking.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Booking</h1>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          placeholder="First name"
          className="w-full border p-2 rounded"
        />
        <input
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          placeholder="Last name"
          className="w-full border p-2 rounded"
        />
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded"
        />
        <input
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleChange}
          placeholder="Phone number"
          className="w-full border p-2 rounded"
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            name="checkIn"
            value={formData.checkIn}
            onChange={handleChange}
            placeholder="Check-in date (YYYY-MM-DD)"
            className="w-full border p-2 rounded"
          />
          <input
            name="checkOut"
            value={formData.checkOut}
            onChange={handleChange}
            placeholder="Check-out date (YYYY-MM-DD)"
            className="w-full border p-2 rounded"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          {loading ? "Processing..." : "Confirm & Pay"}
        </button>

        {error && <p className="text-red-600">{error}</p>}
        {success && <p className="text-green-600">{success}</p>}
      </form>
    </div>
  );
}
