const display = document.getElementById('display');

// Ekranga belgi qo'shish
function appendValue(val) {
    if (display.value === '0' && val !== '.') {
        display.value = val;
    } else {
        display.value += val;
    }
}

// Ekranni tozalash (C tugmasi)
function clearDisplay() {
    display.value = '0';
}

// Hisoblash (= tugmasi)
function calculate() {
    try {
        // Agar ekran bo'sh bo'lsa yoki xato bo'lsa tekshirish
        if (display.value) {
            display.value = eval(display.value);
        }
    } catch (error) {
        display.value = 'Xatolik';
        setTimeout(clearDisplay, 1500); // 1.5 soniyadan keyin ekranni tozalash
    }
}