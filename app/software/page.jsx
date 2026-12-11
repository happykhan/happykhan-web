import { pageMetadata } from '@/lib/page-metadata.mjs'
export const metadata = pageMetadata({
  title: 'Software',
  description: 'Bioinformatics software by Nabil-Fareed Alikhan and collaborators, including BRIG, EnteroBase, GrapeTree, QC.watch and the Genomics Costing Tool.',
  path: '/software',
})

const softwareList = [
  {
    title: "Enterobase",
    description:
      "EnteroBase aims to establish a world-class, one-stop, user-friendly, backwards-compatible but forward-looking genome database, Enterobase – together with a set of web-based tools, EnteroBase Backend Pipeline – to enable bacteriologists to identify, analyse, quantify and visualise genomic variation",
    url: "https://enterobase.warwick.ac.uk/",
  },
  {
    title: "GrapeTree",
    description:
      "GrapeTree is a stand-alone program that provides bioinformaticians with a tool for rapidly investigating the relationships of genomes of interest by NJ or minimal spanning trees of SNPs or MLST data.",
    url: "https://github.com/achtman-lab/GrapeTree",
  },
  {
    title: "BLAST Ring Image Generator (BRIG)",
    description:
      "BRIG is a free cross-platform (Windows/Mac/Unix) application that can display circular comparisons between a large number of genomes, with a focus on handling genome assembly data.",
    url: "http://brig.sourceforge.net/",
  },
  {
    title: "GenomicX",
    description:
      "An experiment in running established bioinformatics tools entirely in the browser via WebAssembly. Tools including minimap2, Mash, and samtools are cross-compiled to run client-side with no installation, no server uploads, and near-native performance.",
    url: "https://genomicx.org/",
  },
  {
    title: "QC.watch (formerly QualiBact)",
    description:
      "A versioned resource for assessing bacterial genome assemblies. It publishes species-specific quality thresholds that help laboratories and researchers flag assemblies for further review. Thresholds can change as new data become available.",
    url: "https://www.qc.watch/",
  },
  {
    title: "Genomics Costing Tool",
    description:
      "An open-source web app that helps public health laboratories estimate the cost of setting up and running genomic surveillance. It uses the WHO Genomics Costing Tool methodology to estimate annual and per-sample costs, including equipment, consumables, staffing and facilities.",
    url: "https://genomicscost.vercel.app/",
  },
]

export default function SoftwarePage() {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1rem' }}>
      <h1>Software</h1>
      
      <div style={{ display: 'grid', gap: '1.5rem', marginTop: '2rem' }}>
        {softwareList.map((software) => (
          <div 
            key={software.title}
            style={{
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              padding: '1.5rem',
              backgroundColor: 'var(--color-bg-secondary)'
            }}
          >
            <h2 style={{ marginTop: 0, fontSize: '1.5rem' }}>
              <a 
                href={software.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--color-primary)', textDecoration: 'none' }}
              >
                {software.title}
              </a>
            </h2>
            <p className="prose-paragraph" style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6', marginBottom: '1rem' }}>
              {software.description}
            </p>
            <a 
              href={software.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                padding: '0.5rem 1rem',
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-bg)',
                textDecoration: 'none',
                borderRadius: '4px',
                fontSize: '0.9rem'
              }}
            >
              Visit website
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
