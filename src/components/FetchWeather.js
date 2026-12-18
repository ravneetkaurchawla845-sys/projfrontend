import axios from "axios";
import { useState } from "react";

function FetchWeather() {

    const [city, setCity] = useState("");
    const [wininfo, setwininfo] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function getweather(e) {

        e.preventDefault();

        if (city.trim() === "") {
            setError("Please enter a city or country.");
            setwininfo(null);
            return;
        }

        try {

            setLoading(true);
            setError("");
            setwininfo(null);

            const apiresp = await axios.get(
                `https://projbackend-1-yuvq.onrender.com/api/weather/${encodeURIComponent(city.trim())}`,
                {
                    withCredentials: true
                }
            );

            setwininfo(apiresp.data);

        } catch (error) {

            console.error(
                "Weather error:",
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.message ||
                "Unable to fetch weather. Please check the city name or your login."
            );

        } finally {

            setLoading(false);

        }
    }

    return (
        <>
            <h2>Weather Information</h2>

            <form onSubmit={getweather}>

                <label>Enter City or Country: </label>

                <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Jalandhar, London"
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Searching..." : "Search Weather"}
                </button>

            </form>

            {error && <p>{error}</p>}

            {wininfo && (
                <div>
                    <h3>Weather of {wininfo.name}</h3>

                    <p>
                        Temperature: {wininfo.main.temp}°C
                    </p>

                    <p>
                        Weather: {wininfo.weather[0].description}
                    </p>

                    <p>
                        Humidity: {wininfo.main.humidity}%
                    </p>
                </div>
            )}
        </>
    );
}

export default FetchWeather;