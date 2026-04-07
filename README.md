# Smart Study Planner

A premium and interactive web application designed to help students automatically generate study schedules based on their syllabus and exam dates. Built with React and designed with beautiful glassmorphic aesthetics.

## Features

- **Dynamic Study Planner**: Automatically calculate learning days, buffer/rest days, and revision days up to your exam date.
- **Premium UI**: Dark mode with elegant glassmorphism, fluid animations (Lucide React icons + custom CSS), and stylish gradients.
- **Interactive Dashboard**: Keep track of daily study goals, mark days as complete to see progress updates, and get motivated!
- **AI Doubt Resolver**: A built-in sleek chatbot interface (mocked) to help answer student queries on topics they are studying.
- **Progress Tracking**: Automatic calculation of your study streak % and remaining revision days.

## Technology Stack

- **React.js** via Vite
- **Tailwind CSS / Custom CSS Modules**: Vanilla CSS used for all premium aesthetic effects (glassmorphism, gradients).
- **lucide-react**: Lightweight and beautiful SVG icons.
- **date-fns**: Quick and easy date formatting & manipulation.

## Getting Started

1. **Clone & Install**
   Navigate to the project directory and install the necessary dependencies:
   ```bash
   npm install
   ```
   *Note: Ensure you have `lucide-react` and `date-fns` installed in your node_modules.*

2. **Run Locally**
   Start the application locally using the command:
   ```bash
   npm run dev
   ```

3. **Usage**
   - Head over to `localhost:5173` (or the port specified by Vite).
   - Enter your exam details and start defining your syllabus topics.
   - Click "Generate Study Plan" to be directed to the dashboard.
   - Follow the daily plan, track your revision, and use the AI Chatbot whenever you are stuck!

## Project Structure

```
src/
├── App.jsx             # Main application orchestrator
├── App.css             # Base application layout styles
├── index.css           # Global design tokens (colors, animations, fonts)
├── components/
│   ├── Dashboard.jsx   # Tracker UI
│   ├── OnboardingForm.jsx # Details gathering
│   └── AIChatbot.jsx   # Collapsible study-buddy chatbot
└── utils/
    └── ScheduleLogic.js # Engine powering the distribution of study days
```
