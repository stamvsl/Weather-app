import { Card, CardContent, Typography, Box, Divider } from "@mui/material";

export default function HourlyForecast({ forecast }) {
  if (!forecast) return null;

  const grouped = forecast.list.reduce((acc, item) => {
    const date = item.dt_txt.split(" ")[0];
    if (!acc[date]) acc[date] = [];
    acc[date].push(item);
    return acc;
  }, {});

  return (
    <Box sx={{ mt: 5 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
        Hour-by-hour Forecast
      </Typography>

      {Object.keys(grouped).map((date) => {
        const dayLabel = new Date(date).toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "short",
        });

        return (
          <Box key={date} sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
              {dayLabel}
            </Typography>
            <Divider sx={{ mb: 2 }} />

            <Box
              sx={{
                display: "flex",
                overflowX: "auto",
                gap: 2,
                pb: 1,
                scrollbarWidth: "thin", // show scrollbar on Firefox
                "&::-webkit-scrollbar": {
                  height: 8, // visible horizontal scrollbar
                },
                "&::-webkit-scrollbar-thumb": {
                  backgroundColor: "rgba(255,255,255,0.3)",
                  borderRadius: 4,
                },
                "&::-webkit-scrollbar-track": {
                  backgroundColor: "transparent",
                },
              }}
            >
              {grouped[date].map((item) => {
                const timeLabel = new Date(item.dt_txt).toLocaleTimeString(
                  "en-GB",
                  { hour: "2-digit", minute: "2-digit" }
                );

                return (
                  <Card
                    key={item.dt}
                    sx={{
                      minWidth: 130,
                      borderRadius: 3,
                      textAlign: "center",
                      p: 1,
                    }}
                  >
                    <CardContent>
                      <Typography variant="h6">{timeLabel}</Typography>

                      <img
                        src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                        alt={item.weather[0].description}
                        style={{ width: 60, height: 60 }}
                      />

                      <Typography variant="h5">
                        {Math.round(item.main.temp)}°C
                      </Typography>

                      <Typography sx={{ textTransform: "capitalize" }}>
                        {item.weather[0].description}
                      </Typography>
                    </CardContent>
                  </Card>
                );
              })}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
