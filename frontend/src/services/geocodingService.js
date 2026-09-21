import { getCityCoordinates, findCityByPincode } from "../data/indianLocations";

/**
 * Geocoding Service for PAIMANA Project Monitoring
 * Resolves precise coordinates from Address, PIN Code, City, and State.
 */

export const geocodeAddressAndPincode = async ({
  address = "",
  pincode = "",
  city = "",
  state = "",
}) => {
  const cleanAddress = address.trim();
  const cleanPincode = pincode.trim();
  const cleanCity = city.trim();
  const cleanState = state.trim();

  // Progressive search queries from most specific to broader
  const queries = [];

  if (cleanAddress && cleanPincode) {
    queries.push(`${cleanAddress}, ${cleanCity} ${cleanPincode}, India`);
    queries.push(`${cleanAddress}, ${cleanCity}, India`);
  } else if (cleanAddress) {
    queries.push(`${cleanAddress}, ${cleanCity}, ${cleanState}, India`);
  }

  if (cleanPincode && cleanPincode.length === 6) {
    queries.push(`${cleanPincode}, India`);
  }

  if (cleanCity) {
    queries.push(`${cleanCity}, ${cleanState || ""}, India`);
  }

  for (const query of queries) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4500);

      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        query
      )}&countrycodes=in&limit=1&addressdetails=1`;

      const res = await fetch(url, {
        signal: controller.signal,
        headers: {
          Accept: "application/json",
          "Accept-Language": "en-US,en",
        },
      });

      clearTimeout(timeoutId);

      if (res.ok) {
        const results = await res.json();
        if (results && results.length > 0) {
          const item = results[0];
          const lat = parseFloat(parseFloat(item.lat).toFixed(5));
          const lng = parseFloat(parseFloat(item.lon).toFixed(5));
          const addr = item.address || {};

          return {
            success: true,
            lat,
            lng,
            displayName: item.display_name,
            pincode: addr.postcode || cleanPincode,
            city: addr.city || addr.town || addr.village || cleanCity,
            state: addr.state || cleanState,
            source: "nominatim",
          };
        }
      }
    } catch (err) {
      // Network timeout or blocked, proceed to next query
      console.warn(`Geocoding query "${query}" issue:`, err.message);
    }
  }

  // Fallback to local Indian postal and geographic database
  if (cleanPincode && cleanPincode.length >= 3) {
    const pinMatch = findCityByPincode(cleanPincode);
    if (pinMatch) {
      return {
        success: true,
        lat: pinMatch.lat,
        lng: pinMatch.lng,
        displayName: `${cleanPincode}, ${pinMatch.city}, ${pinMatch.state}, India`,
        city: pinMatch.city,
        state: pinMatch.state,
        pincode: cleanPincode,
        source: "database",
      };
    }
  }

  // City & State fallback
  if (cleanCity && cleanState) {
    const coords = getCityCoordinates(cleanState, cleanCity);
    return {
      success: true,
      lat: coords.lat,
      lng: coords.lng,
      displayName: `${cleanCity}, ${cleanState}, India`,
      city: cleanCity,
      state: cleanState,
      pincode: cleanPincode,
      source: "database",
    };
  }

  return { success: false };
};

/**
 * Reverse geocode coordinates to find road, locality, city, and PIN code.
 */
export const reverseGeocodeCoordinates = async (lat, lng) => {
  if (!lat || !lng) return { success: false };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);

    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`;

    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        "Accept-Language": "en-US,en",
      },
    });

    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      const addr = data.address || {};
      const road = addr.road || addr.suburb || addr.neighbourhood || addr.amenity || "";
      const city = addr.city || addr.town || addr.village || addr.county || "";
      const state = addr.state || "";
      const pincode = addr.postcode || "";

      return {
        success: true,
        displayName: data.display_name,
        road,
        city,
        state,
        pincode,
        addressString: [road, city, state, pincode].filter(Boolean).join(", "),
      };
    }
  } catch (err) {
    console.warn("Reverse geocode failed:", err.message);
  }

  return { success: false };
};
