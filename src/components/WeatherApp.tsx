import React, { useState } from "react";
import axios from "axios";

interface WeatherData {
  current_condition: Array<{
    temp_C: string;
    weatherDesc: Array<{ value: string }>;
  }>;
}

const WeatherApp: React.FC = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city.trim()) {
      setError("Vui lòng nhập tên thành phố!");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await axios.get<WeatherData>(
        `https://wttr.in/${city}?format=j1`
      );
      setWeather(res.data);
    } catch (err) {
      setError("Không tìm thấy thành phố!");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      getWeather();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Thời tiết</h1>

        <div style={styles.inputGroup}>
          <input
            type="text"
            placeholder="Nhập tên thành phố..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={handleKeyPress}
            style={styles.input}
            disabled={loading}
          />
          <button onClick={getWeather} style={styles.button} disabled={loading}>
            Xem
          </button>
        </div>

        {loading && <p style={styles.loading}>Đang tải...</p>}

        {error && <p style={styles.error}>{error}</p>}

        {weather && !loading && !error && (
          <div style={styles.result}>
            <p style={styles.temperature}>
              <strong>Nhiệt độ:</strong> {weather.current_condition[0].temp_C}°C
            </p>
            <p style={styles.description}>
              {weather.current_condition[0].weatherDesc[0].value}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    padding: "40px 20px",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  card: {
    maxWidth: "1000px",
    margin: "0 auto",
    backgroundColor: "white",
    borderRadius: "8px",
    padding: "40px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#000",
    marginBottom: "30px",
    marginTop: "0",
  },
  inputGroup: {
    display: "flex",
    gap: "0",
    marginBottom: "20px",
  },
  input: {
    flex: "1",
    padding: "10px 15px",
    fontSize: "16px",
    border: "1px solid #d9d9d9",
    borderRadius: "4px 0 0 4px",
    outline: "none",
    borderRight: "none",
  },
  button: {
    padding: "10px 30px",
    fontSize: "16px",
    backgroundColor: "#1890ff",
    color: "white",
    border: "none",
    borderRadius: "0 4px 4px 0",
    cursor: "pointer",
    fontWeight: "500",
  },
  loading: {
    color: "#1890ff",
    fontSize: "16px",
    marginTop: "10px",
    marginBottom: "0",
  },
  error: {
    color: "#ff0000",
    fontSize: "16px",
    marginTop: "10px",
    marginBottom: "0",
    fontWeight: "500",
  },
  result: {
    marginTop: "30px",
  },
  temperature: {
    fontSize: "18px",
    color: "#8b4513",
    marginBottom: "10px",
  },
  description: {
    fontSize: "16px",
    color: "#000080",
    marginTop: "5px",
  },
};

export default WeatherApp;
