# Habbit 🎯

A modern, minimalist, and mobile-first habit tracker built with the latest web technologies. Track your daily routines, monitor your streaks, and build better habits with a beautiful, distraction-free interface.

![Project Status](https://img.shields.io/badge/status-in%20progress-orange)
![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Features

- **Dashboard Overview**: View your daily habits and "Today's Progress" at a glance.
- **Habit Management**:
  - Create custom habits with icons, colors, and frequencies.
  - Toggle completion status with a satisfying interaction.
  - Delete or modify habits easily.
- **Daily Notes**: Add specific notes to any habit for any day to track details or reflections.
- **Calendar Navigation**: Browse past dates to review history or update missed entries.
- **Habit Grid View**: Visualize your consistency over time with a GitHub-style contribution graph for each habit.
- **Dark Mode**: Fully supported dark/light theme toggle for comfortable usage at any time.
- **Local Persistence**: Your data is saved locally in your browser, ensuring privacy and instant loading.
- **Mobile First**: Designed to look and feel great on all devices, from desktops to smartphones.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand) (with persist middleware)
- **Testing**: [Playwright](https://playwright.dev/)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/habbit.git
   cd habbit
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the app running.

## 📜 Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm start`: Starts the production server.
- `npm run lint`: Runs ESLint to check for code quality issues.
- `npm run test:e2e`: Runs end-to-end tests using Playwright.
- `npm run test:e2e:ui`: Runs Playwright tests with the interactive UI mode.

## 🧪 Testing

This project uses **Playwright** for End-to-End (E2E) testing to ensure critical flows work as expected.

To run the tests:

```bash
# Run all tests (headless)
npm run test:e2e

# Run tests with UI (recommended for debugging)
npm run test:e2e:ui
```

Tests cover:

- Creating, toggling, and deleting habits.
- Navigation between Dashboard and Grid views.
- Data persistence.
- Mobile responsiveness.
- Theme toggling.

## 📂 Project Structure

```
habbit/
├── app/                 # Next.js App Router pages and layouts
│   ├── globals.css      # Global styles and Tailwind directives
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Main Dashboard
│   └── habit/           # Habit details routes
├── components/          # React components
│   ├── ui/              # Reusable UI components (shadcn/ui)
│   └── ...
├── lib/                 # Utilities and stores
│   ├── store.ts         # Zustand state store
│   └── utils.ts         # Helper functions
├── e2e/                 # Playwright E2E tests
├── public/              # Static assets
└── ...
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
