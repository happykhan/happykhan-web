import PageHeader from '@/components/PageHeader'
import { courseLessonPath, trainingOrigin, trainingUrl } from '@/lib/bioinformatics-course.mjs'
import { pageMetadata } from '@/lib/page-metadata.mjs'
import styles from './teaching.module.css'

export const metadata = pageMetadata({
  title: 'Teaching',
  description: 'Nabil-Fareed Alikhan’s teaching and supervision in microbial bioinformatics, with links to courses, workshop materials and practical guides.',
  path: '/teaching',
})

const workshops = [
  {
    title: 'GenEpi-BioTrain at Institut Pasteur',
    period: 'May–June 2024',
    description: 'I contributed sessions and practicals on sequencing reads, genome assembly and quality control for this ECDC-funded course in genomic epidemiology.',
    materials: [
      { label: 'Course handbook', href: 'https://bioinformatics-handbook.vercel.app/genepi-biotrain/00-welcome/' },
      { label: 'Short-read quality control practical', href: trainingUrl(courseLessonPath('qc-short-read-practical')) },
    ],
  },
  {
    title: 'Genomic Pathogen Surveillance at SANBI',
    period: 'September 2024',
    description: 'I contributed a recorded session on practical pathogen genomics and helped develop the workshop handbook.',
    materials: [
      { label: 'Workshop programme (PDF)', href: 'https://klebsiella2024.sanbi.ac.za/slides/pathogenwatch-microreact.pdf#page=3' },
    ],
  },
  {
    title: 'Bioinformatics Skills for Microbial Genomics',
    period: 'February 2022',
    description: 'I co-chaired the workshop and presented on organising bioinformatics work with Conda, containers and workflow languages.',
    materials: [
      { label: 'Session slides (PDF)', href: 'https://uct-cbio.github.io/ngs-academy/uploads/modern_bioinformatician_work_organisation.pdf' },
    ],
  },
  {
    title: 'ARTIC Network and CLIMB-BIG-DATA workshop',
    period: 'January 2022',
    description: 'I gave a session on common bioinformatics pitfalls during the joint workshop on COVID-19 data analysis.',
    materials: [
      { label: 'Bioinformatics Gotchas exercise', href: 'https://docs.google.com/document/d/1dfKTftER00WAFUcv_jzDYBDJ81WJceP6oc25nWXFIow/edit#heading=h.9q107s61hk0h' },
    ],
  },
]

const experience = [
  {
    title: 'University of Oxford',
    period: '2024–present',
    description: 'I contribute to genomic surveillance training for public health teams through the Centre for Genomic Pathogen Surveillance. In November 2024 I presented a UKHSA seminar on Microreact and Data-flo. I’ve co-supervised a PhD student at Oxford since 2025.',
  },
  {
    title: 'Microbes, Microbiomes and Bioinformatics Doctoral Training Partnership',
    period: '2021–2024',
    description: 'I was the bioinformatics lead and a board member. I helped design and teach practical training for doctoral students across the partner institutions.',
  },
  {
    title: 'Quadram Institute Bioscience',
    period: '2019–2021',
    description: 'I supervised PhD student placements and served on a PhD advisory team. I also trained two bioinformaticians in SARS-CoV-2 genomics.',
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
    <article className={styles.page} id="teaching" tabIndex={-1}>
      <PageHeader title="Teaching">
        <p>I teach practical bioinformatics for microbial genomics, from reading a FASTQ file to making sense of a genomic surveillance dataset.</p>
      </PageHeader>

      <section className={styles.section} aria-labelledby="resources">
        <h2 id="resources" tabIndex={-1}>Teaching resources</h2>
        <ul className={styles.entries}>
          <li className={styles.course}>
            <h3>Bioinformatics Course</h3>
            <p>My self-paced lessons and practical exercises in computing, sequencing data, quality control and visualisation.</p>
            <a href={trainingOrigin} className={styles.courseLink}>
              Explore the Bioinformatics Course <span aria-hidden="true">↗</span>
            </a>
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
          <li>
            <h3><a href="https://microreact-cookbook.vercel.app/an-advanced-tutorial/introduction/">Advanced Microreact practical</a></h3>
            <p>I adapted this practical from a session that Natacha Couto and Julio Diaz Caballero delivered at the 2023 Digital Epidemiology Workshop in Colombia.</p>
          </li>
          <li>
            <h3><a href="https://dataflo-cookbook.vercel.app/">Data-flo Cookbook</a></h3>
            <p>Worked examples for joining tables, removing duplicates and transforming data.</p>
          </li>
          <li>
            <h3><a href="https://mrdf-training.vercel.app/">Microreact and Data-flo webinar materials</a></h3>
            <p>Materials from four CGPS sessions on building dashboards and preparing data for visualisation.</p>
          </li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="workshops">
        <h2 id="workshops">Short courses and workshops</h2>
        <ul className={styles.entries}>
          {workshops.map(({ title, period, description, materials }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p className={styles.period}>{period}</p>
              <p>{description}</p>
              <p className={styles.materials}>
                {materials.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
              </p>
            </li>
          ))}
        </ul>
      </section>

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
    </article>
  )
}
