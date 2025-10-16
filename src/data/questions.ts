import type { Question } from "../types/types.js";

const questions: Question[] = [
  // JavaScript
  {
    question: "What is the purpose of 'use strict' in JavaScript?",
    options: [
      "To enable strict mode for writing secure code",
      "To declare variables without 'var', 'let', or 'const'",
      "To enable asynchronous execution",
      "To use strict syntax in HTML",
    ],
    answer: "To enable strict mode for writing secure code",
    category: "JavaScript",
  },
  {
    question: "What is the difference between '==' and '===' in JavaScript?",
    options: [
      "'==' checks value and type, '===' only checks value",
      "'==' checks value only, '===' checks value and type",
      "There is no difference",
      "'===' is only used in strict mode",
    ],
    answer: "'==' checks value only, '===' checks value and type",
    category: "JavaScript",
  },
  {
    question: "What is the result of `NaN === NaN`?",
    options: ["true", "false", "undefined", "Throws an error"],
    answer: "false",
    category: "JavaScript",
  },
  {
    question: "What are closures in JavaScript?",
    options: [
      "Global functions",
      "Functions bundled together with their lexical scope",
      "Functions inside an object",
      "Event handlers",
    ],
    answer: "Functions bundled together with their lexical scope",
    category: "JavaScript",
  },
  {
    question:
      "Which array method is used to remove the last element from an array?",
    options: ["shift()", "pop()", "splice()", "remove()"],
    answer: "pop()",
    category: "JavaScript",
  },
  {
    question: "What is the output of `console.log(typeof undefined)`?",
    options: ["'undefined'", "'null'", "'object'", "'string'"],
    answer: "'undefined'",
    category: "JavaScript",
  },
  {
    question: "Which keyword is used to create a promise?",
    options: ["async", "fetch", "Promise", "wait"],
    answer: "Promise",
    category: "JavaScript",
  },
  {
    question: "What is the purpose of 'Object.freeze()' in JavaScript?",
    options: [
      "To make an object immutable",
      "To convert an object to a string",
      "To sort the keys of an object",
      "To delete all properties of an object",
    ],
    answer: "To make an object immutable",
    category: "JavaScript",
  },
  {
    question: "What is 'hoisting' in JavaScript?",
    options: [
      "Moving variable and function declarations to the top of their scope",
      "Making functions asynchronous",
      "Adding CSS class names dynamically",
      "Handling fetch requests",
    ],
    answer:
      "Moving variable and function declarations to the top of their scope",
    category: "JavaScript",
  },
  {
    question: "What is the difference between 'const' and 'let' in JavaScript?",
    options: [
      "'const' is used to declare variables that cannot be reassigned; 'let' allows reassignment",
      "'const' is block-scoped; 'let' is function-scoped",
      "'const' can be redeclared; 'let' cannot",
      "No difference exists between 'const' and 'let'",
    ],
    answer:
      "'const' is used to declare variables that cannot be reassigned; 'let' allows reassignment",
    category: "JavaScript",
  },

  // React
  {
    question: "What is React?",
    options: [
      "A library for building user interfaces",
      "A CSS framework",
      "A Python framework",
      "A database management system",
    ],
    answer: "A library for building user interfaces",
    category: "React",
  },
  {
    question: "What does 'React.StrictMode' do?",
    options: [
      "Highlights potential problems in an application",
      "Improves performance of React applications",
      "Enforces strict rendering rules",
      "Enables error boundaries",
    ],
    answer: "Highlights potential problems in an application",
    category: "React",
  },
  {
    question: "What is JSX in React?",
    options: [
      "A syntax extension that lets you write HTML in JavaScript",
      "A library for manipulating the DOM",
      "A built-in React component",
      "A JavaScript function",
    ],
    answer: "A syntax extension that lets you write HTML in JavaScript",
    category: "React",
  },
  {
    question: "What is the main purpose of React Router?",
    options: [
      "To manage complex animations in React",
      "To allow navigation between different views/components",
      "To handle state management",
      "To render HTML and CSS",
    ],
    answer: "To allow navigation between different views/components",
    category: "React",
  },
  {
    question: "What is the primary role of Context API in React?",
    options: [
      "To fetch data from APIs",
      "To manage global state without passing props down manually",
      "To render components based on conditions",
      "To reduce the number of hooks used",
    ],
    answer: "To manage global state without passing props down manually",
    category: "React",
  },
  {
    question: "What is 'prop drilling' in React?",
    options: [
      "Passing props between sibling components",
      "Passing data deeply through component hierarchies",
      "Managing global state",
      "Fetching data from APIs",
    ],
    answer: "Passing data deeply through component hierarchies",
    category: "React",
  },
  {
    question: "What is the purpose of error boundaries in React?",
    options: [
      "Capture errors in the entire application",
      "Catch errors during rendering, lifecycle methods, and constructors",
      "Handle network errors",
      "Improve performance",
    ],
    answer:
      "Catch errors during rendering, lifecycle methods, and constructors",
    category: "React",
  },

  {
    question: "What is an event in React?",
    options: [
      "An action that can be handled with JavaScript code",
      "A function in JSX",
      "A method of React.Component",
      "An API request",
    ],
    answer: "An action that can be handled with JavaScript code",
    category: "React",
  },

  //Angular
  {
    question: "What is Angular?",
    options: [
      "A front-end JavaScript framework for building web applications",
      "A back-end framework for server-side programming",
      "A library for managing HTTP requests",
      "A CSS framework for styling applications",
    ],
    answer: "A front-end JavaScript framework for building web applications",
    category: "Angular",
  },
  {
    question: "What is the purpose of Angular CLI?",
    options: [
      "To build and deploy Angular applications",
      "To manage the database for Angular projects",
      "To debug production builds",
      "To optimize CSS styles",
    ],
    answer: "To build and deploy Angular applications",
    category: "Angular",
  },
  {
    question: "What is a decorator in Angular?",
    options: [
      "A function used to enhance metadata of a class or property",
      "A CSS property for styling components",
      "A TypeScript data type",
      "A tool for debugging Angular applications",
    ],
    answer: "A function used to enhance metadata of a class or property",
    category: "Angular",
  },
  {
    question:
      "Which directive is used for conditionally rendering elements in Angular?",
    options: ["*ngIf", "*ngFor", "*ngSwitch", "*ngShow"],
    answer: "*ngIf",
    category: "Angular",
  },
  {
    question: "What is a Service in Angular?",
    options: [
      "A reusable piece of code for logic or data sharing",
      "A layout feature in Angular templates",
      "An HTML tag specific to Angular",
      "A built-in database for Angular projects",
    ],
    answer: "A reusable piece of code for logic or data sharing",
    category: "Angular",
  },
  {
    question: "What is a Module in Angular?",
    options: [
      "A container for components, directives, services, and pipes",
      "A data store for all application state",
      "A Theme system used in CSS",
      "A debugger for Angular applications",
    ],
    answer: "A container for components, directives, services, and pipes",
    category: "Angular",
  },
  {
    question: "How do you create a component in Angular using CLI?",
    options: [
      "ng generate component <component-name>",
      "ng add component <component-name>",
      "ng build component <component-name>",
      "ng compile component <component-name>",
    ],
    answer: "ng generate component <component-name>",
    category: "Angular",
  },
  {
    question: "What is two-way data binding in Angular?",
    options: [
      "A mechanism where the view and model are synchronized",
      "A strategy for updating state on the server-side",
      "A CSS styling feature in Angular",
      "A debugging tool in Angular",
    ],
    answer: "A mechanism where the view and model are synchronized",
    category: "Angular",
  },
  {
    question: "What is a Pipe in Angular?",
    options: [
      "A way to transform data in templates",
      "A way to handle HTTP requests",
      "A directive for manipulating DOM elements",
      "A data type in TypeScript",
    ],
    answer: "A way to transform data in templates",
    category: "Angular",
  },
  {
    question: "What is the purpose of RxJS in Angular?",
    options: [
      "To handle asynchronous operations using observables",
      "To style components",
      "To debug Angular templates",
      "To optimize HTTP requests",
    ],
    answer: "To handle asynchronous operations using observables",
    category: "Angular",
  },

  //Soft Skills
  {
    question:
      "What is the importance of effective communication in a workplace?",
    options: [
      "It helps team members understand each other and avoid misunderstandings",
      "It is not necessary as long as tasks are completed",
      "It prevents the need for teamwork",
      "It allows employees to avoid meetings and emails",
    ],
    answer:
      "It helps team members understand each other and avoid misunderstandings",
    category: "Soft Skills",
  },
  {
    question: "What does emotional intelligence mean?",
    options: [
      "The ability to understand and manage your emotions and those of others",
      "The ability to memorize technical data",
      "The skill to manage project deadlines",
      "An innate talent that cannot be learned",
    ],
    answer:
      "The ability to understand and manage your emotions and those of others",
    category: "Soft Skills",
  },
  {
    question: "What is the purpose of time management?",
    options: [
      "To prioritize tasks and complete them efficiently",
      "To avoid responsibilities",
      "To achieve more breaks during the day",
      "To reduce the need for working hours",
    ],
    answer: "To prioritize tasks and complete them efficiently",
    category: "Soft Skills",
  },
  {
    question: "How can active listening improve teamwork?",
    options: [
      "It helps you understand others' ideas and perspectives",
      "It enables you to talk more during meetings",
      "It avoids the need for collaboration",
      "It prevents team members from sharing feedback",
    ],
    answer: "It helps you understand others' ideas and perspectives",
    category: "Soft Skills",
  },
  {
    question: "What does adaptability in the workplace mean?",
    options: [
      "The ability to adjust effectively to new situations and challenges",
      "The skill to avoid learning new technologies",
      "The process of maintaining rigid habits",
      "The ability to reject change and remain static",
    ],
    answer:
      "The ability to adjust effectively to new situations and challenges",
    category: "Soft Skills",
  },
  {
    question: "How can constructive feedback benefit a team?",
    options: [
      "It improves individual performance and enhances collaboration",
      "It criticizes team members to lower morale",
      "It avoids addressing areas for improvement",
      "It creates unnecessary conflict",
    ],
    answer: "It improves individual performance and enhances collaboration",
    category: "Soft Skills",
  },
  {
    question: "Why is teamwork an important soft skill?",
    options: [
      "It enables team members to collaborate effectively toward common goals",
      "It allows individuals to work without sharing responsibilities",
      "It delays project deadlines",
      "It avoids communication within the team",
    ],
    answer:
      "It enables team members to collaborate effectively toward common goals",
    category: "Soft Skills",
  },
  {
    question: "What is conflict resolution?",
    options: [
      "The ability to address and resolve disagreements effectively",
      "The process of avoiding any conflict by staying silent",
      "An approach to dismiss team members' concerns",
      "The technique to escalate problems without solutions",
    ],
    answer: "The ability to address and resolve disagreements effectively",
    category: "Soft Skills",
  },
  {
    question: "Why is leadership considered a vital soft skill?",
    options: [
      "It inspires and guides teams to achieve their objectives",
      "It allows managers to avoid responsibility",
      "It focuses only on personal tasks",
      "It avoids collaboration with team members",
    ],
    answer: "It inspires and guides teams to achieve their objectives",
    category: "Soft Skills",
  },
  {
    question: "How does positivity impact the workplace?",
    options: [
      "It boosts morale and promotes a healthy work environment",
      "It prevents employees from expressing concerns",
      "It delays deadlines and increases stress",
      "It ignores collaboration between team members",
    ],
    answer: "It boosts morale and promotes a healthy work environment",
    category: "Soft Skills",
  },

  // Hard Skills
  {
    question: "What is a hard skill?",
    options: [
      "A technical ability learned through study and practice",
      "A personality trait developed from experience",
      "An innate talent",
      "A personal preference related to hobbies",
    ],
    answer: "A technical ability learned through study and practice",
    category: "Hard Skills",
  },
  {
    question: "Which of the following is an example of a hard skill?",
    options: [
      "Programming in JavaScript",
      "Effective communication",
      "Problem-solving",
      "Active listening",
    ],
    answer: "Programming in JavaScript",
    category: "Hard Skills",
  },
  {
    question: "How can proficiency in Excel be considered a hard skill?",
    options: [
      "It demonstrates technical expertise in data management and analysis",
      "It helps maintain good relationships with colleagues",
      "It enhances emotional intelligence",
      "It avoids using technical software",
    ],
    answer:
      "It demonstrates technical expertise in data management and analysis",
    category: "Hard Skills",
  },
  {
    question: "Which hard skill is essential for a graphic designer?",
    options: [
      "Proficiency in Adobe Photoshop",
      "Conflict resolution",
      "Time management",
      "Team collaboration",
    ],
    answer: "Proficiency in Adobe Photoshop",
    category: "Hard Skills",
  },
  {
    question: "What does coding proficiency indicate?",
    options: [
      "The ability to write, debug, and understand computer programming languages",
      "The skill to organize meetings effectively",
      "An intuitive understanding of emotions",
      "A preference for working individually",
    ],
    answer:
      "The ability to write, debug, and understand computer programming languages",
    category: "Hard Skills",
  },
  {
    question: "What is the purpose of learning data analysis?",
    options: [
      "To interpret, manage, and analyze large datasets",
      "To handle conflict resolution",
      "To communicate ideas effectively",
      "To inspire team members",
    ],
    answer: "To interpret, manage, and analyze large datasets",
    category: "Hard Skills",
  },
  {
    question: "What hard skill is vital for a marketing specialist?",
    options: [
      "Understanding SEO and digital marketing strategies",
      "Time management",
      "Adaptability",
      "Good working relationships",
    ],
    answer: "Understanding SEO and digital marketing strategies",
    category: "Hard Skills",
  },
  {
    question: "How does project management represent a hard skill?",
    options: [
      "It involves planning, executing, and managing projects successfully",
      "It focuses on personal development",
      "It improves emotional intelligence",
      "It avoids technical work",
    ],
    answer:
      "It involves planning, executing, and managing projects successfully",
    category: "Hard Skills",
  },
  {
    question: "Which hard skill is essential for a database administrator?",
    options: [
      "SQL and database management",
      "Conflict resolution",
      "Active listening",
      "Leadership skills",
    ],
    answer: "SQL and database management",
    category: "Hard Skills",
  },
  {
    question: "Why are language skills considered hard skills?",
    options: [
      "They demonstrate the ability to communicate fluently in multiple languages",
      "They focus on building relationships",
      "They enhance emotional intelligence",
      "They only apply in cultural studies",
    ],
    answer:
      "They demonstrate the ability to communicate fluently in multiple languages",
    category: "Hard Skills",
  },

  // Program Concepts
  {
    question: "What does 'DRY' stand for in programming?",
    options: [
      "Don't Repeat Yourself",
      "Do Remember Yesterday",
      "Data Replication Year",
      "Dynamic React Yield",
    ],
    answer: "Don't Repeat Yourself",
    category: "Programming Concepts",
  },
  {
    question: "What is recursion in programming?",
    options: [
      "When a function calls itself",
      "When a function calls another function",
      "Storing data in variables",
      "Running asynchronous code",
    ],
    answer: "When a function calls itself",
    category: "Programming Concepts",
  },
  {
    question: "What does 'HTTP' stand for?",
    options: [
      "HyperText Transfer Protocol",
      "High Transfer Team Protocol",
      "Hidden Text Transport Protocol",
      "High Transfer Type Process",
    ],
    answer: "HyperText Transfer Protocol",
    category: "Programming Concepts",
  },
  {
    question: "What is a Git repository?",
    options: [
      "A storage space for code and version histories",
      "A database for APIs",
      "An FTP server",
      "A tool for debugging code",
    ],
    answer: "A storage space for code and version histories",
    category: "Programming Concepts",
  },
];

export default questions;
