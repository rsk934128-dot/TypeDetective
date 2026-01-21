# TypeDetective 🔍

![TypeDetective Banner](https://picsum.photos/seed/typedetective-banner/1200/400)

**Your AI-powered font forensics expert.**

TypeDetective is a web application designed to analyze raw font data to detect modifications, extract readable text, and determine the context of the document it likely came from. It uses AI to provide deep insights into font files, helping users identify potential tampering or inconsistencies.

## ✨ Key Features

- **AI-Powered Font Analysis**: Leverages generative AI to perform multiple forensic analyses on raw font table data.
- **Text Extraction**: Scans and extracts human-readable strings embedded within the font data.
- **Modification Detection**: Determines if a font has been altered from its original state and provides a reason for the conclusion.
- **Document Context Analysis**: Analyzes the font data to predict the type of document it belongs to (e.g., invoice, legal document, resume) with a confidence score.
- **User Authentication**: Secure user login system powered by Firebase Authentication.

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **UI Library**: [React](https://reactjs.org/) with [ShadCN UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI Integration**: [Genkit](https://firebase.google.com/docs/genkit)
- **Backend & Auth**: [Firebase](https://firebase.google.com/) (Authentication, Firestore, Storage)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## 🏁 Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18 or later)
- `npm` or `yarn`

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-name>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root of the project and add your Gemini API key.
    ```
    GEMINI_API_KEY=your_gemini_api_key
    ```

### Running the Development Server

1.  **Start the Genkit development server:**
    ```bash
    npm run genkit:dev
    ```

2.  **In a new terminal, start the Next.js development server:**
    ```bash
    npm run dev
    ```

Open [http://localhost:9002](http://localhost:9002) in your browser to see the application.

## 🛣️ Future Roadmap

- **User Profiles & History**: A dashboard for logged-in users to view and manage their past analysis reports.
- **File Uploads**: Allow users to upload font files (`.ttf`, `.otf`) and PDF documents directly for analysis.
- **Deep PDF Analysis**: Integrate the existing PDF analysis flow to extract text, images, and metadata from uploaded PDF files.
- **Enhanced UI/UX**: A dedicated dashboard layout for authenticated users and more detailed, visual representations of analysis results.
