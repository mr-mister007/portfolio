import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';

interface ProjectItem {
  id: string;
  previewTitle: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  github: string;
}

const projects: ProjectItem[] = [
  {
    id: 'aks-platform',
    previewTitle: 'AKS Platform',
    title: 'Cloud-Native AKS Platform',
    subtitle: 'Azure AKS · Terraform · Helm',
    category: 'Cloud Platforms',
    description:
      'Multi-environment Azure Kubernetes Service (AKS) clusters with declarative Terraform provisioning, private container registries, and automated zero-downtime rolling and canary release gates.',
    highlights: [
      'Zero-downtime rolling & progressive canary deployments',
      'Declarative Terraform state & Helm release packaging',
      'Workload isolation & automated horizontal pod autoscaling',
    ],
    stack: ['Azure AKS', 'Terraform', 'Helm', 'Docker', 'Istio'],
    github: 'https://github.com/mr-mister007',
  },
  {
    id: 'agentic-ai',
    previewTitle: 'Agentic AI',
    title: 'Production AI & RAG Engine',
    subtitle: 'Python · FastAPI · LangChain',
    category: 'Applied AI Systems',
    description:
      'Containerized end-to-end AI applications featuring multi-agent LLM orchestration, pgvector semantic search, Model Context Protocol (MCP) tool execution, and low-latency streaming APIs.',
    highlights: [
      'End-to-end RAG ingestion & semantic vector indexing',
      'Structured MCP tool calling & automated evaluation checks',
      'Production-hardened FastAPI microservices & streaming endpoints',
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'pgvector', 'MCP Tools'],
    github: 'https://github.com/mr-mister007',
  },
  {
    id: 'multi-cloud-cicd',
    previewTitle: 'Multi-Cloud CI/CD',
    title: 'Zero-Downtime Delivery Mesh',
    subtitle: '100+ Pipelines · GitHub Actions · ArgoCD',
    category: 'Delivery & DevSecOps',
    description:
      'Over 100 automated GitHub Actions pipelines and 100+ containerized workloads orchestrated across AWS, Azure, and GCP with OIDC federation, Trivy scanning, and ArgoCD GitOps.',
    highlights: [
      '100+ automated CI/CD workflows & containerized services',
      'Shift-left CVE vulnerability gating via Trivy & Cosign OIDC',
      'Automated ArgoCD GitOps sync with instant rollback triggers',
    ],
    stack: ['GitHub Actions', 'ArgoCD', 'Trivy', 'Cosign', 'OIDC'],
    github: 'https://github.com/mr-mister007',
  },
  {
    id: 'telemetry-stack',
    previewTitle: 'Telemetry Stack',
    title: 'Full-Stack Observability',
    subtitle: 'Prometheus · Grafana · OpenTelemetry',
    category: 'SRE & Distributed Backends',
    description:
      'Centralized metrics, distributed tracing, and alerting infrastructure alongside high-concurrency backend APIs built on Go, PostgreSQL, Redis, and Apache Kafka.',
    highlights: [
      'Unified Prometheus metrics, Grafana dashboards & OTel traces',
      'Event-driven backend pipelines using Kafka & Redis caching',
      'Proactive SLA monitoring & automated alert routing',
    ],
    stack: ['Prometheus', 'Grafana', 'OpenTelemetry', 'Go', 'PostgreSQL', 'Redis'],
    github: 'https://github.com/mr-mister007',
  },
];

export const ProjectsSection: React.FC = () => {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section id="work" className="w-full scroll-mt-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
          Selected Work
        </h2>
        <a
          href="https://github.com/mr-mister007"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors no-underline"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* 2x2 Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((proj, idx) => (
          <motion.button
            key={proj.id}
            type="button"
            onClick={() => setSelected(proj)}
            className="bento-card bento-card--interactive overflow-hidden text-left group cursor-pointer flex flex-col w-full"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
          >
            {/* Top Inset Preview Stage */}
            <div className="w-full h-44 sm:h-48 bg-[#0b0b0d] border-b border-white/[0.06] flex items-center justify-center relative overflow-hidden px-6">
              {/* Subtle Radial Ambient Glow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20 group-hover:opacity-35 transition-opacity duration-300"
                style={{
                  background:
                    'radial-gradient(circle at center, rgba(34, 197, 94, 0.25) 0%, transparent 65%)',
                }}
              />
              <span className="relative z-10 text-2xl sm:text-3xl font-bold tracking-tight text-[#4ade80] group-hover:scale-105 transition-transform duration-300 select-none text-center">
                {proj.previewTitle}
              </span>
            </div>

            {/* Card Footer */}
            <div className="p-5 flex items-center justify-between gap-4 w-full">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-white tracking-tight truncate">
                  {proj.title}
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5 truncate">
                  {proj.subtitle}
                </p>
              </div>

              <span className="w-8 h-8 rounded-full bg-[#18181b] border border-white/[0.08] flex items-center justify-center text-zinc-400 group-hover:bg-[#22c55e] group-hover:text-black group-hover:border-[#22c55e] transition-all shrink-0">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="w-full max-w-lg rounded-2xl bg-[#111113] border border-white/15 p-6 sm:p-7 shadow-2xl text-left"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#4ade80] block mb-1">
                    {selected.category}
                  </span>
                  <h3 className="text-xl font-semibold text-white tracking-tight">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer shrink-0"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-5">
                {selected.description}
              </p>

              <div className="mb-5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block mb-2">
                  Key Deliverables
                </span>
                <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300 list-disc pl-4 marker:text-[#4ade80]">
                  {selected.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-[#18181b] border border-white/[0.08] text-[11px] font-mono text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 rounded-full text-xs font-medium text-zinc-400 hover:text-white cursor-pointer"
                >
                  Close
                </button>
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#22c55e] text-black text-xs font-semibold hover:bg-[#4ade80] transition-colors no-underline"
                >
                  <span>Inspect on GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
