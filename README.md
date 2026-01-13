# weather-cli ✅

Simple Node.js CLI that fetches current weather for a location using Open-Meteo APIs (no API key required).

## Requirements
- Node.js >= 14 (recommended >= 16)

## Install

1. Clone or download this repo.
2. Install dependencies:

```bash
npm install
```

## Usage

```bash
# run locally
node ./bin/weather.js "London"

# or if installed globally via npm link
weather "New York"
```

Options:
- `<location>`: required (city name or place name)
- `-c, --count <n>`: how many geocoding results to consider (default 1)
- `-t, --timezone <tz>`: timezone (default `auto`)

Example:

```bash
node ./bin/weather.js "San Francisco" -c 1
```

This will print current temperature, wind speed and a weather code returned by Open-Meteo.

---

Built with ❤️ using Open-Meteo (https://open-meteo.com/) and the Open-Meteo Geocoding API.
