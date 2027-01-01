const quotes = [
  {
    quote: "We're not just here to take part, we're here to take over.",
    fighter: "Conor McGregor",
  },
  {
    quote: "All I gotta say is, I'm him. I'm him, guys.",
    fighter: "Max Holloway",
  },
  {
    quote:
      "I want 'em all, brother. I want the BMF, I want Conor McGregor, I want the title eliminator, I want everything, brother.",
    fighter: "Dan Hooker",
  },
  {
    quote: "How about Jacuzzi? Jacuzzi!",
    fighter: "Merab Dvalishvili",
  },
  {
    quote: "You can come.",
    fighter: "Islam Makhachev",
  },
  {
    quote: "You asking the wrong questions, baby—ask me where I'm from.",
    fighter: "Ilia Topuria",
  },
  {
    quote: "Chi wi wi!",
    fighter: "Raul Rosas Jr.",
  },
  {
    quote: "Adversity is a privilege.",
    fighter: "Alexander Volkanovski",
  },
  {
    quote: "Send anyone you want, just don't send anyone you want back.",
    fighter: "Chael Sonnen",
  },
  {
    quote:
      "Look down at me and you see a fool, look up at me and you see a god, look straight at me and you see yourself.",
    fighter: "Raul Rosas Jr.",
  },
  {
    quote: "Little ding dong of a ting he is.",
    fighter: "Conor McGregor",
  },
];

const quote = document.querySelector("#quote span:first-child");
const fighter = document.querySelector("#quote span:last-child");

const todaysQuote = quotes[Math.floor(Math.random() * quotes.length)];

quote.innerText = todaysQuote.quote;
fighter.innerText = todaysQuote.fighter;
