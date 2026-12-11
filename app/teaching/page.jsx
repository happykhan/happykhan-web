import { sitePageClassName } from '../SiteHeader'
import { trainingOrigin } from '@/lib/bioinformatics-course.mjs'
import { pageMetadata } from '@/lib/page-metadata.mjs'
import styles from './teaching.module.css'

export const metadata = pageMetadata({
  title: 'Teaching',
  description: 'Nabil-Fareed Alikhan’s teaching and supervision in microbial bioinformatics, with links to courses, workshop materials and practical guides.',
  path: '/teaching',
})

const experience = [
  {
    title: 'University of Oxford',
    period: '2024–present',
    description: 'I contribute to genomic surveillance training for public health teams through the Centre for Genomic Pathogen Surveillance. I’ve co-supervised a PhD student at Oxford since 2025.',
  },
  {
    title: 'Microbes, Microbiomes and Bioinformatics Doctoral Training Partnership',
    period: '2021–2024',
    description: 'I was the bioinformatics lead and a board member. I helped design and teach practical training for doctoral students across the partner institutions.',
  },
  {
    title: 'Quadram Institute Bioscience',
    period: '2019–2021',
    description: 'I supervised PhD student placements and served on a PhD advisory team.',
  },
  {
    title: 'University of Warwick',
    period: '2015–2018',
    description: 'I tutored and lectured on Infection – from bench to bedside and supervised a student on an MRC doctoral training mini-project.',
  },
  {
    title: 'University of Queensland',
    period: '2013',
    description: 'I tutored BIOL3004, Genomics & Bioinformatics.',
  },
]

export default function TeachingPage() {
  return (
    <div className={sitePageClassName}>
      <article className={styles.page} id="teaching" tabIndex={-1}>
        <div className={styles.intro}>
          <h1>Teaching</h1>
          <p>I teach practical bioinformatics for microbial genomics, from reading a FASTQ file to making sense of a genomic surveillance dataset.</p>
          <div className={styles.introLinks}>
            <a href={trainingOrigin}>Explore the Bioinformatics Course <span aria-hidden="true">↗</span></a>
            <a href="#resources">All teaching resources <span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <section className={styles.section} aria-labelledby="experience">
          <h2 id="experience">Teaching experience</h2>
          <ul className={styles.entries}>
            {experience.map(({ title, period, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p className={styles.period}>{period}</p>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="resources">
          <h2 id="resources" tabIndex={-1}>Teaching resources</h2>
          <ul className={styles.entries}>
            <li>
              <h3><a href={trainingOrigin}>Bioinformatics Course</a></h3>
              <p>My self-paced lessons and practical exercises in computing, sequencing data, quality control and visualisation.</p>
            </li>
            <li>
              <h3><a href="https://mmbdtp.github.io/">MMB DTP bioinformatics curriculum</a></h3>
              <p>Open materials from the six-week, problem-based course for doctoral students.</p>
            </li>
            <li>
              <h3><a href="https://www.cgps.academy/">CGPS Academy</a></h3>
              <p>Free, self-paced courses from CGPS on tools for digital epidemiology and genomic surveillance.</p>
            </li>
            <li>
              <h3><a href="https://klebsiella2024.sanbi.ac.za/slides/pathogenwatch-microreact.pdf">Genomic pathogen surveillance workbook (PDF)</a></h3>
              <p>A CGPS team workbook I helped develop for the 2024 SANBI course, with practical exercises in analysing and visualising genomic surveillance data.</p>
            </li>
            <li>
              <h3><a href="https://uct-cbio.github.io/ngs-academy/uploads/modern_bioinformatician_work_organisation.pdf">Linux containers and Nextflow workflows (PDF)</a></h3>
              <p>Slides from the February 2022 Bioinformatics Skills for Microbial Genomics course.</p>
            </li>
          </ul>
        </section>
      </article>
    </div>
  )
}
