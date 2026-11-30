const toggleButton=document.getElementById('theme-toggle');
//1.Проверка при загрузке:Проверяем, сойранена ли уже тема в памяти
if(localStorage.getItem('theme')==='dark'){
    document.body.classList.add('dark-theme');
    toggleButton.textContent='Включить светлую тему';
}
//2.КЛИК ПО КНОПКЕ:Слушаем нажатие на переключатель
toggleButton.addEventListener('click',function(){
    //Переключаем класс темы
    document.body.classList.toggle('dark-theme');
    //3.Сохранение в память:Проверяем, какая тема сейчас включилась, и записываем это
    if (document.body.classList.contains('dark-theme')){
        toggleButton.textContent='Включить светлую тему';
      localStorage.setItem('theme' , 'dark');
    } else {
        toggleButton.textContent = 'Включить темную тему';
        localStorage.setItem('theme' , 'light');
    }
});







const contactForm = document.getElementById('contact-form');
const userNameInput = document.getElementById('name');
const userMessageInput = document.getElementById('message');

contactForm.addEventListener('submit', function(event) {

    event.preventDefault();

    const nameValue = userNameInput.value.trim();
    const messageValue = userMessageInput.value.trim();

    if (messageValue.length < 5) {
        alert('Please, write more message (5 symbols).');
        return;
    }

    alert(`Thanks, ${nameValue}! Your message sent successfully.`);

    contactForm.reset();

});




const messageArea = document.getElementById('message');
const counterDisplay = document.getElementById('char-counter');

const maxSymbols = 200;
messageArea.addEventListener('input',function(){

const currentLenght= messageArea.value.length;
const charLeft = maxSymbols - currentLenght;
counterDisplay.textContent = `Осталось символов:${charLeft}`


if(charLeft <= 20) 
    {
       counterDisplay.style.color = '#e74c3c';
    }else{

       counterDisplay.style.color = '#7f8c8d';

    }

if(currentLenght > maxSymbols)
    {
        messageArea.value = messageArea.value.substring(0, maxSymbols);
        counterDisplay.textContent = `Осталось смволов :0`;

    }

})