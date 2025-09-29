document.addEventListener('DOMContentLoaded', () => {
    const apiKey = 'I8oHFNsDR4M7AOZGif9NGBecX873pyvzg9jhBnBj'; 
    const apiUrl = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`;

    const dateInput = document.getElementById('date-input');
    const getApodButton = document.getElementById('get-apod');
    const apodTitle = document.getElementById('apod-title');
    const apodDate = document.getElementById('apod-date');
    const apodMedia = document.getElementById('apod-media');
    const apodDescription = document.getElementById('apod-description');

    // Fungsi untuk mengambil data APOD dari API
    async function fetchApod(date) {
        let fetchUrl = apiUrl;
        if (date) {
            fetchUrl += `&date=${date}`;
        }

        try {
            const response = await fetch(fetchUrl);
            if (!response.ok) {
                throw new Error('Gagal mengambil data APOD. Silakan coba lagi.');
            }
            const data = await response.json();
            displayApod(data);
        } catch (error) {
            console.error('Error:', error);
            apodMedia.innerHTML = `<p class="error-message">${error.message}</p>`;
            clearApodInfo();
        }
    }

    function formatDate(isoDate) {
        const date = new Date(isoDate);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    }

    // Fungsi untuk menampilkan data APOD
    function displayApod(data) {
        apodTitle.textContent = data.title || 'Tidak Ada Judul';
        apodDate.textContent = `Tanggal: ${data.date}`;
        apodDescription.textContent = data.explanation || 'Tidak Ada Deskripsi';

        apodMedia.innerHTML = ''; // Hapus konten sebelumnya

        if (data.media_type === 'image') {
            const img = document.createElement('img');
            img.src = data.url;
            img.alt = data.title;
            apodMedia.appendChild(img);
        } else if (data.media_type === 'video') {
            const iframe = document.createElement('iframe');
            iframe.src = data.url;
            iframe.frameBorder = '0';
            iframe.allow = 'encrypted-media';
            iframe.allowFullscreen = true;
            apodMedia.appendChild(iframe);
        }
    }

    // Fungsi untuk membersihkan informasi APOD
    function clearApodInfo() {
        apodTitle.textContent = '';
        apodDate.textContent = '';
        apodDescription.textContent = '';
    }

    // Event listener untuk tombol
    getApodButton.addEventListener('click', () => {
        const selectedDate = dateInput.value;
        fetchApod(selectedDate);
    });

    // Panggil fungsi saat halaman pertama kali dimuat untuk menampilkan APOD hari ini
    fetchApod();
});