import { citationMetrics } from '@/lib/citation-metrics.mjs'

export const generalIndustryCv = {
  name: 'Nabil-Fareed Alikhan, PhD',
  strapline: 'Senior Bioinformatician | Microbial Genomics | Scientific Software',
  profile: 'More than 15 years building genomic analysis software, data platforms and computing systems for pathogen surveillance and research. Contributions include EnteroBase, GrapeTree, BRIG, PathogenWatch and AMRwatch, as well as national SARS-CoV-2 genomic surveillance, large-scale quality control and international programme delivery.',
  contact: [
    { label: 'Email', value: 'nabil@happykhan.com', href: 'mailto:nabil@happykhan.com' },
    { label: 'Website', value: 'happykhan.com', href: 'https://www.happykhan.com/' },
    { label: 'GitHub', value: 'happykhan', href: 'https://github.com/happykhan' },
    { label: 'LinkedIn', value: 'nabil-fareed-alikhan', href: 'https://www.linkedin.com/in/nabil-fareed-alikhan/' },
    { label: 'Location', value: 'Oxford, UK' },
  ],
  expertise: [
    { title: 'Genomics', text: `Microbial population and comparative genomics; genomic surveillance; antimicrobial resistance; assembly quality control; benchmarking; biological interpretation. Research record (Google Scholar, ${citationMetrics.citationsVerified}): h-index ${citationMetrics.hIndex} and ${citationMetrics.citations.toLocaleString('en-GB')} citations.` },
    { title: 'Software and data', text: 'Python since 2009; Flask and APIs; SQL; JavaScript and TypeScript; React; Java; WebAssembly; scientific web applications and biological databases.' },
    { title: 'Computing and workflows', text: 'Linux and HPC; Nextflow DSL2; SLURM; Docker and Apptainer; practical AWS Batch and ECR; reproducible scientific workflows.' },
    { title: 'Leadership and delivery', text: 'Bioinformatics teams and services; cross-partner delivery; technical planning; stakeholder communication; mentoring; curriculum development and practical training.' },
  ],
  experience: [
    {
      title: 'Senior Bioinformatician', period: 'Jan 2024 to present', organisation: 'Centre for Genomic Pathogen Surveillance, University of Oxford', location: 'Oxford, UK',
      bullets: [
        'Work within the PathogenWatch and AMRwatch development teams; built and benchmarked E. coli and Salmonella analysis containers and integrated BactScout and QualiBact quality controls into PathogenWatch.',
        'Designed QualiBact, deriving versioned assembly-quality thresholds from 2,440,377 assemblies across 307 bacterial species and testing how failed QC changes AMR detection.',
        'Coordinate bioinformatics delivery across GHRU2 partner sites, including proficiency testing across five international organisations.',
        'Translate genomic-surveillance methods into practice through draft WHO AMR guidance, PATH-SAFE national recommendations and training in PathogenWatch, Microreact and genomic epidemiology.',
      ],
    },
    {
      title: 'Bioinformatics Scientific Programmer | Interim Head of Informatics (May to Dec 2023)', period: 'Dec 2018 to Dec 2023', organisation: 'Quadram Institute Bioscience', location: 'Norwich, UK',
      bullets: [
        'Served as Interim Head of Informatics from May to December 2023, leading a five-person bioinformatics service and taking responsibility for computational infrastructure.',
        'Built and ran COG-UK bioinformatics infrastructure supporting the release of more than 80,000 SARS-CoV-2 genomes; managed staff covering processing, analysis and weekly reporting to the DHSC and Foreign Office.',
        'Led technical planning as PI for the £1.49 million BBSRC QIB Cloud Renewal capital award.',
        'First author on a multi-centre evaluation of the ARTIC sequencing method using data from more than 3,600 clinical samples; also contributed to the PHA4GE metadata standard adopted by NCBI BioSample.',
        'First-authored a 2022 population-genomics study tracing AMR-carrying Salmonella across Brazilian poultry and UK food and clinical contexts.',
      ],
    },
    {
      title: 'Senior Research Fellow in Pathogen Bioinformatics', period: 'Dec 2016 to Dec 2018', organisation: 'University of Warwick', location: 'Coventry, UK',
      bullets: [
        'Integrated ancient metagenomes into EnteroBase and co-authored SPARSE, a method for reconstructing microbial strains from metagenomic sequence data.',
        'Co-developed cgMLST schemes and first-authored the 2018 EnteroBase paper analysing population structure across more than 100,000 Salmonella genomes.',
      ],
    },
    {
      title: 'Research Fellow in Genomics of Bacterial Pathogens', period: 'Dec 2014 to Dec 2016', organisation: 'University of Warwick', location: 'Coventry, UK',
      bullets: [
        'Developed EnteroBase middleware and APIs in Python and Flask, designed its database and contributed JavaScript and Jinja views for large-scale bacterial population analysis.',
        'Co-developed GrapeTree for interactive exploration of large genomic datasets and continue to maintain the software.',
      ],
    },
    {
      title: 'Research Associate', period: '2008 to 2009', organisation: 'School of Chemistry and Molecular Biosciences, University of Queensland', location: 'Brisbane, Australia',
      bullets: [
        'Administered and supported Linux and macOS workstations and servers used to share bacterial-genomics data for the Beatson Microbial Genomics group.',
        'Developed automated bioinformatics pipelines, including parallelised execution on HPC clusters.',
      ],
    },
  ],
  software: [
    { title: 'PathogenWatch and AMRwatch', text: 'Development team member; built species-specific analysis containers and integrated genomic quality controls.', href: 'https://pathogen.watch/', linkLabel: 'pathogen.watch' },
    { title: 'EnteroBase', text: 'Developed its Python and Flask middleware and APIs, designed the database and contributed JavaScript and Jinja views.', href: 'https://enterobase.warwick.ac.uk/', linkLabel: 'enterobase.warwick.ac.uk' },
    { title: 'GrapeTree', text: 'Co-developed and continue to maintain an interactive tool for exploring large genomic datasets.', href: 'https://github.com/achtman-lab/GrapeTree', linkLabel: 'github.com/achtman-lab/GrapeTree' },
    { title: 'BRIG', text: 'Created and continue to maintain a Java desktop application for comparative-genome visualisation.', href: 'https://github.com/happykhan/BRIG', linkLabel: 'github.com/happykhan/BRIG' },
    { title: 'RonaQC, BRIGX and GenomicX', text: 'Develop RonaQC, BRIGX and GenomicX applications using TypeScript, React and WebAssembly.', href: 'https://genomicx.org/', linkLabel: 'genomicx.org' },
  ],
  leadership: [
    { title: 'Invited speaking', text: 'Invited speaker at conferences and professional meetings on microbial genomics, genomic surveillance and scientific software.' },
    { title: 'Conference and community leadership', text: 'Organised or co-organised five microbial bioinformatics conferences, meetings and hackathons between 2020 and 2025, including the 8th and 12th Microbial Bioinformatics Hackathons.' },
    { title: 'People development', text: "Managed or supervised five staff during QIB's SARS-CoV-2 programme and trained two bioinformaticians in SARS-CoV-2 genomics." },
    { title: 'Curriculum leadership', text: 'Bioinformatics Lead and board member for MMBDTP from 2021 to 2024; designed and delivered practical training across partner institutions.' },
  ],
  education: [
    { qualification: 'PhD in Microbiology', institution: 'University of Queensland', period: '2010 to 2015' },
    { qualification: 'BSc (Hons, First Class) in Microbiology', institution: 'University of Queensland', period: '2009' },
    { qualification: 'BSc in Biochemistry and Bachelor of Information Technology', institution: 'University of Queensland', period: '2004 to 2008' },
  ],
}
