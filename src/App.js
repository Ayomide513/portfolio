import { useState } from 'react';
import './App.css';

const NAME = 'Saheed Olamilekan Ayorinde';
const EMAIL = 'Ayorindeolamilekan2003@gmail.com';

const projects = [
  {
    title: "Healthcare Customer Service Chatbot",
    category: "AI & Healthcare",
    group: 'nlp',
    description: "An intelligent conversational AI chatbot that streamlines customer service operations at healthcare centers by automating order processing, appointment scheduling, and patient inquiries with 24/7 availability.",
    tech: ["Streamlit", "Gemini API", "Python", "NLP"],
    result: "24/7 automated customer support with natural language processing",
    impact: "Covers order processing, appointment scheduling and patient inquiries in one conversational interface",
    github: "https://github.com/Ayomide513/Chatbot",
  },
  {
    title: "Email Classifier API",
    category: "NLP & API Development",
    group: 'nlp',
    description: "Production-ready RESTful API for email classification leveraging transformer models for spam/ham detection with real-time inference.",
    tech: ["FastAPI", "Transformers", "BERT", "Pydantic", "Uvicorn"],
    result: "Production-ready API with 95%+ accuracy and confidence scores",
    impact: "Lets any email pipeline or inbox client call one endpoint and get back a label and a confidence score",
    github: "https://github.com/Ayomide513/email_classifier_api",
  },
  {
    title: "What’s on Flowers Chatbot",
    category: "Conversational AI",
    group: 'nlp',
    description: "No-code customer service assistant for a fictional flower shop, built with IBM watsonx Assistant and embedded in a WordPress site. Finds stores and opening hours across five cities, remembers the chosen city, and recommends bouquets by occasion.",
    tech: ["IBM watsonx Assistant", "Conversation Design", "Intents & Entities", "WordPress", "No-code"],
    result: "11 actions with context carried across the conversation; tested with a 9-step script plus typo, gibberish and out-of-scope cases",
    impact: "Demo project (fictional shop) showing conversation design, fallback handling and documented testing",
    github: "https://github.com/Ayomide513/whats-on-flowers-chatbot",
  },
  {
    title: "Mental Health Assistant",
    category: "AI & Healthcare",
    group: 'nlp',
    description: "AI-powered conversational chatbot for student mental health screening. Uses XGBoost ML model trained on 100K students to predict depression risk through natural conversation and provides personalized wellness recommendations.",
    tech: ["XGBoost", "Streamlit", "Optuna", "Scikit-learn", "Python"],
    result: "F1 Score: 0.65, 73% accuracy, 64% detection rate on test set; handles 10+ conversational intents",
    impact: "Providing 24/7 mental health screening with personalized recommendations",
    github: "https://github.com/Ayomide513/mental-health-chatbot",
    live: "https://mental-health-chatbot--xxxxx.streamlit.app/",
  },
  {
    title: "Edulytics Case Study",
    category: "Unsupervised Learning",
    group: 'ml',
    description: "Clustered 15,000 high school student profiles from a public Kaggle dataset into 7 distinct personas based on social media interests and demographics using advanced ML algorithms.",
    tech: ["KMeans", "DBSCAN", "Agglomerative", "PCA", "Python"],
    result: "7 student personas identified using Silhouette Score & Elbow Method",
    impact: "Persona-based recommendations for schools and ed-tech teams, from athletics programs to counseling and digital literacy",
    github: "https://github.com/Ayomide513/Edulytics-case-study",
  },
  {
    title: "Heart Disease Prediction",
    category: "Healthcare ML",
    group: 'ml',
    description: "Clinical decision support system using ML to predict heart disease risk, optimized for high recall to minimize false negatives in critical diagnosis.",
    tech: ["Logistic Regression", "Scikit-learn", "RobustScaler", "Python"],
    result: "82% accuracy, 90% recall, 86.1% cross-validation average",
    impact: "Supporting early detection and preventive healthcare decisions",
    github: "https://github.com/Ayomide513/HeartDisease",
  },
  {
    title: "Smartphone Price Prediction",
    category: "Supervised Learning",
    group: 'ml',
    description: "Ensemble learning pipeline for price category prediction using technical specifications to optimize product positioning and pricing strategies.",
    tech: ["Random Forest", "Logistic Regression", "SVM", "Scikit-learn"],
    result: "Random Forest achieved highest F1-score with interpretable features",
    impact: "Helping manufacturers optimize pricing for competitive markets",
    github: "https://github.com/Ayomide513/-Smartphone-Price-Prediction-Supervised-Learning-",
  },
  {
    title: "College Placement Prediction API",
    category: "Machine Learning & API Development",
    group: 'ml',
    description: "The application leverages a trained model to assess student profiles and forecast placement chances.",
    tech: ["FastAPI", "scikit-learn", "Pydantic", "Uvicorn"],
    result: "Real-time predictions with confidence scores and explanations",
    impact: "Guiding students with data-driven career planning insights",
    github: "https://github.com/Ayomide513/college_placement",
  },
  {
    title: "Hotel Booking Analysis",
    category: "Data Analytics & Visualization",
    group: 'ml',
    description: "Comprehensive data analytics pipeline for hotel operations, providing actionable insights for revenue optimization and demand forecasting.",
    tech: ["Pandas", "Plotly", "Seaborn", "Matplotlib", "Python"],
    result: "Insights on ADR optimization, seasonal trends, and cancellation factors",
    impact: "Insights to support revenue management, demand forecasting, customer segmentation and reducing cancellations",
    github: "https://github.com/Ayomide513/SGH-DATABASE",
  },
];

const expertise = [
  { title: 'Prompt Engineering', description: 'Crafting precision prompts for LLMs and AI systems to maximize accuracy and relevance' },
  { title: 'Fine-tuning Models', description: 'Domain-specific adaptation of LLMs and ML models for specialized tasks' },
  { title: 'RAG Systems & NLP', description: 'Building retrieval-augmented generation pipelines for enhanced AI responses' },
  { title: 'ML Deployment', description: 'Production-ready scalable ML systems with monitoring and optimization' },
];

const skillGroups = [
  { title: 'Data Science', items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Plotly'] },
  { title: 'Machine Learning', items: ['Scikit-learn', 'XGBoost', 'PyTorch', 'TensorFlow'] },
  { title: 'NLP & LLMs', items: ['BERT', 'GPT', 'LangChain', 'Transformers', 'Hugging Face'] },
  { title: 'Engineering', items: ['Python', 'FastAPI', 'REST APIs', 'Docker', 'AWS'] },
];

const recentWork = [
  'Fine-tuned transformer models for summarization (T5), Yoruba-to-English translation (mT5), and sentiment analysis (BERT, 90.4% accuracy) through the 3MTT NLP programme.',
  'Built a CNN spam classifier with 98.48% accuracy.',
  'Taught 50+ secondary school students machine learning during my NYSC year, including a hands-on loan approval prediction project.',
  'Proud member of Data Science Nigeria (DSN), contributing to the growth of AI talent and innovation across Africa.',
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/Ayomide513' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/saheedayorinde' },
  { label: 'Medium', href: 'https://medium.com/@ayorindeolamilekan2003' },
  { label: 'Credly', href: 'https://www.credly.com/users/saheed-ayorinde/badges/credly' },
];

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'nlp', label: 'NLP and AI' },
  { id: 'ml', label: 'Machine learning and data' },
];

const OPEN_TO = 'AI/ML and NLP engineering roles (on-site, hybrid or remote)';
const TOP_SKILLS = 'Natural Language Processing, Machine Learning, Large Language Models, Generative AI, Retrieval-Augmented Generation';

function App() {
  const [filter, setFilter] = useState('all');
  const [menuOpen, setMenuOpen] = useState(false);

  const countFor = (id) => (id === 'all' ? projects.length : projects.filter((p) => p.group === id).length);
  const shown = projects.filter((p) => filter === 'all' || p.group === filter);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="wrap">
      <header className={`nav${menuOpen ? ' open' : ''}`} id="nav">
        <a className="brand" href="#top" onClick={closeMenu}>{NAME}</a>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={menuOpen}
          aria-controls="navlinks"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <ul id="navlinks">
          <li><a href="#about" onClick={closeMenu}>About</a></li>
          <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
          <li><a href="#skills" onClick={closeMenu}>Core Expertise</a></li>
          <li><a className="navcta" href="#contact" onClick={closeMenu}>Contact</a></li>
        </ul>
      </header>

      <main id="top">
        <div className="hero">
          <div>
            <p className="avail"><span className="dot" aria-hidden="true" />Available for opportunities</p>
            <h1>Saheed<br />Olamilekan<br />Ayorinde</h1>
            <p className="role">AI/ML Engineer (NLP)</p>
            <p className="lede">I build language-based AI: chatbots, text classifiers and LLM applications, from fine-tuning models to shipping them as APIs.</p>
            <div className="actions">
              <a className="btn primary" href={`mailto:${EMAIL}`}>Get in touch</a>
              <a className="btn" href="#projects">See projects</a>
            </div>
            <p className="links">
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
              ))}
            </p>
          </div>
          <div className="photo-block">
            <div className="photo">
              <img src={`${process.env.PUBLIC_URL}/profile-photo.jpeg`} alt={NAME} />
            </div>
          </div>
        </div>

        <section id="about">
          <h2>About Me</h2>
          <div className="aboutB">
            <aside className="panelB">
              <h3>Open to</h3>
              <p>{OPEN_TO}</p>
              <h3>Top skills</h3>
              <p>{TOP_SKILLS}</p>
            </aside>
            <div className="aboutA">
              <p>I develop AI systems that solve real problems, from natural language understanding to predictive modeling, with a focus on moving beyond experimentation to practical, measurable outcomes.</p>
              <p>My work spans the <strong>AI/ML lifecycle</strong>: model development, evaluation, and deployment through APIs built with FastAPI and Docker. I have hands-on experience with LLMs and Retrieval-Augmented Generation (RAG), NLP and conversational AI, and predictive modeling.</p>
              <h3 className="wl">Recent work</h3>
              <ul className="work">
                {recentWork.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={filter === tab.id ? 'on' : ''}
                aria-pressed={filter === tab.id}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label} {countFor(tab.id)}
              </button>
            ))}
          </div>
          <div>
            {shown.map((project) => (
              <article className="cardB" key={project.title}>
                <div>
                  <span className="kicker">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="chips">
                    {project.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
                <div className="panel">
                  <p className="result">{project.result}</p>
                  <p>{project.impact}</p>
                  <div className="plinks">
                    <a className="plink" href={project.github} target="_blank" rel="noopener noreferrer">View on GitHub</a>
                    {project.live && (
                      <a className="plink" href={project.live} target="_blank" rel="noopener noreferrer">Live demo</a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills">
          <h2>Core Expertise</h2>
          <p className="sub">Advanced capabilities in AI &amp; ML engineering</p>
          <ol className="pipe">
            {skillGroups.map((group) => (
              <li key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <div className="exp2">
            {expertise.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="content">
          <h2>Content &amp; Certifications</h2>
          <p className="sub">Sharing knowledge and continuous learning</p>
          <div className="gridA">
            <article className="cardA">
              <h3>Medium Articles</h3>
              <p>Deep dives into AI, machine learning, and data science. Sharing insights, tutorials, and research breakdowns.</p>
              <a className="plink" href="https://medium.com/@ayorindeolamilekan2003" target="_blank" rel="noopener noreferrer">Read Articles</a>
            </article>
            <article className="cardA">
              <h3>Certifications</h3>
              <p>Professional certifications in AI, ML, LLMs, and data science from leading tech companies and platforms.</p>
              <a className="plink" href="https://www.linkedin.com/in/saheedayorinde/details/certifications/" target="_blank" rel="noopener noreferrer">View Certifications</a>
            </article>
          </div>
        </section>

        <section className="contactsec" id="contact">
          <h2>Get In Touch</h2>
          <p className="sub" style={{ marginTop: 0 }}>Let’s discuss how I can help with your AI/ML projects</p>
          <div className="ccard">
            <form className="f" action="https://formspree.io/f/xnjgrnny" method="POST">
              <div className="two">
                <div className="field">
                  <label htmlFor="name">Your Name *</label>
                  <input type="text" id="name" name="name" required placeholder="Emily Carter" />
                </div>
                <div className="field">
                  <label htmlFor="email">Your Email *</label>
                  <input type="email" id="email" name="email" required placeholder="emily.carter@example.com" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" placeholder="Project Collaboration Opportunity" />
              </div>
              <div className="field">
                <label htmlFor="message">Message *</label>
                <textarea id="message" name="message" required rows="6" placeholder="Tell me about your project or opportunity..." />
              </div>
              <button type="submit" className="btn primary">Send Message</button>
            </form>
          </div>
          <p className="alt">Or email me directly at <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </section>
      </main>

      <footer className="foot">
        <p>© 2026 {NAME} · AI/ML Engineer (NLP)</p>
        <nav aria-label="Social links">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
          ))}
        </nav>
      </footer>
    </div>
  );
}

export default App;