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
    category: "Fruits & Vegetables",
    questions: [
      {
        q: "What fruit is red on the outside, white on the inside, and has black seeds?",
        a: "A watermelon",
        p: 100,
      },
      {
        q: "What vegetable is green, looks like a tiny tree, and is really good for you?",
        a: "Broccoli",
        p: 200,
      },
      {
        q: "What yellow fruit is sour and used to make lemonade?",
        a: "A lemon",
        p: 300,
      },
      {
        q: "What vegetable do you peel to find white layers inside that make your eyes water?",
        a: "An onion",
        p: 400,
        bonus: true,
      },
      {
        q: "What purple fruit grows in bunches on vines and can be made into juice or raisins?",
        a: "Grapes",
        p: 500,
      },
    ],
  },
  {
    category: "Body Parts",
    questions: [
      {
        q: "How many bones do grown-ups have in their body?",
        a: "206",
        p: 100,
      },
      {
        q: "What organ in your body do you use to think?",
        a: "Your brain",
        p: 200,
      },
      {
        q: "What do your lungs do?",
        a: "They help you breathe",
        p: 300,
      },
      {
        q: "How many teeth does a grown-up have?",
        a: "32",
        p: 400,
      },
      {
        q: "What is the longest bone in your body?",
        a: "The femur (thigh bone)",
        p: 500,
        bonus: true,
      },
    ],
  },
  {
    category: "Colors & Shapes",
    questions: [
      {
        q: "What color do you get when you mix blue and yellow?",
        a: "Green",
        p: 100,
      },
      {
        q: "How many sides does a hexagon have?",
        a: "Six",
        p: 200,
      },
      {
        q: "What shape has four equal sides and four corners?",
        a: "A square",
        p: 300,
      },
      {
        q: "What do you get when you mix black and white?",
        a: "Gray",
        p: 400,
        bonus: true,
      },
      {
        q: "What do you call a shape with eight sides?",
        a: "An octagon",
        p: 500,
      },
    ],
  },
  {
    category: "Animals on a Farm",
    questions: [
      {
        q: "What do we call a female chicken that lays eggs?",
        a: "A hen",
        p: 100,
      },
      {
        q: "What is the name of a baby sheep?",
        a: "A lamb",
        p: 200,
      },
      {
        q: "What do cows eat?",
        a: "Grass and hay",
        p: 300,
        bonus: true,
      },
      {
        q: "What animal on a farm is known for rolling in mud to keep cool?",
        a: "A pig",
        p: 400,
      },
      {
        q: "What do we call a male horse?",
        a: "A stallion",
        p: 500,
      },
    ],
  },
  {
    category: "Numbers & Counting",
    questions: [
      {
        q: "What is 5 plus 5?",
        a: "Ten",
        p: 100,
      },
      {
        q: "How many days are in a week?",
        a: "Seven",
        p: 200,
      },
      {
        q: "If you have 10 cookies and eat 3, how many are left?",
        a: "Seven",
        p: 300,
        bonus: true,
      },
      {
        q: "What is the number that comes before 20?",
        a: "Nineteen",
        p: 400,
      },
      {
        q: "How many months are in a year?",
        a: "Twelve",
        p: 500,
      },
    ],
  },
  {
    category: "Animals in the Jungle",
    questions: [
      {
        q: "What black and white jungle animal eats bamboo?",
        a: "A panda",
        p: 100,
      },
      {
        q: "What is the fastest land animal in the world?",
        a: "A cheetah",
        p: 200,
      },
      {
        q: "What do you call a large, all black jungle cat?",
        a: "A panther",
        p: 300,
        bonus: true,
      },
      {
        q: "What jungle animal has a long neck, spots, and is the tallest animal in the world?",
        a: "A giraffe",
        p: 400,
      },
      {
        q: "What colorful jungle bird can talk and mimic human words?",
        a: "A parrot",
        p: 500,
      },
    ],
  },
];
