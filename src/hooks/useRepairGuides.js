import { useState, useEffect } from "react";

export function useRepairGuides(year, make, model, engineSize) {
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGuides();
  }, [year, make, model, engineSize]);

  async function fetchGuides() {
    try {
      setLoading(true);

      // Build query params
      const params = new URLSearchParams();
      if (year) params.append("year", year);
      if (make) params.append("make", make);
      if (model) params.append("model", model);
      if (engineSize) params.append("engine", engineSize);

      const url = `${process.env.EXPO_PUBLIC_PROXY_BASE_URL}/api/repair-guides${params.toString() ? `?${params.toString()}` : ""}`;
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch guides");
      }

      const data = await response.json();
      if (data.success) {
        setGuides(data.guides || []);
      }
    } catch (error) {
      console.error("Error fetching repair guides:", error);
    } finally {
      setLoading(false);
    }
  }

  return { guides, loading, refetch: fetchGuides };
}
