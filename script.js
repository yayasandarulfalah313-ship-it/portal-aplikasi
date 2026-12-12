const defaultApps = [
    { id: 1, name: "IZIN GURU", url: "https://yayasandarulfalah313-ship-it.github.io/izin-guru-ponpes/" },
    { id: 2, name: "SIJAB JADWAL", url: "https://yayasandarulfalah313-ship-it.github.io/jadwal-pembelajaran/" },
    { id: 3, name: "SIJAB ABSENSI", url: "https://yayasandarulfalah313-ship-it.github.io/jadwal-pembelajaran/absensi.html" }
];

function loadApps() {
    const stored = localStorage.getItem('myPortfolioApps');
    return stored ? JSON.parse(stored) : [...defaultApps];
}

function saveApps(apps) {
    localStorage.setItem('myPortfolioApps', JSON.stringify(apps));
}

function renderApps() {
    const apps = loadApps();
    const container = document.getElementById('appList');
    container.innerHTML = '';

    apps.forEach(app => {
        const card = document.createElement('div');
        card.className = 'app-card';
        card.innerHTML = `
            <div>
                <div class="app-name">${app.name}</div>
                <div class="app-url">${app.url}</div>
            </div>
            <div class="btn-group">
                <a href="${app.url}" target="_blank" class="btn btn-primary">Buka Aplikasi</a>
                <button class="btn btn-danger" onclick="deleteApp(${app.id})" title="Hapus">🗑️</button>
            </div>
        `;
        container.appendChild(card);
    });
}

document.getElementById('addAppForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const nameInput = document.getElementById('appName');
    const urlInput = document.getElementById('appUrl');
    
    let url = urlInput.value.trim();
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
    }

    const newApp = { id: Date.now(), name: nameInput.value.trim(), url: url };
    const apps = loadApps();
    apps.push(newApp);
    saveApps(apps);
    
    nameInput.value = '';
    urlInput.value = '';
    renderApps();
    alert('Aplikasi berhasil ditambahkan!');
});

function deleteApp(id) {
    if (confirm('Yakin ingin menghapus aplikasi ini dari daftar?')) {
        let apps = loadApps();
        apps = apps.filter(app => app.id !== id);
        saveApps(apps);
        renderApps();
    }
}

function resetToDefault() {
    if (confirm('Kembalikan ke 3 aplikasi default? Semua aplikasi tambahan akan dihapus.')) {
        saveApps([...defaultApps]);
        renderApps();
    }
}

renderApps();
