document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('leadForm');

    // Обработка отправки формы
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Предотвращаем перезагрузку страницы

        // Получаем данные из полей
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;

        // Имитация отправки данных (в будущем здесь будет fetch запрос к API)
        console.log(`Новая заявка: Имя - ${name}, Телефон - ${phone}`);

        // Уведомление об успешной отправке
        alert(`Спасибо, ${name}! Мы свяжемся с вами в ближайшее время.`);
        
        form.reset(); // Очищаем форму после отправки
    });
});