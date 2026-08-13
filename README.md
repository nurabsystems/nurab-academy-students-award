NURAB Academy — Student Excellence & Awards Dashboard

A responsive React-based Student Excellence & Awards Dashboard built as an extension of a simple React `ProfileCard` component assignment.

The original assignment required a reusable `ProfileCard` component capable of displaying a student's:

- Picture
- Name
- Age

The goal of this project was to satisfy that requirement while also turning the exercise into a small, practical React application demonstrating component reusability, props, state management, routing, responsive design, and a structured user experience.

My Solution

Rather than creating three separate hard-coded profile components, I created one reusable `ProfileCard` component and supplied different student information through props.

The student data is maintained separately as an array of objects:


const students = [
  {
    id: 1,
    name: "Ahmed Ibrahim",
    age: 21,
    track: "Web Development",
    award: "Best Web Development Student",
    picture: "..."
  },
  {
    id: 2,
    name: "Aisha Mohammed",
    age: 22,
    track: "Cyber Security",
    award: "Best Cyber Security Student",
    picture: "..."
  },
  {
    id: 3,
    name: "Yusuf Abdullahi",
    age: 20,
    track: "Cloud Engineering",
    award: "Best Cloud Engineering Student",
    picture: "..."
  }
];



The Dashboard component maps through the data and passes each student's information to the same ProfileCard component.
{students.map((student) => (
  <ProfileCard
    name={student.name}
    age={student.age}
    picture={student.picture}
    track={student.track}
    award={student.award}
  />
))}
This means the same component can display completely different students without duplicating the component code.

React Concepts Demonstrated
1. Component Reusability
Instead of creating:
AhmedCard
AishaCard
YusufCard
I created one reusable component:
ProfileCard
and reused it with different data.

2. Props Passing
The Dashboard acts as the parent component while ProfileCard acts as the child.
Dashboard
    │
    ├── name
    ├── age
    ├── picture
    ├── track
    └── award
           │
           ▼
      ProfileCard
The child component receives these values through props:
function ProfileCard({
  name,
  age,
  picture,
  track,
  award
}) {
This provided practical experience with parent-to-child data flow in React.

3. Reusing Previous React Knowledge
The project also builds on concepts and component patterns developed during my previous React Counter Dashboard project.
Rather than treating each project as completely separate, I reused and adapted concepts such as:
    • Component-based architecture 
    • Props 
    • useState 
    • Parent-child communication 
    • Reusable UI components 
    • Conditional screen rendering 
    • Bootstrap styling 
    • Responsive layouts 
This demonstrates how previously learned React concepts can be transferred into a new application.



 Project Structure
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   └── ProfileCard.jsx
│
├── data/
│   └── students.js
│
├── pages/
│   ├── Dashboard.jsx
│   ├── Students.jsx
│   └── StudentProfile.jsx
│
├── App.jsx
│
└── ...


🔄 Application Flow
The application combines two different forms of React navigation.
Application-level screen state
The initial user experience uses React state:
Welcome
   ↓
Personalized Greeting
   ↓
Explore NURAB Academy
Application routing
Once inside the Academy:
Home
 │
 ├── Students
 │     │
 │     ├── Ahmed
 │     ├── Aisha
 │     └── Yusuf
 │
 ├── Awards
 │
 └── About
This provided practical experience distinguishing between:
    • React state-driven UI changes 
    • URL-based navigation using React Router 

 Why I Built It This Way
The original assignment could have been completed with three simple components.
However, I wanted to use the assignment as a small practical exercise in building reusable React applications.
The key idea was:
Build the smallest solution that solves the assignment, then extend it carefully using concepts already learned.
The project therefore demonstrates how a simple classroom requirement can evolve into a structured application without unnecessarily increasing its complexity.

Future Development
The current version intentionally uses local student data.
A future version can replace the local data source with a backend API.
Possible future architecture:
React Frontend
      │
      │ Axios / HTTP
      ▼
Express Backend
      │
      ▼
REST API
      │
      ▼
Database
Future features could include:
    • GET students from an API 
    • Add new students 
    • Edit student information 
    • Delete student records 
    • Search students 
    • Filter by technology track 
    • Award management 
    • Authentication 
    • Admin dashboard 
    • Database persistence 
These features are intentionally left for a future version so that the current project remains focused and simple.

Learning Outcome
This project helped reinforce several important React development concepts:
    • Breaking interfaces into components 
    • Reusing components 
    • Passing data using props 
    • Managing application state 
    • Rendering lists from data 
    • Creating data-driven interfaces 
    • Using React Router 
    • Working with dynamic routes 
    • Structuring a React project 
    • Creating responsive interfaces 
    • Reusing knowledge from previous projects 
Most importantly, the project demonstrates the transition from simply writing React components to thinking about how components, data, state, and navigation work together to form an actual application.
