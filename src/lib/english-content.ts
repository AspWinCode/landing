export type EnglishSection = {
  kicker: string;
  title: string;
  description: string;
  intro: string;
  highlights: readonly string[];
  heading: string;
  cards: readonly { title: string; detail: string; href?: string; age?: string; tools?: string[] }[];
  project?: { title: string; detail: string; steps: string[] };
  next?: { href: string; label: string };
};

export const PROGRAMS = [
  { title: "Beginner", age: "Grade 3+", tools: ["Snap!", "Roblox Studio", "GDevelop", "Turtle"], detail: "Build a foundation in logic and programming through visual blocks, games and first text-based programs.", href: "/en/beginner" },
  { title: "Programmer", age: "Grade 6+", tools: ["Python", "Functions", "Data"], detail: "Go from first lines of Python to independent programs, structured thinking and working with data.", href: "/en/programmer" },
  { title: "Advanced", age: "Grades 7–8+", tools: ["Algorithms", "Git", "OOP"], detail: "Deepen problem-solving and software engineering skills: algorithms, object-oriented design and larger projects.", href: "/en/advanced" },
  { title: "Web development", age: "Older students", tools: ["JavaScript", "React", "Python"], detail: "Explore how websites and servers work, then build real applications with professional tools.", href: "/en/development" },
  { title: "One-to-one lessons", age: "Individual plan", tools: ["Personalised learning"], detail: "Work with a mentor on your child's interests, programming gaps or project goals.", href: "/en/individual" },
];

export const FAQS = [
  { title: "Can a complete beginner join?", detail: "Yes. Our introductory pathway starts in Grade 3. We use skills and experience, not just grade labels, to choose a starting point for children in different school systems." },
  { title: "Are the lessons in English?", detail: "We can arrange live instruction in English or Russian. Tell us your preferred language when requesting the trial, and we will confirm a suitable mentor and group before enrollment." },
  { title: "Is the trial really free?", detail: "Yes. The introductory lesson is 45 minutes online with a mentor and includes a practical activity. There is no obligation to continue." },
  { title: "What equipment does my child need?", detail: "A computer or laptop, a stable internet connection and a browser. We will explain any software needed for the chosen course before the lesson." },
  { title: "How is the class time arranged?", detail: "Tell us your city or time zone and the local times that work for your family. We confirm mentor availability rather than promising every time slot." },
  { title: "How much does ongoing learning cost?", detail: "Pricing, group format and payment options depend on the programme and your country. We confirm these before enrollment, so you can make an informed decision. The trial is free." },
  { title: "Will my child spend the whole lesson playing games?", detail: "No. Games are one possible format for applying algorithms. Children practise planning, writing commands or code, testing and correcting mistakes. We gradually progress to programs and engineering tools." },
  { title: "Can the child move to a different course?", detail: "Yes, the pathways are connected. A mentor will recommend the next stage when the child understands the foundations and is ready to take on more complex tasks." },
];

export const SECTIONS: Record<string, EnglishSection> = {
  courses: {
    kicker: "Find the right starting point", title: "Coding courses for children and teenagers",
    description: "Explore live online coding programmes for children from Grade 3: beginner programming, Python, advanced algorithms and web development.",
    intro: "Every child starts somewhere different. We match the language, tools and challenge to their experience, then build a pathway from first algorithms to real programs.",
    highlights: ["Live mentor-led lessons", "Beginner friendly", "English or Russian"], heading: "Choose your learning path", cards: PROGRAMS,
    next: { href: "/en/trial", label: "Find the right level in a free trial" },
  },
  beginner: {
    kicker: "Stage 01 · Beginner", title: "First steps in programming",
    description: "Programming for kids from Grade 3: visual coding with Snap!, game logic, Roblox Studio, GDevelop and Python Turtle.",
    intro: "Children become authors of their own interactive projects. We introduce real programming concepts through visual experiments, then build up to text-based code as the child is ready.",
    highlights: ["Grade 3+", "No coding experience required", "Projects, not copied answers"], heading: "What beginners can explore",
    cards: [
      { title: "Snap! for Grades 3–4", age: "Grades 3–4", tools: ["Snap!", "Blocks"], detail: "Use commands, events, loops, conditions, variables and custom blocks to create stories and games. Progress to debugging, lists and more complex project logic." },
      { title: "GDevelop", age: "Grade 5+", tools: ["Events", "Game design"], detail: "Turn ideas into playable projects using events, collision logic, interfaces and level design. Test the game and improve its mechanics." },
      { title: "Roblox Studio", age: "Grade 5+", tools: ["3D", "Luau"], detail: "Learn the editor and game mechanics first; when ready, use Luau to implement events, game states and interactive systems. We assess prior experience to choose a route." },
      { title: "Python Turtle", age: "Grade 5+", tools: ["Python", "Geometry"], detail: "Explore coordinates, shapes, loops, functions and animation by drawing with actual Python code, making a natural transition from blocks to text." },
    ],
    project: { title: "Make a character reach a goal", detail: "A beginner learns how to express a problem as a sequence of instructions, rather than memorising buttons.", steps: ["Plan the route and choose the commands.", "Use loops and conditions so the character can react.", "Try different starting points, debug, and explain how the program works."] },
    next: { href: "/en/programmer", label: "Continue with Python" },
  },
  programmer: {
    kicker: "Stage 02 · Programmer", title: "Write real programs in Python",
    description: "Live Python programming lessons from Grade 6: variables, conditions, loops, functions, data structures and independent projects.",
    intro: "Go beyond the visuals and learn to turn ideas into programs. We start with the foundations, then practise applying the same concepts to unfamiliar tasks, debugging and explaining solutions.",
    highlights: ["Grade 6+", "Python from the foundations", "Problem-solving and projects"], heading: "The skills children develop",
    cards: [
      { title: "Python foundations", detail: "Write programs using variables, input and output, expressions, conditions and loops. Understand how Python executes each instruction.", tools: ["Python"] },
      { title: "Work with collections", detail: "Use strings, lists, dictionaries and sets to organise information, count objects and solve practical problems.", tools: ["Data structures"] },
      { title: "Break down a problem", detail: "Design functions, decompose a larger task, read error messages and test programs on different inputs.", tools: ["Functions", "Debugging"] },
      { title: "Data analysis pathway", detail: "After core Python skills, explore how data can be collected, processed and visualised with libraries such as NumPy and pandas.", tools: ["NumPy", "pandas"] },
    ],
    project: { title: "Build a mini library system", detail: "Learn how a real application handles information and user decisions.", steps: ["Represent books and their availability using collections.", "Implement functions for borrowing, returning and searching.", "Validate input, test edge cases and explain the design."] },
    next: { href: "/en/advanced", label: "Explore advanced programming" },
  },
  advanced: {
    kicker: "Stage 03 · Advanced", title: "Think and build like a software engineer",
    description: "Advanced programming for experienced school students: algorithms, Git, object-oriented programming and software projects.",
    intro: "Students who understand Python foundations can move on to harder problems and larger programs. We focus on designing a solution, comparing approaches, testing assumptions and explaining trade-offs.",
    highlights: ["Grades 7–8+", "Python foundations recommended", "Engineering and algorithms"], heading: "From individual scripts to larger systems",
    cards: [
      { title: "Algorithms and complexity", detail: "Practise searching, sorting, recursion and structured approaches to problem-solving. Learn to compare solutions by the work they require.", tools: ["Algorithms"] },
      { title: "Object-oriented programming", detail: "Represent program entities as classes with responsibilities, then coordinate objects into a working program.", tools: ["OOP", "Python"] },
      { title: "Developer workflow", detail: "Track changes using Git, keep code understandable and learn to test and debug a project as it grows.", tools: ["Git", "Testing"] },
      { title: "Projects and challenging tasks", detail: "Apply mathematical reasoning and algorithmic ideas to complex tasks. Learn when to refine an initial solution and explain the final approach.", tools: ["Problem solving", "Projects"] },
    ],
    project: { title: "Design a route-planning program", detail: "An algorithm must work reliably for different maps, not just a single example.", steps: ["Represent the map as a structure the program can process.", "Choose and implement a search strategy.", "Test different cases and compare the results."] },
    next: { href: "/en/development", label: "Explore software development" },
  },
  development: {
    kicker: "Specialist pathways", title: "Web development for older students",
    description: "Explore frontend and backend development: build websites, APIs and real web applications using professional programming tools.",
    intro: "A website is more than what appears on screen. Students learn to distinguish the user-facing interface from the server, data and logic behind it, then develop real projects.",
    highlights: ["For older students", "Individual level assessment", "Frontend and backend"], heading: "Two routes into web development",
    cards: [
      { title: "Frontend development", detail: "Build responsive, accessible interfaces with HTML, CSS, JavaScript and React. Connect interfaces to data and APIs.", href: "/en/frontend", tools: ["HTML", "CSS", "JavaScript", "React"] },
      { title: "Backend development", detail: "Use Python, databases and APIs to create the services behind applications. Work with testing, authentication and Git.", href: "/en/backend", tools: ["Python", "FastAPI", "PostgreSQL"] },
    ],
  },
  frontend: {
    kicker: "Development · Frontend", title: "Build real websites and applications",
    description: "Frontend development for teenagers: HTML, CSS, JavaScript, responsive design, React and APIs.",
    intro: "Start with the structure of a webpage and progress to interactive applications. Understand what the browser does, learn design and accessibility basics, and build interfaces that work on different devices.",
    highlights: ["For older students", "HTML to React", "Portfolio-style projects"], heading: "Frontend learning topics",
    cards: [
      { title: "HTML and accessibility", detail: "Structure pages using meaningful elements, links, forms and headings." },
      { title: "Responsive styling", detail: "Use CSS, Flexbox and Grid to design interfaces that fit phones and computers." },
      { title: "JavaScript", detail: "Write variables, functions and event handlers that update the page dynamically." },
      { title: "React and APIs", detail: "Compose components, manage state, fetch data and turn a design into a working web application." },
    ],
    project: { title: "Create an event website", detail: "Students bring content, navigation and interactive data together in a browser.", steps: ["Design and implement accessible pages.", "Create reusable interface components and a responsive layout.", "Test navigation, forms and data handling across screen sizes."] },
    next: { href: "/en/backend", label: "Discover what happens on the server" },
  },
  backend: {
    kicker: "Development · Backend", title: "Create the services behind web apps",
    description: "Backend development for teenagers: Python, FastAPI, SQL, database design, APIs and Git.",
    intro: "Learn how a server receives requests, processes information, stores data and returns a response. Students build a working service and document how to use it.",
    highlights: ["For older students", "Python and databases", "API projects"], heading: "Backend learning topics",
    cards: [
      { title: "Python and object-oriented design", detail: "Organise code with modules, classes, exceptions and clear responsibilities." },
      { title: "Databases", detail: "Design a data model and explore SQL queries, PostgreSQL and object-relational mapping." },
      { title: "REST APIs", detail: "Use FastAPI to implement routes, validate data and return predictable responses." },
      { title: "Testing and developer workflow", detail: "Learn authentication concepts, test requests, document endpoints and track changes with Git." },
    ],
    project: { title: "Build a small task-management API", detail: "This practical project brings request handling, data and validation into one service.", steps: ["Represent the tasks and design the data structure.", "Create routes for listing, creating and updating tasks.", "Test valid and invalid requests and document usage."] },
    next: { href: "/en/frontend", label: "Explore the interface side" },
  },
  individual: {
    kicker: "Learning at your pace", title: "Individual programming lessons",
    description: "One-to-one online programming lessons for children and teenagers, adapted to their experience, interests and learning goals.",
    intro: "For children who need a flexible path, a targeted project or more personal support, individual sessions focus on the skills they are ready to develop.",
    highlights: ["One-to-one with a mentor", "Personalised goals", "Online"], heading: "When individual lessons can help",
    cards: [
      { title: "Getting started", detail: "Explore coding with an appropriate tool and build confidence at a comfortable pace." },
      { title: "Strengthening the foundations", detail: "Work through tricky concepts, practise debugging and explain each step before moving on." },
      { title: "Developing a project", detail: "Set a project goal, plan milestones, implement features and receive feedback along the way." },
    ],
  },
  about: {
    kicker: "About TirSkix Academy", title: "Developing independent thinkers through programming",
    description: "Meet TirSkix Academy, a programming school based in Irkutsk, Russia, focused on mathematical reasoning, algorithms and real projects.",
    intro: "Founded in 2020, TirSkix Academy teaches programming through practical challenges. Our aim is not just to create games: it is to make the reasoning behind a program understandable, so children can use those skills in new contexts.",
    highlights: ["Founded in 2020", "Based in Irkutsk, Russia", "Live online learning"], heading: "Our approach",
    cards: [
      { title: "Mathematical thinking", detail: "Connect geometry, logic, calculations and patterns to real programming challenges." },
      { title: "Independent problem-solving", detail: "A mentor asks questions, supports the child in finding mistakes and helps them understand why a solution works." },
      { title: "Engineering habits", detail: "Children learn to plan, code, test, debug and improve their projects, gradually taking more responsibility." },
    ],
    next: { href: "/en/results", label: "See examples of student achievements" },
  },
  results: {
    kicker: "Student achievements", title: "Learning that leads to real progress",
    description: "Examples of student achievements and the skills TirSkix Academy develops, from first programs to programming competitions and Russian exams.",
    intro: "Progress looks different for every child. We celebrate independent projects, better understanding of algorithms and the ability to solve a problem without simply copying an example.",
    highlights: ["Independent projects", "Problem-solving", "Competition preparation"], heading: "Examples reported by our academy",
    cards: [
      { title: "98 points", detail: "A student achieved 98 points in the Russian Unified State Exam (EGE) in informatics." },
      { title: "19 out of 21", detail: "A student who began without programming experience achieved 19 out of 21 in the Russian Basic State Exam (OGE) after preparation." },
      { title: "Olympiad achievements", detail: "Our published Russian student stories include admission opportunities through academic competitions." },
    ],
  },
  faq: {
    kicker: "Questions from parents", title: "Frequently asked questions",
    description: "Answers about English-language online coding lessons, age levels, the free introductory lesson, schedules and international enrollment.",
    intro: "Planning online lessons across different countries raises practical questions. Here is what to know before arranging a trial.",
    highlights: ["Grade 3+", "45-minute free trial", "Local time zones considered"], heading: "What families ask us", cards: FAQS,
  },
};

export function getEnglishSection(slug: string): EnglishSection | undefined {
  return Object.prototype.hasOwnProperty.call(SECTIONS, slug) ? SECTIONS[slug] : undefined;
}
