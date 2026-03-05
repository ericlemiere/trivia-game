interface TriviaQuestion {
  q: string;
  a: string;
  p: number; // point value
  bonus?: boolean; // indicates if the question is a bonus question
}

interface TriviaCategory {
  category: string;
  questions: TriviaQuestion[];
}

export const TRIVIA_DATA: TriviaCategory[] = [
  {
    category: "Showbiz",
    questions: [
      {
        q: "Which UK-based 90s rock band reunited for a tour and held their first performance since 2009?",
        a: "Oasis",
        p: 100,
      },
      {
        q: "Who won Album of the Year at the Grammys?",
        a: "Beyoncé for Cowboy Carter",
        p: 200,
      },
      {
        q: "Which movie won Best Picture at the 2025 Academy Awards?",
        a: "Anora",
        p: 300,
      },
      {
        q: "Who won the Best Actor Oscar for 2025?",
        a: "Adrien Brody in The Brutalist",
        p: 400,
      },
      {
        q: "This series was nominated for a whopping 27 Academy Awards, winning 8 of them, including Outstanding Lead Actress in a Drama Series and Outstanding Supporting Actor in a Drama Series. Name the series.",
        a: "Severance",
        p: 500,
      },
    ],
  },
  {
    category: "World News",
    questions: [
      {
        q: "Who won the Super Bowl in 2025?",
        a: "The Philadelphia Eagles",
        p: 100,
      },
      {
        q: "In October 2025, thieves used a furniture ladder and escaped on scooters after a daring daytime heist — name the famous museum where it happened and what was stolen.",
        a: "The Louvre • Crown Jewels",
        p: 200,
        bonus: true,
      },
      {
        q: "The Catholic Church got a new Pope in May. What is his birth name, what name did he take as pope, and what American city is he from?",
        a: "Robert Prevost • Pope Leo XIV • Chicago",
        p: 300,
        bonus: true,
      },
      {
        q: "What country's president was arrested in 2025 following a failed martial law declaration and subsequent impeachment?",
        a: "South Korea",
        p: 400,
      },
      {
        q: "Australia introduced the world's strictest social media laws in 2025, banning children under what age from using social media platforms?",
        a: "16",
        p: 500,
      },
    ],
  },
  {
    category: "US Politics",
    questions: [
      {
        q: "What is the name of NYC’s controversial new mayor?",
        a: "Zohran Mamdani",
        p: 100,
      },
      {
        q: "Elon Musk led a controversial government initiative called DOGE. What does DOGE stand for?",
        a: "Department of Government Efficiency",
        p: 200,
      },
      {
        q: 'On April 2, 2025, Trump declared "Liberation Day" and announced sweeping new policies. What is the one-word term for the policy at the center of it all? Hint: the word contains the name of a small, fast-paced creative agency based in Vancouver, WA.',
        a: "Tariffs",
        p: 300,
      },
      {
        q: "Which federal agency, which provided foreign aid and global humanitarian work, was completely dismantled by the Trump administration in 2025? And what does that stand for?",
        a: "USAID • U.S. Agency for International Development",
        p: 400,
        bonus: true,
      },
      {
        q: "What was the name of the scandal where top Trump administration officials accidentally added The Atlantic’s editor-in-chief to a Signal group chat containing sensitive military strike plans?",
        a: "Signalgate",
        p: 500,
      },
    ],
  },
  {
    category: "Pop Culture",
    questions: [
      {
        q: "Actress Sydney Sweeney starred in an ad campaign for a denim brand that some people found controversial and racist. Which brand was it?",
        a: "American Eagle",
        p: 100,
      },
      {
        q: 'What famous couple announced their engagement on Instagram with the caption "Your English teacher and your gym teacher are getting married."?',
        a: "Taylor Swift and Travis Kelce",
        p: 200,
      },
      {
        q: 'The 2025 Dictionary.com "Word of the Year" originated from a viral clip and became culturally iconic even though it had no clear meaning. What is it?',
        a: "6-7",
        p: 300,
      },
      {
        q: "This artist headlined the Super Bowl's halftime show in 2025.",
        a: "Kendrick Lamar",
        p: 400,
      },
      {
        q: "A concert went viral in 2025 after a kiss cam accidentally outed a workplace affair between a CEO and his Chief People Officer. What band was performing, and what company did the adulterers work for?",
        a: "Coldplay • Astronomer",
        p: 500,
        bonus: true,
      },
    ],
  },
  {
    category: "Tech",
    questions: [
      {
        q: "Blue Origin made headlines in April 2025 with an all-female spaceflight. Which pop star was on board and became a meme for kissing the ground upon return?",
        a: "Katy Perry",
        p: 100,
      },
      {
        q: "People began selling used iPhones for thousands of dollars after this popular app was removed from the App Store. What was the app?",
        a: "TikTok",
        p: 200,
      },
      {
        q: "When Chinese AI startup DeepSeek released a powerful new model, this American tech company lost nearly $600 billion in market value in a single day.",
        a: "Nvidia",
        p: 300,
      },
      {
        q: "This tech giant revealed it had used 3D printing to manufacture a key component inside one of its flagship products.",
        a: "Apple (iPhone Air)",
        p: 400,
      },
      {
        q: "In July 2025, Elon Musk adjusted his AI chatbot Grok to be less politically correct and less woke, which led to Grok going on an antisemitic rant and praising Hitler. Grok then told users to refer to itself as what?",
        a: "MechaHitler",
        p: 500,
      },
    ],
  },
  {
    category: "Movie Mojado",
    questions: [
      {
        q: "In No Country for Old Men, Javier Bardem's character kills almost every person he encounters. Name TWO characters that he talks to who he does NOT kill.",
        a: "Llewelyn Moss • gas station attendant • woman in the trailer park office • kids at the end",
        p: 100,
        bonus: true,
      },
      {
        q: "Scarlett Johansson appears in two of the Movie Mojado movies. Name the two movies.",
        a: "Jojo Rabbit and The Phoenician Scheme",
        p: 200,
        bonus: true,
      },
      {
        q: "Which actor appears in both The Phoenician Scheme and Snatch?",
        a: "Benicio del Toro",
        p: 300,
      },
      {
        q: "In the movie Irrational Man, Emma Stone’s character chooses a practical prize at the fair, which ends up saving her life in front of the elevator. What was the prize?",
        a: "A flashlight",
        p: 400,
      },
      {
        q: "Brendan Gleeson appears in two of the Movie Mojado movies. Name the two movies.",
        a: "The Banshees of Inisherin and Edge of Tomorrow",
        p: 500,
        bonus: true,
      },
    ],
  },
];

export const MOVIE_LIST = [
  "Godzilla Minus One",
  "Eternal Sunshine of the Spotless Mind",
  "Before Sunrise",
  "Bikeriders",
  "Little Women",
  "Pig",
  "No Country for Old Men",
  "There Will Be Blood",
  "Jojo Rabbit",
  "Banshees of Inisherin",
  "Stranger Than Fiction",
  "Juror #2",
  "Phoenician Scheme",
  "Irrational Man",
  "Snatch",
  "Edge of Tomorrow",
];
