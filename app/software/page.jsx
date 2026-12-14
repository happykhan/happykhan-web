import Image from 'next/image'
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
    preview: {
      src: '/images/software/enterobase-search.webp',
      alt: 'The Name filter is set to K-12 (MG1655), with seven assembled strain records listed below.',
      caption: 'A live search for E. coli K-12 MG1655 returned seven strain records.',
      credit: { label: 'EnteroBase v2.0', href: 'https://enterobase.warwick.ac.uk/species/ecoli/search_strains' },
    },
  },
  {
    title: 'GrapeTree',
    description: 'Explore how genomes relate to each other using trees built from SNP or MLST data.',
    contribution: 'I co-developed GrapeTree and continue to maintain it.',
    action: 'View GrapeTree on GitHub',
    url: 'https://github.com/achtman-lab/GrapeTree',
    preview: {
      src: '/images/software/grapetree.webp',
      alt: 'Tree with clusters of coloured nodes, each colour representing a different serovar.',
      caption: 'Coloured nodes distinguish serovars in a published example tree.',
      credit: { label: 'Zhou et al., 2018, fig. 5D', href: 'https://doi.org/10.1101/gr.232397.117' },
    },
  },
  {
    title: 'BLAST Ring Image Generator (BRIG)',
    description: 'Compare multiple genomes against a reference and visualise the results as concentric rings.',
    contribution: 'I created and maintain the Java desktop application.',
    action: 'Download BRIG',
    url: 'https://brig.sourceforge.net/',
    browserVersion: { title: 'BRIGx', url: 'https://brigx.genomicx.org/' },
    preview: {
      src: '/images/brig-published-comparison.jpg',
      alt: 'A reference genome surrounded by coloured comparison rings with gaps.',
      caption: 'Each ring compares a genome with the same reference.',
      credit: { label: 'Alikhan et al., 2011, fig. 1', href: 'https://doi.org/10.1186/1471-2164-12-402' },
      license: { label: 'CC BY 2.0', href: 'https://creativecommons.org/licenses/by/2.0/' },
    },
  },
  {
    title: 'GenomicX',
    description: 'Run tools such as minimap2, Mash and samtools in your browser without installing them or uploading files.',
    contribution: 'I develop and maintain the browser-based tool suite.',
    action: 'Run GenomicX',
    url: 'https://genomicx.org/',
    preview: {
      src: '/images/software/genomicx.webp',
      alt: 'Charts of contig length distribution, N-values and cumulative assembly length.',
      caption: 'Contig lengths plotted in the browser from a synthetic FASTA file.',
    },
  },
  {
    title: 'QC.watch / QualiBact',
    description: 'Find versioned, species-specific quality thresholds that flag bacterial genome assemblies for further review.',
    contribution: 'I designed and developed the species-aware assembly quality framework.',
    action: 'Browse assembly quality thresholds',
    url: 'https://www.qc.watch/',
    preview: {
      src: '/images/software/qc-watch.webp',
      alt: 'A table of assembly quality metrics with warning and failure limits.',
      caption: 'Warning and failure thresholds for Bacillus subtilis.',
    },
  },
  {
    title: 'Genomics Costing Tool',
    description: 'Estimate annual and per-sample costs for genomic surveillance, including equipment, consumables, staffing and facilities, using the WHO methodology.',
    contribution: 'I presented the web app to the PulseNet Middle East webinar and the Eastern Europe and Central Asia genomics community of practice.',
    action: 'Estimate sequencing costs',
    url: 'https://genomicscost.vercel.app/',
    preview: {
      src: '/images/software/genomics-costing.webp',
      alt: 'Two doughnut charts comparing per-sample and total annual spending by category.',
      caption: 'Per-sample and annual costs in a draft estimate from the demo workbook.',
    },
  },
]

export default function SoftwarePage() {
  return (
    <section className={styles.software} aria-labelledby="software-heading">
      <PageHeader title="Software" id="software-heading" />
      <div className={styles.projects}>
        {softwareList.map(({ title, description, contribution, action, url, browserVersion, preview }) => (
          <article key={title} className={styles.project}>
            <h2>{title}</h2>
            <p>{description}</p>
            <p className={styles.contribution}>
              {contribution}
              {browserVersion && <> Try <a href={browserVersion.url}>{browserVersion.title}</a> for circular genome comparisons in your browser.</>}
            </p>
            <figure className={styles.preview}>
              <a className={styles.previewImage} href={preview.src} aria-label={`View full-size ${title} preview`}>
                <Image
                  src={preview.src}
                  alt={preview.alt}
                  fill
                  sizes="(max-width: 680px) 94vw, (max-width: 1160px) 46vw, 520px"
                />
                <span className={styles.enlarge} aria-hidden="true">⤢</span>
              </a>
              <figcaption>
                {preview.caption}
                {preview.credit && <> <a href={preview.credit.href}>{preview.credit.label}</a>.</>}
                {preview.license && <> <a href={preview.license.href}>{preview.license.label}</a>.</>}
              </figcaption>
            </figure>
            <a className={styles.action} href={url}>{action} <span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </div>
    </section>
  )
}
