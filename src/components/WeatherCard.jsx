import { Card, CardContent, Typography, Box } from "@mui/material";

export default function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <Card
      sx={{
        mt: 3,
        textAlign: "center",
        borderRadius: 4,
        p: 2,
      }}
    >
      <CardContent>
        <Typography variant="h5" sx={{ mb: 1 }}>
          {weather.name}
        </Typography>

        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
          alt={weather.weather[0].description}
          style={{ width: 100 }}
        />

        <Typography variant="h2" sx={{ fontWeight: 600 }}>
          {Math.round(weather.main.temp)}°C
        </Typography>

        <Typography sx={{ textTransform: "capitalize" }}>
          {weather.weather[0].description}
        </Typography>
      </CardContent>
    </Card>
  );
}
