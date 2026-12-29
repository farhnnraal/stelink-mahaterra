const BASE_URL = 'https://api.open-meteo.com/v1/forecast'

export interface Forecast {
  current: {
    time: string
    temperature_2m: number
    relative_humidity_2m: number
    precipitation: number
    wind_speed_10m: number
    weather_code: number
  }
  daily: {
    time: string[]
    temperature_2m_max: number[]
    temperature_2m_min: number[]
    precipitation_probability_max: number[]
  }
}

export async function getForecast(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<Forecast> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current:
      'temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code',
    daily:
      'temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'auto',
  })

  const res = await fetch(`${BASE_URL}?${params}`, { signal })
  if (!res.ok) throw new Error(`Open-Meteo error: ${res.status}`)
  return res.json()
}