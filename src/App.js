import React, { useState, useEffect } from 'react';
import { Brain, Github, Linkedin, Mail, ExternalLink, Code, Database, Cpu, Zap, MessageSquare, Sparkles, Network, Bot, Award, TrendingUp, Users, BookOpen, ChevronDown, Menu, X } from 'lucide-react';

export default function AIMLPortfolio() {
  const [activeProject, setActiveProject] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visibleSections, setVisibleSections] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  const projects = [
    {
      id: 1,
      title: "Edulytics Case Study",
      category: "Unsupervised Learning",
      description: "Clustered 15,000 high school students into 7 distinct personas based on social media interests and demographics using advanced ML algorithms.",
      tech: ["KMeans", "DBSCAN", "Agglomerative", "PCA", "Python"],
      metrics: "7 student personas identified using Silhouette Score & Elbow Method",
      impact: "Enabled targeted educational content delivery to 15K+ students",
      github: "https://github.com/Ayomide513/Edulytics-case-study",
      icon: Database,
      color: "cyan"
    },
    {
      id: 2,
      title: "Healthcare Customer Service Chatbot",
      category: "AI & Healthcare",
      description: "An intelligent conversational AI chatbot that streamlines customer service operations at healthcare centers by automating order processing, appointment scheduling, and patient inquiries with 24/7 availability.",
      tech: ["Streamlit", "Gemini API", "Python", "NLP"],
      metrics: "24/7 automated customer support with natural language processing",
      impact: "Reduced response time by 70% and improved patient satisfaction",
      github: "https://github.com/Ayomide513/Chatbot",
      icon: MessageSquare,
      color: "blue"
    },
    {
      id: 3,
      title: "Email Classifier API",
      category: "NLP & API Development",
      description: "Production-ready RESTful API for email classification leveraging transformer models for spam/ham detection with real-time inference.",
      tech: ["FastAPI", "Transformers", "BERT", "Pydantic", "Uvicorn"],
      metrics: "Production-ready API with 95%+ accuracy and confidence scores",
      impact: "Processing 1000+ emails per minute with sub-second latency",
      github: "https://github.com/Ayomide513/email_classifier_api",
      icon: Code,
      color: "emerald"
    },
    {
      id: 4,
      title: "Heart Disease Prediction",
      category: "Healthcare ML",
      description: "Clinical decision support system using ML to predict heart disease risk, optimized for high recall to minimize false negatives in critical diagnosis.",
      tech: ["Logistic Regression", "Scikit-learn", "RobustScaler", "Python"],
      metrics: "82% accuracy, 90% recall, 86.1% cross-validation average",
      impact: "Supporting early detection and preventive healthcare decisions",
      github: "https://github.com/Ayomide513/HeartDisease",
      icon: Cpu,
      color: "rose"
    },
    {
      id: 5,
      title: "Smartphone Price Prediction",
      category: "Supervised Learning",
      description: "Ensemble learning pipeline for price category prediction using technical specifications to optimize product positioning and pricing strategies.",
      tech: ["Random Forest", "Logistic Regression", "SVM", "Scikit-learn"],
      metrics: "Random Forest achieved highest F1-score with interpretable features",
      impact: "Helping manufacturers optimize pricing for competitive markets",
      github: "https://github.com/Ayomide513/-Smartphone-Price-Prediction-Supervised-Learning-",
      icon: Sparkles,
      color: "teal"
    },
    {
      id: 6,
      title: "College Placement Prediction API",
      category: "Machine Learning & API Development",
      description: "The application leverages a trained model to assess student profiles and forecast placement chances.",
      tech: ["FastAPI", "scikit-learn", "Pydantic", "Uvicorn"],
      metrics: "Real-time predictions with confidence scores and explanations",
      impact: "Guiding students with data-driven career planning insights",
      github: "https://github.com/Ayomide513/college_placement",
      icon: Users,
      color: "violet"
    },
    {
      id: 7,
      title: "Hotel Booking Analysis",
      category: "Data Analytics & Visualization",
      description: "Comprehensive data analytics pipeline for hotel operations, providing actionable insights for revenue optimization and demand forecasting.",
      tech: ["Pandas", "Plotly", "Seaborn", "Matplotlib", "Python"],
      metrics: "Insights on ADR optimization, seasonal trends, and cancellation factors",
      impact: "Helping hotels increase revenue by 15% through data insights",
      github: "https://github.com/Ayomide513/SGH-DATABASE",
      icon: TrendingUp,
      color: "orange"
    },
    {
      id: 8,
      title: "What's on Flowers Chatbot",
      category: "Conversational AI",
      description: "No-code customer service assistant for a fictional flower shop, built with IBM watsonx Assistant and embedded in a WordPress site. Finds stores and opening hours across five cities, remembers the chosen city, and recommends bouquets by occasion.",
      tech: ["IBM watsonx Assistant", "Conversation Design", "Intents & Entities", "WordPress", "No-code"],
      metrics: "11 actions with context carried across the conversation; tested with a 9-step script plus typo, gibberish and out-of-scope cases",
      impact: "Demo project (fictional shop) showing conversation design, fallback handling and documented testing",
      github: "https://github.com/Ayomide513/whats-on-flowers-chatbot",
      live: "https://flowers1.wordbox.intela.io/arczxy/",
      icon: Bot,
      color: "indigo"
    },
    {
      id: 9,
      title: "Mental Health Assistant",
      category: "AI & Healthcare",
      description: "AI-powered conversational chatbot for student mental health screening. Uses XGBoost ML model trained on 100K students to predict depression risk through natural conversation and provides personalized wellness recommendations.",
      tech: ["XGBoost", "Streamlit", "Optuna", "Scikit-learn", "Python"],
      metrics: "F1 Score: 0.65, 73% accuracy, 64% detection rate on test set",
      impact: "Providing 24/7 mental health screening with personalized recommendations",
      github: "https://github.com/Ayomide513/mental-health-chatbot",
      live: "https://mental-health-chatbot--xxxxx.streamlit.app/",
      icon: Bot,
      color: "violet"
    }
  ];

  const expertise = [
    { 
      title: "Prompt Engineering", 
      desc: "Crafting precision prompts for LLMs and AI systems to maximize accuracy and relevance", 
      icon: Sparkles,
      gradient: "from-yellow-500 to-amber-500"
    },
    { 
      title: "Fine-tuning Models", 
      desc: "Domain-specific adaptation of LLMs and ML models for specialized tasks", 
      icon: Cpu,
      gradient: "from-blue-500 to-cyan-500"
    },
    { 
      title: "RAG Systems & NLP", 
      desc: "Building retrieval-augmented generation pipelines for enhanced AI responses", 
      icon: Network,
      gradient: "from-purple-500 to-indigo-500"
    },
    { 
      title: "ML Deployment", 
      desc: "Production-ready scalable ML systems with monitoring and optimization", 
      icon: Zap,
      gradient: "from-emerald-500 to-teal-500"
    }
  ];

  const skills = [
    { 
      category: "Data Science", 
      items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly"],
      icon: Brain,
      color: "cyan"
    },
    { 
      category: "Machine Learning", 
      items: ["Scikit-learn", "XGBoost", "PyTorch", "TensorFlow"],
      icon: Sparkles,
      color: "blue"
    },
    { 
      category: "NLP & LLMs", 
      items: ["BERT", "GPT", "LangChain", "Transformers", "Hugging Face"],
      icon: Bot,
      color: "indigo"
    },
    { 
      category: "Engineering", 
      items: ["Python", "FastAPI", "REST APIs", "Docker", "AWS"],
      icon: Code,
      color: "emerald"
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      cyan: { bg: 'bg-cyan-500', text: 'text-cyan-400', border: 'border-cyan-500', glow: 'shadow-cyan-500/50' },
      blue: { bg: 'bg-blue-500', text: 'text-blue-400', border: 'border-blue-500', glow: 'shadow-blue-500/50' },
      emerald: { bg: 'bg-emerald-500', text: 'text-emerald-400', border: 'border-emerald-500', glow: 'shadow-emerald-500/50' },
      rose: { bg: 'bg-rose-500', text: 'text-rose-400', border: 'border-rose-500', glow: 'shadow-rose-500/50' },
      teal: { bg: 'bg-teal-500', text: 'text-teal-400', border: 'border-teal-500', glow: 'shadow-teal-500/50' },
      violet: { bg: 'bg-violet-500', text: 'text-violet-400', border: 'border-violet-500', glow: 'shadow-violet-500/50' },
      orange: { bg: 'bg-orange-500', text: 'text-orange-400', border: 'border-orange-500', glow: 'shadow-orange-500/50' },
      indigo: { bg: 'bg-indigo-500', text: 'text-indigo-400', border: 'border-indigo-500', glow: 'shadow-indigo-500/50' }
    };
    return colors[color] || colors.cyan;
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      {/* Pure Black Background */}
      <div className="fixed inset-0 z-0 bg-black"></div>

      <div className="relative z-10">
        <nav className={`hidden md:block fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${scrolled ? 'scale-95' : 'scale-100'}`}>
          <div className="bg-black/60 backdrop-blur-2xl border border-emerald-500/20 rounded-full px-8 py-4 shadow-2xl shadow-emerald-500/20">
            <div className="flex items-center gap-8">
              <button onClick={() => scrollToSection('home')} className="text-sm font-semibold text-slate-300 hover:text-emerald-400 transition-colors focus:outline-none">Home</button>
              <button onClick={() => scrollToSection('about')} className="text-sm font-semibold text-slate-300 hover:text-emerald-400 transition-colors focus:outline-none">About</button>
              <button onClick={() => scrollToSection('expertise')} className="text-sm font-semibold text-slate-300 hover:text-emerald-400 transition-colors focus:outline-none">Expertise</button>
              <button onClick={() => scrollToSection('projects')} className="text-sm font-semibold text-slate-300 hover:text-emerald-400 transition-colors focus:outline-none">Projects</button>
              <button onClick={() => scrollToSection('content')} className="text-sm font-semibold text-slate-300 hover:text-emerald-400 transition-colors focus:outline-none">Content</button>
              <button onClick={() => scrollToSection('contact')} className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-2 rounded-full text-sm font-bold hover:shadow-lg hover:shadow-emerald-500/50 transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-400/50">
                Contact
              </button>
            </div>
          </div>
        </nav>

        <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-2xl border-b border-white/10">
          <div className="flex items-center justify-between px-6 py-4">
            <Brain className="w-8 h-8 text-emerald-400" />
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white focus:outline-none">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
          {mobileMenuOpen && (
            <div className="px-6 pb-6 space-y-4 animate-fadeIn">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left text-slate-300 hover:text-emerald-400 py-2 focus:outline-none">Home</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left text-slate-300 hover:text-emerald-400 py-2 focus:outline-none">About</button>
              <button onClick={() => scrollToSection('expertise')} className="block w-full text-left text-slate-300 hover:text-emerald-400 py-2 focus:outline-none">Expertise</button>
              <button onClick={() => scrollToSection('projects')} className="block w-full text-left text-slate-300 hover:text-emerald-400 py-2 focus:outline-none">Projects</button>
              <button onClick={() => scrollToSection('content')} className="block w-full text-left text-slate-300 hover:text-emerald-400 py-2 focus:outline-none">Content</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-center bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-xl font-bold focus:outline-none focus:ring-2 focus:ring-emerald-400/50">
                Contact
              </button>
            </div>
          )}
        </div>

        <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-32 pb-20">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Text Content */}
              <div className="space-y-8 animate-slideUp">
                <div className="space-y-4">
                  <p className="text-emerald-400 font-bold text-lg tracking-wider">HELLO THERE! 👋</p>
                  
                  <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight">
                    <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                      Ayorinde
                    </span>
                    <br />
                    <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                      Saheed
                    </span>
                  </h1>

                  <div className="space-y-3">
                    <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                      Machine Learning & AI Engineer
                    </h2>
                    
                    <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
                      Building intelligent systems with Data Science, Machine Learning & AI. Specialized in LLMs, NLP, and production ML deployment.
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-green-500/10 border border-green-500/30 rounded-full backdrop-blur-xl shadow-lg shadow-green-500/20">
                  <div className="relative">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <div className="absolute inset-0 w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                  </div>
                  <span className="text-green-400 text-sm font-bold tracking-wider">AVAILABLE FOR OPPORTUNITIES</span>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <a 
                    href="mailto:Ayorindeolamilekan2003@gmail.com" 
                    className="group relative px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl font-bold shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-500/60 hover:scale-105 transition-all duration-300"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Mail className="w-5 h-5" />
                      Get In Touch
                    </div>
                  </a>
                  
                  <a 
                    href="https://github.com/Ayomide513" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group px-8 py-4 bg-black/50 border-2 border-emerald-500/30 rounded-2xl font-bold hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all duration-300 backdrop-blur-xl hover:scale-105"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Github className="w-5 h-5" />
                      GitHub
                    </div>
                  </a>
                  
                  <a 
                    href="https://www.linkedin.com/in/saheedayorinde" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group px-8 py-4 bg-black/50 border-2 border-emerald-500/30 rounded-2xl font-bold hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all duration-300 backdrop-blur-xl hover:scale-105"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Linkedin className="w-5 h-5" />
                      LinkedIn
                    </div>
                  </a>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a 
                    href="https://medium.com/@ayorindeolamilekan2003" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group px-5 py-2.5 bg-black/50 border border-emerald-500/20 rounded-xl font-semibold text-sm hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all duration-300 backdrop-blur-xl hover:scale-105"
                  >
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-emerald-400" />
                      <span>Medium</span>
                    </div>
                  </a>
                  
                  <a 
                    href="https://www.credly.com/users/ayorinde-saheed-olamilekan" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group px-5 py-2.5 bg-black/50 border border-emerald-500/20 rounded-xl font-semibold text-sm hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all duration-300 backdrop-blur-xl hover:scale-105"
                  >
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-emerald-400" />
                      <span>Credly</span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Right Side - Profile Photo */}
              <div className="flex items-center justify-center lg:justify-end animate-slideUp animation-delay-400">
                <div className="relative group">
                  {/* Glowing ring effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full blur-3xl opacity-40 group-hover:opacity-60 transition-opacity animate-pulse"></div>
                  <div className="absolute -inset-4 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 rounded-full opacity-20 animate-spin-slow" style={{animation: 'spin 8s linear infinite'}}></div>
                  
                  {/* Photo container */}
                  <div className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px] rounded-full overflow-hidden border-4 border-emerald-400/30 shadow-2xl shadow-emerald-500/50 group-hover:scale-105 transition-transform duration-500">
                    <img 
                      src="/profile-photo.jpeg"
                      alt="Ayorinde Saheed Olamilekan" 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Floating AI badge */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full shadow-2xl shadow-emerald-500/50 backdrop-blur-xl border border-emerald-400/30">
                    <div className="flex items-center gap-2">
                      <Brain className="w-5 h-5 text-white" />
                      <span className="text-white font-bold text-sm">Machine Learning & AI Engineer</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Scroll indicator */}
            <div className="flex justify-center mt-16">
              <button 
                onClick={() => scrollToSection('about')}
                className="animate-bounce focus:outline-none"
              >
                <ChevronDown className="w-8 h-8 text-emerald-400" />
              </button>
            </div>
          </div>
        </section>

        <section id="about" className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className={`text-center mb-12 transition-all duration-1000 ${visibleSections.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 bg-clip-text text-transparent">
                About Me
              </h2>
            </div>

            <div className={`bg-black/40 backdrop-blur-2xl rounded-3xl p-10 border border-white/10 transition-all duration-1000 ${visibleSections.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="space-y-6 text-slate-300 leading-relaxed text-lg">
                <p>
                  Hi! I'm <span className="text-white font-bold">Ayorinde Saheed Olamilekan</span>, an AI/ML Engineer passionate about building intelligent systems that solve real-world problems. I specialize in <span className="text-cyan-400 font-semibold">Large Language Models</span>, <span className="text-blue-400 font-semibold">Natural Language Processing</span>, and <span className="text-purple-400 font-semibold">Machine Learning</span>.
                </p>
                
                <p>
                  With expertise in both classical ML algorithms and cutting-edge LLM technologies, I've successfully deployed production systems ranging from healthcare chatbots to predictive analytics platforms. I'm particularly interested in leveraging AI to improve healthcare, education, and business operations.
                </p>

                <p>
                  Currently, I'm focused on advancing my skills in prompt engineering, RAG systems, and fine-tuning LLMs for domain-specific applications. I'm actively seeking opportunities to work on impactful AI/ML projects where I can contribute to innovative solutions.
                </p>

                <div className="pt-6 border-t border-white/10">
                  <p className="text-slate-400 text-base">
                    💼 <span className="text-white font-semibold">Open to:</span> Remote opportunities, Contract work, Full-time positions<br/>
                    🎯 <span className="text-white font-semibold">Interested in:</span> LLM Engineering, AI Research, ML Deployment, NLP Applications
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="expertise" className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className={`text-center mb-20 transition-all duration-1000 ${visibleSections.expertise ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Core Expertise
              </h2>
              <p className="text-xl text-slate-300">Advanced capabilities in AI & ML engineering</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
              {expertise.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`group relative bg-black/40 backdrop-blur-2xl rounded-3xl p-8 border border-emerald-500/20 hover:border-emerald-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/30 ${visibleSections.expertise ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    style={{ transitionDelay: `${idx * 100}ms` }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`}></div>
                    
                    <div className="relative">
                      <div className={`inline-flex p-4 bg-gradient-to-br ${item.gradient} rounded-2xl mb-6 shadow-xl`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {skills.map((skill, idx) => {
                const Icon = skill.icon;
                const colors = getColorClasses(skill.color);
                return (
                  <div
                    key={skill.category}
                    className={`bg-black/30 backdrop-blur-2xl rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 ${visibleSections.expertise ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    style={{ transitionDelay: `${(idx + 4) * 100}ms` }}
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <Icon className={`w-6 h-6 ${colors.text}`} />
                      <h3 className="text-lg font-bold text-white">{skill.category}</h3>
                    </div>
                    <div className="space-y-2">
                      {skill.items.map((item) => (
                        <div key={item} className="flex items-center gap-2 group/item">
                          <div className={`w-1.5 h-1.5 rounded-full ${colors.bg}`}></div>
                          <span className="text-slate-400 text-sm group-hover/item:text-white transition-colors">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="projects" className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className={`text-center mb-20 transition-all duration-1000 ${visibleSections.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-teal-400 via-emerald-400 to-green-400 bg-clip-text text-transparent">
                Featured Projects
              </h2>
              <p className="text-xl text-slate-300">Production ML solutions with real-world impact</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {projects.map((project, idx) => {
                const Icon = project.icon;
                const colors = getColorClasses(project.color);
                const isActive = activeProject === project.id;
                
                return (
                  <div
                    key={project.id}
                    onClick={() => setActiveProject(isActive ? null : project.id)}
                    className={`group relative bg-black/40 backdrop-blur-2xl rounded-3xl p-8 border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-500 cursor-pointer hover:shadow-2xl hover:shadow-emerald-500/20 hover:scale-[1.02] ${visibleSections.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    style={{ transitionDelay: `${idx * 100}ms` }}
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 ${colors.bg} rounded-2xl shadow-xl ${colors.glow}`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                          <span className={`text-xs font-bold ${colors.text} uppercase tracking-wider`}>
                            {project.category}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="px-3 py-1.5 bg-green-500/20 border border-green-500/30 rounded-lg text-xs font-bold text-green-400 hover:bg-green-500/30 transition-all flex items-center gap-1.5"
                          >
                            <span>LIVE</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 hover:bg-white/10 rounded-xl transition-all group/link"
                        >
                          <Github className={`w-5 h-5 ${colors.text} group-hover/link:scale-110 transition-transform`} />
                        </a>
                      </div>
                    </div>

                    <p className="text-slate-300 mb-6 leading-relaxed">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-slate-300 hover:bg-white/10 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {isActive && (
                      <div className="space-y-4 pt-6 border-t border-white/10 animate-fadeIn">
                        <div className={`flex items-start gap-3 p-4 bg-gradient-to-r ${colors.bg}/10 border ${colors.border}/30 rounded-2xl`}>
                          <Zap className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-yellow-400 font-bold text-sm mb-1">Key Metrics</p>
                            <p className="text-slate-300 text-sm">{project.metrics}</p>
                          </div>
                        </div>
                        <div className={`flex items-start gap-3 p-4 bg-gradient-to-r ${colors.bg}/10 border ${colors.border}/30 rounded-2xl`}>
                          <TrendingUp className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-green-400 font-bold text-sm mb-1">Real-World Impact</p>
                            <p className="text-slate-300 text-sm">{project.impact}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="content" className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className={`text-center mb-20 transition-all duration-1000 ${visibleSections.content ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-teal-400 via-emerald-400 to-green-400 bg-clip-text text-transparent">
                Content & Certifications
              </h2>
              <p className="text-xl text-slate-300">Sharing knowledge and continuous learning</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <a
                href="https://medium.com/@ayorindeolamilekan2003"
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative bg-black/40 backdrop-blur-2xl rounded-3xl p-10 border border-white/10 hover:border-green-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/30 ${visibleSections.content ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-emerald-500/0 group-hover:from-green-500/10 group-hover:to-emerald-500/10 rounded-3xl transition-all duration-500"></div>
                
                <div className="relative">
                  <div className="inline-flex p-5 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl mb-6 shadow-xl">
                    <BookOpen className="w-10 h-10 text-white" />
                  </div>
                  
                  <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-green-400 transition-colors">
                    Medium Articles
                  </h3>
                  <p className="text-slate-300 mb-6 leading-relaxed">
                    Deep dives into AI, machine learning, and data science. Sharing insights, tutorials, and research breakdowns.
                  </p>
                  
                  <div className="flex items-center gap-2 text-green-400 font-semibold">
                    <span>Read Articles</span>
                    <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </a>

              <a
                href="https://www.credly.com/users/saheed-ayorinde"
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative bg-black/40 backdrop-blur-2xl rounded-3xl p-10 border border-white/10 hover:border-orange-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/30 ${visibleSections.content ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: '100ms' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-rose-500/0 group-hover:from-orange-500/10 group-hover:to-rose-500/10 rounded-3xl transition-all duration-500"></div>
                
                <div className="relative">
                  <div className="inline-flex p-5 bg-gradient-to-br from-orange-500 to-rose-500 rounded-2xl mb-6 shadow-xl">
                    <Award className="w-10 h-10 text-white" />
                  </div>
                  
                  <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors">
                    Credly Badges
                  </h3>
                  <p className="text-slate-300 mb-6 leading-relaxed">
                    Professional certifications in AI, ML, LLMs, and data science from leading tech companies and platforms.
                  </p>
                  
                  <div className="flex items-center gap-2 text-orange-400 font-semibold">
                    <span>View Certifications</span>
                    <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="relative bg-black/40 backdrop-blur-2xl rounded-3xl p-12 border border-white/10 overflow-hidden shadow-2xl shadow-blue-500/20">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-cyan-500/5 to-teal-500/5"></div>
              
              <div className="relative">
                <h2 className="text-4xl font-black text-center mb-16 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                  Impact Metrics
                </h2>
                
                <div className="grid grid-cols-3 gap-8">
                  <div className="text-center group">
                    <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">
                      8+
                    </div>
                    <div className="text-slate-400 font-medium text-sm md:text-base">ML Projects</div>
                  </div>
                  <div className="text-center group">
                    <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">
                      90%
                    </div>
                    <div className="text-slate-400 font-medium text-sm md:text-base">Model Recall</div>
                  </div>
                  <div className="text-center group">
                    <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">
                      15K+
                    </div>
                    <div className="text-slate-400 font-medium text-sm md:text-base">Data Points</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Get In Touch
              </h2>
              <p className="text-xl text-slate-300">Let's discuss how I can help with your AI/ML projects</p>
            </div>

            <div className="bg-black/40 backdrop-blur-2xl rounded-3xl p-10 border border-white/10">
              <form 
                action="https://formspree.io/f/xnjgrnny" 
                method="POST"
                className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-300 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 bg-black/50 border border-emerald-500/20 rounded-xl text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-300 mb-2">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 bg-black/50 border border-emerald-500/20 rounded-xl text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-slate-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 bg-black/50 border border-emerald-500/20 rounded-xl text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 transition-all"
                    placeholder="Project Collaboration Opportunity"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="6"
                    className="w-full px-4 py-3 bg-black/50 border border-emerald-500/20 rounded-xl text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 transition-all resize-none"
                    placeholder="Tell me about your project or opportunity..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl font-bold text-white shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-500/60 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
                >
                  <Mail className="w-5 h-5" />
                  Send Message
                </button>

                <p className="text-center text-slate-500 text-sm">
                  Or email me directly at{' '}
                  <a href="mailto:Ayorindeolamilekan2003@gmail.com" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                    Ayorindeolamilekan2003@gmail.com
                  </a>
                </p>
              </form>
            </div>
          </div>
        </section>

        <footer className="py-12 px-6 border-t border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-slate-500 text-sm font-mono text-center md:text-left">
                © 2026 Ayorinde Saheed • Machine Learning & AI Engineer
              </p>
              <div className="flex items-center gap-4">
                <a href="https://github.com/Ayomide513" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-emerald-400 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/saheedayorinde" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-emerald-400 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="https://medium.com/@ayorindeolamilekan2003" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-emerald-400 transition-colors">
                  <BookOpen className="w-5 h-5" />
                </a>
                <a href="https://www.credly.com/users/saheed-ayorinde" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-emerald-400 transition-colors">
                  <Award className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(10px, -10px); }
          66% { transform: translate(-10px, 10px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }
        .animate-float {
          animation: float 20s ease-in-out infinite;
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.8s ease-out;
        }
        .animate-blob {
          animation: blob 20s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
        .animation-delay-600 {
          animation-delay: 0.6s;
        }
        .animation-delay-800 {
          animation-delay: 0.8s;
        }
      `}</style>
    </div>
  );
}