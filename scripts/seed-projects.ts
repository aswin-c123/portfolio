import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

const seed = [
  {
    title: 'Docu-Copilot',
    description:
      'RAG-based document assistant that processes 100+ page documents and answers contextual queries. Semantic search with vector embeddings cut information retrieval time by 80%, with LLM-powered summarization and citation generation.',
    tech: 'FastAPI,React,OpenAI,Vector DB',
    repoUrl: '',
    liveUrl: '',
    featured: true,
    order: 1,
  },
  {
    title: 'InterviewPrep',
    description:
      'AI interview preparation platform integrating speech-to-text (Whisper), local LLM inference (Ollama) and Firebase Auth. Backend refactored into 5+ modular services for 30% better maintainability, with 15+ interactive practice modules.',
    tech: 'React,FastAPI,Whisper,Ollama,Firebase Auth,Scikit-Learn',
    repoUrl: 'https://github.com/aswin-c123/INTERVIEWPREP',
    liveUrl: '',
    featured: true,
    order: 2,
  },
  {
    title: 'RealRails EV Map',
    description:
      'Interactive EV charging station map built with FastAPI and Next.js, featuring global charging station data, real-time API integration, and map-based visualization.',
    tech: 'Next.js,FastAPI,TypeScript',
    repoUrl: 'https://github.com/aswin-c123/realrails-ev-map',
    liveUrl: '',
    featured: true,
    order: 3,
  },
  {
    title: 'FinanceHub',
    description:
      'Modern financial dashboard for tracking transactions, visualizing spending patterns, and generating actionable financial insights.',
    tech: 'React,TypeScript,Charts',
    repoUrl: 'https://github.com/aswin-c123/FinanceHub',
    liveUrl: '',
    featured: false,
    order: 4,
  },
  {
    title: 'Spam Detector',
    description:
      'Machine learning web app that classifies messages as spam or ham using NLP preprocessing and a trained classifier, served through a clean Python interface.',
    tech: 'Python,Scikit-Learn,NLP',
    repoUrl: 'https://github.com/aswin-c123/spam-detector-app',
    liveUrl: '',
    featured: false,
    order: 5,
  },
  {
    title: 'AI Plays Snake',
    description:
      'Reinforcement-learning agent trained from scratch to master the classic Snake game using Pygame, visualizing how the AI improves across episodes.',
    tech: 'Python,Pygame,Reinforcement Learning',
    repoUrl: 'https://github.com/aswin-c123/Training-AI-to-Play-SNAKE-PYGAME',
    liveUrl: '',
    featured: false,
    order: 6,
  },
  {
    title: 'Recommendation Engine POC',
    description:
      'Sandbox proof-of-concept for a recommendation engine, exploring candidate generation, scoring and ranking pipelines in Python.',
    tech: 'Python,Machine Learning',
    repoUrl: 'https://github.com/aswin-c123/POC-49-Recommendation-Engine-Sandbox-Aswin',
    liveUrl: '',
    featured: false,
    order: 7,
  },
  {
    title: 'Expense Tracker',
    description:
      'Personal expense tracking app with a clean interface for logging, categorizing and reviewing spending over time.',
    tech: 'JavaScript,HTML/CSS',
    repoUrl: 'https://github.com/aswin-c123/expense-tracker-aswin-c',
    liveUrl: '',
    featured: false,
    order: 8,
  },
  {
    title: 'Food Dodger',
    description:
      'Responsive arcade-style browser game: collect falling food, dodge bombs. Smooth controls, dynamic level progression, sound effects and a neon-inspired UI for desktop and mobile.',
    tech: 'JavaScript,HTML5,Game Dev',
    repoUrl: 'https://github.com/aswin-c123/FOOD-DODGER-Game-',
    liveUrl: '',
    featured: false,
    order: 9,
  },
];

async function main() {
  const count = await db.project.count();
  if (count > 0) {
    console.log(`Projects already exist (${count}), skipping seed.`);
    return;
  }
  for (const p of seed) {
    await db.project.create({ data: p });
  }
  console.log(`Seeded ${seed.length} projects.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
