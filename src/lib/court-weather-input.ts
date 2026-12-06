type WeatherInput = { temperature: string; humidity: string; wind: string };

function readNumber(value: string, min: number, max: number): number | null {
  const raw = value.trim();
  if (!raw) return null;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= min && parsed <= max ? parsed : null;
}

export function readCourtWeatherInput(input: WeatherInput) {
  const temperature = readNumber(input.temperature, -30, 50);
  const humidity = readNumber(input.humidity, 0, 100);
  const wind = readNumber(input.wind, 0, 100);
  if (temperature === null || humidity === null || wind === null) return null;
  return { temperature, humidity, wind };
}
