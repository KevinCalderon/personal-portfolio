import { Component, provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './portfolio.html',
})
class Portfolio {
  readonly projects = [
    {
      type: 'IA generativa',
      visual: 'ai',
      period: '2026 – Actualidad',
      title: 'Plataformas de IA · Inetum',
      summary: 'Diseño y desarrollo de arquitecturas escalables basadas en modelos de lenguaje. Integración de APIs y orquestación de flujos para despliegues en producción.',
      technologies: ['LLMs', 'RAG', 'Tool calling', 'Bases vectoriales'],
      links: [],
    },
    {
      type: 'Software web',
      visual: 'code',
      period: '2020 – 2025',
      title: 'CODEX',
      summary: 'Plataforma web de evaluación automatizada de ejercicios de programación. Desarrollo de backend y frontend, e integración de la evaluación con el equipo docente de Tecnun.',
      technologies: ['Java', 'JavaScript', 'Python'],
      links: [
        { label: 'Ver demo', url: 'https://q-server.tecnun.es/codex/NoteBookInstance?nid=5530' },
        { label: 'Leer publicación', url: 'https://doi.org/10.1002/cae.22681' },
      ],
    },
    {
      type: 'Sistemas embebidos',
      visual: 'nfc',
      period: '2018 – 2019',
      title: 'Cerradura inteligente NFC',
      summary: 'Desarrollo de un prototipo de cerradura sin baterías mediante la optimización del consumo en software. Programación de microcontroladores y montaje con kits de desarrollo.',
      technologies: ['C', 'Ensamblador', 'NFC'],
      links: [],
    },
  ];

  readonly skills = [
    { title: 'Lenguajes', items: ['Java', 'Python', 'C / C++ / C#', 'MATLAB', 'JavaScript'] },
    { title: 'Web y datos', items: ['HTML / CSS', 'Tailwind', 'Spring', 'Django', 'FastAPI', 'SQL / MySQL / Derby'] },
    { title: 'Infraestructura', items: ['Git / GitHub', 'Docker', 'Azure / Azure AI Foundry', 'OpenShift', 'Apache / Tomcat', 'Uvicorn'] },
    { title: 'Inteligencia artificial', items: ['Machine Learning', 'Deep Learning', 'RAG', 'Whisper', 'ElevenLabs'] },
  ];

  readonly education = [
    { title: 'Doctorado en Ingeniería Aplicada', period: '2020 – 2024' },
    { title: 'Máster en Ingeniería de Telecomunicación', period: '2018 – 2020' },
    { title: 'Experto en Data Analytics in Engineering in Big Data', period: '2019' },
    { title: 'Grado en Ingeniería en Sistemas de Telecomunicación', period: '2014 – 2018' },
  ];
}

bootstrapApplication(Portfolio, { providers: [provideZonelessChangeDetection()] })
  .catch(console.error);
