// Отримуємо посилання на елементи DOM
const container = document.querySelector('.container');
const seatingArea = document.getElementById('seating-area');
const count = document.getElementById('count');
const total = document.getElementById('total');
const movieSelect = document.getElementById('movie');
const dateInput = document.getElementById('movie-date');
const cartItems = document.getElementById('cart-items');

let ticketPrice = +movieSelect.value; // Перетворюємо рядок на число

// ==========================================
// 1. ДИНАМІЧНИЙ DOM (Генерація залу)
// ==========================================
const rows = 6;
const seatsPerRow = 8;

function generateSeats() {
    for (let i = 0; i < rows; i++) {
        const rowElement = document.createElement('div');
        rowElement.classList.add('row');
        
        for (let j = 0; j < seatsPerRow; j++) {
            const seat = document.createElement('div');
            seat.classList.add('seat');
            
            // Випадкова симуляція зайнятих місць (15% шанс)
            if (Math.random() < 0.15) {
                seat.classList.add('occupied');
            }
            
            // Записуємо номер ряду та місця в data-атрибути елементу
            seat.dataset.row = i + 1;
            seat.dataset.seat = j + 1;
            
            rowElement.appendChild(seat);
        }
        seatingArea.appendChild(rowElement);
    }
}
generateSeats();

// ==========================================
// 2. РОБОТА З ОБ'ЄКТОМ DATE
// ==========================================
function initDate() {
    const today = new Date();
    // Форматуємо дату для інпуту (YYYY-MM-DD)
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    
    const minDate = `${year}-${month}-${day}`;
    dateInput.value = minDate;
    dateInput.min = minDate; // Блокуємо вибір минулих дат на рівні HTML
}
initDate();

// Додаткова валідація на випадок ручного введення
dateInput.addEventListener('change', (e) => {
    const selectedDate = new Date(e.target.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Скидаємо години для коректного порівняння днів

    if (selectedDate < today) {
        alert("Помилка! Неможливо забронювати квиток на минулу дату.");
        initDate(); // Повертаємо безпечне значення (сьогодні)
    }
});

// ==========================================
// 3. РОБОТА З МАСИВАМИ ТА DOM (Кошик)
// ==========================================
function updateSelectedCount() {
    const selectedSeats = document.querySelectorAll('.row .seat.selected');
    
    // Створюємо масив із даними про обрані місця
    const seatsData = Array.from(selectedSeats).map(seat => {
        return `Ряд ${seat.dataset.row}, Місце ${seat.dataset.seat}`;
    });

    const selectedSeatsCount = selectedSeats.length;
    
    // Оновлюємо лічильники
    count.innerText = selectedSeatsCount;
    total.innerText = selectedSeatsCount * ticketPrice;

    // Оновлюємо деталі в кошику
    cartItems.innerHTML = '';
    if (seatsData.length > 0) {
        const list = document.createElement('ul');
        list.style.textAlign = 'left';
        
        seatsData.forEach(info => {
            const li = document.createElement('li');
            li.innerText = info;
            list.appendChild(li);
        });
        cartItems.appendChild(list);
    }
}

// ==========================================
// 4. ОБРОБКА ПОДІЙ
// ==========================================

// Подія: Зміна фільму (onchange)
movieSelect.addEventListener('change', e => {
    ticketPrice = +e.target.value;
    updateSelectedCount(); // Перераховуємо суму для нового фільму
});

// Подія: Клік по залу (onclick) - Делегування подій
container.addEventListener('click', e => {
    // Якщо клік був по вільному місцю
    if (e.target.classList.contains('seat') && !e.target.classList.contains('occupied')) {
        e.target.classList.toggle('selected'); // Додаємо/видаляємо статус
        updateSelectedCount(); // Оновлюємо кошик
    }
});