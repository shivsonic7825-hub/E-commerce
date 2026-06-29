const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.language-card').forEach((card) => {
  card.addEventListener('click', () => {
    const word = card.querySelector('b').textContent;
    document.querySelector('#randomGreeting').textContent = `${word}!`;
    document.querySelector('.practice').scrollIntoView({ behavior: 'smooth' });
  });
});

const greetings = ['Hello!', 'नमस्ते!', 'Bonjour!', 'Hola!', 'Jambo!', 'Ciao!', '你好!', '안녕하세요!'];
document.querySelector('#newGreeting')?.addEventListener('click', () => {
  const heading = document.querySelector('#randomGreeting');
  let next = greetings[Math.floor(Math.random() * greetings.length)];
  if (next === heading.textContent) next = greetings[(greetings.indexOf(next) + 1) % greetings.length];
  heading.textContent = next;
});

document.querySelector('#contactForm')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = new FormData(event.currentTarget).get('name');
  document.querySelector('.form-status').textContent = `Thanks, ${name}! Your hello made our day.`;
  event.currentTarget.reset();
});
