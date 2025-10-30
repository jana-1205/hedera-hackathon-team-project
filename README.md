Give2Get Platform
A modern donation platform that rewards generosity with tokens. Give2Get connects donors with meaningful causes while building a community of giving.
Overview
Give2Get is a Next.js-based web application that facilitates donations across multiple categories including books&education, environment, clothes, and food. Users earn tokens for their contributions, creating an engaging and rewarding donation experience.
Features
Core Functionality
•	Multi-Category Donations: Support various causes including education, clothes, environment and food
•	Token Reward System: Earn tokens for donations and track your impact
•	Dual Registration: Separate registration flows for individual donors and partner organizations
•	Community Statistics: Real-time display of total donations, active donors, and tokens distributed
User Experience
•	Responsive Design: Fully optimized for mobile, tablet, and desktop devices
•	Modern UI: Clean, accessible interface built with Tailwind CSS
•	Smooth Navigation: Intuitive routing between pages and sections
•	Interactive Components: Engaging cards, buttons, and forms with hover effects
Tech Stack
•	Framework: Next.js 16 (App Router)
•	Language: JavaScript (JSX)
•	Styling: Tailwind CSS v4
•	UI Components: Custom components with Radix UI primitives
•	Icons: Lucide React
•	Routing: Next.js App Router
Getting Started
Prerequisites
•	Node.js 18.x or higher
•	npm or yarn package manager
Installation
1.	Clone the repository: \`bash git clone cd give2get-platform \`
2.	Install dependencies: \`bash npm install
or
yarn install \`
3.	Run the development server: \`bash npm run dev
or
yarn dev \`
4.	Open http://localhost:3000 in your browser
Project Structure

give2get-platform/
│
├── .next/                       # Automatically generated build files by Next.js
├── app/                         # Main application pages and routing (App Router)
├── backend/                     # Backend or API-related files (server logic)
├── components/                  # Reusable UI components
├── frontend/                    # Frontend interface (additional UI or layout files)
├── hooks/                       # Custom React hooks
├── lib/                         # Helper libraries, utilities, and configurations
├── node_modules/                # Installed dependencies (auto-generated)
├── public/                      # Public assets (images, icons, etc.)
├── styles/                      # CSS or styling files
│
├── .env.local                   # Local environment variables (API keys, configs)
├── .gitignore                   # Specifies which files/folders Git should ignore
│
├── components.json              # Configuration file for components setup
├── next-env.d.ts                # TypeScript type definitions for Next.js
├── next.config.mjs              # Next.js configuration file
│
├── package-lock.json            # Dependency versions lock file (for npm)
├── package.json                 # Main project configuration and dependencies
├── pnpm-lock.yaml           
├── postcss.config.mjs           # Configuration for PostCSS (CSS processing)
├── tsconfig.json                # TypeScript compiler configuration
│
└── README.md         # Project documentation
Key Pages
Home Page (/)
•	Hero section with platform introduction
•	Donation categories showcase
•	Token system explanation
•	Community statistics
•	Call-to-action for registration
Individual Registration (/register)
•	Personal information form
•	Email and password setup
•	Terms and conditions acceptance
Partner Registration (/partner-register)
•	Organization details form
•	Contact information
•	Partnership agreement
Customization
Theme Colors
Edit the design tokens in app/globals.css to customize the color scheme:
\`css @theme inline { --color-primary: ...; --color-secondary: ...; /* Add more custom colors */ } \`
Adding New Donation Categories
Edit components/donation-categories.jsx to add or modify donation categories.
Language Support
The platform supports  English. 
Development
Building for Production
\`bash npm run build npm start \`
Code Style
•	Use JSX for all React components
•	Follow component-based architecture
•	Keep components focused and reusable
•	Use CSS  styling


Hedera Integration Summary
We integrated Hedera Consensus Service (HCS) to securely log all transaction events.
We chose Hedera for its predictable low fees ($0.0001 per transaction) and fast ABFT finality, ensuring transparency and trust in our project.

Transaction Types:
The following Hedera transactions are executed within our backend:
 AccountCreateTransaction — to create new user account
AccountBalanceQuery — to fetch user balances.
 
TokenCreateTransaction — to create our custom GIVE token.
 
TransferTransaction — to transfer GIVE tokens or HBARs between users and treasury.
 
TokenAssociateTransaction — to associate users with the GIVE token.

Economic Justification
Hedera provides low and predictable fees with high throughput.
This ensures cost-effective scalability and long-term financial sustainability for users.
Pitch Deck & Certifications
•	Pitch Deck Link  
 https://drive.google.com/file/d/1ECMt8UssZO3o53GM4NzsWF2hb9I6zSH6/view?usp=drivesdk
https://youtu.be/lKQg8szl7lc?si=tCsb2Obhcm8wRQvj





•	Certificate Link https://drive.google.com/file/d/1JYdwDWLCfDeRGhMN14ffSMXYTZzRa6yK/view?usp=drivesdk
https://drive.google.com/file/d/1Ck5jRxqw-2T3cgRZ8aQIyOWr5wPXLmiQ/view?usp=sharing
https://drive.google.com/file/d/1zuxQ32w_57N25uox2-uJsTKJhUfC7n1g/view?usp=drivesdk
https://drive.google.com/file/d/19EJINVAIVifnVvrme8Pftwo7tkairR2q/view?usp=drivesdk
https://drive.google.com/file/d/1V20DgZiyxrz0krk-QuoRVxuU5Q-2JnAM/view?usp=drivesdk
https://drive.google.com/file/d/1rvXriRMmeTOoHJdoyzsrZCkKVUmRuA93/view?usp=drivesdk
