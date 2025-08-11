// geoService.js
export async function getCountryFromIP() {
  try {
    const res = await fetch('https://ipapi.co/json/');
    if (!res.ok) return 'Unknown';
    const data = await res.json();
    return data.country || data.country_name || 'Unknown';
  } catch {
    return 'Unknown';
  }
}