const clock = document.getElementById("clock");
const statusTime = document.getElementById("statusTime");
const dateLabel = document.getElementById("date");
const lockScreen = document.getElementById("lockScreen");
const passcodeScreen = document.getElementById("passcodeScreen");
const swipeButton = document.getElementById("swipeButton");
const cancelButton = document.getElementById("cancel");
const dots = [...document.querySelectorAll("#dots span")];
const errorMessage = document.getElementById("errorMessage");
const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupMessage = document.getElementById("popupMessage");
let enteredCode = "";
let toastTimeout;
let touchStartY = null;
// Jam dan tanggal mengikuti waktu perangkat.
function updateClock() {
    const now = new Date();
    const time = now.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    });
    clock.textContent = time;
    statusTime.textContent = time;
    dateLabel.textContent = now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric"
    });
}
updateClock();
setInterval(updateClock, 1000);
// Pindah dari lock screen ke layar passcode.

function openPasscode() {
    if (unlockedScreen.classList.contains("visible")) return;

    lockScreen.classList.add("dismissed");

    passcodeScreen.style.visibility = "visible";
    passcodeScreen.classList.add("visible");

    enteredCode = "";
    renderDots();
    errorMessage.textContent = "";
}


function closePasscode() {
    passcodeScreen.classList.remove("visible");
    passcodeScreen.style.visibility = "hidden";

    lockScreen.classList.remove("dismissed");

    enteredCode = "";
    renderDots();
    errorMessage.textContent = "";
}

swipeButton.addEventListener("click", openPasscode);
cancelButton.addEventListener("click", closePasscode);
// Deteksi gesture swipe pada layar ponsel.
const phone = document.getElementById("phone");
phone.addEventListener("touchstart", event => {
    touchStartY = event.changedTouches[0].clientY;
}, { passive: true });
phone.addEventListener("touchend", event => {
    if (touchStartY === null) return;

    const difference = touchStartY - event.changedTouches[0].clientY;

    if (
        difference > 45 &&
        !passcodeScreen.classList.contains("visible") &&
        !unlockedScreen.classList.contains("visible")
    ) {
        openPasscode();
    }

    else if (
        difference < -70 &&
        passcodeScreen.classList.contains("visible")
    ) {
        closePasscode();
    }

    touchStartY = null;
}, { passive: true });
// Mengisi empat titik passcode.
function renderDots() {
    dots.forEach((dot, index) => {
        dot.classList.toggle("filled", index < enteredCode.length);
    });
}
const unlockedScreen = document.getElementById("unlockedScreen");
const lockAgainButton = document.getElementById("lockAgain");
// Ubah kode passcode sesuai keinginanmu
const correctPasscode = "0418";

function pressNumber(number) {
    if (enteredCode.length >= 4) return;

    enteredCode += number;
    renderDots();

    if (enteredCode.length === 4) {
        const submittedCode = enteredCode;

        setTimeout(() => {
            if (submittedCode === correctPasscode) {

                // Tutup layar passcode sepenuhnya
                passcodeScreen.classList.remove("visible");
                passcodeScreen.style.visibility = "hidden";

                // Tampilkan Home Screen
                unlockedScreen.classList.add("visible");

                enteredCode = "";
                renderDots();
                errorMessage.textContent = "";

            } else {
                errorMessage.textContent = "Incorrect Passcode";
                enteredCode = "";
                renderDots();

                setTimeout(() => {
                    errorMessage.textContent = "";
                }, 1300);
            }
        }, 250);
    }
}

document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        pressNumber(button.dataset.number);
    });
});
// Bisa juga mengetik angka dari keyboard komputer.
document.addEventListener("keydown", event => {
    if (!passcodeScreen.classList.contains("visible"))
        return;
    if (/^\d$/.test(event.key)) {
        pressNumber(event.key);
    }
    if (event.key === "Escape") {
        closePasscode();
    }
});
// Popup notifikasi otomatis.
// Popup notifikasi otomatis.
const notifications = [
    {
        title: "Biru ♡",
        message: "Hii!, I hope you had a wonderful day today.- ..."
    },
    {
        title: "Biru ♡",
        message: "Hey, I just wanted to say hello.- ..."
    },
    {
        title: "Biru ♡",
        message: "Pass codenya 0418."
    }
];

// Cek Monthversary setiap tanggal 18.
const today = new Date();
const startDate = new Date(2026, 3, 18);

if (today.getDate() === 18) {
    const totalMonths =
        (today.getFullYear() - startDate.getFullYear()) * 12 +
        (today.getMonth() - startDate.getMonth());

    const ordinal = (n) => {
        if (n % 100 >= 11 && n % 100 <= 13) return n + "th";
        if (n % 10 === 1) return n + "st";
        if (n % 10 === 2) return n + "nd";
        if (n % 10 === 3) return n + "rd";
        return n + "th";
    };

    notifications[0].message =
        totalMonths === 0
            ? "Happy Monthversary! ♡ Our little story begins today."
            : `Happy ${ordinal(totalMonths)} Monthversary! ♡`;
}

let notificationIndex = 0;
function showPopup() {

    // Jangan tampilkan notifikasi saat sudah masuk aplikasi
    if (
        passcodeScreen.classList.contains("visible") ||
        unlockedScreen.classList.contains("visible") ||
        photosApp.classList.contains("visible")
    ) {
        return;
    }

    const item = notifications[notificationIndex % notifications.length];
    notificationIndex++;

    popupTitle.textContent = item.title;
    popupMessage.textContent = item.message;

    popup.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        popup.classList.remove("show");
    }, 4500);
}
// Jadwalkan popup dengan satu pola agar pemanggilan tidak berulang.
[
    { delay: 8000 },
    { delay: 18000 },
    { delay: 23000 }
].forEach(({ delay }) => {
    setTimeout(showPopup, delay);
});
// Tombol senter dan kamera hanya simulasi visual.
document.getElementById("flashlight").addEventListener("click", event => {
    event.currentTarget.style.background = "#ffffff66";
    setTimeout(() => {
        event.currentTarget.style.background = "";
    }, 800);
});
document.getElementById("camera").addEventListener("click", () => {
    popupTitle.textContent = "Camera";
    popupMessage.textContent = "Kamera ini hanya tampilan demo.";
    popup.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        popup.classList.remove("show");
    }, 3000);
});
document.getElementById("emergency").addEventListener("click", () => {
    errorMessage.textContent = "Emergency (demo only)";
    setTimeout(() => {
        errorMessage.textContent = "";
    }, 1800);
});
lockAgainButton.addEventListener("click", () => {
    unlockedScreen.classList.remove("visible");
    closePasscode();
});
// Perbarui tanggal pada ikon dan widget Calendar secara bersamaan.
function updateCalendarDisplays() {
    const now = new Date();
    const dayShort = document.getElementById("calendarDayShort");
    const dateNumber = document.getElementById("calendarDateNumber");
    const dayElement = document.getElementById("calendarDay");
    const dateElement = document.getElementById("calendarDate");

    if (dayShort) {
        dayShort.textContent = now
            .toLocaleDateString("en-US", { weekday: "short" })
            .toUpperCase();
    }
    if (dateNumber) dateNumber.textContent = now.getDate();

    if (dayElement) {
        dayElement.textContent = now
            .toLocaleDateString("en-US", { weekday: "long" })
            .toUpperCase();
    }
    if (dateElement) dateElement.textContent = now.getDate();
}

updateCalendarDisplays();
setInterval(updateCalendarDisplays, 60 * 1000);
const calendarIcon = document.querySelector('.app-item[data-app="Calendar"]');
const calendarApp = document.getElementById("calendarApp");
const calendarBack = document.getElementById("calendarBack");
const calendarToday = document.getElementById("calendarToday");
const calendarPrevMonth = document.getElementById("calendarPrevMonth");
const calendarNextMonth = document.getElementById("calendarNextMonth");
const calendarMonthTitle = document.getElementById("calendarMonthTitle");
const calendarMonthGrid = document.getElementById("calendarMonthGrid");
const calendarSelectedTitle = document.getElementById("calendarSelectedTitle");
const calendarEventMessage = document.getElementById("calendarEventMessage");
const calendarNow = new Date();
let calendarViewYear = calendarNow.getFullYear();
let calendarViewMonth = calendarNow.getMonth();
let calendarSelectedDate = new Date(calendarNow.getFullYear(), calendarNow.getMonth(), calendarNow.getDate());
function formatCalendarDate(date, options) {
    return date.toLocaleDateString("en-US", options);
}
function renderCalendarPage() {
    const firstDay = new Date(calendarViewYear, calendarViewMonth, 1);
    const daysInMonth = new Date(calendarViewYear, calendarViewMonth + 1, 0).getDate();
    calendarMonthTitle.textContent = formatCalendarDate(firstDay, {
        month: "long",
        year: "numeric"
    });
    calendarMonthGrid.innerHTML = "";
    ["S", "M", "T", "W", "T", "F", "S"].forEach(day => {
        const label = document.createElement("div");
        label.className = "calendar-weekday";
        label.textContent = day;
        calendarMonthGrid.appendChild(label);
    });
    const today = new Date();
    const offset = firstDay.getDay();
    for (let i = 0; i < offset; i++) {
        const blank = document.createElement("div");
        calendarMonthGrid.appendChild(blank);
    }
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(calendarViewYear, calendarViewMonth, day);
        const button = document.createElement("button");
        button.className = "calendar-day";
        button.textContent = day;
        button.type = "button";
        const isToday = date.toDateString() === today.toDateString();
        const isSelected = date.toDateString() === calendarSelectedDate.toDateString();
        if (isToday)
            button.classList.add("is-today");
        if (isSelected)
            button.classList.add("is-selected");
        // Tandai semua tanggal 18 sebagai Jeanne Days
        if (day === 18) {
            button.classList.add("jeanne-day");
        }
        button.addEventListener("click", () => {
            calendarSelectedDate = date;
            renderCalendarPage();
        });
        calendarMonthGrid.appendChild(button);
    }
    calendarSelectedTitle.textContent = formatCalendarDate(calendarSelectedDate, { weekday: "long", month: "long", day: "numeric" });
    const isJeanneDay = calendarSelectedDate.getDate() === 18;
    calendarEventMessage.textContent = isJeanneDay
        ? "❤️ Jeanne Days"
        : "No events scheduled";
}
function openCalendarPage() {
    calendarApp.classList.add("visible");
    renderCalendarPage();
}
function closeCalendarPage() {
    calendarApp.classList.remove("visible");
}
calendarIcon?.addEventListener("click", openCalendarPage);
calendarBack?.addEventListener("click", closeCalendarPage);
calendarPrevMonth?.addEventListener("click", () => {
    calendarViewMonth--;
    if (calendarViewMonth < 0) {
        calendarViewMonth = 11;
        calendarViewYear--;
    }
    renderCalendarPage();
});
calendarNextMonth?.addEventListener("click", () => {
    calendarViewMonth++;
    if (calendarViewMonth > 11) {
        calendarViewMonth = 0;
        calendarViewYear++;
    }
    renderCalendarPage();
});
calendarToday?.addEventListener("click", () => {
    const today = new Date();
    calendarViewYear = today.getFullYear();
    calendarViewMonth = today.getMonth();
    calendarSelectedDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    renderCalendarPage();
});
const photosIcon = document.querySelector('.app-item[data-app="Photos"]');
const photosApp = document.getElementById("photosApp");
const photosBack = document.getElementById("photosBack");
const photosGrid = document.getElementById("photosGrid");
const photoViewer = document.getElementById("photoViewer");
const photoViewerContent = document.getElementById("photoViewerContent");
const photoViewerCaption = document.getElementById("photoViewerCaption");
const photoViewerClose = document.getElementById("photoViewerClose");
const photosCount = document.getElementById("photosCount");
const photosSelect = document.getElementById("photosSelect");
// Isi Library dengan 69 foto berbeda.
const libraryPhotoCount = 69;
const libraryPhotoUrl = index => `photos/foto${index + 1}.jpg`;
if (photosGrid) {
    photosGrid.innerHTML = "";
    for (let index = 0; index < libraryPhotoCount; index++) {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "photo-tile";
        const preview = document.createElement("div");
        preview.className = "photo-placeholder";
        const image = document.createElement("img");
        image.src = libraryPhotoUrl(index);
        image.alt = `Foto ${index + 1}`;
        image.loading = "lazy";
        preview.appendChild(image);
        tile.appendChild(preview);
        photosGrid.appendChild(tile);
        tile.addEventListener("click", () => {
            photoViewerContent.innerHTML = "";
            const largeImage = document.createElement("img");
            largeImage.src = libraryPhotoUrl(index);
            largeImage.alt = `Foto ${index + 1}`;
            photoViewerContent.appendChild(largeImage);
            photoViewerCaption.textContent =
                `Photo ${index + 1} of ${libraryPhotoCount}`;
            photoViewer.classList.add("visible");
        });
    }
    photosCount.textContent = "69 Photos";
}
photosIcon?.addEventListener("click", () => {
    photosApp.classList.add("visible");
});
photosBack?.addEventListener("click", () => {
    photoViewer.classList.remove("visible");
    photosApp.classList.remove("visible");
});
photoViewerClose?.addEventListener("click", () => {
    photoViewer.classList.remove("visible");
});
document.querySelectorAll(".photos-tab").forEach(tab => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".photos-tab").forEach(item => item.classList.remove("active"));
        tab.classList.add("active");
        const view = tab.dataset.view;
        photosCount.textContent =
            view === "Years" ? "Browse by year" :
                view === "Months" ? "Browse by month" :
                    "Your favorite moments";
    });
});
document.querySelectorAll(".photos-nav-item").forEach(item => {
    item.addEventListener("click", () => {
        document.querySelectorAll(".photos-nav-item").forEach(nav => nav.classList.remove("active"));
        item.classList.add("active");
        const page = item.dataset.photosNav;
        photosCount.textContent =
            page === "Albums" ? "Your albums" :
                page === "Collections" ? "Your collections" :
                    page === "Search" ? "Search your photos" :
                        "Your favorite moments";
    });
});
let photosSelecting = false;
photosSelect?.addEventListener("click", () => {
    photosSelecting = !photosSelecting;
    photosSelect.textContent = photosSelecting ? "Cancel" : "Select";
    photosGrid?.classList.toggle("selecting", photosSelecting);
});
const booksIcon = document.querySelector('.app-item[data-app="Books"]');
const booksApp = document.getElementById("booksApp");
const booksBack = document.getElementById("booksBack");
const booksReader = document.getElementById("booksReader");
const booksReaderClose = document.getElementById("booksReaderClose");
const booksReaderTitle = document.getElementById("booksReaderTitle");
const booksReaderAuthor = document.getElementById("booksReaderAuthor");
const booksSearchInput = document.getElementById("booksSearchInput");
const booksPageTitle = document.getElementById("booksPageTitle");
const booksShelf = document.getElementById("booksShelf");
function openBooksApp() {
    booksApp.classList.add("visible");
    booksReader.classList.remove("visible");
}
function closeBooksApp() {
    booksApp.classList.remove("visible");
    booksReader.classList.remove("visible");
}
booksIcon?.addEventListener("click", openBooksApp);
booksBack?.addEventListener("click", closeBooksApp);
// Search books in the library
booksSearchInput?.addEventListener("input", () => {
    const query = booksSearchInput.value.toLowerCase().trim();
    document.querySelectorAll("#booksApp .library-book").forEach(book => {
        const title = book.dataset.book.toLowerCase();
        book.style.display = title.includes(query) ? "" : "none";
    });
});
// Bottom navigation
document.querySelectorAll("#booksApp .books-tab").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll("#booksApp .books-tab").forEach(tab => {
            tab.classList.remove("active");
        });
        button.classList.add("active");
        const tabName = button.dataset.booksTab;
        booksPageTitle.textContent = tabName;
        if (tabName === "Reading Now") {
            booksShelf.style.display = "grid";
            booksShelf.querySelectorAll(".library-book").forEach(book => {
                book.style.display = "";
            });
        }
        else if (tabName === "Library") {
            booksShelf.style.display = "grid";
            booksShelf.querySelectorAll(".library-book").forEach(book => {
                book.style.display = "";
            });
        }
        else if (tabName === "Book Store") {
            booksShelf.style.display = "grid";
            booksShelf.querySelectorAll(".library-book").forEach(book => {
                book.style.display = "";
            });
        }
        else if (tabName === "Search") {
            booksSearchInput.focus();
        }
    });
});
// See All buttons
document.querySelectorAll("#booksApp [data-books-category]").forEach(button => {
    button.addEventListener("click", () => {
        booksPageTitle.textContent = button.dataset.booksCategory;
        booksShelf.style.display = "grid";
    });
});
const readerPageContent = document.getElementById("readerPageContent");
const readerFlipPaper = document.getElementById("readerFlipPaper");
const readerFlipContent = document.getElementById("readerFlipContent");
const readerPageNumber = document.getElementById("readerPageNumber");
const readerFlipNumber = document.getElementById("readerFlipNumber");
const readerPageCounter = document.getElementById("readerPageCounter");
const readerBookType = document.getElementById("readerBookType");
const readerProgressFill = document.getElementById("readerProgressFill");
const readerPrevPage = document.getElementById("readerPrevPage");
const readerNextPage = document.getElementById("readerNextPage");
const readerContentsButton = document.getElementById("readerContentsButton");
const bookLibrary = {
    "The Starry Night": {
        type: "FICTION · NOVEL",
        pages: [
            {
                heading: "Chapter One",
                paragraphs: [
                    [""],
                    [""],
                    [""],
                    [""]
                ]
            },
            {
                heading: "Chapter Two",
                paragraphs: [
                    [""],
                    [""],
                    [""],
                    [""]
                ]
            }
        ]
    },
    "My Beloved": {
        type: "RUTH STEFANOVA",
        pages: [
            {
                heading: "Is to be known, someone loves you, it's me i'm someone.",
                paragraphs: [
                    ["This book belong to,", "heading"],
                    ["22 things i love about you.", "heading"],
                    ["kind-hearted, beautiful, shy, loving, understanding, forgiving, patient, mature, strong, intelligent, humble, respectful, warm, calming, humorous, inspiring, loyal, sincere, hardworking, family-oriented, special, charming."],
                    ["You are the calm to my cha-os. Tell me if you need me and call me if you feelin' alone 'cause i'm here, i'm always right here."]
                ]
            },
            {
                paragraphs: [
                    ["25/03/2026. 00-00; 09/06/2026.", "heading"],
                    ["Volume (1) Journal of self-Expression.", "heading"],
                    ["Tidak dipublikasikan, hanya untuk Ruth Stefanova.", "heading"],
                    ["Biru", "heading"],
                    ["Email: tentangbiiru@gmail.com", "heading"],
                    ["Izinkan saya menceritakan kisah tentang orang yang menyelamatkan hidup saya. Ruth Stefanova atau saya biasa memanggilnya Ute. Dia baik, dia cantik, dia memiliki mata yang paling indah, dia adalah tipe perempuan yang menunduk setiap kali menatap matanya terlalu lama. Dia adalah segalanya yang pernah saya minta. Dia menunjukkan kepada saya bahwa saya pantas untuk dicintai dan dia membuat saya jatuh cinta lagi. Terimakasih dan Maaf adalah kata yang tepat untuk diucapkan pada saat ini untuk segala hal baik yang sudah terjadi dan dilewati. Hari ini apapun yang ada di pikiranmu, siapapun yang bersamamu, menempati hatimu dan kemanapun langkah kakimu akan melangkah. Semoga selalu diberkahi oleh Tuhan dan kedua orangtua mu. Karena aku hanya ingin melihatmu bahagia dengan benar. Terima kasih sudah datang dan memberikan pengalaman yang tidak semua orang bisa alami."]
                ]
            },
            {
                paragraphs: [
                    ["Maret 2026, aku gak pernah kepikiran untuk kenal kamu dengan hal yang terjadi dikehidupanmu, tapi aku selalu yakin apapun yang akan terjadi ataupun itu akan ada sebab akibatnya, itu semua sudah dari apa yang ditetapkan oleh Tuhan. Berawal dari hal yang tidak pernah terpikirkan hingga sekarang, aku bersyukur atas segala hal untuk apa yang pernah terjadi dikehidupan ini, telah dikenalkan oleh kamu yang notabennya berbeda dengan kehidupanku. Semoga kamu dapat menjadi kakak yang baik untuk adik-adik, orangtua, dan keluargamu. Aku bahagia sekali bisa kenal dengan mu, karena banyak hal yang bisa dipelajari, ditemukan, dan hal baik ataupun buruk bisa diambil dari kehidupanmu. Mungkin awal tahun 2026 merupakan tahun yang berat untuk mu tapi mengapa Tuhan memberikan suatu jalan hingga bertemu denganku."],
                    ["“We never know.”", "heading"],
                    ["Mungkin Tuhan ingin menunjukkan sesuatu yang baik dari semua yang sudah aku lalui. Aku juga belum benar-benar tahu apa maksudnya. Tapi aku percaya, setiap hal yang terjadi dalam hidup adalah takdir. Dan sebagai manusia, kita bisa memilih untuk menjadikannya pelajaran agar hidup kita jadi lebih baik dari sebelumnya."]
                ]
            },
            {
                paragraphs: [
                    ["Awal Perkenalan", "heading"],
                    ["Meeting you was one of the best times in my life. I mean, you showed me something i have never felt before. You truly made me fall in love with you without even trying"],
                    ["Jika pertemuan adalah sebuah tragedi, maka tidak ada yang perlu disesali. Jika pertemuan adalah sebuah kebetulan, maka jangan dibuat menjadi kesalahan. Jika pertemuan adalah sebuah hadiah, maka terima saja apapun bentuk dan isinya. Jika pertemuan adalah memberi, maka jangan berharap kembali karena pertemuan itu adalah teka-teki."],
                    ["Virtual Feelings", "heading"],
                    ["“Kayanya setiap orang punya kriterianya. Enggak bisa bohong kalau kita akan terima semua. Manusia gak mungkin serba mau, pasti ada aja maunya. Dalam artian, sebenernya si kata ‘mau’ ini berasal dari hati, ya”", "heading"],
                    ["Tanpa kita sadari, ternyata hati selalu tau maunya apa. Kalau ada orang nyuruh kita untuk, “Ikutin aja kata hati,” atau “Tanya hati lo maunya apa?”, terus kalau kita berlaga bingung, itu sebenernya kita bingung bukan karna kita enggak tau apa yang kita mau. Sebenernya kita bingung karena kita tau yang kita mau itu mustahil. Atau mungkin kalau kita bisa translate dengan makna yang lain adalah “Jatuh cinta dengan orang yang jauh”."],
                    ["“Aku pernah bilang kan kalau kata jauh itu punya makna yang sebenernya beragam. Enggak cuma tentang jarak, tetapi juga tentang kemungkinan. Jauh, gak semua orang mau menempuh perjalanan itu, gak semua orang yakin dengan tujuan yang jauh, karena semua akan berubah seiringan dengan perjalanan itu sendiri. Yang tadinya yakin jadi enggak yakin, yang tadinya sanggup jadi capek. Itu baru tentang jarak itu sendiri ya, belum tentang kemungkinan.”"],
                    ["Tapi ketika ketemu satu orang ini, bahkan ketemunya di internet, kita gak pernah liat depan mata “Dia kayak gimana?”, “Kulitnya kayak apa?”, “Hidungnya kayak gimana?”, “Kalau natap matanya kaya apa?” Kita enggak pernah tau kan, tapi kita bisa jatuh cinta sama dia, entah dari apa. Mungkin dari senyumannya, dari kelucuannya, tingkah random-nya, yang rasanya “Kok di realita gue, gue enggak pernah ketemu orang kayak gitu ya?”"],
                    ["Terus tiba-tiba, tanpa direncanaain, tangan dan hati kita jalan ke dia, nemu dia di internet. Semua yang kita mau ada di dia, di tubuh satu orang. Tapi balik lagi, dia jauh."],
                    ["Dan si jauh ini, semakin kita suka sama dia, kita justru terasa lebih dekat daripada orang yang ada di sekitar kita"],
                    ["“Rasanya deket aja, kayak kenal, kayak kita pernah ketemu, pernah jalan bareng, itu apa ya namanya?”. "],
                    ["Aku selalu bertanya-tanya, “Apakah dulu orang gak pernah kaya gini?”, “Apakah ini semua ada karena ada internet?’” karena internet berhasil melipat jarak yang tadinya sangat panjang jadi “Lumayanlah, meski berjarak tetapi tidak terlalu jauh”"],
                    ["Jadi kesimpulannya, “Yang sempurna memang jauh, ya?”."],
                    ["Gatau, bingung", "heading"],
                    ["Aku enggak tau, dan itu juga alasan kenapa aku menyukainya. Karena aku selalu percaya bahwa akan ada satu orang yang membuatmu merasakan perasaan-perasaan yang enggak biasa, yang aneh, yang ketika orang bertanya kamu akan sangat kebingungan untuk menjawabnya."],
                    ["Aku menyukainya bukan dari pakaian mewah, uang, wajahnya, bukan. Aku menyukainya dari cara ia berbicara. Sifatnya yang selalu ingin tau, menciptakan pertanyaan-pertanyaan baru selalu membuatku kagum. Ia cerdas tapi tidak pernah merasa cerdas. Ia bahkan sering mengeluarkan pertanyaan yang sebenarnya ia sudah tau, tapi tetap ditanyakannya sebab buatnya, menghargai orang lain itu dengan mengapresiasi semua pemikirannya."],
                    ["Aku menyukainya bukan dari pandangan orang terhadapnya, bukan karena banyak orang bilang bahwa ia “Cantik, manis, idaman, sempurna”, bukan. Bukan itu. Tapi bukan berarti aku tidak setuju dengan ucapan orang banyak itu, aku setuju penuh. "],
                    ["Tapi aku menyukainya justru dari caranya memandang persoalan-persoalan yang pelik, dari bagaimana ia menanggapi masalah di hidupnya dengan cara yang santai, bercanda, tetapi sederhana."],
                    ["Aku belum pernah memandang wajahnya dari dekat. Aku juga belum pernah berbicara langsung dengannya, tetapi tiap kali ia berbicara tentang bagaimana hari dan perasaannya di hari itu, sudah cukup buatku mendengarnya. Sebab suaranya yang tenang selalu berubah menjadi lantang bila sudah membicarakan topik kesukaannya."],
                    ["Dulu, tidak pernah sampai pada pemahamanku tentang mereka yang bisa saling merindukan walau tidak pernah saling bertatap sebelumnya. Dulu tidak pernah sampai pada pemikiranku mengapa banyak orang bisa sedemikian rupa menghargai jarak, bahwa yang jauh bisa menguatkan yang di hati karena kasih sayang tiap orang pasti berbeda, bentuk dan rasanya saja yang mungkin sama."],
                    ["Mungkin ada yang berani mengatakan, membongkar seluruh rahasia demi membuat nyaman dan lega perasaannya. Ada juga yang lebih merasa aman bila merawat rasa senang itu sendirian saja. “Yaaa, bahwa gak semua hal perlu disampaikan dan dipasangkan. Bukankah beberapa kehadiran lebih baik diisi tanpa perpisahan?”. Dan dengan diam-diam itu bagian dari rencana. Rencana untuk tidak mendengar jawaban, “Tidak”. Semua berubah ketika aku menyukainya. Aku tidak pernah memahami semua itu sampai aku jatuh cinta dengannya."]
                ]
            },
            {
                paragraphs: [
                    ["Pertemuan Pertama", "heading"],
                    ["Aku yang enggak lagi mencari, tiba-tiba kedatangan tamu yang sesuai sekali sama aku. Dan rasanya menyenangkan. Akhirnya aku bisa melihat banyak warna lagi. Setelah sekian lama aku merasa dunia tuh warnanya gitu-gitu aja. "],
                    ["Kamu datang ke rumah membawa banyak semangat dan harapan baru. Aku yang tadinya sudah biasa aja berurusan sama yang namanya cinta, berubah menjadi sangat antusias. Kamu adalah pengecualian itu. Kamu membuatku kembali jatuh cinta. Kamu membuatku mengerahkan nyali terakhirku untuk percaya lagi sama apa pun yang sedang kita jalanin. "],
                    ["Aku sendiri juga enggak tau kenapa jadi gini. Aku enggak tau kapan pastinya perasaan aku ke kamu berubah menjadi sesuatu yang enggak bisa aku kendalikan. Sesuatu yang aku sendiri enggak bisa pahami. Yang jelas, dari awal aku ketemu kamu, aku enggak pernah berpikir, apalagi sampai berniat untuk jatuh cinta sama kamu. Makanya enggak pernah terlintas sedikit pun di dalam kepalaku untuk melihat, apalagi tertarik sama kamu."],
                    ["Sampai kemudian, mulai datang interaksi-interaksi kecil itu. Dari situ aku sadar kalau ternyata kamu hangat sekali orangnya. Aku pun jadi ngerti kenapa ada banyak orang yang bisa nyaman untuk ngobrol lama sama kamu."],
                    ["Sekarang, aku jadi engga bisa biasa aja ke kamu. Aku terlanjur tau tentang apa saja yang aku suka dari kamu. Aku suka suara kamu yang teduh. Aku suka wajah kamu ketika sedang berbicara denganku. Aku suka bagaimana aku bisa tenang hanya dengan mendengar suaramu dari jauh. Aku suka mencarimu di tengah banyak orang. Aku suka segala bentuk interaksi kita. "],
                    ["Aku sudah enggak bisa lihat kamu dengan pandangan yang biasa aja kayak sebelumnya. Kamu adalah nama yang muncul di pikiranku ketika orang bertanya tentang apa yang aku mau. "],
                    ["Beberapa minggu berlalu, obrolan demi obrolan kita mengisi hari-hariku. Dari pesan singkat yang kadang nyeleneh, cerita keseharian, sampai diskusi panjang tentang mimpi dan masa depan. Tanpa sadar, rasa nyaman itu berubah menjadi suka, dan suka itu pelan-pelan menjelma menjadi rasa rindu yang belum sempat bertemu. "],
                    ["Akhirnya, kami sepakat; April akan menjadi waktu yang tepat. Bulan itu akan menjadi saksi pertemuan pertama, setelah ratusan pesan, tawa di telepon, dan rasa penasaran yang tak terbendung."],
                    ["Maret menutup ceritanya dengan satu janji manis, bahwa sebentar lagi, layar ponsel bukan lagi satu-satunya tempat kita bertatap muka."],
                    ["April datang seperti halaman baru yang selama ini kutunggu. Dari pertemuan pertama, jarak seakan tidak lagi menjadi penghalang. Kata-kata yang dulu hanya berani dikirim lewat layar, kini terucap langsung di hadapanmu."],
                    ["Dan di bulan itu, kamu resmi menjadi pacarku. Rasanya seperti melangkah masuk ke bab baru yang penuh warna; sederhana, tapi hangatnya selalu membekas."],
                    ["Hari-hari setelahnya berjalan seperti cerita yang tak pernah ingin kutamatkan. Ada tawa di sela lelah, ada genggaman tangan yang membuat dunia terasa lebih ringan. Kamu membuat segala hal yang dulu biasa, kini terasa istimewa."],
                    ["Hari ini, aku menulis “Final chapter” bukan untuk mengakhiri.", "heading"],
                    ["Karena jika ini adalah sebuah buku, maka aku ingin setiap bab selanjutnya selalu ada namamu.", "heading"],
                    ["Thank you for being my sun, my moon, and my rainbow", "heading"]
                ]
            },
            {
                paragraphs: [
                    ["If one day kamu choose lo leave me, aku cuma mau kamu tahu kalau I really love all the time we’ve spent together. Semua yang kita lewatin, dari yang simple sampai yang bikin kita sama-sama belajar, itu sangat berarti buat aku."],
                    ["Aku enggak pernah menganggap itu sia-sia, even the moments we didn’t realize were special al that time. Sekarang aku baru sadar, semuanya punya tempat sendiri di hati aku"],
                    ["Kalau nanti kita harus jalan masing-masing, I just hope kamu tahu kalau aku enggak akan pernah nyesel pernah kenal kamu. Because loving you and knowing you itu bagian dari hidup aku yang paling jujur.  "],
                    ["Dan meskipun nanti kita jauh, aku tetap akan mendoakan kamu baik-baik aja. Semoga kamu selalu ketemu hal-hal yang bikin kamu tenang, senang, and at peace with your life."],
                    ["Untuk sekarang, please stay with me when I’m not the version of me that you usually know. Saat mood aku berubah tiba-tiba, saat aku susah buat cerita apa yang sebenarnya aku rasain, saat aku bahkan enggak tahu harus gimana menghadapi semuanya."],
                    ["Temenin aku ya, even when I become quiet. Even when I don’t know how to explain what’s going on in my head. Karena kadang aku cuma butuh seseorang yang tetap ada, tanpa harus selalu mengerti semuanya."],
                    ["Kalau bisa, jangan ke mana-mana dulu. Stay a little longer with me. Karena di antara banyak hal yang bikin aku bingung dan lelah, kamu adalah tempat yang selalu terasa seperti rumah."],
                    ["Di kamu, aku merasa aman. Di kamu, aku merasa diterima. Dan mungkin aku enggak selalu bisa mengungkapkannya dengan baik, but I hope you know how much that means to me."],
                    ["Thank you for being here. Thank you for every little thing you do, for every time you choose to stay, and for every moment you make me feel like I have somewhere to come back to.", "heading"],
                    ["I’m really grateful for you. More than I can put into words.", "heading"]
                ]
            },
        ]
    },
    "Surat Permohonan Maaf": {
        type: "500 · Words",
        pages: [
            {
                paragraphs: [
                    ["Kepada Yts. Hanny Pertiwi aka Biru.", "heading"],
                    ["Pacar dari Jeanne Gumelish.", "heading"],
                    ["Hal : Surat/Essay permohonan maaf.", "heading"],
                    ["Saya yang bertanda tangan di bawah ini:", "heading"],
                    ["Ruth Stefanova aka Jeanne", "heading"],
                    ["Sehubungan dengan tindakan kesalahan dan kelalaian yang Jeanne lakukan, yaitu, kelalaian untuk tidak mematikan DND yang berakhir tidak datang kelas yang di mana kelas tersebut ada kuis pada tanggal 29 Oktober 2026. Jeanne mengaku salah dan menyesal, hal itu seharusnya tidak terjadi yang di mana itu juga akan berimpact pada Jeanne kedepannya, entah baik atau buruk. Jeanne ingin meminta maaf dari lubuk hati Jeanne paling dalam untuk kesalahan dan kelalaian yang Jeanne lakukan."],
                    ["Jeanne paham Biru juga kesal dan kecewa karena Jeanne tidak masuk kelas padahal hari ini ada kuis, dan itu semua terjadi karena kesalahanku dan kelalaianku karena alarm Jeanne yang tidak berbunyi. Padahal hal itu bisa Jeanne cegah dari minggu lalu tapi ternyata Jeanne lupa untuk mematikan Do Not Disturb (DND). Sebenarnya Jeanne sudah memasang alarm tiap kamis dan jumat tapi jadi tidak terdengar karena Jeanne lupa mematikan Do Not Disturb (DND), sehingga alarm yang seharusnya membangunkan Jeanne tidak berbunyi sama sekali. Jeanne sadar, ini bukan hal yang bisa Jeanne jadikan alasan untuk membenarkan tindakan Jeanne. Ini murni karena kurang telitinya dan kelalaian Jeanne dalam mengatur hal-hal sederhana yang seharusnya sudah menjadi tanggung jawab Jeanne."],
                    ["Jeanne benar-benar menyesal karena hal itu terjadi. Jeanne harap Biru merasa bahwa Jeanne menganggap enteng tanggung jawab Jeanne sebagai mahasiswa maupun perasaan Biru sebagai pacar Jeanne. Jeanne tau Biru peduli banget sama Jeanne dan selalu ingin Jeanne lebih bertanggung jawab. Maka dari itu, rasanya sedih banget ketika Jeanne tau kelalaian Jeanne hari ini bikin Biru kesal. Jeanne benar-benar menyesal karena kelalaian kecil itu berdampak besar, bukan hanya pada absen kehadiran Jeanne di kelas tapi juga terhadap nilai kuis Jeanne dan materi yang seharusnya Jeanne dapatkan di kelas hari ini yang di mana senin depan Jeanne UTS. Jeanne seharusnya lebih teliti dan bertanggung jawab, terutama Jeanne sendiri sudah tau ada kuis pada tanggal 29 Oktober 2026. Seharusnya Jeanne memastikan alarm aktif dan juga mematikan Do Not Disturb (DND), atau tidur lebih cepat."],
                    ["Yang paling membuat Jeanne menyesal adalah Jeanne tau Jeanne sudah membuat Biru kecewa dan kesal. Jeanne tau Biru peduli sekali pada Jeanne, pada kuliah Jeanne, dan pada masa depan Jeanne. Padahal Biru sendiri selalu mengingatkan Jeanne untuk lebih bertanggung jawab, dan Jeanne sangat menghargai itu. Karena itu, Jeanne juga merasa sangat berat dan sedih ketika Jeanne tau kelalaian Jeanne hari ini membuat Biru kesal dan kecewa. Jeanne sendiri tidak ingin Biru merasa usaha Jeanne kurang serius, atau merasa bahwa Jeanne tidak menghargai kesempatan dan tanggung jawab yang Jeanne miliki."],
                    ["Jeanne minta maaf ya. Maaf sudah membuat Biru kecewa, khawatir, dan kesal. Jeanne sangat sayang Biru. Jeanne harap dan tidak ingin kesalahan kecil seperti ini merusak kepercayaan yang sudah Biru berikan pada Jeanne. Jeanne berjanji akan belajar dari kejadian ini dan menjadi pribadi yang lebih bertanggung jawab. Terima kasih sudah selalu peduli, meskipun Jeanne tau Biru sedang kesal sekarang. Jeanne berharap Biru bisa memberi Jeanne kesempatan untuk memperbaiki diri dan membuktikan bahwa Jeanne sungguh-sungguh menyesali kesalahanku."],
                    ["Dengan permintaan maaf yang tulus dan penuh sayang, "],
                    ["Jeanne."]
                ]
            }
        ]
    },
    "Ocean of Dreams": {
        type: "POETRY · COLLECTION",
        pages: [
            {
                heading: "I. The Ocean",
                paragraphs: [
                    ["Some people feel like the ocean. Deep, endless, and sometimes impossible to understand. Aku tidak pernah tahu bagaimana seseorang bisa datang ke dalam hidupku dan perlahan mengubah begitu banyak hal. Bagaimana percakapan sederhana bisa menjadi sesuatu yang kutunggu, bagaimana kehadiran seseorang bisa membuat hari-hari biasa terasa lebih istimewa. Seperti laut, perasaan ini tidak selalu tenang. Ada hari ketika semuanya terasa begitu indah, ada pula saat ombak datang membawa ketakutan, keraguan, dan hal-hal yang tidak selalu bisa dijelaskan. Namun, aku belajar bahwa mencintai seseorang bukan berarti harus selalu memahami setiap bagiannya. Terkadang, cukup dengan bersedia mengenal lebih dalam, bahkan ketika ada bagian yang belum sepenuhnya kita mengerti. Dan jika aku harus menggambarkan perasaanku saat itu, mungkin aku akan menyebutnya laut. Luas, dalam, dan penuh dengan hal-hal yang masih ingin kutemukan."]
                ]
            },
            {
                heading: "II. The Moon",
                paragraphs: [
                    ["The moon has always been beautiful, even from a distance. Ada sesuatu tentang bulan yang membuatku selalu ingin menatapnya sedikit lebih lama. Ia tidak selalu terlihat utuh, terkadang hanya separuh, terkadang bahkan tidak terlihat sama sekali. Namun, keberadaannya tidak pernah kehilangan keindahannya. Mungkin manusia juga seperti itu. Kita tidak selalu bisa memberikan seluruh hal yang kita punya. Ada hari ketika kita lelah, ada waktu ketika kita tidak punya banyak kata, dan ada saat ketika dunia terasa terlalu ramai untuk sekadar menjelaskan apa yang sedang kita rasakan. Namun, aku ingin percaya bahwa kasih sayang tidak harus selalu hadir dalam bentuk yang besar. Terkadang, ia sesederhana sebuah pesan singkat, suara yang familiar, perhatian kecil, atau seseorang yang tetap berusaha memahami meskipun kita sedang tidak baik-baik saja. Seperti bulan, seseorang tidak harus selalu berada tepat di samping kita untuk membuat malam terasa lebih hangat. Dan mungkin, salah satu hal terindah dari mencintai adalah menemukan seseorang yang tetap ingin kita pandangi, bahkan setelah kita mengenalnya lebih jauh."]
                ]
            },
            {
                heading: "III. Returning",
                paragraphs: [
                    ["Sometimes, returning is not about going back to where we started. It's about choosing where we want to stay. Aku pernah berpikir bahwa hubungan yang baik adalah hubungan yang tidak pernah kehilangan arah. Bahwa dua orang yang saling menyayangi seharusnya selalu tahu bagaimana caranya membuat segalanya baik-baik saja. Namun, semakin jauh perjalanan ini, semakin aku mengerti bahwa tidak semua hari akan berjalan seperti yang kita harapkan. Ada perbedaan pendapat, kesalahpahaman, keheningan, dan hal-hal kecil yang terkadang membuat kita lupa bahwa kita berada di sisi yang sama. Tetapi bukankah itu bagian dari perjalanan?. Bagiku, kembali bukan selalu tentang menemukan seseorang setelah kehilangan. Terkadang, kembali adalah tentang dua orang yang setelah melewati hari yang panjang, tetap ingin saling menggenggam. Tetap ingin berbicara, memperbaiki, dan mencoba memahami satu sama lain. Aku tidak ingin menjanjikan bahwa semuanya akan selalu mudah. Aku hanya berharap, ketika keadaan tidak lagi terasa sederhana, kita tidak lupa alasan mengapa kita memulai semuanya. Because love is not only about finding each other. It's about choosing each other, over and over again."]
                ]
            },
            {
                heading: "IV. The Unwritten",
                paragraphs: [
                    ["Tapi kalau ada yang bertanya, meskipun hubungan kami masih berjalan, aku tidak pernah ingin menganggapnya sebagai sesuatu yang biasa saja. Mengenalnya, aku pernah merasa sangat hidup. Aku merasa dicintai, dihargai, dan berarti. Bahkan di hari-hari sederhana, kehadirannya selalu punya cara untuk membuat segalanya terasa lebih baik. Aku tidak tahu akan sejauh apa kami berjalan. Aku juga tidak tahu apa yang menunggu di depan. Tapi untuk sekarang, aku ingin menikmati setiap bagian dari perjalanan ini. Maybe I don't need to know how our story ends. Maybe I just need to be grateful that we're still writing it. Terima kasih karena masih memilih untuk tinggal. Terima kasih karena masih menjadi bagian dari hari-hariku, bahkan dalam hal-hal kecil yang mungkin tidak selalu kusadari. Dan jika suatu hari nanti aku memutar kembali semua kenangan ini, aku ingin mengingat bahwa di antara begitu banyak hal yang pernah terjadi, ada seseorang yang dengannya aku pernah merasa segalanya."]
                ]
            }
        ]
    }
};
let currentBookTitle = "";
let currentBookPage = 0;
let isTurningPage = false;
let turnTimeout = null;
function renderReaderPage() {
    const book = bookLibrary[currentBookTitle];
    if (!book)
        return;
    const page = book.pages[currentBookPage];
    readerPageContent.innerHTML = "";
    const heading = document.createElement("h3");
    heading.textContent = page.heading;
    readerPageContent.appendChild(heading);
    page.paragraphs.forEach(([text, style]) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        if (style === "heading")
            paragraph.classList.add("quote");
        if (style === "poem")
            paragraph.classList.add("poem");
        readerPageContent.appendChild(paragraph);
    });
    readerPageNumber.textContent = currentBookPage + 1;
    readerPageCounter.textContent =
        `Page ${currentBookPage + 1} of ${book.pages.length}`;
    readerBookType.textContent = book.type;
    readerProgressFill.style.width =
        `${((currentBookPage + 1) / book.pages.length) * 100}%`;
    readerPrevPage.disabled = currentBookPage === 0;
    readerNextPage.disabled = currentBookPage === book.pages.length - 1;
}
function openBook(title) {
    if (!bookLibrary[title])
        return;
    currentBookTitle = title;
    currentBookPage = 0;
    isTurningPage = false;
    if (turnTimeout)
        clearTimeout(turnTimeout);
    readerFlipPaper.classList.remove("turn-forward", "turn-backward");
    readerFlipPaper.style.display = "none";
    booksReaderTitle.textContent = title;
    booksReader.classList.add("visible");
    booksReader.scrollTop = 0;
    renderReaderPage();
}
function turnBookPage(direction) {
    const book = bookLibrary[currentBookTitle];
    if (!book || isTurningPage)
        return;
    const nextIndex = currentBookPage + direction;
    if (nextIndex < 0 || nextIndex >= book.pages.length)
        return;
    isTurningPage = true;
    // Simpan isi halaman lama untuk lembar yang akan berputar.
    readerFlipContent.innerHTML = readerPageContent.innerHTML;
    readerFlipNumber.textContent = currentBookPage + 1;
    readerFlipPaper.style.display = "block";
    readerFlipPaper.classList.remove("turn-forward", "turn-backward");
    // Paksa browser memulai ulang animasi.
    void readerFlipPaper.offsetWidth;
    currentBookPage = nextIndex;
    renderReaderPage();
    readerFlipPaper.classList.add(direction > 0 ? "turn-forward" : "turn-backward");
    turnTimeout = setTimeout(() => {
        readerFlipPaper.classList.remove("turn-forward", "turn-backward");
        readerFlipPaper.style.display = "none";
        isTurningPage = false;
    }, 580);
}
readerPrevPage?.addEventListener("click", () => turnBookPage(-1));
readerNextPage?.addEventListener("click", () => turnBookPage(1));
readerContentsButton?.addEventListener("click", () => {
    const book = bookLibrary[currentBookTitle];
    if (!book)
        return;
    const chapters = book.pages
        .map((page, index) => `${index + 1}. ${page.heading}`)
        .join("\n");
    alert(`${currentBookTitle}\n\n${chapters}`);
});
booksReaderClose?.addEventListener("click", () => {
    booksReader.classList.remove("visible");
    readerFlipPaper.classList.remove("turn-forward", "turn-backward");
    readerFlipPaper.style.display = "none";
    if (turnTimeout)
        clearTimeout(turnTimeout);
    isTurningPage = false;
});
// Gunakan satu listener untuk semua cover buku.
booksApp?.addEventListener("click", event => {
    const bookButton = event.target.closest("[data-book]");
    if (!bookButton || !booksApp.contains(bookButton))
        return;
    openBook(bookButton.dataset.book);
});
/* =========================
   APPLE MAPS
   Data tempat dan foto diisi manual
========================= */

const mapsApp = document.getElementById("mapsApp");
const mapsBack = document.getElementById("mapsBack");
const mapsSearch = document.getElementById("mapsSearch");
const mapsClear = document.getElementById("mapsClear");
const mapsCityTitle = document.getElementById("mapsCityTitle");
const mapsCityDescription = document.getElementById("mapsCityDescription");
const mapsPlaces = document.getElementById("mapsPlaces");

let appleMap = null;
let currentMapCity = "jakarta";
let mapsMarkers = [];
let mapRenderId = 0;
const mapsGeocodeCache = {};

/*
  Tambahkan atau ubah informasi tempat di bagian ini.
  coords menggunakan format [latitude, longitude].
  photo menggunakan alamat file foto di folder proyek.
*/
const cityLocations = {
    jakarta: {
        title: "Jakarta, Indonesia",
        description: "Jelajahi tempat-tempat favorit di Jakarta.",
        center: [-6.2088, 106.8456],
        zoom: 12,
        places: [
            {
                name: "Duri Station",
                category: "Stasiun Kereta",
                address: "Jl. Duri Utara, Duri Utara, Tambora, Jakarta Barat, DKI Jakarta",
                description: "Stasiun kereta api yang melayani perjalanan KRL Commuter Line.",
                hours: "Buka 24 jam",
                phone: "-",
                website: "https://id.wikipedia.org/wiki/Stasiun_Duri",
                rating: "3,7",
                coords: [-6.1497, 106.8070],
                photo: "images/jakarta/duri-station.jpg",
                photos: [
                            "images/jakarta/djakarta/duri-station1.jpg",
                            "images/jakarta/djakarta/duri-station2.jpg",
                            "images/jakarta/djakarta/duri-station3.jpg"
                        ]
            },
            {
                name: "AEON Emporium Pluit",
                category: "Pusat Perbelanjaan",
                address: "Jl. Pluit Selatan Raya, Penjaringan, Jakarta Utara, DKI Jakarta",
                description: "Pusat perbelanjaan dengan berbagai toko, restoran, dan hiburan.",
                hours: "Buka · Tutup pukul 10.00",
                phone: "-",
                website: "-",
                rating: "",
                coords: [-6.1270, 106.7900],
                photo: "images/jakarta/aeon-pluit.jpg",
                photos: [
                            "images/jakarta/djakarta/aeon-pluit1.jpg",
                            "images/jakarta/djakarta/aeon-pluit2.jpg",
                            "images/jakarta/djakarta/aeon-pluit3.jpg",
                            "images/jakarta/djakarta/aeon-pluit4.jpg",
                            "images/jakarta/djakarta/aeon-pluit5.jpg"
                        ]
            },
            {
                name: "Central Park Mall",
                category: "Pusat Perbelanjaan",
                address: "Jl. Letjen S. Parman, Tanjung Duren Selatan, Grogol Petamburan, Jakarta Barat, DKI Jakarta",
                description: "Pusat perbelanjaan dan hiburan di kawasan Jakarta Barat.",
                hours: "Buka · Tutup pukul 10.00",
                phone: "-",
                website: "-",
                rating: "",
                coords: [-6.1768, 106.7900],
                photo: "images/jakarta/central-park.jpg",
                photos: [
                            "images/jakarta/djakarta/central-park1.jpg",
                            "images/jakarta/djakarta/central-park2.jpg",
                            "images/jakarta/djakarta/central-park3.jpg",
                            "images/jakarta/djakarta/central-park4.jpg",
                            "images/jakarta/djakarta/central-park5.jpg",
                            "images/jakarta/djakarta/central-park6.jpg",
                            "images/jakarta/djakarta/central-park7.jpg",
                            "images/jakarta/djakarta/central-park8.jpg",
                            "images/jakarta/djakarta/central-park9.jpg"
                        ]
            },
            {
                name: "Tanah Abang Station",
                category: "Pusat Perbelanjaan",
                address: "RT.7/RW.4, Kp. Bali, Kecamatan Tanah Abang, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10250",
                description: "Pusat perbelanjaan dan hiburan di kawasan Jakarta Barat.",
                hours: "Buka 24 jam",
                phone: "-",
                website: "-",
                rating: "",
                coords: [-6.1855436845059195, 106.81083895514418],
                photo: "images/jakarta/tanah-abang.jpg"
            },
            {
                name: "Timezone Emporium Pluit Mall",
                category: "Pusat Hiburan",
                address: "Jl. Pluit Selatan Raya, RT.23/RW.8, Pluit, Kecamatan Penjaringan, Jkt Utara, Daerah Khusus Ibukota Jakarta 14440",
                description: "deskripsi",
                hours: "Buka · Tutup pukul 10.00",
                phone: "02166676572",
                website: "http://www.timezone.co.id/",
                rating: "",
                coords: [-6.127685575640558, 106.79034262378241],
                photo: "images/jakarta/timezone-emporium.jpg",
                photos: [
                            "images/jakarta/djakarta/timezone-emporium1.jpg",
                            "images/jakarta/djakarta/timezone-emporium2.jpg",
                            "images/jakarta/djakarta/timezone-emporium3.jpg"
                        ]
            },
            {
                name: "SevenDot Billiard & Cafe",
                category: "Billiard & Cafe",
                address: "Jl. Sukarjo Wiryopranoto No.24, RT.1/RW.1, Kb. Klp., Kecamatan Gambir, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10120",
                description: "deskripsi",
                hours: "Buka · Tutup pukul 10.00",
                phone: "-",
                website: "-",
                rating: "",
                coords: [-6.160339456229085, 106.82294046611055],
                photo: "images/jakarta/sevendot.jpg",
                photos: [
                            "images/jakarta/djakarta/sevendot1.jpg",
                            "images/jakarta/djakarta/sevendot2.jpg"
                        ]
            },
            {
                name: "Mie Gacoan Jakarta - Gunung Sahari",
                category: "Restoran Mie",
                address: "Jl. Gn. Sahari No.1, RT.1/RW.13, Pademangan Bar., Kec. Pademangan, Jkt Utara, Daerah Khusus Ibukota Jakarta 14420",
                description: "deskripsi",
                hours: "Buka · Tutup pukul 02.00",
                phone: "-",
                website: "-",
                rating: "",
                coords: [-6.131290044610497, 106.83143351254756],
                photo: "images/jakarta/gacoan-gunungsahari.jpg",
                photos: [
                            "images/jakarta/djakarta/gacoan-gunungsahari1.jpg",
                            "images/jakarta/djakarta/gacoan-gunungsahari2.jpg"
                        ]
            },
            {
                name: "Soto Jakarta Bang Udin",
                category: "Restoran Soto",
                address: "Jl. Muwardi No.6, RT.12/RW.2, Grogol, Kec. Grogol petamburan, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11450",
                description: "deskripsi",
                hours: "Tutup · Buka Sab pukul 08.00",
                phone: "081514350552",
                website: "-",
                rating: "",
                coords: [-6.1619513558073455, 106.79686556836849],
                photo: "images/jakarta/soto-jakarta-bangudin.jpg",
                photos: [
                            "images/jakarta/djakarta/soto-jakarta-bangudin1.jpg"
                        ]
            },
            {
                name: "Pecel Lele H.Asmo",
                category: "Restoran Pecel Lele",
                address: "Jl. Muwardi II No.27 7, RT.4/RW.2, Grogol, Kec. Grogol petamburan, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11450",
                description: "deskripsi",
                hours: "Buka · Tutup pukul 01.00",
                phone: "081517206620",
                website: "-",
                rating: "",
                coords: [-6.162431363823122, 106.7964578726063],
                photo: "images/jakarta/pecel-leleasmo.jpg",
                photos: [
                            "images/jakarta/djakarta/pecel-leleasmo1.jpg",
                            "images/jakarta/djakarta/pecel-leleasmo2.jpg"
                        ]
            },
            {
                name: "Cinépolis Mangga Dua Square",
                category: "Bioskop",
                address: "Mangga Dua Square, Lantai 3, Blok A No. 54, Jl. Gn. Sahari No.1, RT.11/RW.6, Ancol, Pademangan, North Jakarta City, Jakarta 14420",
                description: "deskripsi",
                hours: "Buka · Tutup pukul 10.00",
                phone: "081298128966",
                website: "https://cinepolis.co.id/",
                rating: "",
                coords: [-6.1389053784218195, 106.83193039535279],
                photo: "images/jakarta/cinepolis-mds.jpg",
                photos: [
                            "images/jakarta/djakarta/cinepolis-mds1.jpg",
                            "images/jakarta/djakarta/cinepolis-mds2.jpg",
                            "images/jakarta/djakarta/cinepolis-mds3.jpg",
                            "images/jakarta/djakarta/cinepolis-mds4.jpg"
                        ]
            },
            {
                name: "KFC Mangga Dua Square",
                category: "Restoran Cepat Saji",
                address: "Jl. Gn. Sahari No.1, RT.11/RW.6, Ancol, Kec. Pademangan, Jkt Utara, Daerah Khusus Ibukota Jakarta 14420",
                description: "deskripsi",
                hours: "Tutup · Buka Sab pukul 10.00",
                phone: "08117157121",
                website: "-",
                rating: "",
                coords: [-6.137522714434345, 106.83164953953249],
                photo: "images/jakarta/kfc-mds.jpg",
                photos: [
                            "images/jakarta/djakarta/kfc-mds1.jpg",
                            "images/jakarta/djakarta/kfc-mds2.jpg"
                        ]
            },
            {
                name: "The Jaya Pub",
                category: "Pub",
                address: "Gedung Jaya, Jl. M.H. Thamrin No.Kav. 12, RT.10/RW.10, Kb. Sirih, Kec. Menteng, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10250",
                description: "deskripsi",
                hours: "Buka · Tutup pukul 01.00",
                phone: "02131925633",
                website: "-",
                rating: "",
                coords: [-6.186314667601686, 106.82216789535336],
                photo: "images/jakarta/jaya-pub.jpg",
                photos: [
                            "images/jakarta/djakarta/jaya-pub1.jpg",
                            "images/jakarta/djakarta/jaya-pub2.jpg",
                            "images/jakarta/djakarta/jaya-pub3.jpg"
                        ]
            }
            ,{
                name: "ITC Mangga Dua",
                category: "Pusat Perbelanjaan",
                address: "Jl. Mangga Dua Raya, RT.11/RW.5, Ancol, Kec. Pademangan, Jkt Utara, Daerah Khusus Ibukota Jakarta 14430",
                description: "deskripsi",
                hours: "Buka · Tutup pukul 10.00",
                phone: "0216017771",
                website: "https://www.itcshoppingfestival.com/itc-mangga-dua/",
                rating: "",
                coords: [-6.135509146294666, 106.82444808186054],
                photo: "images/itc-mangga-dua.jpg"
            }
            ,{
                name: "Pasar Senen",
                category: "Pusat Perbelanjaan",
                address: "Jl. Pasar Senen No.3, RT.10/RW.2, Senen, Kec. Senen, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10410",
                description: "deskripsi",
                hours: "Buka · Tutup pukul 01.00",
                phone: "-",
                website: "http://senenjaya1.com/",
                rating: "",
                coords: [-6.172627622817455, 106.84130845299832],
                photo: "images/pasar-senen.jpg"
            },
            {
                name: "Warmindo Jangkung",
                category: "Restoran Mie",
                address: "Jl. Pluit Sel. No.25-28, RT.3/RW.9, Pluit, Kecamatan Penjaringan, Jkt Utara, Daerah Khusus Ibukota Jakarta 14450",
                description: "deskripsi",
                hours: "Buka 24 jam",
                phone: "-",
                website: "-",
                rating: "",
                coords: [-6.123534866867563, 106.7977014183054],
                photo: "images/jakarta/warmindo-jangkung.jpg",
                photos: [
                            "images/jakarta/djakarta/warmindo-jangkung1.jpg",
                            "images/jakarta/djakarta/warmindo-jangkung2.jpg"
                        ]
            },
            {
                name: "Sogogi Shabu & Grill Mangga Besar",
                category: "Restoran",
                address: "Jl. Mangga Besar XIII No.111B, RT.2, Mangga Dua Sel., Kecamatan Sawah Besar, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 11170",
                description: "deskripsi",
                hours: "Segera tutup · 22.00 · Buka Sab pukul 12.00",
                phone: "081288999524",
                website: "https://sogogi.id/",
                rating: "",
                coords: [-6.1478280197356705, 106.82685736651713],
                photo: "images/jakarta/sogogi-mangga-besar.jpg",
                photos: [
                            "images/jakarta/djakarta/sogogi-mangga-besar1.jpg",
                            "images/jakarta/djakarta/sogogi-mangga-besar2.jpg",
                            "images/jakarta/djakarta/sogogi-mangga-besar3.jpg"
                        ]
            },
            {
                name: "Kopi Kenangan - Ruko Gedong Panjang Jakarta Utara",
                category: "Kedai Kopi",
                address: "KLM, Jl. Gedong Panjang No.46, RT.2/RW.9, Penjaringan, Kecamatan Penjaringan, Jkt Utara, Daerah Khusus Ibukota Jakarta 14440",
                description: "deskripsi",
                hours: "Buka 24 jam",
                phone: "-",
                website: "http://www.kopikenangan.com/",
                rating: "",
                coords: [-6.129812283945109, 106.80550451651783],
                photo: "images/jakarta/kopi-kenangan-gedongpanjang.jpg",
                photos: [
                            "images/jakarta/djakarta/kopi-kenangan-gedongpanjang1.jpg",
                            "images/jakarta/djakarta/kopi-kenangan-gedongpanjang2.jpg",
                            "images/jakarta/djakarta/kopi-kenangan-gedongpanjang3.jpg"
                        ]
            },
            {
                name: "Gereja Katolik Paroki Stella Maris, Pluit",
                category: "Gereja Katolik",
                address: "Jl. Taman Pluit Permai Timur No.17, RT.4/RW.5, Pluit, Kecamatan Penjaringan, Jkt Utara, Daerah Khusus Ibukota Jakarta 14450",
                description: "deskripsi",
                hours: "Tutup · Buka Sab pukul 08.00",
                phone: "0216691642",
                website: "http://www.stellamarispluit.org/",
                rating: "",
                coords: [-6.112628425556828, 106.79173438983888],
                photo: "images/jakarta/stella-maris.jpg",
                photos: [
                            "images/jakarta/djakarta/stella-maris1.jpg",
                            "images/jakarta/djakarta/stella-maris2.jpg",
                            "images/jakarta/djakarta/stella-maris3.jpg",
                            "images/jakarta/djakarta/stella-maris4.jpg"
                        ]
            },
            {
                name: "Baywalk Mall",
                category: "Pusat Perbelanjaan",
                address: "Jl. Pluit Karang Ayu Barat Blok B1, RT.20/RW.2, Pluit, Kecamatan Penjaringan, Jkt Utara, Daerah Khusus Ibukota Jakarta 14450",
                description: "deskripsi",
                hours: "Segera tutup · 22.00 · Buka Sab pukul 10.00",
                phone: "02129628000",
                website: "https://www.baywalkmall.com/",
                rating: "",
                coords: [-6.107288199173958, 106.77927895302473],
                photo: "images/jakarta/bay-walk.jpg",
                photos: [
                            "images/jakarta/djakarta/bay-walk1.jpg",
                            "images/jakarta/djakarta/bay-walk2.jpg",
                            "images/jakarta/djakarta/bay-walk3.jpg",
                            "images/jakarta/djakarta/bay-walk4.jpg"
                        ]
            },
            {
                name: "Matchaman",
                category: "Kedai Kopi",
                address: "Jl. Sultan Hasanudin No.2, RT.3/RW.1, Melawai, Kec. Kby. Baru, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12160",
                description: "deskripsi",
                hours: "Segera tutup · 22.00 · Buka Sab pukul 09.00",
                phone: "-",
                website: "https://www.instagram.com/matchaman____?igsh=MWZscGxxMHdzaW4zZA==",
                rating: "",
                coords: [-6.2430073231471805, 106.79856745359295],
                photo: "images/jakarta/matchaman-blokm.jpg",
                photos: [
                            "images/jakarta/djakarta/matchaman-blokm1.jpg",
                            "images/jakarta/djakarta/matchaman-blokm2.jpg",
                            "images/jakarta/djakarta/matchaman-blokm3.jpg"
                        ]
            },
            {
                name: "HAKA Dimsum Shop Blok M",
                category: "Restoran Dim Sum",
                address: "Jl. Sultan Hasanuddin Dalam No.3, RT.3/RW.1, Melawai, Kec. Kby. Baru, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12160",
                description: "deskripsi",
                hours: "Buka 24 jam",
                phone: "081519846079",
                website: "https://www.instagram.com/hakadimsum/",
                rating: "",
                coords: [-6.243676494291046, 106.79854705117496],
                photo: "images/jakarta/haka-dimsum-blokm.jpg",
                photos: [
                            "images/jakarta/djakarta/haka-dimsum-blokm1.jpg"
                        ]
            }
        ]
    }
,
    bandung: {
        title: "Bandung, Indonesia",
        description: "Jelajahi tempat-tempat favorit di Bandung.",
        center: [-6.9175, 107.6191],
        zoom: 13,
        places: [
            {
                "name": "The People's cafe PVJ",
                "category": "Tempat",
                "address": "Paris Van Java, Ground Floor (Resort Level, Jl. Sukajadi No.137-139, Cipedes, Kec. Sukajadi, Kota Bandung, Jawa Barat 40162",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 22.00",
                "phone": "081181357580",
                "website": "-",
                "rating": "",
                "coords": [-6.888915566955653, 107.59575619990578],
                "photo": "images/bandung/the-people-s-cafe-pvj.jpg",
                photos: [
                            "images/bandung/dbandung/next.jpg",
                            "images/bandung/dbandung/next.jpg",
                            "images/bandung/dbandung/next.jpg",
                            "images/bandung/dbandung/next.jpg",
                        ]
            },
            {
                "name": "Kisah Manis Dago",
                "category": "Tempat",
                "address": "Jl. Ir. H. Juanda No.98, Lebakgede, Kecamatan Coblong, Kota Bandung, Jawa Barat 40132",
                "description": "-",
                "hours": "Buka · Tutup pukul 23.00",
                "phone": "082127322571",
                "website": "-",
                "rating": "",
                "coords": [-6.89527, 107.61312],
                "photo": "images/bandung/kisah-manis-dago.jpg",
                photos: [
                            "images/bandung/dbandung/kisah-manis-dago1.jpg",
                            "images/bandung/dbandung/kisah-manis-dago2.jpg",
                            "images/bandung/dbandung/kisah-manis-dago3.jpg"
                        ]
            },
            {
                "name": "Pasar Pagi Tegallega",
                "category": "Tempat",
                "address": "3J74+QGC, Jl. Moch. Toha, Ciateul, Kec. Regol, Kota Bandung, Jawa Barat 40252",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 11.00",
                "phone": "-",
                "website": "-",
                "rating": "",
                "coords": [-6.935268683775065, 107.606305981868],
                "photo": "images/bandung/pasar-pagi-tegallega.jpg",
                photos: [
                            "images/bandung/dbandung/pasar-pagi-tegallega2.jpg",
                            "images/bandung/dbandung/pasar-pagi-tegallega3.jpg"
                        ]
            },
            {
                "name": "Foursis Riau",
                "category": "Tempat",
                "address": "Jl. L. L. R.E. Martadinata No.187, Cihapit, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40113.",
                "description": "-",
                "hours": "Buka · Tutup pukul 23.30",
                "phone": "081389958029",
                "website": "-",
                "rating": "",
                "coords": [-6.91123, 107.62759],
                "photo": "images/bandung/foursis-riau.jpg",
                photos: [
                            "images/bandung/dbandung/foursis-riau2.jpg",
                            "images/bandung/dbandung/foursis-riau3.jpg",
                            "images/bandung/dbandung/foursis-riau4.jpg",
                            "images/bandung/dbandung/foursis-riau5.jpg",
                            "images/bandung/dbandung/foursis-riau6.jpg"
                        ]
            },
            {
                "name": "Circle k Cisangkuy",
                "category": "Tempat",
                "address": "Jl. Cisangkuy No.68, RT.02, Cihapit, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40114",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 23.00",
                "phone": "-",
                "website": "-",
                "rating": "",
                "coords": [-6.901561371236854, 107.62121541070375],
                "photo": "images/bandung/circle-k-cisangkuy.jpg"
            },
            {
                "name": "GoGrill-ah Cihampelas",
                "category": "Tempat",
                "address": "Jl. Cihampelas No.60, Tamansari, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40116",
                "description": "-",
                "hours": "Buka · Tutup pukul 21.30",
                "phone": "-",
                "website": "-",
                "rating": "",
                "coords": [-6.90201, 107.60446],
                "photo": "images/bandung/gogrill-ah-cihampelas.jpg",
                photos: [
                            "images/bandung/dbandung/gogrill-ah-cihampelas2.jpg",
                            "images/bandung/dbandung/gogrill-ah-cihampelas3.png"
                        ]
            },
            {
                "name": "Hotel Nalendra",
                "category": "Tempat",
                "address": "Jl. Cihampelas No.225-229, Cipaganti, Kecamatan Coblong, Kota Bandung, Jawa Barat 40131",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Jam operasional belum ditambahkan.",
                "phone": "0222034000",
                "website": "-",
                "rating": "",
                "coords": [-6.88513375803116, 107.60416931070333],
                "photo": "images/bandung/nelendra-hotel-cihampelas.jpg"
            },
            {
                "name": "Kopi Mandja Roastery",
                "category": "Tempat",
                "address": "Jl. Cibuni No.3, Cihapit, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40114",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 22.30",
                "phone": "082117960022",
                "website": "-",
                "rating": "",
                "coords": [-6.906149277249096, 107.62611968001683],
                "photo": "images/bandung/kopi-mandja-roastery.jpg"
            },
            {
                "name": "Paskal Bandung",
                "category": "Tempat",
                "address": "Komplek Paskal Hypersquare, Jl. Pasir Kaliki No.25-27, Kb. Jeruk, Kec. Andir, Kota Bandung, Jawa Barat 40241",
                "description": "-",
                "hours": "Buka · Tutup pukul 22.00",
                "phone": "02286062942",
                "website": "https://23paskal.id/",
                "rating": "",
                "coords": [-6.914860126423241, 107.59760026652422],
                "photo": "images/bandung/paskal-bandung.jpg",
                photos: [
                            "images/bandung/dbandung/paskal-bandung1.jpg",
                            "images/bandung/dbandung/paskal-bandung2.png"
                        ]
            },
            {
                "name": "McDonald's • Istana BEC Bandung",
                "category": "Tempat",
                "address": "Jl. Purnawarman No.13-15, Babakan Ciamis, Kec. Sumur Bandung, Kota Bandung, Jawa Barat 40117",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 23.00",
                "phone": "08111953371",
                "website": "-",
                "rating": "",
                "coords": [-6.908832468946073, 107.60873874932999],
                "photo": "images/bandung/mcdonald-s-bec.jpg",
                photos: [
                            "images/bandung/dbandung/mcdonald-s-bec1.jpg",
                            "images/bandung/dbandung/mcdonald-s-bec2.png",
                            "images/bandung/dbandung/mcdonald-s-bec3.png"
                        ]
            },
            {
                "name": "Studio Family Karaoke BEC",
                "category": "Tempat",
                "address": "Istana BEC, Jl purnawarman 5-17 gedung baru, lt. 3, Babakan Ciamis, Kec. Sumur Bandung, Kota Bandung, Jawa Barat 40117",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 02.00",
                "phone": "02220510389",
                "website": "-",
                "rating": "",
                "coords": [-6.90808, 107.60892],
                "photo": "images/bandung/studio-family-karaoke-bec.jpg",
                photos: [
                            "images/bandung/dbandung/studio-family-karaoke-bec1.jpg",
                            "images/bandung/dbandung/studio-family-karaoke-bec2.png",
                            "images/bandung/dbandung/studio-family-karaoke-bec3.png"
                        ]
                
            },
            {
                "name": "2F Coffee",
                "category": "Tempat",
                "address": "Jl. Lengkong Besar No.99, Paledang, Kec. Lengkong, Kota Bandung, Jawa Barat 40261",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup Sab pukul 05.00",
                "phone": "089520122097",
                "website": "-",
                "rating": "",
                "coords": [-6.926457881378176, 107.61328486467373],
                "photo": "images/bandung/2f-coffee-bandung.jpg",
                photos: [
                            "images/bandung/dbandung/2f-coffee-bandung1.jpg",
                            "images/bandung/dbandung/2f-coffee-bandung2.png",
                            "images/bandung/dbandung/2f-coffee-bandung3.png"
                        ]
            },
            {
                "name": "Four C'S Cafe Eatery",
                "category": "Tempat",
                "address": "Jl. Dipati Ukur No.85, Lebakgede, Kecamatan Coblong, Kota Bandung, Jawa Barat 40132",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 23.30",
                "phone": "081318540265",
                "website": "-",
                "rating": "",
                "coords": [-6.887899559519036, 107.61518229536026],
                "photo": "images/bandung/foursis-dipatiukur.jpg",
                photos: [
                            "images/bandung/dbandung/foursis-dipatiukur1.jpg",
                            "images/bandung/dbandung/foursis-dipatiukur2.png",
                            "images/bandung/dbandung/foursis-dipatiukur3.jpg",
                            "images/bandung/dbandung/foursis-dipatiukur4.png",
                            "images/bandung/dbandung/foursis-dipatiukur5.jpg",
                            "images/bandung/dbandung/foursis-dipatiukur6.png",
                            "images/bandung/dbandung/foursis-dipatiukur7.jpg"
                        ]
            },
            {
                "name": "V Hotel & Residence",
                "category": "Tempat",
                "address": "Jl. Setrawangi, Sukagalih, Kec. Sukajadi, Kota Bandung, Jawa Barat 40163",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Waktu check in: 14.00 - Waktu check out: 12.00",
                "phone": "0222006789",
                "website": "http://www.vhotelresidence.com/",
                "rating": "",
                "coords": [-6.881712316947445, 107.584734424196],
                "photo": "images/bandung/v-hotel-residence-bandung.jpg",
                photos: [
                            "images/bandung/dbandung/v-hotel-residence-bandung1.jpg",
                            "images/bandung/dbandung/v-hotel-residence-bandung2.png",
                            "images/bandung/dbandung/v-hotel-residence-bandung3.jpg",
                            "images/bandung/dbandung/v-hotel-residence-bandung4.png",
                            "images/bandung/dbandung/v-hotel-residence-bandung5.jpg",
                            "images/bandung/dbandung/v-hotel-residence-bandung6.png",
                            "images/bandung/dbandung/v-hotel-residence-bandung7.jpg"
                        ]
            },
            {
                "name": "Pasar Bunga Pandu",
                "category": "Tempat",
                "address": "3HVV+GM4, Jl. Begawan Sempani, Pamoyanan, Kec. Cicendo, Kota Bandung, Jawa Barat 40173",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 21.00",
                "phone": "-",
                "website": "-",
                "rating": "",
                "coords": [-6.906002271250688, 107.59423648186744],
                "photo": "images/bandung/pasar-bunga-pandu.jpg",
                photos: [
                            "images/bandung/dbandung/pasar-bunga-pandu1.jpg"
                        ]
                
            },
            {
                "name": "Calluna All Day",
                "category": "Tempat",
                "address": "Jl. Dr. Cipto No.24, Pasir Kaliki, Kec. Cicendo, Kota Bandung, Jawa Barat 40171",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 23.00",
                "phone": "082114418400",
                "website": "-",
                "rating": "",
                "coords": [-6.90483511965762, 107.60160322604742],
                "photo": "images/bandung/calluna-all-day.jpg",
                photos: [
                            "images/bandung/dbandung/calluna-all-day1.jpg",
                            "images/bandung/dbandung/calluna-all-day2.png",
                            "images/bandung/dbandung/calluna-all-day3.jpg",
                            "images/bandung/dbandung/calluna-all-day4.png",
                            "images/bandung/dbandung/calluna-all-day5.jpg",
                            "images/bandung/dbandung/calluna-all-day6.png",
                            "images/bandung/dbandung/calluna-all-day7.jpg"
                        ]
            },
            {
                "name": "Kopi Cantel",
                "category": "Tempat",
                "address": "Jl. Progo No.34, Citarum, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40115",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 23.00",
                "phone": "-",
                "website": "-",
                "rating": "",
                "coords": [-6.904555368490133, 107.62000018186751],
                "photo": "images/bandung/kopi-cantel-progo.jpg",
                photos: [
                            "images/bandung/dbandung/kopi-cantel-progo1.jpg",
                            "images/bandung/dbandung/kopi-cantel-progo2.png",
                            "images/bandung/dbandung/kopi-cantel-progo3.jpg",
                            "images/bandung/dbandung/kopi-cantel-progo4.png",
                            "images/bandung/dbandung/kopi-cantel-progo5.png"
                        ]
            },
            {
                "name": "Universitas Kristen Maranatha",
                "category": "Tempat",
                "address": "Jl. Prof. drg. Soeria Soemantri No.65, Sukawarna, Kec. Sukajadi, Kota Bandung, Jawa Barat 40164",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Jam operasional belum ditambahkan.",
                "phone": "0222012186",
                "website": "-",
                "rating": "",
                "coords": [-6.885673012662685, 107.58052789536023],
                "photo": "images/bandung/universitas-kristen-maranatha.jpg",
                photos: [
                            "images/bandung/dbandung/universitas-kristen-maranatha1.jpg",
                            "images/bandung/dbandung/universitas-kristen-maranatha2.png",
                            "images/bandung/dbandung/universitas-kristen-maranatha3.jpg",
                            "images/bandung/dbandung/universitas-kristen-maranatha4.png"
                        ]
            },
            {
                "name": "Warunk Mang Aden",
                "category": "Tempat",
                "address": "Jl. Babakan Jeruk 1 No.81C, Sukagalih, Kec. Sukajadi, Kota Bandung, Jawa Barat 40163",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka 24 jam",
                "phone": "082115180071",
                "website": "-",
                "rating": "",
                "coords": [-6.886893058977352, 107.58345318001622],
                "photo": "images/bandung/warunk-mang-aden.jpg",
                photos: [
                            "images/bandung/dbandung/warunk-mang-aden1.jpg"
                        ]
            },
            {
                "name": "Kopi Kenangan - Djunjunan Pasteur Bandung (DT)",
                "category": "Tempat",
                "address": "Jl. Dr. Djunjunan No.126 - 128, Pasteur, Kec. Sukajadi, Kota Bandung, Jawa Barat 40173",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Jam operasional belum ditambahkan.",
                "phone": "08176901743",
                "website": "https://www.kopikenangan.com/",
                "rating": "",
                "coords": [-6.894633363143141, 107.58862622234454],
                "photo": "images/bandung/kopi-kenangan-djunjunan-pasteur.jpg",
                photos: [
                            "images/bandung/dbandung/kopi-kenangan-djunjunan-pasteur1.jpg"
                        ]
            },
            {
                "name": "Gereja Katolik Katedral Santo Petrus, Bandung",
                "category": "Tempat",
                "address": "Jl. Merdeka No.14, Babakan Ciamis, Kec. Sumur Bandung, Kota Bandung, Jawa Barat 40117",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 18.00",
                "phone": "0224235537",
                "website": "http://www.katedralbandung.org/",
                "rating": "",
                "coords": [-6.914590673906164, 107.61058413768832],
                "photo": "images/bandung/saint-peter-s-cathedral-bandung.jpg",
                photos: [
                            "images/bandung/dbandung/saint-peter-s-cathedral-bandung1.jpg",
                            "images/bandung/dbandung/saint-peter-s-cathedral-bandung2.png",
                            "images/bandung/dbandung/saint-peter-s-cathedral-bandung3.jpg",
                            "images/bandung/dbandung/saint-peter-s-cathedral-bandung4.png"
                        ]
            },
            {
                "name": "Tom Sushi • PVJ Mall",
                "category": "Tempat",
                "address": "Paris Van Java Mall, Unit CL - 05, Jl. Sukajadi No.131 - 139, Cipedes, Kec. Sukajadi, Kota Bandung, Jawa Barat 40162",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 22.00",
                "phone": "02282063627",
                "website": "https://instagram.com/tomsushiidn?igshid=YmMyMTA2M2Y=",
                "rating": "",
                "coords": [-6.888827960018394, 107.59592243768843],
                "photo": "images/bandung/tom-sushi-pvj-mall.jpg",
                photos: [
                            "images/bandung/dbandung/tom-sushi-pvj-mall1.jpg"
                        ]
            },
            {
                "name": "Lenscape Studio Bandung (Grandma's House)",
                "category": "Tempat",
                "address": "Jl. Nanas No.38, Sukamaju, Kec. Cibeunying Kidul, Kota Bandung, Jawa Barat 40114",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 22.00",
                "phone": "08211817061",
                "website": "https://linktr.ee/lenscape.idn",
                "rating": "",
                "coords": [-6.911815719832528, 107.63129177816587],
                "photo": "images/bandung/lenscape-studio-bandung-grandma-s-house.jpg",
                photos: [
                            "images/bandung/dbandung/lenscape-studio-bandung-grandma-s-house1.jpg",
                            "images/bandung/dbandung/lenscape-studio-bandung-grandma-s-house2.png",
                            "images/bandung/dbandung/lenscape-studio-bandung-grandma-s-house3.jpg",
                            "images/bandung/dbandung/lenscape-studio-bandung-grandma-s-house4.png",
                            "images/bandung/dbandung/lenscape-studio-bandung-grandma-s-house5.png"
                        ]
                
            },
            {
                "name": "Spesial Soto Boyolali (SSB) Hj Hesti Widodo, Trunojoyo",
                "category": "Tempat",
                "address": "Jl. Trunojoyo No.25, Citarum, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40115",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 21.00",
                "phone": "08112650705",
                "website": "-",
                "rating": "",
                "coords": [-6.902165365160324, 107.61371511956138],
                "photo": "images/bandung/spesial-soto-boyolali-hj-hesti-trunojoyo.jpg",
                photos: [
                            "images/bandung/dbandung/spesial-soto-boyolali-hj-hesti-trunojoyo1.jpg",
                            "images/bandung/dbandung/spesial-soto-boyolali-hj-hesti-trunojoyo2.png"
                        ]
            },
            {
                "name": "Hidden Farm Cafe",
                "category": "Tempat",
                "address": "Jl. Bukit Pakar Utara No.40, Ciburial, Kec. Cimenyan, Kabupaten Bandung, Jawa Barat 40198",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 23.00",
                "phone": "-",
                "website": "https://www.instagram.com/hiddenfarm.cafe?igsh=MWJlOWxhNXhxNjBvdw==",
                "rating": "",
                "coords": [-6.857629351571944, 107.63705548001715],
                "photo": "images/bandung/hidden-farm-plantshop-cafe.jpg",
                photos: [
                            "images/bandung/dbandung/hidden-farm-plantshop-cafe1.jpg",
                            "images/bandung/dbandung/hidden-farm-plantshop-cafe2.png",
                            "images/bandung/dbandung/hidden-farm-plantshop-cafe3.jpg",
                            "images/bandung/dbandung/hidden-farm-plantshop-cafe4.png",
                            "images/bandung/dbandung/hidden-farm-plantshop-cafe5.png"
                        ]
            },
            {
                "name": "Seblak Mamah Saleh",
                "category": "Tempat",
                "address": "Jl. Sukamulya Indah No.39, RT.002/RW.002, Sukagalih, Kec. Sukajadi, Kota Bandung, Jawa Barat 40163",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Tutup · Buka Sab pukul 10.00",
                "phone": "085926243069",
                "website": "-",
                "rating": "",
                "coords": [-6.884988366730278, 107.5863198530311],
                "photo": "images/bandung/seblak-mamah-saleh.jpg"
            },
            {
                "name": "Mie Soobek - Sukajadi",
                "category": "Tempat",
                "address": "Jl. Sarimadu No.28a, Sukawarna, Kec. Sukajadi, Kota Bandung, Jawa Barat 40164",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 21.00",
                "phone": "087834668500",
                "website": "https://miesoobek.blogspot.com/",
                "rating": "",
                "coords": [-6.885633064092453, 107.57357228001656],
                "photo": "images/bandung/mie-soobek-sukajadi.jpg"
            },
            {
                "name": "Fondness",
                "category": "Tempat",
                "address": "Jl. Cimanuk No.5A, Citarum, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40115",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 01.00",
                "phone": "081288992341",
                "website": "http://www.thisismankind.co/",
                "rating": "",
                "coords": [-6.903897576440149, 107.6204154530319],
                "photo": "images/bandung/fondness-bandung.jpg",
                photos: [
                            "images/bandung/dbandung/fondness-bandung1.jpg",
                            "images/bandung/dbandung/fondness-bandung2.png",
                            "images/bandung/dbandung/fondness-bandung3.png",
                            "images/bandung/dbandung/fondness-bandung4.png",
                            "images/bandung/dbandung/fondness-bandung5.png",
                            "images/bandung/dbandung/fondness-bandung6.png"
                        ]
            },
            {
                "name": "Peach of Cake",
                "category": "Tempat",
                "address": "Jl. Karangsari No.15A, Pasteur, Kec. Sukajadi, Kota Bandung, Jawa Barat 40161",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 21.00",
                "phone": "087872189155",
                "website": "https://instagram.com/peachofcakeid?igshid=YmMyMTA2M2Y=",
                "rating": "",
                "coords": [-6.880855758952267, 107.59771597310605],
                "photo": "images/bandung/peach-of-cake-bandung.jpg",
                photos: [
                            "images/bandung/dbandung/peach-of-cake-bandung1.jpg"
                        ]
            },
            {
                "name": "Kawan Kopi, Ciumbuleuit",
                "category": "Tempat",
                "address": "Jl. Ciumbuleuit No.177, Ciumbuleuit, Kec. Cidadap, Kota Bandung, Jawa Barat 40141",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 22.00",
                "phone": "085111314830",
                "website": "https://instagram.com/kawankopi.co",
                "rating": "",
                "coords": [-6.868926224930196, 107.6051555685595],
                "photo": "images/bandung/kawan-coffee-bandung.jpg",
                photos: [
                            "images/bandung/dbandung/kawan-coffee-bandung1.jpg",
                            "images/bandung/dbandung/kawan-coffee-bandung2.png",
                            "images/bandung/dbandung/kawan-coffee-bandung3.png",
                            "images/bandung/dbandung/kawan-coffee-bandung4.png",
                            "images/bandung/dbandung/kawan-coffee-bandung5.png"
                        ]
                
            },
            {
                "name": "Lawson Surya Sumantri",
                "category": "Tempat",
                "address": "Jl. Prof. drg. Soeria Soemantri No.53, Sukawarna, Kec. Sukajadi, Kota Bandung, Jawa Barat 40164",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 22.00",
                "phone": "-",
                "website": "-",
                "rating": "",
                "coords": [-6.88667136170738, 107.58155019536038],
                "photo": "images/bandung/lawson-universitas-kristen-maranatha.jpg"
            },
            {
                "name": "Vio Hotel Pasteur",
                "category": "Tempat",
                "address": "Jl. Dr. Djunjunan No.154, Sukagalih, Kec. Sukajadi, Kota Bandung, Jawa Barat 40163",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Waktu check in: 14.00 - Waktu check out: 12.00",
                "phone": "02287775061",
                "website": "https://viohotel.com/vio-pasteur",
                "rating": "",
                "coords": [-6.891882620819684, 107.58218460885315],
                "photo": "images/bandung/vio-hotel-pasteur.jpg",
                photos: [
                            "images/bandung/dbandung/vio-hotel-pasteur1.jpg",
                            "images/bandung/dbandung/vio-hotel-pasteur2.png"
                        ]
                
            },
            {
                "name": "Bergamot",
                "category": "Tempat",
                "address": "Jl. Prof. Dr. Sutami No.118, Sukarasa, Kec. Sukasari, Kota Bandung, Jawa Barat 40152",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 01.00",
                "phone": "081120073119",
                "website": "-",
                "rating": "",
                "coords": [-6.878866119067652, 107.58393806652451],
                "photo": "images/bandung/bergamot-bandung.jpg",
                photos: [
                            "images/bandung/dbandung/bergamot-bandung1.jpg",
                            "images/bandung/dbandung/bergamot-bandung2.png"
                        ]
            },
            {
                "name": "Dimsum Sembilan Ayam",
                "category": "Tempat",
                "address": "Jl. Pasir Kaliki No.170, Pasir Kaliki, Kec. Cicendo, Kota Bandung, Jawa Barat 40173",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 22.00",
                "phone": "08112228213",
                "website": "https://instagram.com/dimsum9ayam?igshid=YmMyMTA2M2Y=",
                "rating": "",
                "coords": [-6.901820469183963, 107.59777103953917],
                "photo": "images/bandung/dimsum-sembilan-ayam.jpg",
                photos: [
                            "images/bandung/dbandung/dimsum-sembilan-ayam-2.jpg",
                            "images/bandung/dbandung/dimsum-sembilan-ayam-3.jpg",
                            "images/bandung/dbandung/dimsum-sembilan-ayam-4.jpg",
                            "images/bandung/dbandung/dimsum-sembilan-ayam-5.jpg"
                        ]                   
            },
            {
                "name": "Noid Coffee",
                "category": "Tempat",
                "address": "Jl. Karangsari No.23, Pasteur, Kec. Sukajadi, Kota Bandung, Jawa Barat 40161",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 22.00",
                "phone": "082211159725",
                "website": "https://www.noidcoffee.com/",
                "rating": "",
                "coords": [-6.880866113513304, 107.5973569241959],
                "photo": "images/bandung/noid-coffee-bandung.jpg"
            },
            {
                "name": "Collection O 10 Sweet Karina Bandung",
                "category": "3-Star Hotel",
                "address": "Jl No.38, Terusan, Babakan Jeruk IV, Bandung, Kota Bandung, Jawa Barat 40163",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Waktu check in: 14.00 - Waktu check out: 12.00",
                "phone": "0222017140",
                "website": "https://www.oyorooms.com/ID/56879/?utm_source=GMB_ID&utm_medium=Organic&utm_campaign=ID_BDG057&latitude=-6.8865134&longitude=107.584501&locale=id",
                "rating": "4.1",
                "coords": [-6.886258358635928, 107.58449173868826],
                "photo": "images/bandung/karina-hotel-pasteur.jpg"
            },
            {
                "name": "Genki Sushi",
                "category": "Tempat",
                "address": "Paskal 23, Jl. Pasir Kaliki, Kebon Jeruk, Andir, Bandung City, West Java 40181",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 22.00",
                "phone": "02220561811",
                "website": "-",
                "rating": "",
                "coords": [-6.915110423225627, 107.59420653740108],
                "photo": "images/bandung/genki-sushi-paskal.jpg"
            },
            {
                "name": "Mimadre Pulolaut - Brisket & Sandwich",
                "category": "Tempat",
                "address": "Jl. Pulolaut No.34, Cihapit, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40114",
                "description": "Informasi tempat belum ditambahkan.",
                "hours": "Buka · Tutup pukul 22.00",
                "phone": "-",
                "website": "https://instagram.com/mi_ma_dre",
                "rating": "",
                "coords": [-6.908851822021293, 107.6230992284261],
                "photo": "images/bandung/mimadre-cihapit.jpg",
                photos: [
                            "images/bandung/dbandung/mimadre-cihapit1.jpg",
                            "images/bandung/dbandung/mimadre-cihapit2.jpg"
                        ]
            }
        ]
    }
};

function getMapsElement(id) {
    return document.getElementById(id);
}

function setMapsText(id, value) {
    const element = getMapsElement(id);
    if (element) element.textContent = value ?? "";
}

function clearMapsMarkers() {
    if (appleMap) {
        mapsMarkers.forEach(marker => appleMap.removeLayer(marker));
    }
    mapsMarkers = [];
}

function renderMapsPlaces(city) {
    if (!mapsPlaces) return;

    mapsPlaces.innerHTML = "";
    const places = cityLocations[city]?.places || [];

    places.forEach(place => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "maps-place-item";

        if (place.photo) {
            const photo = document.createElement("img");
            photo.className = "maps-place-photo";
            photo.src = place.photo;
            photo.alt = place.name;
            photo.loading = "lazy";
            photo.onerror = () => photo.remove();
            item.appendChild(photo);
        }

        const content = document.createElement("div");
        content.className = "maps-place-content";

        const name = document.createElement("div");
        name.className = "maps-place-name";
        name.textContent = place.name;

        const category = document.createElement("div");
        category.className = "maps-place-category";
        category.textContent = place.category || "Tempat";

        const address = document.createElement("div");
        address.className = "maps-place-address";
        address.textContent = `📍 ${place.address || "Alamat belum tersedia"}`;

        const description = document.createElement("div");
        description.className = "maps-place-description";
        description.textContent = place.description || "";

        const hours = document.createElement("div");
        hours.className = "maps-place-hours";
        hours.textContent = `🕒 ${place.hours || "Jam operasional belum tersedia"}`;

        const phone = document.createElement("div");
        phone.className = "maps-place-phone";
        phone.textContent = `☎ ${place.phone || "Nomor telepon belum tersedia"}`;

        content.append(name, category, address, description, hours, phone);
        item.appendChild(content);

        item.addEventListener("click", async () => {
            // Bandung memakai pencarian koordinat otomatis karena data awal hanya berisi nama.
            if (!Array.isArray(place.coords) || place.coords.length !== 2) {
                place.coords = await geocodePlace(place.name, city);
            }

            if (currentMapCity !== city) return;

            if (Array.isArray(place.coords) && appleMap) {
                appleMap.flyTo(place.coords, 17, { duration: 1.2 });
            }

            openMapsPlaceDetails(place, city);
        });

        mapsPlaces.appendChild(item);
    });
}

/* Geocoding hanya digunakan untuk pencarian lokasi di luar daftar manual. */
async function geocodePlace(name, city) {
    const cacheKey = `${city}:${name.toLowerCase()}`;
    if (mapsGeocodeCache[cacheKey] !== undefined) {
        return mapsGeocodeCache[cacheKey];
    }

    const cityData = cityLocations[city];
    if (!cityData) return null;

    const url = new URL("https://photon.komoot.io/api/");
    url.searchParams.set("q", `${name}, ${cityData.title}, Indonesia`);
    url.searchParams.set("lat", cityData.center[0]);
    url.searchParams.set("lon", cityData.center[1]);
    url.searchParams.set("limit", "5");
    url.searchParams.set("lang", "id");

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Geocoding gagal");

        const result = await response.json();
        const feature = (result.features || []).find(item =>
            item.properties?.countrycode === "ID" &&
            item.geometry?.coordinates?.length === 2
        );

        const coords = feature
            ? [feature.geometry.coordinates[1], feature.geometry.coordinates[0]]
            : null;

        mapsGeocodeCache[cacheKey] = coords;
        return coords;
    } catch (error) {
        console.error("Lokasi gagal ditemukan:", name, error);
        mapsGeocodeCache[cacheKey] = null;
        return null;
    }
}

function openMapsPage() {
    if (!mapsApp) return;
    mapsApp.classList.add("visible");

    if (typeof L === "undefined") {
        console.error("Leaflet belum dimuat.");
        return;
    }

    if (!appleMap) {
        const initialCity = cityLocations[currentMapCity] || cityLocations.jakarta;

        appleMap = L.map("appleMap", {
            zoomControl: false,
            attributionControl: true
        }).setView(initialCity.center, initialCity.zoom);

        L.tileLayer(
            "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
            {
                maxZoom: 19,
                attribution: "Tiles &copy; Esri, HERE, Garmin, USGS, and other contributors"
            }
        ).addTo(appleMap);
    }

    window.setTimeout(() => {
        if (!appleMap) return;
        appleMap.invalidateSize(true);
        renderMapsCity(currentMapCity);
    }, 250);
}

function closeMapsPage() {
    mapsApp?.classList.remove("visible");
}

async function renderMapsCity(city) {
    const data = cityLocations[city];
    if (!data || !appleMap) {
        console.warn(`Data kota "${city}" belum tersedia di cityLocations.`);
        return;
    }

    currentMapCity = city;
    const renderId = ++mapRenderId;

    selectedMapsPlace = null;
    setPanel(0);

    if (mapsCityTitle) mapsCityTitle.textContent = data.title;
    if (mapsCityDescription) {
        mapsCityDescription.textContent = `Memuat ${data.places.length} tempat...`;
    }

    document.querySelectorAll(".maps-city").forEach(button => {
        button.classList.toggle("active", button.dataset.city === city);
    });

    clearMapsMarkers();
    appleMap.setView(data.center, data.zoom);
    renderMapsPlaces(city);

    // Tampilkan pin yang koordinatnya sudah tersedia terlebih dahulu.
    let successCount = 0;
    const addedPlaces = new Set();

    function hasValidCoords(place) {
        return Array.isArray(place.coords) &&
            place.coords.length === 2 &&
            Number.isFinite(Number(place.coords[0])) &&
            Number.isFinite(Number(place.coords[1])) &&
            Math.abs(Number(place.coords[0])) <= 90 &&
            Math.abs(Number(place.coords[1])) <= 180;
    }

    function addPlaceMarker(place) {
        if (renderId !== mapRenderId || currentMapCity !== city) return;
        if (!hasValidCoords(place) || addedPlaces.has(place.name)) return;

        const coords = [Number(place.coords[0]), Number(place.coords[1])];
        const marker = L.marker(coords).addTo(appleMap);
        marker.options.placeName = place.name;

        const safeName = String(place.name).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);

        marker.bindPopup(`<b>${safeName}</b>`);
        marker.on("click", () => {
            if (currentMapCity !== city) return;
            openMapsPlaceDetails(place, city);
            setPanel(1);
        });

        mapsMarkers.push(marker);
        addedPlaces.add(place.name);
        successCount++;

        if (mapsCityDescription) {
            mapsCityDescription.textContent =
                `${successCount} dari ${data.places.length} lokasi ditemukan.`;
        }
    }

    

    // Cari koordinat tempat lain di latar belakang. Setiap pin langsung
    // ditambahkan saat koordinatnya ditemukan, tanpa menunggu semua selesai.
    
let nextIndex = 0;
const workerCount = Math.min(3, data.places.length);

async function geocodeWorker() {
    while (nextIndex < data.places.length) {
        if (renderId !== mapRenderId || currentMapCity !== city) return;

        const place = data.places[nextIndex++];

        if (!hasValidCoords(place)) {
            place.coords = await geocodePlace(place.name, city);
        }
    }
}

await Promise.all(
    Array.from({ length: workerCount }, () => geocodeWorker())
);

if (renderId !== mapRenderId || currentMapCity !== city) return;

for (const place of data.places) {
    if (renderId !== mapRenderId || currentMapCity !== city) return;

    addPlaceMarker(place);

    await new Promise(resolve => setTimeout(resolve, 200));
}

if (mapsCityDescription) {
    mapsCityDescription.textContent =
        `${successCount} dari ${data.places.length} lokasi berhasil ditemukan.`;
}

appleMap.invalidateSize(true);
;
}

document.querySelectorAll(".maps-city").forEach(button => {
    button.addEventListener("click", () => {
        renderMapsCity(button.dataset.city);
    });
});

mapsBack?.addEventListener("click", closeMapsPage);

document.querySelector('.app-item[data-app="Maps"]')
    ?.addEventListener("click", openMapsPage);

mapsClear?.addEventListener("click", () => {
    if (!mapsSearch) return;
    mapsSearch.value = "";
    mapsSearch.focus();
});

mapsSearch?.addEventListener("keydown", async event => {
    if (event.key !== "Enter") return;

    const query = mapsSearch.value.trim().toLowerCase();
    if (!query || !appleMap) return;

    const places = cityLocations[currentMapCity]?.places || [];
    const found = places.find(place =>
        place.name.toLowerCase().includes(query)
    );

    if (found) {
        if (!Array.isArray(found.coords) || found.coords.length !== 2) {
            found.coords = await geocodePlace(found.name, currentMapCity);
        }

        if (!found.coords) {
            alert("Koordinat lokasi belum ditemukan. Coba pilih tempat dari daftar.");
            return;
        }

        appleMap.flyTo(found.coords, 17, { duration: 1.2 });
        const marker = mapsMarkers.find(item =>
            item.options.placeName === found.name
        );
        marker?.openPopup();
        openMapsPlaceDetails(found, currentMapCity);
        setPanel(1);
        return;
    }

    const coords = await geocodePlace(query, currentMapCity);
    if (!coords) {
        alert("Lokasi tidak ditemukan. Coba nama tempat yang lebih lengkap.");
        return;
    }

    appleMap.flyTo(coords, 17, { duration: 1.2 });
    L.marker(coords)
        .addTo(appleMap)
        .bindPopup(`<b>${mapsSearch.value.trim()}</b>`)
        .openPopup();
});

getMapsElement("mapsZoomIn")?.addEventListener("click", () => {
    appleMap?.zoomIn();
});

getMapsElement("mapsZoomOut")?.addEventListener("click", () => {
    appleMap?.zoomOut();
});

getMapsElement("mapsLocate")?.addEventListener("click", () => {
    if (!navigator.geolocation) {
        alert("Browser tidak mendukung lokasi.");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        position => {
            const coords = [
                position.coords.latitude,
                position.coords.longitude
            ];

            appleMap?.setView(coords, 16);
            if (appleMap) {
                L.marker(coords)
                    .addTo(appleMap)
                    .bindPopup("Lokasi Anda")
                    .openPopup();
            }
        },
        () => alert("Tidak dapat mengakses lokasi. Periksa izin lokasi browser.")
    );
});

/* =========================
   APPLE MAIL FUNCTIONALITY
========================= */
const mailApp = document.getElementById("mailApp");
const mailPages = {
    inbox: document.getElementById("mailInboxPage"),
    detail: document.getElementById("mailDetailPage"),
    compose: document.getElementById("mailComposePage"),
    more: document.getElementById("mailMorePage")
};
let currentMailFolder = "Inbox";
let currentMail = null;
let mailFilter = "all";
let editingDraftId = null;
let mailMessages = [
    {
        id: 1,
        sender: "Biru",
        email: "biru@gmail.com",
        subject: "Just thinking about you",
        body: "Hey,\n\nI just wanted to say hello.\n\nI hope everything is going well. Maybe we can talk again soon.\n\nSee you!",
        date: "Today",
        folder: "Inbox",
        unread: true,
        star: true
    },
    {
        id: 2,
        sender: "Biru",
        email: "biru@gmail.com",
        subject: "How was your day?",
        body: "Hii!\n\nI hope you had a wonderful day today.\n\nDon't forget to take some rest. Have a good night!\n\nTake care ♡",
        date: "Yesterday",
        folder: "Inbox",
        unread: true,
        star: false
    },
    {
        id: 3,
        sender: "Agoda Customer Service",
        email: "no-replay@agoda.com",
        subject: "Sweet Karina Hotel Pasteur - Bandung",
        body: "Reservasi hotel Anda telah sukses dikonfimasi.\n\nDetail Pesanan:\nCheck-in (05 Des 2026) s/d Check-out (06 Des 2026)\nKamar - Deluxe Double\nJumlah Kamar - 1 Kamar\nTamu per Kamar - Maks. 2 Dewasa",
        date: "Sab, 5 Des - Min, 6 Des",
        folder: "Inbox",
        unread: false,
        star: false
    },
    {
        id: 4,
        sender: "Agoda Customer Service",
        email: "no-replay@agoda.com",
        subject: "Vio Hotel - Bandung",
        body: "Reservasi hotel Anda telah sukses dikonfimasi.\n\nDetail Pesanan:\nCheck-in (07 Nov 2026) s/d Check-out (08 Nov 2026)\nKamar - Superior Double Bed Room\nJumlah Kamar - 1 Kamar\nTamu per Kamar - Maks. 2 Dewasa",
        date: "Sab, 7 Nov - Min, 8 Nov",
        folder: "Inbox",
        unread: false,
        star: true
    },
    {
        id: 5,
        sender: "Tix-ID",
        email: "info@tix-id.com",
        subject: "Spider-Man: Brand New Day",
        body: "Tiket Anda telah sukses dikonfimasi.\n\nDetail Pesanan:\n2 Tiket - A7, A8\n Detail Lokasi:\mMangga Dua Square Cinepolis, Regular, Cinema 4",
        date: "Kam, 30 Jul - 19:45",
        folder: "Inbox",
        unread: false,
        star: false
    },
    {
        id: 6,
        sender: "Traveloka.com",
        email: "booking@traveloka.com",
        subject: "V Hotel & Residence - Bandung",
        body: "Reservasi hotel Anda telah sukses dikonfimasi.\n\nDetail Pesanan:\nCheck-in (09 Jun 2026) s/d Check-out (10 Jun 2026)\nKamar - Deluxe With Balcony\nJumlah Kamar - 1 Kamar\nTamu per Kamar - Maks. 2 Dewasa",
        date: "Sel, 9 Jun - Rab, 10 Jun",
        folder: "Inbox",
        unread: false,
        star: false
    },
    {
        id: 7,
        sender: "Traveloka.com",
        email: "booking@traveloka.com",
        subject: "Nalendra Hotel Cihampelas - Bandung",
        body: "Reservasi hotel Anda telah sukses dikonfimasi.\n\nDetail Pesanan:\nCheck-in (01 Mei 2026) s/d Check-out (02 Mei 2026)\nKamar - Standard Double\nJumlah Kamar - 1 Kamar\nTamu per Kamar - Maks. 2 Dewasa",
        date: "Jum, 1 Mei - Sab, 2 Mei",
        folder: "Inbox",
        unread: false,
        star: false
    }
];
let mailNextId = 7;
// =========================
// PAGE NAVIGATION
// =========================
function showMailPage(page) {
    Object.values(mailPages).forEach(item => {
        item.classList.remove("active");
    });
    mailPages[page].classList.add("active");
}
// =========================
// OPEN MAIL APP
// =========================
function openMailApp() {
    mailApp.classList.add("visible");
    currentMailFolder = "Inbox";
    showMailPage("inbox");
    renderMailMessages();
}
// =========================
// CLOSE MAIL APP
// =========================
function closeMailApp() {
    mailApp.classList.remove("visible");
}
// =========================
// RENDER EMAIL LIST
// =========================
function renderMailMessages() {
    const list = document.getElementById("mailMessageList");
    const empty = document.getElementById("mailEmpty");
    list.innerHTML = "";
    let messages = mailMessages.filter(message => {
        if (currentMailFolder === "VIP") {
            return message.star && message.folder !== "Trash";
        }
        return message.folder === currentMailFolder;
    });
    if (mailFilter === "unread") {
        messages = messages.filter(message => message.unread);
    }
    const search = document.getElementById("mailSearch")
        .value.trim().toLowerCase();
    if (search) {
        messages = messages.filter(message => message.sender.toLowerCase().includes(search) ||
            message.subject.toLowerCase().includes(search) ||
            message.body.toLowerCase().includes(search));
    }
    document.getElementById("mailFolderTitle").textContent =
        currentMailFolder;
    document.getElementById("mailInboxLabel").textContent =
        currentMailFolder;
    empty.classList.toggle("show", messages.length === 0);
    messages.forEach(message => {
        const item = document.createElement("div");
        item.className =
            "mail-message" + (message.unread ? " unread" : "");
        const avatar = document.createElement("div");
        avatar.className = "mail-avatar";
        avatar.textContent = message.sender.charAt(0).toUpperCase();
        const content = document.createElement("div");
        content.className = "mail-message-content";
        const top = document.createElement("div");
        top.className = "mail-message-top";
        const sender = document.createElement("span");
        sender.className = "mail-message-name";
        sender.textContent = message.sender;
        const date = document.createElement("span");
        date.className = "mail-message-date";
        date.textContent = message.date;
        top.append(sender, date);
        const subject = document.createElement("div");
        subject.className = "mail-message-subject";
        subject.textContent = message.subject;
        const preview = document.createElement("div");
        preview.className = "mail-message-preview";
        preview.textContent = message.body;
        content.append(top, subject, preview);
        if (message.star) {
            const star = document.createElement("span");
            star.className = "mail-message-star";
            star.textContent = "★";
            top.appendChild(star);
        }
        item.append(avatar, content);
        item.addEventListener("click", () => {
            openMailDetail(message.id);
        });
        list.appendChild(item);
    });
}
// =========================
// OPEN EMAIL DETAIL
// =========================
function openMailDetail(id) {
    const message = mailMessages.find(item => item.id === id);
    if (!message)
        return;
    currentMail = message;
    message.unread = false;
    document.getElementById("mailDetailSubject").textContent =
        message.subject;
    document.getElementById("mailSenderName").textContent =
        message.sender;
    document.getElementById("mailSenderAddress").textContent =
        message.email;
    document.getElementById("mailSenderAvatar").textContent =
        message.sender.charAt(0).toUpperCase();
    document.getElementById("mailSenderDate").textContent =
        message.date;
    document.getElementById("mailDetailRecipient").textContent =
        message.folder === "Sent" ? message.email : "Me";
    document.getElementById("mailDetailBody").textContent =
        message.body;
    document.getElementById("mailStarToggle").textContent =
        message.star ? "★" : "☆";
    showMailPage("detail");
    renderMailMessages();
}
// =========================
// BACK TO INBOX
// =========================
document.getElementById("mailDetailBack")
    .addEventListener("click", () => {
    showMailPage("inbox");
    renderMailMessages();
});
// =========================
// CHANGE FOLDER
// =========================
function changeMailFolder(folder) {
    currentMailFolder = folder;
    document.getElementById("mailSearch").value = "";
    document.querySelectorAll(".mail-tab").forEach(tab => {
        tab.classList.toggle("active", tab.dataset.folder === folder);
    });
    showMailPage("inbox");
    renderMailMessages();
}
// =========================
// TAB NAVIGATION
// =========================
document.querySelectorAll(".mail-tab").forEach(tab => {
    tab.addEventListener("click", () => {
        const folder = tab.dataset.folder;
        if (folder === "More") {
            showMailPage("more");
            return;
        }
        changeMailFolder(folder);
    });
});
document.querySelectorAll(".mail-folder-list button")
    .forEach(button => {
    button.addEventListener("click", () => {
        changeMailFolder(button.dataset.folder);
    });
});
document.getElementById("mailMoreBack")
    .addEventListener("click", () => {
    showMailPage("inbox");
});
// =========================
// FILTER ALL / UNREAD
// =========================
document.querySelectorAll(".mail-filter-btn")
    .forEach(button => {
    button.addEventListener("click", () => {
        mailFilter = button.dataset.filter;
        document.querySelectorAll(".mail-filter-btn")
            .forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        renderMailMessages();
    });
});
// =========================
// SEARCH EMAIL
// =========================
document.getElementById("mailSearch")
    .addEventListener("input", renderMailMessages);
document.getElementById("mailSearchClear")
    .addEventListener("click", () => {
    document.getElementById("mailSearch").value = "";
    renderMailMessages();
});
// =========================
// COMPOSE EMAIL
// =========================
function openMailCompose() {
    editingDraftId = null;
    document.getElementById("mailTo").value = "";
    document.getElementById("mailCc").value = "";
    document.getElementById("mailSubject").value = "";
    document.getElementById("mailComposeBody").value = "";
    showMailPage("compose");
}
document.getElementById("mailCompose")
    .addEventListener("click", openMailCompose);
// =========================
// CANCEL COMPOSE
// =========================
document.getElementById("mailComposeCancel")
    .addEventListener("click", () => {
    showMailPage("inbox");
});
// =========================
// SAVE DRAFT
// =========================
function saveMailDraft() {
    const to = document.getElementById("mailTo").value.trim();
    const subject = document.getElementById("mailSubject").value.trim();
    const body = document.getElementById("mailComposeBody").value;
    if (!to && !subject && !body.trim()) {
        showMailPage("inbox");
        return;
    }
    const draft = {
        id: editingDraftId || mailNextId++,
        sender: "Me",
        email: "me@example.com",
        to: to,
        cc: document.getElementById("mailCc").value,
        subject: subject || "(No Subject)",
        body: body,
        date: "Just now",
        folder: "Drafts",
        unread: false,
        star: false
    };
    const existing = mailMessages.find(item => item.id === draft.id);
    if (existing) {
        Object.assign(existing, draft);
    }
    else {
        mailMessages.unshift(draft);
    }
    editingDraftId = null;
    alert("Draft saved.");
    changeMailFolder("Drafts");
}
document.getElementById("mailSaveDraft")
    .addEventListener("click", saveMailDraft);
// =========================
// SEND EMAIL SIMULATION
// =========================
document.getElementById("mailSend")
    .addEventListener("click", () => {
    const to = document.getElementById("mailTo").value.trim();
    const subject = document.getElementById("mailSubject").value.trim();
    const body = document.getElementById("mailComposeBody").value;
    if (!to || !to.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }
    if (!subject && !body.trim()) {
        alert("Please enter a subject or message.");
        return;
    }
    const sentMessage = {
        id: mailNextId++,
        sender: "Me",
        email: "me@example.com",
        to: to,
        subject: subject || "(No Subject)",
        body: body,
        date: "Just now",
        folder: "Sent",
        unread: false,
        star: false
    };
    mailMessages.unshift(sentMessage);
    // Hapus draft jika sedang mengedit
    if (editingDraftId) {
        mailMessages = mailMessages.filter(item => item.id !== editingDraftId);
        editingDraftId = null;
    }
    alert("Email sent successfully! (Simulation)");
    changeMailFolder("Sent");
});
// =========================
// OPEN DRAFT FOR EDITING
// =========================
function openDraft(message) {
    editingDraftId = message.id;
    document.getElementById("mailTo").value =
        message.to || "";
    document.getElementById("mailCc").value =
        message.cc || "";
    document.getElementById("mailSubject").value =
        message.subject === "(No Subject)" ? "" : message.subject;
    document.getElementById("mailComposeBody").value =
        message.body;
    showMailPage("compose");
}
// =========================
// STAR / VIP
// =========================
document.getElementById("mailStarToggle")
    .addEventListener("click", () => {
    if (!currentMail)
        return;
    currentMail.star = !currentMail.star;
    document.getElementById("mailStarToggle").textContent =
        currentMail.star ? "★" : "☆";
    renderMailMessages();
});
// =========================
// DELETE EMAIL
// =========================
document.getElementById("mailDetailTrash")
    .addEventListener("click", () => {
    if (!currentMail)
        return;
    if (currentMail.folder === "Trash") {
        mailMessages = mailMessages.filter(item => item.id !== currentMail.id);
    }
    else {
        currentMail.folder = "Trash";
    }
    currentMail = null;
    changeMailFolder("Inbox");
});
// =========================
// REPLY EMAIL
// =========================
document.getElementById("mailReply")
    .addEventListener("click", () => {
    if (!currentMail)
        return;
    openMailCompose();
    document.getElementById("mailTo").value =
        currentMail.email;
    document.getElementById("mailSubject").value =
        "Re: " + currentMail.subject;
});
// =========================
// FORWARD EMAIL
// =========================
document.getElementById("mailForward")
    .addEventListener("click", () => {
    if (!currentMail)
        return;
    openMailCompose();
    document.getElementById("mailSubject").value =
        "Fwd: " + currentMail.subject;
    document.getElementById("mailComposeBody").value =
        "\n\n---------- Forwarded message ----------\n" +
            "From: " + currentMail.sender + "\n" +
            "Subject: " + currentMail.subject + "\n\n" +
            currentMail.body;
});
// =========================
// DRAFT CLICK SUPPORT
// =========================
const originalRenderMailMessages = renderMailMessages;
// Open drafts in compose mode
document.getElementById("mailMessageList")
    .addEventListener("dblclick", event => {
    if (currentMailFolder !== "Drafts")
        return;
    const item = event.target.closest(".mail-message");
    if (!item)
        return;
    const index = [...item.parentElement.children].indexOf(item);
    const drafts = mailMessages.filter(message => message.folder === "Drafts");
    if (drafts[index]) {
        openDraft(drafts[index]);
    }
});
// =========================
// APP HOME SCREEN CONNECTION
// =========================
document.querySelector('.app-item[data-app="Mail"]')
    ?.addEventListener("click", openMailApp);
// INITIAL RENDER
renderMailMessages();
document.getElementById("mailInboxLabel")
    .addEventListener("click", closeMailApp);
/* =========================
   APPLE NOTES JAVASCRIPT
========================= */
const notesApp = document.getElementById("notesApp");
const notesListPage = document.getElementById("notesListPage");
const notesEditorPage = document.getElementById("notesEditorPage");
const notesList = document.getElementById("notesList");
const notesTitle = document.getElementById("notesTitle");
const notesContent = document.getElementById("notesContent");
const notesSearch = document.getElementById("notesSearch");
let notesData = JSON.parse(localStorage.getItem("appleNotesData")) || [
    {
        id: 1,
        title: "Welcome to Notes",
        content: "This is your personal space.\n\nStart writing your thoughts here.",
        date: new Date().toISOString()
    }
];
let activeNoteId = null;
function saveNotesData() {
    localStorage.setItem("appleNotesData", JSON.stringify(notesData));
}
function showNotesPage(page) {
    notesListPage.classList.remove("active");
    notesEditorPage.classList.remove("active");
    page.classList.add("active");
}
function openNotesApp() {
    notesApp.classList.add("visible");
    showNotesPage(notesListPage);
    renderNotes();
}
function closeNotesApp() {
    notesApp.classList.remove("visible");
}
function renderNotes() {
    const keyword = notesSearch.value.toLowerCase();
    const filtered = notesData.filter(note => (note.title + " " + note.content)
        .toLowerCase()
        .includes(keyword));
    notesList.innerHTML = "";
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    filtered.forEach(note => {
        const item = document.createElement("div");
        item.className = "notes-item";
        const date = new Date(note.date);
        const preview = note.content || "No additional text";
        const dateText = date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric"
        });
        const title = document.createElement("h3");
        title.textContent = note.title || "New Note";
        const dateLabel = document.createElement("small");
        dateLabel.textContent = dateText;
        const description = document.createElement("p");
        description.textContent = preview;
        item.append(dateLabel, title, description);
        item.addEventListener("click", () => {
            editNote(note.id);
        });
        notesList.appendChild(item);
    });
    if (filtered.length === 0) {
        notesList.innerHTML =
            '<div class="notes-empty">No Notes Found</div>';
    }
    const count = notesData.length;
    document.getElementById("notesCount").textContent =
        `${count} Notes`;
    document.getElementById("notesFooterCount").textContent =
        `${count} Notes`;
}
function createNote() {
    const note = {
        id: Date.now(),
        title: "",
        content: "",
        date: new Date().toISOString()
    };
    notesData.unshift(note);
    activeNoteId = note.id;
    saveNotesData();
    notesTitle.value = "";
    notesContent.value = "";
    document.getElementById("notesDate").textContent = "Today";
    document.getElementById("notesSaveStatus").textContent = "Saved";
    showNotesPage(notesEditorPage);
    notesTitle.focus();
}
function editNote(id) {
    const note = notesData.find(item => item.id === id);
    if (!note)
        return;
    activeNoteId = id;
    notesTitle.value = note.title;
    notesContent.value = note.content;
    document.getElementById("notesDate").textContent =
        new Date(note.date).toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });
    showNotesPage(notesEditorPage);
}
function updateActiveNote() {
    const note = notesData.find(item => item.id === activeNoteId);
    if (!note)
        return;
    note.title = notesTitle.value;
    note.content = notesContent.value;
    note.date = new Date().toISOString();
    saveNotesData();
    document.getElementById("notesSaveStatus").textContent = "Saved";
}
function backToNotesList() {
    updateActiveNote();
    showNotesPage(notesListPage);
    renderNotes();
}
// Event listeners
document.querySelector('.app-item[data-app="Notes"]')
    ?.addEventListener("click", openNotesApp);
document.getElementById("notesHome")
    .addEventListener("click", closeNotesApp);
document.getElementById("notesNew")
    .addEventListener("click", createNote);
document.getElementById("notesCreate")
    .addEventListener("click", createNote);
document.getElementById("notesBack")
    .addEventListener("click", backToNotesList);
notesTitle.addEventListener("input", updateActiveNote);
notesContent.addEventListener("input", updateActiveNote);
notesSearch.addEventListener("input", renderNotes);
// Delete Note
document.getElementById("notesDelete")
    .addEventListener("click", () => {
    if (!activeNoteId)
        return;
    const confirmDelete = confirm("Are you sure you want to delete this note?");
    if (!confirmDelete)
        return;
    notesData = notesData.filter(note => note.id !== activeNoteId);
    saveNotesData();
    activeNoteId = null;
    notesTitle.value = "";
    notesContent.value = "";
    showNotesPage(notesListPage);
    renderNotes();
});
/* =========================
   APPLE CLOCK JAVASCRIPT
========================= */
const clockApp = document.getElementById("clockApp");
const clockPages = {
    World: document.getElementById("clockWorldPage"),
    Alarm: document.getElementById("clockAlarmPage"),
    Stopwatch: document.getElementById("clockStopwatchPage"),
    Timer: document.getElementById("clockTimerPage")
};
let currentClockTab = "World";
function openClockApp() {
    clockApp.classList.add("visible");
    showClockTab("World");
    renderWorldClocks();
}
function closeClockApp() {
    clockApp.classList.remove("visible");
}
function showClockTab(tab) {
    currentClockTab = tab;
    Object.entries(clockPages).forEach(([name, page]) => {
        page.classList.toggle("active", name === tab);
    });
    document.getElementById("clockPageTitle").textContent =
        tab === "World" ? "World Clock" :
            tab === "Alarm" ? "Alarm" :
                tab;
    document.querySelectorAll("[data-clock-tab]").forEach(button => {
        button.classList.toggle("active", button.dataset.clockTab === tab);
    });
}
document.querySelector('.app-item[data-app="Clock"]')
    ?.addEventListener("click", openClockApp);
document.getElementById("clockHome")
    .addEventListener("click", closeClockApp);
document.querySelectorAll("[data-clock-tab]").forEach(button => {
    button.addEventListener("click", () => {
        showClockTab(button.dataset.clockTab);
    });
});
/* World Clock */
const worldCities = [
    { name: "Jakarta", zone: "Asia/Jakarta" },
    { name: "Tokyo", zone: "Asia/Tokyo" },
    { name: "Singapore", zone: "Asia/Singapore" },
    { name: "London", zone: "Europe/London" },
    { name: "New York", zone: "America/New_York" },
    { name: "Paris", zone: "Europe/Paris" }
];
function renderWorldClocks() {
    const container = document.getElementById("worldClockList");
    container.innerHTML = worldCities.map(city => {
        const now = new Date();
        const time = new Intl.DateTimeFormat("en-GB", {
            timeZone: city.zone,
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        }).format(now);
        const date = new Intl.DateTimeFormat("en-US", {
            timeZone: city.zone,
            weekday: "short",
            month: "short",
            day: "numeric"
        }).format(now);
        return `
      <div class="world-clock-item">
        <div>
          <div class="world-clock-city">${city.name}</div>
          <div class="world-clock-name">${date}</div>
        </div>
        <div>
          <div class="world-clock-time">${time}</div>
          <div class="world-clock-date">${city.zone}</div>
        </div>
      </div>
    `;
    }).join("");
}
setInterval(() => {
    if (clockApp.classList.contains("visible") &&
        currentClockTab === "World") {
        renderWorldClocks();
    }
}, 1000);
/* Alarm */
let alarms = [];
function renderAlarms() {
    const container = document.getElementById("alarmList");
    container.innerHTML = alarms.map((alarm, index) => `
    <div class="alarm-item">
      <div>
        <div class="alarm-time">${alarm.time}</div>
        <div class="alarm-label">${alarm.label || "Alarm"}</div>
      </div>
      <input
        class="alarm-toggle"
        type="checkbox"
        data-alarm="${index}"
        ${alarm.enabled ? "checked" : ""}
      >
    </div>
  `).join("");
}
document.getElementById("addAlarm").addEventListener("click", () => {
    const time = prompt("Set alarm time (HH:MM)", "07:00");
    if (!time || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
        if (time)
            alert("Please use HH:MM format.");
        return;
    }
    alarms.push({
        time,
        label: "Alarm",
        enabled: true
    });
    renderAlarms();
});
document.getElementById("alarmList").addEventListener("change", event => {
    if (event.target.matches("[data-alarm]")) {
        alarms[Number(event.target.dataset.alarm)].enabled =
            event.target.checked;
    }
});
/* Stopwatch */
let stopwatchElapsed = 0;
let stopwatchStartedAt = 0;
let stopwatchInterval = null;
let stopwatchRunning = false;
function formatStopwatch(ms) {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor(ms / 1000) % 60;
    const centiseconds = Math.floor(ms % 1000 / 10);
    return `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}.` +
        `${String(centiseconds).padStart(2, "0")}`;
}
function updateStopwatch() {
    const elapsed = stopwatchElapsed +
        (stopwatchRunning ? Date.now() - stopwatchStartedAt : 0);
    document.getElementById("stopwatchDisplay").textContent =
        formatStopwatch(elapsed);
}
document.getElementById("stopwatchStart").addEventListener("click", () => {
    if (!stopwatchRunning) {
        stopwatchStartedAt = Date.now();
        stopwatchRunning = true;
        document.getElementById("stopwatchStart").textContent = "Stop";
        document.getElementById("stopwatchStart").style.color = "#ff453a";
        stopwatchInterval = setInterval(updateStopwatch, 30);
    }
    else {
        stopwatchElapsed += Date.now() - stopwatchStartedAt;
        stopwatchRunning = false;
        clearInterval(stopwatchInterval);
        document.getElementById("stopwatchStart").textContent = "Start";
        document.getElementById("stopwatchStart").style.color = "#30d158";
        updateStopwatch();
    }
});
document.getElementById("stopwatchReset").addEventListener("click", () => {
    stopwatchElapsed = 0;
    stopwatchStartedAt = Date.now();
    if (!stopwatchRunning) {
        updateStopwatch();
    }
    document.getElementById("stopwatchLaps").innerHTML = "";
});
/* Timer */
let timerRemaining = 0;
let timerInterval = null;
let timerRunning = false;
function formatTimer(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor(seconds % 3600 / 60);
    const s = seconds % 60;
    return `${String(h).padStart(2, "0")}:` +
        `${String(m).padStart(2, "0")}:` +
        `${String(s).padStart(2, "0")}`;
}
function updateTimerDisplay() {
    document.getElementById("timerDisplay").textContent =
        formatTimer(timerRemaining);
}
document.getElementById("timerStart").addEventListener("click", () => {
    if (timerRunning)
        return;
    if (timerRemaining <= 0) {
        const h = Number(document.getElementById("timerHours").value) || 0;
        const m = Number(document.getElementById("timerMinutes").value) || 0;
        const s = Number(document.getElementById("timerSeconds").value) || 0;
        timerRemaining = h * 3600 + m * 60 + s;
    }
    if (timerRemaining <= 0) {
        alert("Please set a timer duration.");
        return;
    }
    timerRunning = true;
    timerInterval = setInterval(() => {
        timerRemaining--;
        updateTimerDisplay();
        if (timerRemaining <= 0) {
            clearInterval(timerInterval);
            timerRunning = false;
            alert("Timer Finished!");
        }
    }, 1000);
});
document.getElementById("timerCancel").addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning = false;
    timerRemaining = 0;
    updateTimerDisplay();
});
/* =========================
   APPLE WEATHER JAVASCRIPT
========================= */
const weatherApp = document.getElementById("weatherApp");
let weatherCurrentCity = {
    name: "Jakarta",
    country: "Indonesia",
    latitude: -6.2088,
    longitude: 106.8456
};
let weatherSavedCities = [
    weatherCurrentCity,
    {
        name: "Bandung",
        country: "Indonesia",
        latitude: -6.9175,
        longitude: 107.6191
    },
    {
        name: "Surabaya",
        country: "Indonesia",
        latitude: -7.2575,
        longitude: 112.7521
    }
];
const weatherCodes = {
    0: ["Clear Sky", "☀️"],
    1: ["Mainly Clear", "🌤️"],
    2: ["Partly Cloudy", "⛅"],
    3: ["Overcast", "☁️"],
    45: ["Fog", "🌫️"],
    48: ["Rime Fog", "🌫️"],
    51: ["Light Drizzle", "🌦️"],
    53: ["Drizzle", "🌦️"],
    55: ["Heavy Drizzle", "🌧️"],
    61: ["Light Rain", "🌦️"],
    63: ["Rain", "🌧️"],
    65: ["Heavy Rain", "🌧️"],
    71: ["Light Snow", "🌨️"],
    73: ["Snow", "🌨️"],
    75: ["Heavy Snow", "❄️"],
    80: ["Rain Showers", "🌦️"],
    81: ["Rain Showers", "🌧️"],
    82: ["Heavy Showers", "⛈️"],
    95: ["Thunderstorm", "⛈️"],
    96: ["Thunderstorm", "⛈️"],
    99: ["Heavy Thunderstorm", "⛈️"]
};
function weatherInfo(code) {
    return weatherCodes[code] || ["Cloudy", "☁️"];
}
function weatherFormatTime(value) {
    return new Date(value).toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit"
    });
}
function weatherFormatDay(value) {
    return new Date(value + "T12:00:00").toLocaleDateString("en-US", {
        weekday: "short"
    });
}
async function loadWeather(city = weatherCurrentCity) {
    document.getElementById("weatherCondition").textContent =
        "Loading weather...";
    try {
        const params = new URLSearchParams({
            latitude: city.latitude,
            longitude: city.longitude,
            current: [
                "temperature_2m",
                "relative_humidity_2m",
                "apparent_temperature",
                "is_day",
                "weather_code",
                "wind_speed_10m"
            ].join(","),
            hourly: [
                "temperature_2m",
                "precipitation_probability",
                "weather_code"
            ].join(","),
            daily: [
                "weather_code",
                "temperature_2m_max",
                "temperature_2m_min",
                "sunrise",
                "sunset",
                "uv_index_max"
            ].join(","),
            timezone: "auto",
            forecast_days: 10
        });
        const response = await fetch("https://api.open-meteo.com/v1/forecast?" + params);
        if (!response.ok) {
            throw new Error("Weather service unavailable");
        }
        const data = await response.json();
        weatherCurrentCity = city;
        renderCurrentWeather(data);
        renderHourlyWeather(data);
        renderDailyWeather(data);
        renderWeatherDetails(data);
        document.getElementById("weatherUpdated").textContent =
            "Updated " + new Date().toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit"
            });
    }
    catch (error) {
        document.getElementById("weatherCondition").textContent =
            "Unable to load weather. Please try again.";
        console.error("Weather error:", error);
    }
}
/* Current Weather */
function renderCurrentWeather(data) {
    const current = data.current;
    const daily = data.daily;
    const info = weatherInfo(current.weather_code);
    document.getElementById("weatherCity").textContent =
        weatherCurrentCity.name;
    document.getElementById("weatherCondition").textContent =
        info[0];
    document.getElementById("weatherTemperature").textContent =
        Math.round(current.temperature_2m) + "°";
    document.getElementById("weatherHighLow").textContent =
        `H: ${Math.round(daily.temperature_2m_max[0])}°  ` +
            `L: ${Math.round(daily.temperature_2m_min[0])}°`;
    document.getElementById("weatherFeelsLike").textContent =
        `Feels like ${Math.round(current.apparent_temperature)}°`;
}
/* Hourly Forecast */
function renderHourlyWeather(data) {
    const container = document.getElementById("weatherHourly");
    const hourly = data.hourly;
    const now = new Date();
    let startIndex = hourly.time.findIndex(time => new Date(time) >= now);
    if (startIndex < 0)
        startIndex = 0;
    container.innerHTML = "";
    for (let i = startIndex; i < Math.min(startIndex + 24, hourly.time.length); i++) {
        const hour = new Date(hourly.time[i]);
        const info = weatherInfo(hourly.weather_code[i]);
        const timeLabel = i === startIndex
            ? "Now"
            : hour.toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit"
            });
        const item = document.createElement("div");
        item.className = "weather-hour-item";
        const time = document.createElement("span");
        time.textContent = timeLabel;
        const icon = document.createElement("span");
        icon.className = "hour-icon";
        icon.textContent = info[1];
        const temperature = document.createElement("strong");
        temperature.textContent =
            Math.round(hourly.temperature_2m[i]) + "°";
        const rain = document.createElement("small");
        rain.textContent =
            (hourly.precipitation_probability[i] ?? 0) + "%";
        item.append(time, icon, temperature, rain);
        container.appendChild(item);
    }
}
/* 10-Day Forecast */
function renderDailyWeather(data) {
    const container = document.getElementById("weatherDaily");
    const daily = data.daily;
    const minTemp = Math.min(...daily.temperature_2m_min);
    const maxTemp = Math.max(...daily.temperature_2m_max);
    const range = Math.max(1, maxTemp - minTemp);
    container.innerHTML = "";
    daily.time.forEach((date, index) => {
        const info = weatherInfo(daily.weather_code[index]);
        const low = Math.round(daily.temperature_2m_min[index]);
        const high = Math.round(daily.temperature_2m_max[index]);
        const position = ((low - minTemp) / range) * 100;
        const width = Math.max(12, ((high - low) / range) * 100);
        const item = document.createElement("div");
        item.className = "weather-day";
        const day = document.createElement("span");
        day.className = "weather-day-name";
        day.textContent = index === 0 ? "Today" : weatherFormatDay(date);
        const icon = document.createElement("span");
        icon.className = "weather-day-icon";
        icon.textContent = info[1];
        const lowText = document.createElement("span");
        lowText.className = "weather-day-low";
        lowText.textContent = low + "°";
        const bar = document.createElement("div");
        bar.className = "weather-temp-bar";
        const fill = document.createElement("span");
        fill.style.marginLeft = position + "%";
        fill.style.width = width + "%";
        bar.appendChild(fill);
        const highText = document.createElement("span");
        highText.style.textAlign = "right";
        highText.textContent = high + "°";
        item.append(day, icon, lowText, bar, highText);
        container.appendChild(item);
    });
}
/* Weather Details */
function renderWeatherDetails(data) {
    const current = data.current;
    const daily = data.daily;
    const uv = daily.uv_index_max[0] ?? 0;
    document.getElementById("weatherUV").textContent =
        uv.toFixed(1);
    document.getElementById("weatherUVLabel").textContent =
        uv < 3 ? "Low" :
            uv < 6 ? "Moderate" :
                uv < 8 ? "High" :
                    uv < 11 ? "Very High" : "Extreme";
    document.getElementById("weatherSunrise").textContent =
        weatherFormatTime(daily.sunrise[0]);
    document.getElementById("weatherSunset").textContent =
        weatherFormatTime(daily.sunset[0]);
    document.getElementById("weatherWind").textContent =
        Math.round(current.wind_speed_10m) + " km/h";
    document.getElementById("weatherHumidity").textContent =
        current.relative_humidity_2m + "%";
    document.getElementById("weatherFeelsDetail").textContent =
        Math.round(current.apparent_temperature) + "°";
}
/* Open and Close */
function openWeatherApp() {
    weatherApp.classList.add("visible");
    loadWeather();
    renderWeatherCities();
}
function closeWeatherApp() {
    weatherApp.classList.remove("visible");
    document.getElementById("weatherCityPanel")
        .classList.remove("visible");
}
document.querySelector('.app-item[data-app="Weather"]')
    ?.addEventListener("click", openWeatherApp);
document.getElementById("weatherHome")
    .addEventListener("click", closeWeatherApp);
/* City List */
function renderWeatherCities() {
    const container = document.getElementById("weatherCityList");
    container.innerHTML = "";
    weatherSavedCities.forEach(city => {
        const row = document.createElement("div");
        row.className = "weather-city-row";
        const name = document.createElement("div");
        name.textContent = city.name;
        const country = document.createElement("small");
        country.textContent = city.country;
        name.appendChild(country);
        const arrow = document.createElement("span");
        arrow.textContent = "›";
        row.append(name, arrow);
        row.addEventListener("click", () => {
            document.getElementById("weatherCityPanel")
                .classList.remove("visible");
            loadWeather(city);
        });
        container.appendChild(row);
    });
}
document.getElementById("weatherLocationButton")
    .addEventListener("click", () => {
    renderWeatherCities();
    document.getElementById("weatherCityPanel")
        .classList.add("visible");
});
document.getElementById("weatherCloseCities")
    .addEventListener("click", () => {
    document.getElementById("weatherCityPanel")
        .classList.remove("visible");
});
/* Search City */
async function searchWeatherCity() {
    const input = document.getElementById("weatherCitySearch");
    const query = input.value.trim();
    if (!query)
        return;
    const button = document.getElementById("weatherSearchButton");
    button.textContent = "Searching...";
    try {
        const params = new URLSearchParams({
            name: query,
            count: 5,
            language: "en",
            format: "json"
        });
        const response = await fetch("https://geocoding-api.open-meteo.com/v1/search?" + params);
        const result = await response.json();
        if (!result.results || result.results.length === 0) {
            alert("City not found.");
            return;
        }
        const cities = result.results.map(place => ({
            name: place.name,
            country: place.country || "",
            latitude: place.latitude,
            longitude: place.longitude
        }));
        const container = document.getElementById("weatherCityList");
        container.innerHTML = "";
        cities.forEach(city => {
            const row = document.createElement("div");
            row.className = "weather-city-row";
            const name = document.createElement("div");
            name.textContent = city.name;
            const country = document.createElement("small");
            country.textContent = city.country;
            name.appendChild(country);
            row.append(name);
            row.addEventListener("click", () => {
                const exists = weatherSavedCities.some(saved => saved.name === city.name &&
                    saved.latitude === city.latitude);
                if (!exists)
                    weatherSavedCities.push(city);
                document.getElementById("weatherCityPanel")
                    .classList.remove("visible");
                input.value = "";
                loadWeather(city);
            });
            container.appendChild(row);
        });
    }
    catch (error) {
        alert("Unable to search for this city.");
        console.error(error);
    }
    finally {
        button.textContent = "Search";
    }
}
document.getElementById("weatherSearchButton")
    .addEventListener("click", searchWeatherCity);
document.getElementById("weatherCitySearch")
    .addEventListener("keydown", event => {
    if (event.key === "Enter")
        searchWeatherCity();
});
/* Device Location */
function useWeatherDeviceLocation() {
    if (!navigator.geolocation)
        return;
    navigator.geolocation.getCurrentPosition(position => {
        const city = {
            name: "My Location",
            country: "",
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
        };
        loadWeather(city);
    }, () => {
        // Location denied or unavailable:
        // continue using Jakarta as the default.
    }, {
        enableHighAccuracy: false,
        timeout: 10000
    });
}
/* =========================
   APPLE REMINDERS JAVASCRIPT
========================= */
const remindersApp = document.getElementById("remindersApp");
const remindersPages = {
    main: document.getElementById("remindersMainPage"),
    list: document.getElementById("remindersListPage"),
    editor: document.getElementById("remindersEditorPage")
};
let reminderData = JSON.parse(localStorage.getItem("appleRemindersData") || "[]");
let reminderLists = ["Reminders", "Personal", "Work", "Shopping"];
let activeReminderList = "Reminders";
let activeReminderId = null;
let activeSmartList = "All";
function saveReminderData() {
    localStorage.setItem("appleRemindersData", JSON.stringify(reminderData));
}
function showReminderPage(page) {
    Object.values(remindersPages).forEach(item => {
        item.classList.remove("active");
    });
    remindersPages[page].classList.add("active");
}
function openRemindersApp() {
    remindersApp.classList.add("visible");
    document.getElementById("remindersDate").textContent =
        new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric"
        });
    showReminderPage("main");
    renderReminderHome();
}
function closeRemindersApp() {
    remindersApp.classList.remove("visible");
}
document.querySelector('.app-item[data-app="Reminders"]')
    ?.addEventListener("click", openRemindersApp);
document.getElementById("remindersHome")
    .addEventListener("click", closeRemindersApp);
/* Counts */
function updateReminderCounts() {
    const today = new Date().toISOString().slice(0, 10);
    const active = reminderData.filter(item => !item.completed);
    const todayItems = active.filter(item => item.date === today);
    const scheduled = active.filter(item => item.date);
    const completed = reminderData.filter(item => item.completed);
    document.getElementById("remindersTodayCount").textContent =
        todayItems.length;
    document.getElementById("remindersScheduledCount").textContent =
        scheduled.length;
    document.getElementById("remindersAllCount").textContent =
        active.length;
    document.getElementById("remindersCompletedCount").textContent =
        completed.length;
    document.getElementById("remindersFooterCount").textContent =
        `${active.length} Reminders`;
}
/* Home List */
function renderReminderHome() {
    updateReminderCounts();
    const container = document.getElementById("remindersLists");
    container.innerHTML = reminderLists.map(list => {
        const count = reminderData.filter(item => item.list === list && !item.completed).length;
        const card = document.createElement("div");
        card.className = "reminders-list-card";
        const color = document.createElement("div");
        color.className = "reminders-list-color";
        color.textContent = "☷";
        const info = document.createElement("div");
        info.className = "reminders-list-info";
        const name = document.createElement("strong");
        name.textContent = list;
        const description = document.createElement("small");
        description.textContent = `${count} Reminders`;
        info.append(name, description);
        const number = document.createElement("span");
        number.className = "reminders-list-number";
        number.textContent = count;
        card.append(color, info, number);
        card.addEventListener("click", () => {
            activeReminderList = list;
            activeSmartList = "All";
            renderReminderList();
            showReminderPage("list");
        });
        return card;
    }).forEach(card => container.appendChild(card));
}
/* Smart Lists */
document.querySelectorAll("[data-list]").forEach(button => {
    button.addEventListener("click", () => {
        activeSmartList = button.dataset.list;
        activeReminderList = activeSmartList;
        renderReminderList();
        showReminderPage("list");
    });
});
/* Render Reminder List */
function renderReminderList() {
    const container = document.getElementById("remindersItems");
    document.getElementById("remindersListTitle").textContent =
        activeReminderList;
    document.getElementById("remindersListSubtitle").textContent =
        activeSmartList === "Today" ? "Due today" :
            activeSmartList === "Scheduled" ? "Scheduled reminders" :
                activeSmartList === "Completed" ? "Completed reminders" :
                    "Your reminders";
    const today = new Date().toISOString().slice(0, 10);
    let filtered = reminderData.filter(item => {
        if (activeSmartList === "Today") {
            return item.date === today && !item.completed;
        }
        if (activeSmartList === "Scheduled") {
            return !!item.date && !item.completed;
        }
        if (activeSmartList === "Completed") {
            return item.completed;
        }
        if (activeSmartList === "All") {
            return !item.completed;
        }
        return item.list === activeReminderList;
    });
    filtered.sort((a, b) => {
        if (!a.date)
            return 1;
        if (!b.date)
            return -1;
        return a.date.localeCompare(b.date);
    });
    container.innerHTML = "";
    filtered.forEach(item => {
        const row = document.createElement("div");
        row.className = "reminder-row";
        if (item.completed) {
            row.classList.add("reminder-completed");
        }
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "reminder-check";
        checkbox.checked = item.completed;
        checkbox.addEventListener("change", () => {
            item.completed = checkbox.checked;
            saveReminderData();
            renderReminderList();
            updateReminderCounts();
        });
        const content = document.createElement("div");
        content.className = "reminder-row-content";
        const title = document.createElement("strong");
        title.textContent = item.title;
        content.appendChild(title);
        if (item.notes) {
            const notes = document.createElement("p");
            notes.textContent = item.notes;
            content.appendChild(notes);
        }
        if (item.date || item.time) {
            const date = document.createElement("small");
            date.textContent = [
                item.date || "",
                item.time || ""
            ].filter(Boolean).join(" · ");
            content.appendChild(date);
        }
        content.addEventListener("click", () => {
            openReminderEditor(item.id);
        });
        row.append(checkbox, content);
        container.appendChild(row);
    });
    if (filtered.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "No Reminders";
        empty.style.color = "#999";
        empty.style.textAlign = "center";
        empty.style.padding = "30px";
        container.appendChild(empty);
    }
}
/* New Reminder */
function openNewReminder() {
    activeReminderId = null;
    document.getElementById("remindersEditorHeading").textContent =
        "New Reminder";
    document.getElementById("reminderTitle").value = "";
    document.getElementById("reminderNotes").value = "";
    document.getElementById("reminderDate").value = "";
    document.getElementById("reminderTime").value = "";
    document.getElementById("reminderListSelect").value =
        reminderLists.includes(activeReminderList)
            ? activeReminderList
            : "Reminders";
    document.getElementById("reminderDelete").style.display = "none";
    showReminderPage("editor");
    document.getElementById("reminderTitle").focus();
}
/* Edit Reminder */
function openReminderEditor(id) {
    const item = reminderData.find(reminder => reminder.id === id);
    if (!item)
        return;
    activeReminderId = id;
    document.getElementById("remindersEditorHeading").textContent =
        "Edit Reminder";
    document.getElementById("reminderTitle").value = item.title;
    document.getElementById("reminderNotes").value = item.notes || "";
    document.getElementById("reminderDate").value = item.date || "";
    document.getElementById("reminderTime").value = item.time || "";
    document.getElementById("reminderListSelect").value = item.list;
    document.getElementById("reminderDelete").style.display = "block";
    showReminderPage("editor");
}
/* Save Reminder */
function saveReminder() {
    const title = document.getElementById("reminderTitle")
        .value.trim();
    if (!title) {
        alert("Please enter a reminder title.");
        return;
    }
    const reminder = {
        id: activeReminderId || Date.now(),
        title,
        notes: document.getElementById("reminderNotes").value.trim(),
        date: document.getElementById("reminderDate").value,
        time: document.getElementById("reminderTime").value,
        list: document.getElementById("reminderListSelect").value,
        completed: activeReminderId
            ? reminderData.find(item => item.id === activeReminderId).completed
            : false
    };
    if (activeReminderId) {
        const index = reminderData.findIndex(item => item.id === activeReminderId);
        reminderData[index] = reminder;
    }
    else {
        reminderData.push(reminder);
    }
    saveReminderData();
    renderReminderHome();
    showReminderPage("list");
    renderReminderList();
}
/* Delete Reminder */
document.getElementById("reminderDelete")
    .addEventListener("click", () => {
    if (!activeReminderId)
        return;
    if (!confirm("Delete this reminder?"))
        return;
    reminderData = reminderData.filter(item => item.id !== activeReminderId);
    activeReminderId = null;
    saveReminderData();
    renderReminderHome();
    showReminderPage("list");
    renderReminderList();
});
/* Navigation */
document.getElementById("remindersNew")
    .addEventListener("click", openNewReminder);
document.getElementById("remindersQuickAdd")
    .addEventListener("click", openNewReminder);
document.getElementById("remindersAddItem")
    .addEventListener("click", openNewReminder);
document.getElementById("remindersAddList")
    .addEventListener("click", () => {
    const name = prompt("New list name:");
    if (!name || !name.trim())
        return;
    if (reminderLists.includes(name.trim())) {
        alert("This list already exists.");
        return;
    }
    reminderLists.push(name.trim());
    renderReminderHome();
});
document.getElementById("remindersBack")
    .addEventListener("click", () => {
    showReminderPage("main");
    renderReminderHome();
});
document.getElementById("remindersCancel")
    .addEventListener("click", () => {
    showReminderPage("list");
    renderReminderList();
});
document.getElementById("remindersSave")
    .addEventListener("click", saveReminder);
const tvApp = document.getElementById("tvApp");
const tvMainPage = document.getElementById("tvMainPage");
const tvDetailPage = document.getElementById("tvDetailPage");
const tvPlayerPage = document.getElementById("tvPlayerPage");
const tvVideo = document.getElementById("tvVideo");
const tvVideoPlaceholder = document.getElementById("tvVideoPlaceholder");
const tvPrograms = {
    featured: {
        title: "Discover Your Next Favorite",
        meta: "Featured • Apple TV+",
        description: "Discover a collection of stories worth watching.",
        poster: "coming-soon.jpg",
        video: "film0.mp4"
    },
    movie1: {
        title: "Catholic Church Of Stella Maris Pluit",
        meta: "Movie • 2026",
        description: "A fun little vlog filled with laughter, silly moments, and sweet memories during our church date at Catholic Church of Stella Maris Pluit. Just two people making ordinary moments extra special! ♡",
        poster: "poster-film1.jpg",
        video: "film1.mp4"
    },
    movie2: {
        title: "AEON Emporium Pluit",
        meta: "Movie • 2026",
        description: "A fun-filled day at AEON Emporium Pluit, capturing random laughs, silly adventures, and little moments together. Just another date full of unexpected fun and sweet memories! ♡",
        poster: "poster-film2.jpg",
        video: "film2.mov"
    },
    original1: {
        title: "Midnight Stories",
        meta: "Apple Original • Series",
        description: "Every night has a story waiting to be discovered.",
        poster: "coming-soon.jpg",
        video: "film3.mp4"
    },
    series1: {
        title: "The Hidden World",
        meta: "Series • 2 Seasons",
        description: "A mysterious world with secrets waiting to unfold.",
        poster: "coming-soon.jpg",
        video: "film4.mp4"
    }
};
function tvShowMainPage() {
    tvMainPage.classList.remove("tv-hidden");
    tvDetailPage.classList.add("tv-hidden");
    tvPlayerPage.classList.add("tv-hidden");
}
function tvOpenApp() {
    tvApp.classList.add("visible");
    tvShowMainPage();
}
function tvCloseApp() {
    tvApp.classList.remove("visible");
    tvVideo.pause();
}
function tvOpenDetail(id) {
    const program = tvPrograms[id];
    if (!program)
        return;
    document.getElementById("tvDetailTitle").textContent = program.title;
    document.getElementById("tvDetailMeta").textContent = program.meta;
    document.getElementById("tvDetailDescription").textContent = program.description;
    const banner = document.getElementById("tvDetailBanner");
    banner.style.backgroundImage = `url("${program.poster}")`;
    banner.style.backgroundSize = "cover";
    banner.style.backgroundPosition = "center";
    banner.style.backgroundRepeat = "no-repeat";
    tvApp.dataset.currentProgram = id;
    tvMainPage.classList.add("tv-hidden");
    tvDetailPage.classList.remove("tv-hidden");
}
function tvPlayProgram(id) {
    const program = tvPrograms[id];
    if (!program)
        return;
    tvApp.dataset.currentProgram = id;
    tvDetailPage.classList.add("tv-hidden");
    tvPlayerPage.classList.remove("tv-hidden");
    tvVideo.pause();
    tvVideo.removeAttribute("src");
    tvVideo.load();
    if (program.video) {
        tvVideo.src = program.video;
        tvVideoPlaceholder.style.display = "none";
        tvVideo.play().catch(() => { });
    }
    else {
        tvVideoPlaceholder.style.display = "flex";
    }
}
// GENERATE POSTERS
function tvCreateCard(id) {
    const program = tvPrograms[id];
    const card = document.createElement("div");
    card.className = "tv-card";
    card.innerHTML = `
    <div class="tv-poster"
      style="background-image: url('${program.poster}');
             background-size: cover;
             background-position: center;
             background-repeat: no-repeat;">
      <div class="tv-poster-title">${program.title}</div>
    </div>
    <h3>${program.title}</h3>
    <p>${program.meta}</p>
  `;
    card.addEventListener("click", () => tvOpenDetail(id));
    return card;
}
function tvRenderRow(elementId, programs) {
    const row = document.getElementById(elementId);
    row.innerHTML = "";
    programs.forEach(id => {
        row.appendChild(tvCreateCard(id));
    });
}
tvRenderRow("tvContinueRow", ["movie1", "original1"]);
tvRenderRow("tvMoviesRow", ["movie1", "movie2"]);
tvRenderRow("tvOriginalsRow", ["original1"]);
tvRenderRow("tvSeriesRow", ["series1"]);
// NAVIGATION
document.getElementById("tvHome")
    .addEventListener("click", tvCloseApp);
document.getElementById("tvDetailBack")
    .addEventListener("click", tvShowMainPage);
document.getElementById("tvPlayerBack")
    .addEventListener("click", () => {
    tvVideo.pause();
    tvPlayerPage.classList.add("tv-hidden");
    tvDetailPage.classList.remove("tv-hidden");
});
document.getElementById("tvPlayButton")
    .addEventListener("click", () => {
    tvPlayProgram(tvApp.dataset.currentProgram);
});
document.querySelectorAll("[data-tv-program]").forEach(button => {
    button.addEventListener("click", () => {
        tvOpenDetail(button.dataset.tvProgram);
    });
});
// HOME SCREEN
document.querySelector('.app-item[data-app="TV"]')
    ?.addEventListener("click", tvOpenApp);

function updateJeanneDaysCountdown() {
  const notificationText = document.querySelector(
    ".lock-notification .notification-text p"
  );

  if (!notificationText) return;

  const now = new Date();
  const today = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  let target = new Date(
    now.getFullYear(),
    now.getMonth(),
    18
  );

  // Jika tanggal 18 bulan ini sudah lewat, gunakan bulan berikutnya
  if (today > target) {
    target = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      18
    );
  }

  const todayUTC = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const targetUTC = Date.UTC(
    target.getFullYear(),
    target.getMonth(),
    target.getDate()
  );

  const daysLeft = Math.round(
    (targetUTC - todayUTC) / (1000 * 60 * 60 * 24)
  );

  const monthName = target.toLocaleDateString("en-US", {
    month: "long"
  });

  const countdown =
    daysLeft === 0 ? "today" :
    daysLeft === 1 ? "in 1 day" :
    `in ${daysLeft} days`;

  notificationText.textContent =
    `${monthName} 18 · ${countdown}`;
}

// Jalankan saat halaman dimuat
updateJeanneDaysCountdown();

// Perbarui otomatis setiap menit
setInterval(updateJeanneDaysCountdown, 60000);

/* ================================
   MAPS: PANEL YANG BISA DIGESER
================================ */

const mapsPlaceCard = document.getElementById("mapsPlaceCard");
const mapsCardHandle = document.getElementById("mapsCardHandle");
const mapsDetailView = document.getElementById("mapsDetailView");
const mapsExploreView = document.getElementById("mapsExploreView");

const panelPositions = [190, window.innerHeight * 0.75, window.innerHeight * 0.85];

let panelIndex = 0;
let selectedMapsPlace = null;
let startY = 0;
let startHeight = 190;
let dragging = false;
let moved = false;

function updatePanelPositions() {
    panelPositions[1] = window.innerHeight * 0.75;
    panelPositions[2] = window.innerHeight * 0.85;
}

function setPanel(index) {
    if (!mapsPlaceCard) return;

    updatePanelPositions();
    panelIndex = Math.max(0, Math.min(index, 2));

    mapsPlaceCard.classList.remove("dragging");
    mapsPlaceCard.style.height = `${panelPositions[panelIndex]}px`;

    // Tanpa pin terpilih: panel menampilkan seluruh daftar tempat.
    // Setelah pin dipilih: panel yang dinaikkan menampilkan detail pin itu.
    const showDetails = Boolean(selectedMapsPlace && panelIndex >= 1);

    if (mapsExploreView) {
        mapsExploreView.style.display = showDetails ? "none" : "block";
    }

    if (mapsDetailView) {
        mapsDetailView.style.display = showDetails ? "block" : "none";
    }

    mapsPlaceCard.classList.toggle("has-detail", showDetails);
}

mapsCardHandle?.addEventListener("pointerdown", event => {
    // Panel bisa digeser meskipun belum ada pin yang dipilih.
    dragging = true;
    moved = false;
    startY = event.clientY;
    startHeight = mapsPlaceCard.offsetHeight;

    mapsCardHandle.setPointerCapture(event.pointerId);
    mapsPlaceCard.classList.add("dragging");
});

mapsCardHandle?.addEventListener("pointermove", event => {
    if (!dragging) return;

    const distance = startY - event.clientY;
    if (Math.abs(distance) > 5) moved = true;

    const height = Math.max(
        190,
        Math.min(startHeight + distance, window.innerHeight * 0.85)
    );

    mapsPlaceCard.style.height = `${height}px`;
});

function finishMapsPanelDrag() {
    if (!dragging) return;
    dragging = false;

    if (!moved) {
        setPanel(panelIndex === 0 ? 1 : 0);
        return;
    }

    updatePanelPositions();

    const currentHeight = mapsPlaceCard.offsetHeight;
    const nearestIndex = panelPositions.reduce((closest, height, index) => {
        return Math.abs(height - currentHeight) <
            Math.abs(panelPositions[closest] - currentHeight)
            ? index
            : closest;
    }, 0);

    setPanel(nearestIndex);
}

mapsCardHandle?.addEventListener("pointerup", finishMapsPanelDrag);
mapsCardHandle?.addEventListener("pointercancel", () => {
    dragging = false;
    setPanel(panelIndex);
});

window.addEventListener("resize", () => {
    updatePanelPositions();
    if (mapsPlaceCard) {
        mapsPlaceCard.style.height = `${panelPositions[panelIndex]}px`;
    }
});


function setMapsPhoto(photoPath, placeName) {
    const photo = getMapsElement("mapsDetailPhoto");
    if (!photo) return;

    photo.onerror = () => {
        photo.removeAttribute("src");
        photo.alt = "Foto belum tersedia";
    };

    photo.src = photoPath || "";
    photo.alt = `Foto ${placeName || "tempat"}`;
}

function setMapsGallery(photos, placeName) {
    const gallery = getMapsElement("mapsDetailGallery");
    if (!gallery) return;

    gallery.innerHTML = "";

    if (!Array.isArray(photos) || photos.length === 0) {
        gallery.textContent = "Belum ada foto tambahan.";
        return;
    }

    photos.forEach((photoPath, index) => {
        const image = document.createElement("img");

        image.src = photoPath;
        image.alt = `Foto ${placeName} ${index + 1}`;
        image.loading = "lazy";

        image.onerror = () => image.remove();

        gallery.appendChild(image);
    });
}


function openMapsPlaceDetails(place, city) {
    if (!place || currentMapCity !== city) return;

    selectedMapsPlace = { place, city };

    // Fokuskan peta ke pin yang dipilih, baik dari marker maupun daftar.
    if (appleMap && Array.isArray(place.coords) && place.coords.length === 2) {
        appleMap.flyTo(place.coords, 17, { duration: 1.2 });
    }

    setMapsText("mapsDetailName", place.name || "Nama tempat");
    setMapsText("mapsDetailInfo", place.category || "Tempat menarik");
    setMapsText("mapsDetailRating", place.rating ? `★ ${place.rating}` : "Informasi lokasi");
    setMapsText("mapsDetailAddress", place.address || cityLocations[city]?.title || "Alamat belum tersedia");
    setMapsText("mapsDetailDescription", place.description || "Informasi tempat belum tersedia.");
    setMapsText(
        "mapsDetailLocation",
        Array.isArray(place.coords)
            ? place.coords.map(value => Number(value).toFixed(5)).join(", ")
            : "Koordinat belum tersedia"
    );

    // Elemen tambahan hanya diisi jika tersedia di HTML.
    setMapsText("mapsDetailHours", place.hours || "Jam operasional belum tersedia");
    setMapsText("mapsDetailPhone", place.phone || "Nomor telepon belum tersedia");
    setMapsText("mapsDetailWebsite", place.website || "Website belum tersedia");

    setMapsPhoto(place.photo, place.name);
    setMapsGallery(place.photos, place.name);

    const directionsButton = getMapsElement("mapsDirections");
    if (directionsButton) {
        directionsButton.onclick = () => {
            const query = encodeURIComponent(`${place.name}, ${city}`);
            window.open(
                `https://www.google.com/maps/search/?api=1&query=${query}`,
                "_blank",
                "noopener"
            );
        };
    }

    const websiteButton = getMapsElement("mapsWebsite");
    if (websiteButton) {
        websiteButton.onclick = () => {
            if (place.website && place.website !== "-") {
                window.open(place.website, "_blank", "noopener");
            }
        };
    }

    const callButton = getMapsElement("mapsCall");
    if (callButton) {
        callButton.onclick = () => {
            if (place.phone && place.phone !== "-") {
                window.location.href = `tel:${place.phone}`;
            }
        };
    }

    const panelContent = getMapsElement("mapsPanelContent");
    if (panelContent) panelContent.scrollTop = 0;

    // Pertahankan tinggi panel saat ini.
    // Jika panel sudah terbuka, langsung tampilkan detail pin terpilih.
    // Jika panel masih rendah, detail tampil setelah panel digeser ke atas.
    setPanel(panelIndex);
}

function closeMapsPlaceDetails() {
    selectedMapsPlace = null;

    if (mapsDetailView) mapsDetailView.style.display = "none";
    if (mapsExploreView) mapsExploreView.style.display = "block";

    const panelContent = getMapsElement("mapsPanelContent");
    if (panelContent) panelContent.scrollTop = 0;

    setPanel(0);
}

getMapsElement("mapsDetailClose")
    ?.addEventListener("click", closeMapsPlaceDetails);

document.getElementById("mapsDetailBack").addEventListener("click", () => {
    // Tutup halaman detail
    mapsDetailView.style.display = "none";

    // Kembali ke Explore
    mapsExploreView.style.display = "block";

    // Hapus pilihan pin sebelumnya
    selectedMapsPlace = null;

    // Kembalikan panel ke posisi awal
    mapsPlaceCard.classList.remove("has-detail");
    mapsPanelEnabled = false;
    setPanel(0);

    // Zoom out ke posisi awal kota
    const cityData = cityLocations[currentMapCity];

    if (cityData && appleMap) {
        const currentZoom = appleMap.getZoom();
        appleMap.flyTo(
            appleMap.getCenter(),
            Math.max(currentZoom - 2, 12),
            {
                animate: true,
                duration: 1
            }
        );
    }
});
function setMapsGallery(photos, placeName) {
    const gallery = document.getElementById("mapsDetailGallery");

    if (!gallery) {
        console.error("mapsDetailGallery tidak ditemukan");
        return;
    }

    gallery.innerHTML = "";

    console.log("Foto tambahan:", photos);

    if (!Array.isArray(photos) || photos.length === 0) {
        gallery.textContent = "Belum ada foto tambahan.";
        return;
    }

    photos.forEach((path, index) => {
        const img = document.createElement("img");

        img.src = path;
        img.alt = `${placeName} - Foto ${index + 1}`;

        img.onerror = function () {
            console.error("Gagal memuat foto:", path);
        };

        gallery.appendChild(img);
    });
}

/* =========================
   TRAVELOKA JAVASCRIPT
========================= */

const travelokaApp = document.getElementById("travelokaApp");
const travelokaIcon = document.querySelector(
    '.app-item[data-app="Traveloka"]'
);
const travelokaBack = document.getElementById("travelokaBack");

const hotelNameInput = document.getElementById("hotelName");
const hotelLocationInput = document.getElementById("hotelLocation");
const hotelVisitDateInput = document.getElementById("hotelVisitDate");
const hotelVisitedInput = document.getElementById("hotelVisited");
const addHotelButton = document.getElementById("addHotelButton");

const hotelListContainer = document.getElementById("hotelList");
const visitedHotelListContainer = document.getElementById("visitedHotelList");

let travelokaHotels = [];

try {
    travelokaHotels = JSON.parse(
        localStorage.getItem("travelokaHotels")
    ) || [];
} catch (error) {
    travelokaHotels = [];
}

function saveTravelokaHotels() {
    localStorage.setItem(
        "travelokaHotels",
        JSON.stringify(travelokaHotels)
    );
}

function openTravelokaApp() {
    travelokaApp.classList.add("visible");
    renderTravelokaHotels();
}

function closeTravelokaApp() {
    travelokaApp.classList.remove("visible");
}

travelokaIcon?.addEventListener("click", openTravelokaApp);
travelokaBack?.addEventListener("click", closeTravelokaApp);


// MENAMBAHKAN HOTEL
addHotelButton?.addEventListener("click", () => {
    const name = hotelNameInput.value.trim();
    const location = hotelLocationInput.value.trim();
    const visited = hotelVisitedInput.checked;
    const visitDate = hotelVisitDateInput.value;

    if (!name || !location) {
        alert("Silakan isi nama hotel dan lokasi hotel.");
        return;
    }

    const hotel = {
        id: Date.now(),
        name: name,
        location: location,
        visited: visited,
        visitDate: visited ? visitDate : ""
    };

    travelokaHotels.unshift(hotel);

    saveTravelokaHotels();
    renderTravelokaHotels();

    hotelNameInput.value = "";
    hotelLocationInput.value = "";
    hotelVisitDateInput.value = "";
    hotelVisitedInput.checked = false;
});


// MENAMPILKAN HOTEL
function renderTravelokaHotels() {

    hotelListContainer.innerHTML = "";
    visitedHotelListContainer.innerHTML = "";

    const plannedHotels = travelokaHotels.filter(
        hotel => !hotel.visited
    );

    const visitedHotels = travelokaHotels.filter(
        hotel => hotel.visited
    );

    renderHotelCards(
        plannedHotels,
        hotelListContainer,
        false
    );

    renderHotelCards(
        visitedHotels,
        visitedHotelListContainer,
        true
    );
}


// MEMBUAT KARTU HOTEL
function renderHotelCards(hotels, container, visited) {

    if (hotels.length === 0) {
        const empty = document.createElement("div");
        empty.className = "hotel-empty";

        empty.textContent = visited
            ? "Belum ada hotel yang pernah dikunjungi."
            : "Belum ada hotel dalam daftar.";

        container.appendChild(empty);
        return;
    }

    hotels.forEach(hotel => {

        const card = document.createElement("div");
        card.className = "hotel-card";

        const title = document.createElement("h3");
        title.textContent = hotel.name;

        const location = document.createElement("p");
        location.textContent = "📍 " + hotel.location;

        const status = document.createElement("span");
        status.className = "hotel-status";
        status.textContent = visited
            ? "✓ Pernah Dikunjungi"
            : "Ingin Dikunjungi";

        card.appendChild(title);
        card.appendChild(location);
        card.appendChild(status);

        if (visited && hotel.visitDate) {
            const date = document.createElement("p");

            date.textContent =
                "Tanggal kunjungan: " +
                new Date(hotel.visitDate + "T00:00:00")
                    .toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                    });

            card.appendChild(date);
        }

        const actions = document.createElement("div");
        actions.className = "hotel-card-actions";

        const statusButton = document.createElement("button");

        statusButton.textContent = visited
            ? "↩ Belum Dikunjungi"
            : "✓ Tandai Dikunjungi";

        statusButton.dataset.hotelAction = "toggle";
        statusButton.dataset.hotelId = hotel.id;

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Hapus";
        deleteButton.className = "hotel-delete";
        deleteButton.dataset.hotelAction = "delete";
        deleteButton.dataset.hotelId = hotel.id;

        actions.appendChild(statusButton);
        actions.appendChild(deleteButton);

        card.appendChild(actions);
        container.appendChild(card);
    });
}


// AKSI HOTEL: TANDAI DAN HAPUS
document.addEventListener("click", event => {

    const button = event.target.closest("[data-hotel-action]");

    if (!button) return;

    const hotelId = Number(button.dataset.hotelId);

    if (button.dataset.hotelAction === "toggle") {

        const hotel = travelokaHotels.find(
            item => item.id === hotelId
        );

        if (!hotel) return;

        hotel.visited = !hotel.visited;

        if (hotel.visited && !hotel.visitDate) {
            hotel.visitDate = "";
        }

        if (!hotel.visited) {
            hotel.visitDate = "";
        }

    } else if (button.dataset.hotelAction === "delete") {

        const confirmed = confirm(
            "Apakah kamu yakin ingin menghapus hotel ini?"
        );

        if (!confirmed) return;

        travelokaHotels = travelokaHotels.filter(
            item => item.id !== hotelId
        );
    }

    saveTravelokaHotels();
    renderTravelokaHotels();
});


// RENDER AWAL
renderTravelokaHotels();

/* =========================
   SPOTIFY JAVASCRIPT
========================= */

const spotifyApp = document.getElementById("spotifyApp");
const spotifyBack = document.getElementById("spotifyBack");
const spotifyAudio = document.getElementById("spotifyAudio");
const spotifySongList = document.getElementById("spotifySongList");
const spotifySongCount = document.getElementById("spotifySongCount");
const spotifyPlayAll = document.getElementById("spotifyPlayAll");

let currentSpotifyTrack = -1;

/* =================================
   DAFTAR LAGU PLAYLIST
   TAMBAHKAN LAGU DI BAGIAN INI
================================= */

const spotifyTracks = [
    
    {
        title: "1000x",
        artist: "Ghea Indrawari",
        src: "music/Ghea Indrawari - 1000x.mp3"
    },
    {
        title: "2001x",
        artist: "Adrian Khalif",
        src: "music/Adrian Khalif - 2001x.mp3"
    },
    {
        title: "Manusia Paling Menyebalkan",
        artist: "Biancadimas",
        src: "music/Biancadimas - Manusia Paling Menyebalkan.mp3"
    },
    {
        title: "Menawan",
        artist: "Adrian Khalif",
        src: "music/Adrian Khalif - Menawan.mp3"
    },
    {
        title: "Jatuh Hati",
        artist: "Raisa",
        src: "music/Raisa - Jatuh Hati.mp3"
    }
    
];


/* BUKA DAN TUTUP SPOTIFY */

function openSpotifyApp() {
    spotifyApp.classList.add("visible");
    renderSpotifyTracks();
}

function closeSpotifyApp() {
    spotifyApp.classList.remove("visible");
    spotifyAudio.pause();
}

document.querySelector('.app-item[data-app="Spotify"]')
    ?.addEventListener("click", openSpotifyApp);

spotifyBack?.addEventListener("click", closeSpotifyApp);


/* TAMPILKAN DAFTAR LAGU */

function renderSpotifyTracks() {
    spotifySongList.innerHTML = "";

    spotifySongCount.textContent =
        spotifyTracks.length + " songs";

    if (spotifyTracks.length === 0) {
        const empty = document.createElement("div");
        empty.className = "spotify-empty";
        empty.textContent =
            "Belum ada lagu. Tambahkan lagu melalui script Spotify.";
        spotifySongList.appendChild(empty);
        return;
    }

    spotifyTracks.forEach((track, index) => {
        const item = document.createElement("div");
        item.className = "spotify-song";

        const number = document.createElement("div");
        number.className = "spotify-song-number";
        number.textContent = index + 1;

        const details = document.createElement("div");
        details.className = "spotify-song-details";

        const title = document.createElement("div");
        title.className = "spotify-song-title";
        title.textContent = track.title;

        const artist = document.createElement("div");
        artist.className = "spotify-song-artist";
        artist.textContent = track.artist;

        details.append(title, artist);

        // TOMBOL PLAY DI LIST
        const playButton = document.createElement("button");
        playButton.className = "spotify-song-play";
        playButton.dataset.index = index;
        playButton.textContent =
            currentSpotifyTrack === index &&
            !spotifyAudio.paused ? "Ⅱ" : "▶";

        if (currentSpotifyTrack === index &&
            !spotifyAudio.paused) {
            playButton.classList.add("playing");
        }

        playButton.addEventListener("click", event => {
            event.stopPropagation();

            if (currentSpotifyTrack === index) {
                if (spotifyAudio.paused) {
                    // Lanjutkan lagu dari posisi terakhir
                    spotifyAudio.play();
                } else {
                    // Jeda lagu
                    spotifyAudio.pause();
                }
            } else {
                // Putar lagu yang dipilih
                currentSpotifyTrack = index;
                spotifyAudio.src = track.src;
                spotifyAudio.currentTime = 0;

                spotifyAudio.play().catch(() => {
                 alert("Audio tidak dapat diputar. Periksa lokasi file audio.");
                });
            }

            updateSpotifyListButtons();
        });

        // KLIK BARIS LAGU MEMBUKA POPUP
        item.addEventListener("click", () => {
            playSpotifyTrack(index);
        });

        item.style.cursor = "pointer";

        item.append(number, details, playButton);
        spotifySongList.appendChild(item);
    });
}

spotifyAudio.addEventListener("play", () => {
    updateSpotifyPlayerState();
    updateSpotifyListButtons();
});

spotifyAudio.addEventListener("pause", () => {
    updateSpotifyPlayerState();
    updateSpotifyListButtons();
});

function updateSpotifyListButtons() {
    document.querySelectorAll(".spotify-song-play").forEach(button => {
        const index = Number(button.dataset.index);

        const isPlaying =
            currentSpotifyTrack === index &&
            !spotifyAudio.paused;

        button.textContent = isPlaying ? "Ⅱ" : "▶";
        button.classList.toggle("playing", isPlaying);
    });
}

/* PUTAR LAGU */

const spotifyPlayerSheet =
    document.getElementById("spotifyPlayerSheet");

const spotifyVinyl =
    document.getElementById("spotifyVinyl");

const spotifyNowTitle =
    document.getElementById("spotifyNowTitle");

const spotifyNowArtist =
    document.getElementById("spotifyNowArtist");

const spotifyPause =
    document.getElementById("spotifyPause");

const spotifyProgressFill =
    document.getElementById("spotifyProgressFill");

const spotifyCurrentTime =
    document.getElementById("spotifyCurrentTime");

const spotifyDuration =
    document.getElementById("spotifyDuration");


function spotifyFormatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return minutes + ":" +
        String(remaining).padStart(2, "0");
}


// PUTAR LAGU DAN BUKA POPUP
function playSpotifyTrack(index) {
    const track = spotifyTracks[index];
    if (!track) return;

    const isSameTrack = currentSpotifyTrack === index;
    const wasPaused = spotifyAudio.paused;

    currentSpotifyTrack = index;

    // Hanya ganti lagu jika memilih lagu yang berbeda
    if (!isSameTrack) {
        spotifyAudio.src = track.src;
        spotifyAudio.currentTime = 0;
    }

    // Perbarui informasi popup
    spotifyNowTitle.textContent = track.title;
    spotifyNowArtist.textContent = track.artist;

    // Buka popup tanpa mengubah status pemutaran
    spotifyPlayerSheet.classList.add("visible");

    // Putar hanya jika memilih lagu yang berbeda
    if (!isSameTrack) {
        spotifyAudio.play().catch(() => {});
    }

    // Jika lagu yang sama sedang pause, biarkan tetap pause
    updateSpotifyPlayerState();
    updateSpotifyListButtons();
}


// STATUS PLAY / PAUSE
function updateSpotifyPlayerState() {
    const isPlaying = !spotifyAudio.paused;

    spotifyVinyl.classList.toggle("is-playing", isPlaying);

    spotifyPause.textContent = isPlaying ? "Ⅱ" : "▶";
}


// TOMBOL PAUSE / PLAY
spotifyPause.addEventListener("click", () => {
    if (spotifyAudio.paused) {
        spotifyAudio.play()
            .then(updateSpotifyPlayerState)
            .catch(() => {});
    } else {
        spotifyAudio.pause();
    }
});

spotifyAudio.addEventListener("play", updateSpotifyPlayerState);
spotifyAudio.addEventListener("pause", updateSpotifyPlayerState);


// UPDATE GARIS PROGRES
spotifyAudio.addEventListener("timeupdate", () => {
    const duration = spotifyAudio.duration;

    if (!Number.isFinite(duration) || duration <= 0) return;

    const progress =
        (spotifyAudio.currentTime / duration) * 100;

    spotifyProgressFill.style.width =
        Math.min(progress, 100) + "%";

    spotifyCurrentTime.textContent =
        spotifyFormatTime(spotifyAudio.currentTime);

    spotifyDuration.textContent =
        spotifyFormatTime(duration);
});

spotifyAudio.addEventListener("loadedmetadata", () => {
    spotifyDuration.textContent =
        spotifyFormatTime(spotifyAudio.duration);
});


// KETIKA LAGU SELESAI
spotifyAudio.addEventListener("ended", () => {
    spotifyNextTrack();
});

// LAGU BERIKUTNYA
function spotifyNextTrack() {
    if (spotifyTracks.length === 0) return;

    const nextIndex =
        (currentSpotifyTrack + 1) % spotifyTracks.length;

    playSpotifyTrack(nextIndex);
}

// PUTAR SELURUH PLAYLIST
spotifyPlayAll.addEventListener("click", () => {
    if (spotifyTracks.length === 0) return;

    // Mulai dari lagu pertama
    currentSpotifyTrack = -1;
    playSpotifyTrack(0);
});

// LAGU SEBELUMNYA
function spotifyPreviousTrack() {
    if (spotifyTracks.length === 0) return;

    const previousIndex =
        (currentSpotifyTrack - 1 + spotifyTracks.length) %
        spotifyTracks.length;

    playSpotifyTrack(previousIndex);
}


document.getElementById("spotifyNext")
    .addEventListener("click", spotifyNextTrack);

document.getElementById("spotifyPrevious")
    .addEventListener("click", spotifyPreviousTrack);


// TUTUP POPUP
document.getElementById("spotifyMinimize")
    .addEventListener("click", () => {
        spotifyPlayerSheet.classList.remove("visible");
    });


// SWIPE KANAN = NEXT
// SWIPE KIRI = PREVIOUS

let spotifyTouchStartX = 0;
let spotifyTouchStartY = 0;

spotifyPlayerSheet.addEventListener("touchstart", event => {
    spotifyTouchStartX = event.changedTouches[0].clientX;
    spotifyTouchStartY = event.changedTouches[0].clientY;
}, { passive: true });

spotifyPlayerSheet.addEventListener("touchend", event => {
    const endX = event.changedTouches[0].clientX;
    const endY = event.changedTouches[0].clientY;

    const differenceX = endX - spotifyTouchStartX;
    const differenceY = endY - spotifyTouchStartY;

    // Abaikan swipe vertikal
    if (Math.abs(differenceX) < 65) return;
    if (Math.abs(differenceX) < Math.abs(differenceY)) return;

    if (differenceX > 0) {
        spotifyNextTrack();
    } else {
        spotifyPreviousTrack();
    }
}, { passive: true });

/* =================================
   MONTHVERSARY APP
   SHOW ONLY EVERY 18TH
================================= */

const anniversaryApp = document.getElementById("anniversaryApp");

const monthversaryIcon = document.querySelector(
  '.app-item[data-app="Monthversary"]'
);

const anniversaryBack = document.getElementById("anniversaryBack");

const monthversaryDate = document.getElementById("monthversaryDate");
const monthversaryGreeting = document.getElementById("monthversaryGreeting");
const monthversaryLetter = document.getElementById("monthversaryLetter");


/* =================================
   MONTHLY LETTER COLLECTION
================================= */

const monthversaryLetters = {

  0: {
    date: "JANUARY 18TH · WITH LOVE",
    greeting: "Dear You,",
    paragraphs: [
      "Happy Monthversary! A new year begins, and I'm glad another part of it gets to be a chapter in our story.",
      "Thank you for being part of my days, for the little conversations, and for all the moments that make ordinary days feel special.",
      "I hope this year brings us more reasons to smile, more memories to keep, and more chances to understand each other.",
      "Here's to a beautiful beginning and another month of us.",
      "May this story keep unfolding, one little chapter at a time."
    ],
    highlight: "A new year, another chapter of us."
  },

  1: {
    date: "FEBRUARY 18TH · WITH LOVE",
    greeting: "My Dearest,",
    paragraphs: [
      "Happy Monthversary! February may be the shortest month, but it still has room for another beautiful memory of us.",
      "I appreciate the little things you do, the time we share, and the happiness hidden in our simplest moments.",
      "I hope we never forget that meaningful stories are built from small things: patience, kindness, and understanding.",
      "Thank you for making this chapter worth remembering.",
      "Let's keep collecting little moments together."
    ],
    highlight: "Even the shortest month can hold beautiful memories."
  },

  2: {
    date: "MARCH 18TH · WITH LOVE",
    greeting: "Dear You,",
    paragraphs: [
      "Happy Monthversary! Another month has quietly become a memory, and I'm grateful that our story keeps moving forward.",
      "Every conversation and every little moment has its own place in this journey. Some are funny, some are simple, but all of them matter.",
      "I hope we continue to learn about each other and appreciate the things that make our story unique.",
      "Thank you for being part of this little adventure.",
      "Here's to another page filled with memories."
    ],
    highlight: "The best memories are often made in ordinary moments."
  },

  3: {
    date: "APRIL 18TH · WITH LOVE",
    greeting: "My Dear,",
    paragraphs: [
      "Happy Monthversary! Another eighteenth has arrived, bringing another reason to look back at everything we've shared.",
      "I hope you know how much the little things matter. A simple message, a shared laugh, or a random conversation can make a day memorable.",
      "May we always find time to appreciate those moments instead of letting them pass unnoticed.",
      "Thank you for another month of stories, laughter, and memories.",
      "Let's make the next chapter just as meaningful."
    ],
    highlight: "Little moments, treasured forever."
  },

  4: {
    date: "MAY 18TH · WITH LOVE",
    greeting: "Dear You,",
    paragraphs: [
      "Happy Monthversary! Time keeps moving, and somehow we have another collection of moments to look back on.",
      "I hope this month has reminded us that a good story doesn't need to be perfect. It only needs honesty, effort, and a little kindness.",
      "Thank you for every moment that made this month feel a little brighter.",
      "May we keep finding joy in the simple things and reasons to celebrate every eighteenth.",
      "Here's to another lovely chapter."
    ],
    highlight: "Another month, another reason to be grateful."
  },

  5: {
    date: "JUNE 18TH · WITH LOVE",
    greeting: "My Dearest,",
    paragraphs: [
      "Happy Monthversary! Half a year is a collection of days, conversations, and memories that deserve to be remembered.",
      "Looking back, I hope we can appreciate how much can happen in the smallest moments.",
      "Thank you for being part of this journey and for making ordinary days become stories worth keeping.",
      "May the months ahead bring new adventures and more reasons to smile.",
      "I'm glad we get to add another page to this story."
    ],
    highlight: "Six months of little moments worth keeping."
  },

  6: {
    date: "JULY 18TH · WITH LOVE",
    greeting: "Dear You,",
    paragraphs: [
      "Happy Monthversary! A new chapter arrives, and with it comes another opportunity to create memories.",
      "I hope we keep discovering new things about each other, sharing stories, and finding happiness in unexpected places.",
      "Thank you for every little moment that has become part of our story.",
      "May we always make room for laughter, patience, and understanding.",
      "Here's to everything still waiting for us."
    ],
    highlight: "Our story is still beautifully unfolding."
  },

  7: {
    date: "AUGUST 18TH · WITH LOVE",
    greeting: "My Dear,",
    paragraphs: [
      "Happy Monthversary! Another month has passed, and I have another reason to be thankful for the memories we've made.",
      "Some days may be busy, some may be quiet, but I hope we always remember to appreciate the time we share.",
      "Thank you for all the little things that make this journey meaningful.",
      "May our story continue to grow with every new experience.",
      "Let's keep making memories that we'll look back on someday."
    ],
    highlight: "Every chapter has something beautiful to remember."
  },

  8: {
    date: "SEPTEMBER 18TH · WITH LOVE",
    greeting: "Dear You,",
    paragraphs: [
      "Happy Monthversary! September brings another page to our little collection of memories.",
      "I hope we never stop being curious about each other, never stop sharing stories, and never take the little things for granted.",
      "Thank you for the moments that made this month special, even the ones that seemed ordinary at first.",
      "May we continue to grow through every chapter.",
      "Here's to another month worth celebrating."
    ],
    highlight: "A little more time, a little more to remember."
  },

  9: {
    date: "OCTOBER 18TH · WITH LOVE",
    greeting: "My Dearest,",
    paragraphs: [
      "Happy Monthversary! Another eighteenth is here, and another chapter is ready to be added to our story.",
      "I hope the memories we've made remind us that happiness can be found in the simplest things.",
      "Thank you for every conversation, every laugh, and every little moment we've shared.",
      "May we always choose to appreciate the journey, not just the milestones.",
      "Let's keep writing this story at our own pace."
    ],
    highlight: "The little things make the biggest memories."
  },

  10: {
    date: "NOVEMBER 18TH · WITH LOVE",
    greeting: "Dear You,",
    paragraphs: [
      "Happy Monthversary! As another month comes around, I find another reason to appreciate this journey.",
      "There are so many little moments that make a story special, and I hope we keep creating more of them.",
      "Thank you for being part of the memories that make this month worth remembering.",
      "May the next chapter bring more laughter, understanding, and beautiful surprises.",
      "Here's to another month of our story."
    ],
    highlight: "Some memories deserve their own special page."
  },

  11: {
    date: "DECEMBER 18TH · WITH LOVE",
    greeting: "My Dearest,",
    paragraphs: [
      "Happy Monthversary! The year is almost over, but our little collection of memories keeps growing.",
      "Looking back, I hope we can smile at everything we've experienced and appreciate every little chapter along the way.",
      "Thank you for being part of this year's stories, conversations, and unforgettable moments.",
      "May the next year give us even more reasons to celebrate and more memories to treasure.",
      "Here's to the end of one chapter and the beginning of another."
    ],
    highlight: "One year of memories, countless chapters still ahead."
  }

};


/* =================================
   UPDATE MONTHLY LETTER
================================= */

function updateMonthversaryLetter() {

  const today = new Date();

  const currentDay = today.getDate();
  const currentMonth = today.getMonth();

  // MENU ONLY APPEARS ON THE 18TH
  if (monthversaryIcon) {
    monthversaryIcon.style.display =
      currentDay === 18 ? "" : "none";
  }

  // Close the app if it is not the 18th
  if (currentDay !== 18) {
    anniversaryApp?.classList.remove("visible");
    return;
  }

  const letter = monthversaryLetters[currentMonth];

  if (!letter) return;

  // Update date and greeting
  monthversaryDate.textContent = letter.date;
  monthversaryGreeting.textContent = letter.greeting;

  // Update letter paragraphs without changing the design
  monthversaryLetter.innerHTML = "";

  letter.paragraphs.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    monthversaryLetter.appendChild(p);
  });

  // Special closing sentence
  const highlight = document.createElement("p");
  highlight.className = "letter-highlight";
  highlight.textContent = letter.highlight;

  monthversaryLetter.appendChild(highlight);
}


/* =================================
   OPEN AND CLOSE APP
================================= */

function openAnniversaryApp() {

  if (new Date().getDate() !== 18) return;

  updateMonthversaryLetter();

  anniversaryApp.classList.add("visible");
}

function closeAnniversaryApp() {
  anniversaryApp.classList.remove("visible");
}

monthversaryIcon?.addEventListener(
  "click",
  openAnniversaryApp
);

anniversaryBack?.addEventListener(
  "click",
  closeAnniversaryApp
);


/* =================================
   INITIAL CHECK
================================= */

updateMonthversaryLetter();

/* =================================
   MONTHVERSARY NOTIFICATION
================================= */

// Tanggal awal hubungan
const monthversaryStart = new Date(2026, 3, 18);

function updateMonthversaryNotification() {
  const today = new Date();

  const notification = document.getElementById(
    "monthversaryNotification"
  );

  const message = document.getElementById(
    "monthversaryNotificationText"
  );

  if (!notification || !message) return;

  // Hanya muncul tanggal 18
  if (today.getDate() !== 18) {
    notification.hidden = true;
    return;
  }

  // Hitung jumlah bulan sejak 18 April 2026
  const totalMonths =
    (today.getFullYear() - monthversaryStart.getFullYear()) * 12 +
    (today.getMonth() - monthversaryStart.getMonth());

  // Belum mencapai tanggal awal
  if (totalMonths < 0) {
    notification.hidden = true;
    return;
  }

  notification.hidden = false;

  // Kalimat untuk setiap bulan
  if (totalMonths === 0) {
    message.textContent = "Our journey starts today. ♡";
  } else {
    const ordinal = (number) => {
      const suffixes = ["th", "st", "nd", "rd"];
      const value = number % 100;

      return number +
        (suffixes[(value - 20) % 10] ||
         suffixes[value] ||
         suffixes[0]);
    };

    message.textContent =
      `Happy ${ordinal(totalMonths)} month together! ♡`;
  }
}

// Jalankan saat halaman dibuka
updateMonthversaryNotification();

// Periksa tanggal setiap menit
setInterval(updateMonthversaryNotification, 60000);

