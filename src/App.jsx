import Swal from "sweetalert2";
import axios from "axios";
import React, { useState } from "react";

function App() {
  const [value, setValue] = useState({});

  const handleWeather = async (e) => {
    e.preventDefault();

    try {
      const api = await axios.get(
        `https://api.weatherapi.com/v1/current.json?key=60e0a3d2f152486e950213038260606&q=${value}`,
      );

      setValue(api.data);
      e.target.reset();
    } catch (error) {
      console.log(error);

      setValue({});

      Swal.fire({
        title: "Oops!",
        text: "City not found! Please enter a valid city.",
        icon: "error",
        confirmButtonColor: "#0ea5e9",
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-wide sm:text-4xl">
            Weather<span className="text-sky-400">App.</span>
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Check real-time weather conditions around the world
          </p>
        </div>

        <form
          onSubmit={handleWeather}
          className="mx-auto mb-10 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            placeholder="Enter city name..."
            onChange={(e) => setValue(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-5 py-3.5 text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400"
            required
          />

          <button
            type="submit"
            className="rounded-xl bg-sky-500 px-8 py-3.5 font-semibold text-white transition hover:bg-sky-600 active:scale-95"
          >
            Check Weather
          </button>
        </form>

        {value?.current && (
          <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">
            <div className="bg-linear-to-br from-sky-600 to-blue-900 p-6 sm:p-10">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-medium text-sky-100">
                    CURRENT WEATHER
                  </p>

                  <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                    {value.location.name}
                  </h2>

                  <p className="mt-1 text-sky-100">
                    {value.location.region}, {value.location.country}
                  </p>

                  <p className="mt-3 text-sm text-sky-100">
                    {value.location.localtime}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <img
                    src={`https:${value.current.condition.icon}`}
                    alt="Weather icon"
                    className="w-24 sm:w-32"
                  />

                  <div>
                    <h1 className="text-6xl font-bold sm:text-7xl">
                      {value.current.temp_c}°
                    </h1>

                    <p className="mt-2 text-center text-sky-100">
                      {value.current.condition.text}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/20 pt-6">
                <p className="text-sm text-sky-100">Feels Like</p>
                <h3 className="text-2xl font-semibold">
                  {value.current.feelslike_c}°C
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-10">
              <h3 className="mb-6 text-xl font-bold">Weather Details</h3>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                  <p className="text-sm text-slate-400">Humidity</p>
                  <h3 className="mt-2 text-2xl font-bold">
                    {value.current.humidity}%
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">Moisture in air</p>
                </div>

                <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                  <p className="text-sm text-slate-400">Wind Speed</p>
                  <h3 className="mt-2 text-2xl font-bold">
                    {value.current.wind_kph}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">km/h</p>
                </div>

                <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                  <p className="text-sm text-slate-400">Wind Direction</p>
                  <h3 className="mt-2 text-2xl font-bold">
                    {value.current.wind_dir}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">Direction</p>
                </div>

                <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                  <p className="text-sm text-slate-400">Pressure</p>
                  <h3 className="mt-2 text-2xl font-bold">
                    {value.current.pressure_mb}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">Millibars</p>
                </div>

                <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                  <p className="text-sm text-slate-400">Visibility</p>
                  <h3 className="mt-2 text-2xl font-bold">
                    {value.current.vis_km}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">Kilometers</p>
                </div>

                <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                  <p className="text-sm text-slate-400">UV Index</p>
                  <h3 className="mt-2 text-2xl font-bold">
                    {value.current.uv}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">UV intensity</p>
                </div>

                <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                  <p className="text-sm text-slate-400">Cloud Cover</p>
                  <h3 className="mt-2 text-2xl font-bold">
                    {value.current.cloud}%
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">Cloud coverage</p>
                </div>

                <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                  <p className="text-sm text-slate-400">Temperature</p>
                  <h3 className="mt-2 text-2xl font-bold">
                    {value.current.temp_f}°F
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">Fahrenheit</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {!value?.current && (
          <div className="py-16 text-center">
            <div className="mb-4 text-6xl">🌤️</div>
            <h2 className="text-xl font-semibold text-slate-300">
              Search for a City
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Enter a city name to see its current weather.
            </p>
          </div>
        )}

        <p className="mt-10 text-center text-sm text-slate-600">
          Weather App · Powered by Daniyal Ansari
        </p>
      </div>
    </div>
  );
}

export default App;
