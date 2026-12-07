import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    role: 'Software Engineer & DevOps',
    company: 'Quanhack · Kochi, Kerala',
    period: '2024 — Present',
    summary:
      'Responsible for architecting multi-cloud infrastructure, automating CI/CD delivery pipelines, and engineering production AI systems across Azure, AWS, and GCP.',
    highlights: [
      'Managed and scaled production workloads on Azure Kubernetes Service (AKS) with zero-downtime rolling and canary deployments.',
      'Built and maintained 100+ automated GitHub Actions CI/CD pipelines and containerized 100+ production services across AWS, Azure, and GCP.',
      'Engineered end-to-end AI applications integrating LLM orchestration, RAG pipelines, pgvector retrieval, and FastAPI backend microservices.',
      'Provisioned reproducible Terraform infrastructure, Trivy vulnerability scanning, and centralized Prometheus, Grafana, and OpenTelemetry monitoring.',
    ],
  },
  {
    role: 'Cloud Platforms, AI & Credentials',
    company: 'AWS Certified Cloud Practitioner · Multi-Cloud & Backend',
    period: 'Verified',
    summary:
      'Full-lifecycle systems engineering bridging scalable backend APIs, applied LLM tooling, and declarative cloud infrastructure.',
    highlights: [
      'AWS Certified Cloud Practitioner with production proficiency across AWS (EKS, EC2, S3, IAM), Azure (AKS), and GCP.',
      'Designed high-concurrency backend APIs and streaming services with Python, FastAPI, Go, PostgreSQL, Redis, and Apache Kafka.',
      'Implemented GitOps continuous delivery loops via ArgoCD, Cosign artifact signing, OIDC workload identity, and Helm chart management.',
    ],
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="experience" className="w-full scroll-mt-24">
      <div className="mb-5">
        <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
          Experience
        </h2>
      </div>

      <div className="space-y-4">
        {experiences.map((exp, idx) => (
          <motion.article
            key={exp.role}
            className="bento-card p-6 sm:p-8"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
          >
            {/* Header Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">
                  {exp.role}
                </h3>
                <span className="text-xs font-medium text-[#4ade80] block mt-0.5">
                  {exp.company}
                </span>
              </div>

              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#18181b] border border-white/[0.08] text-[11px] font-mono text-zinc-400 w-fit shrink-0">
                {exp.period}
              </span>
            </div>

            {/* Intro */}
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4">
              {exp.summary}
            </p>

            {/* Bullet Points */}
            <ul className="space-y-2 text-xs sm:text-sm text-zinc-400 leading-relaxed list-disc pl-4 marker:text-zinc-600">
              {exp.highlights.map((item, hIdx) => (
                <li key={hIdx}>{item}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default AboutSection;
