import PageHeader from '@/components/PageHeader'
import { pageMetadata } from '@/lib/page-metadata.mjs'
import styles from './software.module.css'

export const metadata = pageMetadata({
  title: 'Software',
  description: 'Bioinformatics software by Nabil-Fareed Alikhan and collaborators, including BRIG, EnteroBase, GrapeTree, QC.watch and the Genomics Costing Tool.',
  path: '/software',
})

const softwareList = [
  {
    title: 'EnteroBase',
    description: 'Explore and compare bacterial genomes, genotypes and population structure in a shared database.',
    contribution: 'I developed the middleware and APIs, designed the database and contributed to the web interface.',
    action: 'Explore EnteroBase',
    url: 'https://enterobase.warwick.ac.uk/',
  },
  {
    title: 'GrapeTree',
    description: 'Explore how genomes relate to each other using trees built from SNP or MLST data.',
    contribution: 'I co-developed GrapeTree and continue to maintain it.',
    action: 'View GrapeTree on GitHub',
    url: 'https://github.com/achtman-lab/GrapeTree',
  },
  {
    title: 'BLAST Ring Image Generator (BRIG)',
    description: 'Compare multiple genomes against a reference and visualise the results as concentric rings.',
    contribution: 'I created and maintain the Java desktop application.',
    action: 'Download BRIG',
    url: 'https://brig.sourceforge.net/',
  },
  {
    title: 'GenomicX',
    description: 'Run tools such as minimap2, Mash and samtools in your browser without installing them or uploading files.',
    contribution: 'I develop and maintain the browser-based tool suite.',
    action: 'Run GenomicX',
    url: 'https://genomicx.org/',
  },
  {
    title: 'QC.watch / QualiBact',
    description: 'Find versioned, species-specific quality thresholds that flag bacterial genome assemblies for further review.',
    contribution: 'I designed and developed the species-aware assembly quality framework.',
    action: 'Browse assembly quality thresholds',
    url: 'https://www.qc.watch/',
  },
  {
    title: 'Genomics Costing Tool',
    description: 'Estimate annual and per-sample costs for genomic surveillance, including equipment, consumables, staffing and facilities, using the WHO methodology.',
    contribution: 'I presented the web app to the PulseNet Middle East webinar and the Eastern Europe and Central Asia genomics community of practice.',
    action: 'Estimate sequencing costs',
    url: 'https://genomicscost.vercel.app/',
  },
]

export default function SoftwarePage() {
  return (
    <section className={styles.software} aria-labelledby="software-heading">
      <PageHeader title="Software" id="software-heading" />
      <div className={styles.projects}>
        {softwareList.map(({ title, description, contribution, action, url }) => (
          <article key={title} className={styles.project}>
            <h2>{title}</h2>
            <p>{description}</p>
            <p className={styles.contribution}>{contribution}</p>
            <a href={url}>{action} <span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </div>
    </section>
  )
}
