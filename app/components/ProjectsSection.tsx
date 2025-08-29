'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const projects = [
  {
    id: 1,
    title: 'Reactive To-do List',
    description: 'TBA',
    image: '/code.jpg',
    projectLink: 'https://example.com/todo',   
    githubLink: 'https://github.com/user/todo' 
  },
  {
    id: 2,
    title: 'Simple Presention Page',
    description: 'A presentation page I made long time ago for a smoked fish company, likely my first project.',
    image: '/HolaOla.png',
    projectLink: 'https://simple-html-css-and-js-page.vercel.app/',
    githubLink: 'https://github.com/giovannirnl-byte/Simple-HTML---CSS-and-JS-Page'
  },
  {
    id: 3,
    title: 'This very portfolio template',
    description: 'TBA',
    image: '/laptop.jpg',
    projectLink: 'https://example.com/project3',
    githubLink: 'https://github.com/user/project3'
  }
];

export default function ProjectsSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-4 max-w-7xl mx-auto
    bg-gradient-to-b from-black to-purple-900/20">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center text-white"
      >
        Featured Projects
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
  {projects.map((project, index) => (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className={`group relative aspect-video bg-black rounded-xl overflow-hidden 
        ${index === 2 ? 'md:col-span-2 md:w-1/2 mx-auto' : ''}`}
    >
      <Image
        src={project.image}
        alt={project.title}
        fill
        className="object-cover transition-transform group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-300" />
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
        <p className="text-gray-300 mb-4">{project.description}</p>
        <div className="flex gap-4">
          <Link
            href={project.projectLink}
            className="text-sm px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            target="_blank"
          >
            View Project
          </Link>
          <Link
            href={project.githubLink}
            className="text-sm px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            target="_blank"
          >
            GitHub
          </Link>
        </div>
      </div>
    </motion.div>
  ))}
</div>
    </section>
  );
}
