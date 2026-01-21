# CyberGuard Learn

![CyberGuard Learn Hero Image](https://images.unsplash.com/photo-1656776890105-3d80eb67af13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxoYWNrZXIlMjB0ZXJtaW5hbHxlbnwwfHx8fDE3Njg1Mjg3OTh8MA&ixlib=rb-4.1.0&q=80&w=1080)

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Genkit-F27329?style=for-the-badge&logo=google-cloud&logoColor=white" alt="Genkit">
</p>

Welcome to **CyberGuard Learn**, an interactive web application designed to teach Python programming and fundamental cybersecurity concepts to beginners. This platform provides a structured, project-based learning path in Bengali, supplemented by a powerful AI Personal Tutor to offer personalized guidance.

This project is built with Next.js, TypeScript, Tailwind CSS, and ShadCN UI components.

## ✨ Key Features

-   **Structured Learning Roadmap:** A comprehensive, step-by-step roadmap that guides learners from basic networking and Linux concepts to practical Python projects relevant to cybersecurity.
-   **Hands-On Python Projects:** Includes multiple real-world mini-projects like a Result Calculator, Password Strength Checker, and a Log File Analyzer to help solidify programming knowledge.
-   **AI-Powered Personal Tutor:** An integrated AI assistant where students can submit their Python code to receive personalized study plans, code improvement suggestions, and learning tips.
-   **Bengali First:** The entire user interface and learning content are in Bengali, making it accessible and easy to understand for Bengali-speaking learners.
-   **Modern Tech Stack:** Built with a modern, performant, and scalable tech stack including Next.js (App Router), Genkit for AI, and ShadCN for UI components.

## 🚀 Getting Started

To run the application locally, you will need Node.js and npm (or your preferred package manager) installed.

1.  **Install Dependencies:**
    Clone the repository and install the necessary dependencies.
    ```bash
    npm install
    ```

2.  **Run the Development Server:**
    Start the Next.js development server.
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:9002`.

## 📂 Project Structure

A brief overview of the key directories in this project:

-   `src/app/`: Contains the main pages, layout, and routing logic for the Next.js application.
-   `src/components/`: Houses all the reusable React components, including UI components from ShadCN and custom components like `Roadmap` and `AiTutor`.
-   `src/lib/`: Includes shared utilities, type definitions, and static data like `roadmap-data.ts`.
-   `src/ai/`: Contains the Genkit AI flows and configuration that power the AI Personal Tutor feature.
-   `public/`: For static assets like images and fonts.
-   `tailwind.config.ts`: Configuration file for Tailwind CSS, defining the app's design system and theme.
