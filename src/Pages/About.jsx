import { useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, Cpu, Brain, Database, Server, Code, GitBranch, Terminal, Box } from "lucide-react";

const skillCategories = [
  {
    title: "AI / ML Core",
    icon: Brain,
    color: "from-purple-500 to-indigo-500",
    skills: [
      "PyTorch", "Transformers", "BERT/RoBERTa/GPT",
      "Hugging Face", "spaCy", "Fine-tuning",
      "Classification", "Sentiment Analysis", "QA Systems"
    ]
  },
  {
    title: "NLP & RAG",
    icon: Database,
    color: "from-blue-500 to-cyan-500",
    skills: [
      "Text Preprocessing", "Embeddings (word2vec, SBERT)",
      "Dense/Sparse Retrieval", "Weaviate", "RAG Pipelines",
      "Summarization", "Named Entity Recognition"
    ]
  },
  {
    title: "Data Science",
    icon: Terminal,
    color: "from-emerald-500 to-teal-500",
    skills: [
      "NumPy", "Pandas", "Matplotlib", "EDA",
      "Regression", "Decision Trees", "Random Forest",
      "Class Imbalance Handling", "Hypothesis Testing"
    ]
  },
  {
    title: "Knowledge Graphs",
    icon: Box,
    color: "from-amber-500 to-orange-500",
    skills: [
      "SPARQL", "Triple Stores (Fuseki)", "Entity Linking",
      "Neural-Symbolic Integration", "Graph Databases"
    ]
  },
  {
    title: "Backend & Dev",
    icon: Server,
    color: "from-rose-500 to-pink-500",
    skills: [
      "FastAPI", "Python ETL", "SQL (JOINs, CTEs, Window Functions)",
      "PostgreSQL", "SQLite", "Docker", "Docker Compose",
      "Next.js Integration"
    ]
  },
  {
    title: "DevOps & Tools",
    icon: GitBranch,
    color: "from-violet-500 to-purple-600",
    skills: [
      "Git & Branching", "JupyterLab", "VS Code",
      "Agentic IDEs", "Monitoring (Latency, Errors, Quality)",
      "Modular Coding", "Unit Testing", "venv"
    ]
  }
];

const About = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="About" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="text-purple-400" size={24} />
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-wider">About Me</span>
            <Sparkles className="text-purple-400" size={24} />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-indigo-400 to-blue-400">
              Technical Expertise
            </span>
          </h2>
          <p className="max-w-3xl mx-auto text-gray-400 text-lg leading-relaxed">
            I specialize in building end-to-end AI systems that bridge the gap between
            cutting-edge research and production-ready applications. From training custom transformer
            models to deploying scalable backend APIs, I bring ideas to life with code.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative h-full p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 hover:border-purple-500/30">
                {/* Icon */}
                <div className={`w-12 h-12 mb-4 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}>
                  <category.icon className="text-white" size={24} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors">
                  {category.title}
                </h3>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-gray-300 hover:bg-purple-500/20 hover:border-purple-500/30 hover:text-purple-300 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "15+", label: "ML Models Trained", icon: Brain },
              { value: "10+", label: "NLP Projects", icon: Database },
              { value: "8+", label: "RAG Systems", icon: Server },
              { value: "5+", label: "Years Coding", icon: Code },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-purple-400" />
                <div className="text-3xl sm:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
