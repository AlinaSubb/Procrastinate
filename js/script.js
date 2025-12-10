let phrases = [
  { text: 'отправить другу смешную гифку', image: '../img/01.gif' },
  { text: 'посмотреть скидки на авиабилеты', image: '../img/02.png' },
  { text: 'разобраться, о чём поют рэперы', image: '../img/03.png' },
  { text: 'найти новые курсики', image: '../img/04.png' },
  { text: 'расставить книги на полке по цвету', image: '../img/05.png' },
  { text: 'читать про зарплаты в Сан-Франциско', image: '../img/06.png' },
  { text: 'прочитать новости и ужаснуться в комментариях', image: '../img/07.png' },
  { text: 'попасть в поток грустных песен и вспомнить все ошибки молодости', image: '../img/08.png' },
  { text: 'посмотреть трейлер сериала и заодно первый сезон', image: '../img/09.png' },
  { text: 'проверить непрочитанное в мессенджерах', image: '../img/10.png' }
];

function getRandomElement(arr) {
  let randIndex = Math.floor(Math.random() * arr.length);
  return arr[randIndex];
}

let button = document.querySelector('.button');
let phrase = document.querySelector('.advice__phrase');
let advice = document.querySelector('.advice');
let image = document.querySelector('.image');

button.addEventListener('click', function () {
  let randomElement = getRandomElement(phrases);
  smoothly(phrase, 'textContent', randomElement.text);
  smoothly(image, 'src', randomElement.image);

  if (randomElement.text.length > 40) {
    advice.style.fontSize = '33px';
  } else {
    advice.style.fontSize = '42px';
  }
});

/*При открытии сайта плавно меняются первые 3 фразы с картинками, чтобы продемонстрировать функционал пользователю */
for (let i = 0; i <= 2; i = i + 1)
  {smoothly(phrase, 'textContent', phrases[i].text);
  smoothly(image, 'src', phrases[i].image);
};


