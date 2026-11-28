"use client";
/* eslint-disable @next/next/no-img-element */

import { motion } from "framer-motion";
import { projects, hasProjects } from "@/data/projects";

export default function Projects() {
  if (!hasProjects) return null;

  return (
    <section id="projects" className="bg-mist px-8 py-14 text-background md:py-20">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-sm font-semibold uppercase tracking-[0.2em] text-background/60"
        >
          Projekti
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-4 font-heading text-4xl font-extrabold tracking-tight md:text-5xl"
        >
          Neki od naših{" "}
          <span className="bg-accent box-decoration-clone px-2">projekata</span>
        </motion.h2>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.li
              key={project.title}
              initial={{ opacity: 0, y: 80, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
                // na računaru su kartice u istom redu, pa druga kreće sa zakašnjenjem
                delay: 0.45 * (index % 2),
              }}
              className="flex flex-col overflow-hidden rounded-2xl bg-white"
            >
              {project.image && (
                <a
                  href={project.url ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden
                  className="group block aspect-video overflow-hidden border-b border-background/10 bg-mist"
                >
                  <img
                    src={project.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>
              )}
              <div className="flex flex-1 flex-col p-6">
              <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wide text-background">
                {project.label}
              </span>
              <p className="mt-4 font-heading text-xl font-bold">
                {project.title}
              </p>
              <p className="mt-2 text-sm text-background/70">
                {project.description}
              </p>

              {project.details && project.details.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.details.map((detail) => (
                    <li
                      key={detail}
                      className="rounded-full bg-mist/60 px-3 py-1 text-xs font-medium"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              )}

              {project.tryItOut && (
                <p className="mt-3 text-sm">
                  <span className="font-semibold">Šta možete da isprobate: </span>
                  <span className="text-background/70">{project.tryItOut}</span>
                </p>
              )}

              {project.testNote && (
                <p className="mt-2 text-sm text-background/70">
                  <span className="font-semibold text-background">Napomena: </span>
                  {project.testNote}
                </p>
              )}

              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-fit text-sm font-semibold uppercase tracking-wide underline-offset-4 hover:underline"
                >
                  {project.label === "Demo projekat"
                    ? "Pogledajte demo"
                    : "Pogledajte sajt"}{" "}
                  →
                </a>
              )}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
