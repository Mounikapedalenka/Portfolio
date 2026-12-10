import React from 'react'

export default function ProjectCard({title, description}){
  return (
    <article className="project-card">
      <h3 className="font-semibold">{title}</h3>
      <p>{description}</p>
    </article>
  )
}
