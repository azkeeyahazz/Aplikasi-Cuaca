// GANTI DENGAN API KEY ASLI MILIKMU DARI OpenWeatherMap
const API_KEY = "7b5c0e8ca544f3b06cc33bd1a6c33d4e"; 
const searchButton = document.getElementById('search-button');
const cityInput = document.getElementById('city-input');
const weatherResult = document.getElementById('weather-result');
const cityNameDisplay = document.getElementById('city-name');
const temperatureDisplay = document.getElementById('temperature');
const descriptionDisplay = document.getElementById('description');
const humidityDisplay = document.getElementById('humidity');
const windSpeedDisplay = document.getElementById('wind-speed');
const errorMessageDisplay = document.getElementById('error-message');

// Fungsi untuk mengambil data cuaca
async function getWeatherData(city) {
    // URL API dengan kota dan API key, menggunakan satuan metrik (Celsius)
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=id`;
    
    // Reset pesan error
    errorMessageDisplay.textContent = '';
    weatherResult.style.display = 'none';

    try {
        const response = await fetch(url);
        
        // Cek jika respons tidak OK (misalnya kode 404/kota tidak ditemukan)
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("Kota tidak ditemukan. Coba nama kota lain.");
            }
            throw new Error(`Gagal mengambil data. Status: ${response.status}`);
        }

        const data = await response.json();
        displayWeather(data); // Panggil fungsi untuk menampilkan data
    } catch (error) {
        // Tangani error dan tampilkan di UI
        errorMessageDisplay.textContent = error.message;
        console.error("Fetch Error:", error);
    }
}

// Fungsi untuk menampilkan data cuaca di HTML
function displayWeather(data) {
    // Tampilkan elemen hasil
    weatherResult.style.display = 'block';

    // Konversi suhu dari Kelvin ke Celsius (jika tidak menggunakan units=metric)
    // Karena kita sudah pakai units=metric, kita ambil langsung nilainya
    const tempC = Math.round(data.main.temp);
    const description = data.weather[0].description;
    
    cityNameDisplay.textContent = `${data.name}, ${data.sys.country}`;
    temperatureDisplay.textContent = `${tempC}°C`;
    
    // Teks deskripsi dengan huruf awal kapital
    const capitalizedDescription = description.charAt(0).toUpperCase() + description.slice(1);
    descriptionDisplay.textContent = `Kondisi: ${capitalizedDescription}`;
    
    humidityDisplay.textContent = `Kelembaban: ${data.main.humidity}%`;
    windSpeedDisplay.textContent = `Kecepatan Angin: ${data.wind.speed} m/s`;
}

// Event Listener saat tombol "Cari" diklik
searchButton.addEventListener('click', () => {
    const city = cityInput.value.trim(); // Ambil input kota
    if (city) {
        getWeatherData(city);
    } else {
        errorMessageDisplay.textContent = "Mohon masukkan nama kota.";
    }
});

// Event Listener saat tombol Enter ditekan di input
cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        searchButton.click();
    }
});

// Inisialisasi: Tampilkan cuaca di kota default saat halaman dimuat
getWeatherData('Jakarta');