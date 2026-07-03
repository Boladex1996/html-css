const quotes =[
    { text: "Believe you can and you're halfway there.",author: "Theodore Roosevelt"}
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts." , author:"Winston Churchill"}
    { text: "The best way to predict the future is to create it.",author:"Peter Drucker"}
    { text: "In the middle of every difficulty lies opportunity.", author:"Albert Einstein"}
    { text:  "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson"}
    { text:  "Your time is limited, so don’t waste it living someone else’s life." , author:"Steve Jobs"}
    { text:  "It always seems impossible until it’s done.", author: "Nelson Mandela"}
    { text:  "Happiness is not something ready-made. It comes from your own actions.", author "Dalai Lama"}
    { text:  "Dream big and dare to fail.", author:"Norman Vaughan"}
    { text:  "Act as if what you do makes a difference. It does.", author"William James"}
    { text:  "Keep your face always toward the sunshine—and shadows will fall behind you.", author "Walt Whitman"}
    { text:  "You miss 100% of the shots you don’t take.", author "Wayne Gretzky"}
    { text:  "Do what you can, with what you have, where you are.", author "Theodore Roosevelt"}
    { text:  "The secret of getting ahead is getting started.", author "Mark Twain"}
    { text:  "Don’t be pushed around by the fears in your mind. Be led by the dreams in your heart.",author "Roy T. Bennett"}
    { text:  "Everything you’ve ever wanted is on the other side of fear.", author "George Addair"}
    { text:  "Start where you are. Use what you have. Do what you can.",author "Arthur Ashe"}
    { text:  "The harder you work for something, the greater you’ll feel when you achieve it.",author "Anonymous"}
    { text:  "Don’t limit your challenges—challenge your limits.",author  "Anonymous"}
    { text:  "Be yourself; everyone else is already taken."author "Oscar Wilde"}
]


 
  const quoteCard = document.querySelector(".quote-card p");
  const quoteAuthor = document.querySelector(".quote-card span");
  const generateBtn = document.querySelector(".generate-btn");
  const favoritesList = document.querySelector(".favorites ul");
  const addToFavoritesBtn = document.querySelector(".actions div:nth-child(2)");

  let currentIndex = quotes.findIndex(
    (q) => q.author === "Steve Jobs"
  );
  if (currentIndex === -1) currentIndex = 0

  
  function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];
    quoteCard.textContent = `"${randomQuote.text}"`;
    quoteAuthor.textContent = `– ${randomQuote.author}`;
  }

  
  function addToFavorites() {
    const currentQuote = quoteCard.textContent;
    const currentAuthor = quoteAuthor.textContent;
    if (currentQuote && currentAuthor) {
      const li = document.createElement("li");
      li.textContent = `${currentQuote} ${currentAuthor}`;
      favoritesList.appendChild(li);
    }
  
  generateBtn.addEventListener("click", generateQuote);
  copyBtn.addEventListener("click", copyQuote)
  addToFavoritesBtn.addEventListener("click", addToFavorites);
