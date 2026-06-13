// The Api Is Not Free ^^

// const quoteText = document.getElementById("quote");
// const characterName = document.getElementById("character");
// const animeTitle = document.getElementById("anime");
// const nextBtn = document.getElementById("next-btn");

// async function getAnimeQuote() {
//   try {
//     quoteText.textContent = "Fetching an awesome quote...";
//     characterName.textContent = "Please wait...";
//     animeTitle.textContent = "";

//     const response = await fetch("https://animechan.xyz/api/random");

//     const data = await response.json();

//     console.log(data);

//     quoteText.textContent = `"${data.quote}"`;
//     characterName.textContent = data.character;
//     animeTitle.textContent = data.anime;

//   } catch (error) {
//     quoteText.textContent = "Oops! Something went wrong. Try again.";
//     characterName.textContent = "Error";
//     animeTitle.textContent = "";
//     console.error("The error is:", error);
//   }
// }

// getAnimeQuote();
// nextBtn.addEventListener("click", getAnimeQuote);

// Without An API
const quoteText = document.getElementById("quote");
const characterName = document.getElementById("character");
const animeTitle = document.getElementById("anime");
const nextBtn = document.getElementById("next-btn");

const animeQuotes = [
  {
    quote: "In the world of showbiz, lies are weapons.",
    character: "Ai Hoshino",
    anime: "Oshi no Ko",
  },
  {
    quote: "It's the small, everyday memories that define who we are.",
    character: "Frieren",
    anime: "Frieren: Beyond Journey's End",
  },
  {
    quote: "Don't look down. If you look down, your vision narrows.",
    character: "Gojo Satoru",
    anime: "Jujutsu Kaisen",
  },
  {
    quote: "Even if nobody notices, I want to do what's right.",
    character: "Himmel",
    anime: "Frieren: Beyond Journey's End",
  },
  {
    quote: "No matter what happens, I will always love you.",
    character: "Aqua Hoshino",
    anime: "Oshi no Ko",
  },
  {
    quote: "We must look forward, because that's where the future is.",
    character: "Yuji Itadori",
    anime: "Jujutsu Kaisen",
  },
];

function getLocalAnimeQuote() {
  const randomIndex = Math.floor(Math.random() * animeQuotes.length);
  const randomQuote = animeQuotes[randomIndex];

  quoteText.textContent = `"${randomQuote.quote}"`;
  characterName.textContent = randomQuote.character;
  animeTitle.textContent = randomQuote.anime;
}

getLocalAnimeQuote();
nextBtn.addEventListener("click", getLocalAnimeQuote);
