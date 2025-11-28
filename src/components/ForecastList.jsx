import { Card, CardContent, Typography, Grid } from "@mui/material";

export default function ForecastList({ forecast }) {
  if (!forecast) return null;

  const daily = forecast.list.filter((item) =>
    item.dt_txt.includes("12:00:00")
  );

  return (
    <Grid container spacing={2} sx={{ mt: 3 }}>
      {daily.map((day) => {
        const dateLabel = new Date(day.dt_txt).toLocaleDateString("en-GB", {
          weekday: "short",
          day: "numeric",
          month: "short",
        });

        return (
          <Grid item xs={12} sm={6} md={4} key={day.dt}>
            <Card
              sx={{
                textAlign: "center",
                p: 1,
                borderRadius: 3,
                transition: "0.2s",
                "&:hover": { transform: "scale(1.03)", boxShadow: 4 },
              }}
            >
              <CardContent>
                <Typography variant="h6">{dateLabel}</Typography>

                <img
                  src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                  alt={day.weather[0].description}
                  style={{ width: 70, height: 70 }}
                />

                <Typography variant="h5">
                  {Math.round(day.main.temp)}°C
                </Typography>

                <Typography sx={{ textTransform: "capitalize", mt: 1 }}>
                  {day.weather[0].description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}
