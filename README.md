# Modern Professional React Portfolio

A highly premium, minimal, and fully responsive personal portfolio website built with **React**, **Vite**, **React Router (v6)**, and **Lucide Icons**. 

This portfolio contains **7 separate page routes** (Home, About, Projects, Experience, Open Source, Blog, Contact) complete with a unified header navigation (with active link highlighting) and a shared footer.

---

## 🚀 Getting Started

Follow these steps to run the portfolio website locally on your computer.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (version 18+ recommended).

### Installation & Run

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   This will start the local server, typically running at **`http://localhost:3000`**, and automatically open the website in your browser.

---

## 🛠️ Personalizing Your Portfolio

The website is engineered to read from a single, centralized configuration file. You do **not** need to edit the page components directly to load your credentials.

Open the following file in your editor:
👉 **`src/data/portfolioData.js`**

### Structure of `portfolioData.js`:
- **`personalInfo`**: Modify your name, role title, tagline, bio paragraphs, and social media handles.
- **`skills`**: Add arrays of technical capabilities categorized by category groups (e.g., Languages, Frameworks).
- **`projects`**: Insert objects representing your software applications, machine learning experiments, and toolsets.
- **`experience`**: Populate your vertical timeline with past employers, role titles, and bullet lists of accomplishments.
- **`openSource`**: Track public repositories you've created or contributed to with statistics.
- **`blogPosts`**: Publish summaries of your thoughts, tutorials, and research writeups.
- **`contactInfo`**: Set up your email, location, and social links for direct connections.

### 💡 Visual Placeholders
If any array in `portfolioData.js` is empty, the site automatically renders beautiful, styled **skeleton outline placeholders** with interactive guides indicating how the sections will look once populated. This keeps the design looking clean and professional while you gather your content.

---

## 📁 Project Structure

```text
ML_Portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Header navigation with mobile hamburger and scroll actions
│   │   └── Footer.jsx       # Footer social links and scroll-to-top button
│   ├── data/
│   │   └── portfolioData.js # CENTRALIZED content configuration file
│   ├── pages/
│   │   ├── Home.jsx         # Hero greeting, call-to-actions, and featured projects
│   │   ├── About.jsx        # Bio, skills tagging, and educational info
│   │   ├── Projects.jsx     # Responsive portfolio project grid
│   │   ├── Experience.jsx   # Vertical timeline tracker
│   │   ├── OpenSource.jsx   # Repository contribution grid
│   │   ├── Blog.jsx         # Articles/tutorial card grid
│   │   └── Contact.jsx      # Message contact form and direct channels
│   ├── App.jsx              # HashRouter configuration and scroll restoration
│   ├── index.css            # Dark-theme variables, scrollbars, and helper classes
│   └── main.jsx             # React DOM entrypoint
├── index.html               # Main HTML wrapper (Google Fonts & metadata configurations)
├── package.json             # Build script config and dependencies list
├── vite.config.js           # Vite dev-server config (runs on Port 3000)
└── README.md                # Documentation guide
```

## 🎨 Theme & Customizations
- **Styling**: All styles are stored in `src/index.css`. The application uses CSS variables (`:root`) for easily changing the color scheme, gradients, background color, fonts, border radii, and hover transitions.
- **Active Navigation**: The Navbar links automatically highlight and render a bottom gradient line when their corresponding page route is active.
