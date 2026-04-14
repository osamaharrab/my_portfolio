import { motion } from "framer-motion";
import { useState } from "react";
import {
  Brain,
  Database,
  Server,
  Code,
  ExternalLink,
  ArrowRight,
  Layers,
  Cpu,
  GitBranch
} from "lucide-react";

const projects = [
  {
    id: 1,
    title: "RAG-based Enterprise Knowledge System",
    description: "Production-grade RAG system combining Weaviate vector database with dense/sparse retrieval. Features custom reranking, query intent classification, and real-time document ingestion pipeline.",
    tags: ["Python", "Weaviate", "Transformers", "FastAPI", "Docker"],
    category: "ai",
    icon: Brain,
    color: "from-purple-500 to-indigo-500"
  },
  {
    id: 2,
    title: "Fine-tuned Arabic Sentiment Analysis",
    description: "BERT-based sentiment classifier fine-tuned on Arabic social media corpus. Achieves 94% F1-score across 5 emotion classes using distributed training on multi-GPU setup.",
    tags: ["PyTorch", "Hugging Face", "spaCy", "BERT", "MLflow"],
    category: "ai",
    icon: Brain,
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 3,
    title: "Knowledge Graph Construction Pipeline",
    description: "End-to-end NLP pipeline extracting entities and relations using spaCy + custom transformers. Stores triples in Fuseki with SPARQL querying layer for semantic search.",
    tags: ["spaCy", "SPARQL", "Fuseki", "Neo4j", "Python"],
    category: "ai",
    icon: Layers,
    color: "from-amber-500 to-orange-500"
  },
  {
    id: 4,
    title: "E-commerce Recommendation Engine",
    description: "Hybrid recommendation system combining collaborative filtering with content-based NLP embeddings. Serves personalized recommendations via Redis-cached FastAPI endpoints.",
    tags: ["FastAPI", "PostgreSQL", "Redis", "Embeddings", "Docker"],
    category: "backend",
    icon: Server,
    color: "from-rose-500 to-pink-500"
  },
  {
    id: 5,
    title: "Real-time Anomaly Detection System",
    description: "Unsupervised anomaly detection using Isolation Forest and LSTM autoencoders deployed on streaming data. Integrated Prometheus monitoring with Grafana dashboards.",
    tags: ["Python", "Kafka", "Grafana", "sklearn", "Docker"],
    category: "ai",
    icon: Database,
    color: "from-emerald-500 to-teal-500"
  },
  {
    id: 6,
    title: "Multi-lingual Text Classification API",
    description: "Language-agnostic classification service supporting Arabic, English, and mixed content. Uses sentence-transformers for embedding and FastAPI for low-latency inference.",
    tags: ["FastAPI", " sentence-transformers", "ONNX", "Docker"],
    category: "backend",
    icon: Code,
    color: "from-violet-500 to-purple-600"
  }
];

const categories = [
  { key: "all", label: "All Projects", icon: Layers },
  { key: "ai", label: "AI / NLP", icon: Brain },
  { key: "backend", label: "Backend", icon: Server },
];

const Portofolio = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [hoveredProject, setHoveredProject] = useState(null);

  const filteredProjects = activeCategory === "all"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="Portofolio" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Cpu className="text-purple-400" size={24} />
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-wider">Portfolio</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-indigo-400 to-blue-400">
              Featured Projects
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg">
            A selection of AI/ML and backend projects showcasing real-world problem solving
            with production-grade implementations.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 backdrop-blur-sm ${
                activeCategory === cat.key
                  ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/25"
                  : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:border-purple-500/30"
              }`}
            >
              <cat.icon size={18} />
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative h-full p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-purple-500/30 transition-all duration-300">
                {/* Icon */}
                <div className={`w-12 h-12 mb-4 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-lg`}>
                  <project.icon className="text-white" size={24} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs rounded-md bg-white/5 border border-white/10 text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View Project Link */}
                <div className="flex items-center gap-2 text-purple-400 text-sm font-medium cursor-pointer group/link">
                  <span>View Project</span>
                  <ArrowRight
                    size={16}
                    className="transform transition-transform group-hover/link:translate-x-1"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <a
            href="https://github.com/osamaharrab"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-purple-500/30 text-white font-semibold hover:bg-purple-500/10 hover:border-purple-500/50 transition-all duration-300 group"
          >
            <GitBranch size={20} />
            <span>View All Projects on GitHub</span>
            <ExternalLink
              size={18}
              className="transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Portofolio;
