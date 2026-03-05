interface TriviaQuestion {
  q: string;
  a: string;
  p?: number;
  bonus?: boolean;
}

interface TriviaCategory {
  category: string;
  questions: TriviaQuestion[];
}

export const MOVIE_LIST = undefined;

export const TRIVIA_DATA: TriviaCategory[] = [
  {
    category: "Dogs",
    questions: [
      {
        q: "What do you call a baby dog?",
        a: "A puppy",
        p: 100,
      },
      {
        q: "How do dogs usually show they are happy?",
        a: "They wag their tail",
        p: 200,
      },
      {
        q: "What do you call a large wild dog that howls?",
        a: "A wolf",
        p: 300,
      },
      {
        q: "How many legs do most dogs have?",
        a: "4",
        p: 400,
      },
      {
        q: "What is the name of the tv show that has a team of talking dogs with superpowers?",
        a: "Paw Patrol",
        p: 500,
        bonus: true,
      },
    ],
  },
  {
    category: "Cats",
    questions: [
      {
        q: "What do you call a baby cat?",
        a: "A kitten",
        p: 100,
      },
      {
        q: "What sound does a cat make when it is happy and relaxed?",
        a: "It purrs",
        p: 200,
      },
      {
        q: "What is the name of the big wild cat with orange fur and black stripes?",
        a: "A tiger",
        p: 300,
      },
      {
        q: "How many lives are cats said to have in the popular saying?",
        a: "Nine",
        p: 400,
      },
      {
        q: "What wild cat has a mane?",
        a: "A lion",
        p: 500,
      },
    ],
  },
  {
    category: "The Ocean",
    questions: [
      {
        q: "What is the largest ocean in the world?",
        a: "The Pacific Ocean",
        p: 100,
      },
      {
        q: "What do you call the home a hermit crab carries on its back?",
        a: "A shell",
        p: 200,
      },
      {
        q: "How many arms does an octopus have?",
        a: "8",
        p: 300,
        bonus: true,
      },
      {
        q: "What is the largest animal in the ocean?",
        a: "The blue whale",
        p: 400,
      },
      {
        q: "What do sharks have instead of bones?",
        a: "Cartilage",
        p: 500,
      },
    ],
  },
  {
    category: "Toys",
    questions: [
      {
        q: "What classic toy is a wooden or plastic ring you spin around your waist?",
        a: "A hula hoop",
        p: 100,
      },
      {
        q: "What toy is a cube with colored squares that you twist to match the colors on each side?",
        a: "A Rubik's Cube",
        p: 200,
      },
      {
        q: "What toy goes up and down on a string wrapped around your finger?",
        a: "A yo-yo",
        p: 300,
      },
      {
        q: "What building toy comes in colorful interlocking plastic bricks?",
        a: "LEGO",
        p: 400,
      },
      {
        q: "What do you call the classic outdoor toy that is a long flat board balanced on a center pivot, where two kids sit on each end?",
        a: "A seesaw (or teeter-totter)",
        p: 500,
      },
    ],
  },
  {
    category: "Food & Drink",
    questions: [
      {
        q: "What fruit is used to make ketchup?",
        a: "Tomato",
        p: 100,
      },
      {
        q: "What color is a ripe banana?",
        a: "Yellow",
        p: 200,
      },
      {
        q: "What do you call frozen water that you put in drinks to keep them cold?",
        a: "Ice",
        p: 300,
        bonus: true,
      },
      {
        q: "What is the main ingredient in guacamole?",
        a: "Avocado",
        p: 400,
      },
      {
        q: "What kind of food is a baguette?",
        a: "Bread",
        p: 500,
      },
    ],
  },
  {
    category: "US States",
    questions: [
      {
        q: "How many states are in the United States?",
        a: "50",
        p: 100,
      },
      {
        q: "What state is known as the Sunshine State?",
        a: "Florida",
        p: 200,
      },
      {
        q: "What is the biggest state in the US by size?",
        a: "Alaska",
        p: 300,
      },
      {
        q: "What state is home to Disneyland?",
        a: "California",
        p: 400,
        bonus: true,
      },
      {
        q: "What state has a famous city called the Big Apple?",
        a: "New York",
        p: 500,
      },
    ],
  },
];
