document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. EFEK TIRAI TRANSISI HALAMAN (FADE IN/OUT)
    // ==========================================
    const layarTransisi = document.querySelector('.layar-transisi');

    if (layarTransisi) {
        // Buka tirai setelah 0.1 detik
        setTimeout(() => {
            layarTransisi.classList.add('terbuka');
        }, 100);

        const semuaLink = document.querySelectorAll('a');
        semuaLink.forEach(link => {
            link.addEventListener('click', function(e) {
                const tujuan = this.getAttribute('href');
                
                if (!tujuan || tujuan.startsWith('#') || this.target === '_blank') {
                    return; 
                }

                e.preventDefault();
                layarTransisi.classList.remove('terbuka');

                setTimeout(() => {
                    window.location.href = tujuan;
                }, 600);
            });
        });
    }

    // ==========================================
    // 2. EFEK TETESAN TINTA / RIAK AIR
    // ==========================================
    const container = document.getElementById('puddleContainer');
    const inkColors = ['0, 240, 255', '255, 0, 85', '170, 0, 255', '0, 255, 120', '255, 200, 0'];

    function buatRiak(x = null, y = null) {
        if (!container) return;
        const riak = document.createElement('div');
        riak.classList.add('riak');

        const randomColor = inkColors[Math.floor(Math.random() * inkColors.length)];
        riak.style.background = `radial-gradient(circle, rgba(${randomColor}, 0.8) 0%, rgba(${randomColor}, 0) 70%)`;
        riak.style.boxShadow = `0 0 40px rgba(${randomColor}, 0.6)`;

        let ukuran = 0;
        if (x !== null && y !== null) {
            riak.style.left = `${x}px`;
            riak.style.top = `${y}px`;
            ukuran = Math.random() * 200 + 280; 
        } else {
            riak.style.left = `${Math.random() * 100}%`;
            riak.style.top = `${Math.random() * 100}%`;
            ukuran = Math.random() * 300 + 400; 
        }

        riak.style.width = `${ukuran}px`;
        riak.style.height = `${ukuran}px`;

        container.appendChild(riak);
        setTimeout(() => { riak.remove(); }, 6000); 
    }

    window.addEventListener('mousedown', (event) => {
        buatRiak(event.clientX, event.clientY);
    });

    function loopRiakOtomatis() {
        buatRiak();
        const waktuTunggu = Math.random() * 1000 + 1000; 
        setTimeout(loopRiakOtomatis, waktuTunggu);
    }
    loopRiakOtomatis();

    // ==========================================
    // 3. EFEK GELOMBANG CAHAYA KURSOR
    // ==========================================
    const canvas = document.getElementById('fogCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
        let kursorSmooth = { x: canvas.width / 2, y: canvas.height / 2 };
        let riwayatPosisi = [];
        const panjangJejak = 25; 

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        let waktu = 0;
        let ronaWarna = 0;

        function animasiGelombangCahaya() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            waktu += 0.1;  
            ronaWarna += 2; 

            kursorSmooth.x += (mouse.x - kursorSmooth.x) * 0.3;
            kursorSmooth.y += (mouse.y - kursorSmooth.y) * 0.3;

            riwayatPosisi.unshift({ x: kursorSmooth.x, y: kursorSmooth.y });
            if (riwayatPosisi.length > panjangJejak) {
                riwayatPosisi.pop();
            }

            ctx.globalCompositeOperation = 'screen';
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            const jumlahGelombang = 3; 

            for (let w = 0; w < jumlahGelombang; w++) {
                let titikGelombang = [];
                
                for (let i = 0; i < riwayatPosisi.length; i++) {
                    let p = riwayatPosisi[i];
                    let rentangAyunan = i * 0.6; 
                    let offsetX = Math.sin(waktu + i * 0.15 + w * 2) * rentangAyunan;
                    let offsetY = Math.cos(waktu * 0.8 + i * 0.15 + w * 2) * rentangAyunan;
                    
                    titikGelombang.push({ x: p.x + offsetX, y: p.y + offsetY });
                }

                for (let i = 0; i < titikGelombang.length - 1; i++) {
                    ctx.beginPath();
                    let xc = (titikGelombang[i].x + titikGelombang[i + 1].x) / 2;
                    let yc = (titikGelombang[i].y + titikGelombang[i + 1].y) / 2;
                    let prevXc = i === 0 ? titikGelombang[0].x : (titikGelombang[i - 1].x + titikGelombang[i].x) / 2;
                    let prevYc = i === 0 ? titikGelombang[0].y : (titikGelombang[i - 1].y + titikGelombang[i].y) / 2;

                    ctx.moveTo(prevXc, prevYc);
                    ctx.quadraticCurveTo(titikGelombang[i].x, titikGelombang[i].y, xc, yc);

                    let transparansi = 1 - (i / titikGelombang.length);
                    ctx.strokeStyle = `hsla(${(ronaWarna + w * 120) % 360}, 100%, 65%, ${transparansi})`;
                    ctx.lineWidth = Math.max(0.5, 6 - (i * 0.15));
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = ctx.strokeStyle;

                    ctx.stroke();
                }
            }
            requestAnimationFrame(animasiGelombangCahaya);
        }
        animasiGelombangCahaya();
    }

    // ==========================================
    // 4. BACKGROUND MUSIC & TOMBOL MUTE
    // ==========================================
    const backsound = new Audio('lagu latar.mp3'); 
    backsound.loop = true;
    backsound.volume = 0.3; 

    const tombolMute = document.getElementById('tombolMute');
    let isMuted = localStorage.getItem('statusMute') === 'true';
    
    let waktuTersimpan = localStorage.getItem('waktuMusikTerakhir');
    if (waktuTersimpan) {
        backsound.currentTime = parseFloat(waktuTersimpan);
    }

    if (tombolMute) {
        tombolMute.innerHTML = isMuted ? '🔇 MUSIK OFF' : '🔊 MUSIK ON';
    }

    let musikSudahMulai = false;

    function mulaiMusik() {
        if (!musikSudahMulai && !isMuted) {
            backsound.play().catch((e) => console.log("Menunggu interaksi..."));
            musikSudahMulai = true;
        }
    }

    window.addEventListener('mousedown', mulaiMusik);

    window.addEventListener('beforeunload', () => {
        localStorage.setItem('waktuMusikTerakhir', backsound.currentTime);
    });

    if (tombolMute) {
        tombolMute.addEventListener('mousedown', (e) => e.stopPropagation()); 
        tombolMute.addEventListener('click', () => {
            if (backsound.paused || isMuted) {
                backsound.play();
                isMuted = false;
                musikSudahMulai = true;
                tombolMute.innerHTML = '🔊 MUSIK ON';
                localStorage.setItem('statusMute', 'false');
            } else {
                backsound.pause();
                isMuted = true;
                tombolMute.innerHTML = '🔇 MUSIK OFF';
                localStorage.setItem('statusMute', 'true');
            }
        });
    }

    // ==========================================
    // 5. EFEK SUARA TOMBOL INDEX
    // ==========================================
    const efekKlik = new Audio('suara klik.mp3'); 
    const efekTransisi = new Audio('suara wosh.mp3'); 
    const tombolHalUtama = document.querySelector('.tombol-hal-utama');

    if (tombolHalUtama) {
        tombolHalUtama.addEventListener('mousedown', () => {
            efekKlik.currentTime = 0; 
            efekTransisi.currentTime = 0; 
            efekKlik.play();
            efekTransisi.play();
        });
    }

    // ==========================================
    // 6. EFEK MESIN TIK DENGAN SUARA
    // ==========================================
    const textElement = document.querySelector('.typewriter-text');
    const efekKetikMaster = new Audio('suara ketikan.mp3'); 

    if (textElement) {
        const fullText = textElement.getAttribute('data-text'); 
        let currentIndex = 0;
        textElement.innerHTML = ''; 

        function ketikTeks() {
            if (currentIndex < fullText.length) {
                textElement.innerHTML += fullText.charAt(currentIndex);
                currentIndex++;
                
                if (typeof isMuted !== 'undefined' && !isMuted) {
                    let suaraHurufIni = efekKetikMaster.cloneNode();
                    suaraHurufIni.volume = 0.3; 
                    suaraHurufIni.play().catch((e) => {}); 
                }

                const kecepatanKetik = Math.random() * 40 + 30; 
                setTimeout(ketikTeks, kecepatanKetik);
            }
        }
        
        setTimeout(ketikTeks, 1000);
    }

    // ==========================================
    // 7. EFEK MUNCUL SAAT DI-SCROLL
    // ==========================================
    const elemenAnimasi = document.querySelectorAll('.anim-kiri, .anim-kanan, .anim-bawah, .anim-muncul');

    const observerAnimasi = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('tampil-animasi');
            }
        });
    }, { threshold: 0.15 }); 

    elemenAnimasi.forEach(el => observerAnimasi.observe(el));

    // ==========================================
    // 8. SCROLLSPY NAVBAR (SENSOR VISUAL AKURAT)
    // ==========================================
    const sections = document.querySelectorAll('.portfolio-section');
    const navLinks = document.querySelectorAll('.nav-item');

    if (sections.length > 0 && navLinks.length > 0) {
        
        // Pengaturan sensor: akan menyala jika 50% bagian section terlihat di layar
        const opsiSensor = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5 
        };

        const pengamatScroll = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // Jika section ini sedang tampil di layar
                if (entry.isIntersecting) {
                    let idSection = entry.target.getAttribute('id');
                    
                    // 1. Matikan semua kotak kuning
                    navLinks.forEach(link => link.classList.remove('active'));
                    
                    // 2. Nyalakan kotak kuning hanya pada tombol yang href-nya sama dengan id section
                    const tombolAktif = document.querySelector(`.nav-item[href="#${idSection}"]`);
                    if (tombolAktif) {
                        tombolAktif.classList.add('active');
                    }
                }
            });
        }, opsiSensor);

        // Pasang sensor ke semua section portofolio
        sections.forEach(sec => pengamatScroll.observe(sec));
        
        // --- TAMBAHAN: KLIK INSTAN NAVBAR ---
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }

// INI ADALAH PENUTUP UTAMA, JANGAN DIHAPUS ATAU DITAMBAH LAGI DI BAWAHNYA
});