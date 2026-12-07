// Ждем полной загрузки DOM перед выполнением кода
document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // ЗАДАЧА 1: Счетчик кликов
    // ==========================================
    let count = 0;
    const counterDisplay = document.getElementById('counter');
    const clickBtn = document.getElementById('click-btn');

    if (clickBtn && counterDisplay) {
        clickBtn.addEventListener('click', () => {
            count++;
            counterDisplay.textContent = count;
        });
    }


    // ==========================================
    // ЗАДАЧА 2: Фильтрация списка фруктов
    // ==========================================
    const filterInput = document.getElementById('filter');
    const fruitItems = document.querySelectorAll('#fruit-list li');

    if (filterInput) {
        filterInput.addEventListener('input', (event) => {
            // Получаем текст, убираем пробелы и переводим в нижний регистр
            const searchText = event.target.value.toLowerCase().trim();

            fruitItems.forEach(item => {
                const itemText = item.textContent.toLowerCase();

                // Если текст содержит поисковый запрос - показываем, иначе скрываем
                if (itemText.includes(searchText)) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }


    // ==========================================
    // ЗАДАЧА 3: Динамическая карточка товара
    // ==========================================
    function createProductCard(name, price, imageUrl) {
        // Создаём главный контейнер
        const card = document.createElement('div');
        card.className = 'product-card';

        // Создаём изображение
        const img = document.createElement('img');
        img.src = imageUrl;
        img.alt = name;
        img.style.width = '100%';
        img.style.height = '200px';
        img.style.objectFit = 'contain'; // картинка помещается целиком
        img.style.marginBottom = '10px';

        // Создаём заголовок
        const title = document.createElement('h3');
        title.textContent = name;

        // Создаём параграф с ценой
        const priceTag = document.createElement('p');
        priceTag.textContent = `Цена: ${price} руб.`;

        // Создаём кнопку
        const buyBtn = document.createElement('button');
        buyBtn.textContent = 'Купить';

        // Собираем карточку
        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(priceTag);
        card.appendChild(buyBtn);

        return card;
    }

    // Добавляем созданную карточку на страницу
    const productsContainer = document.getElementById('products');
    if (productsContainer) {
        const laptopUrl = 'https://main-cdn.sbermegamarket.ru/big2/hlr-system/306/254/821/112/114/48/100072033415b1.jpeg';
        const myCard = createProductCard('Ноутбук', 50000, laptopUrl);
        productsContainer.appendChild(myCard);
    }


    // ==========================================
    // ЗАДАЧА 4: Список задач (To-Do List)
    // ==========================================
    const todoInput = document.getElementById('todo-input');
    const addTodoBtn = document.getElementById('add-todo-btn');
    const todoList = document.getElementById('todo-list');

    // Функция добавления новой задачи
    function addTask() {
        const text = todoInput.value.trim();
        if (text === '') return; // не добавляем пустые задачи

        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = text;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Удалить';
        deleteBtn.className = 'delete-btn'; // класс для делегирования

        li.appendChild(span);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);

        todoInput.value = ''; // очищаем поле ввода
    }

    // Обработчик кнопки «Добавить»
    if (addTodoBtn) {
        addTodoBtn.addEventListener('click', addTask);
    }

    // Добавление задачи по нажатию Enter
    if (todoInput) {
        todoInput.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                addTask();
            }
        });
    }

    // ДЕЛЕГИРОВАНИЕ СОБЫТИЙ: один обработчик на весь список ul
    if (todoList) {
        todoList.addEventListener('click', (event) => {
            // Проверяем, кликнули ли по кнопке удаления
            const deleteBtn = event.target.closest('.delete-btn');

            if (deleteBtn) {
                // Находим родительский li и удаляем его
                const li = deleteBtn.closest('li');
                if (li) {
                    li.remove();
                }
            }
        });
    }

});