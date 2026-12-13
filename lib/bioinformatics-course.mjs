export const coursePath = '/bioinformatics-course'
export const trainingOrigin = 'https://training.happykhan.com'

export function trainingUrl(path) {
  return new URL(path, trainingOrigin).href
}

const qualityActivities = {
  'qc-why-important': 'Worked example',
  'qc-framework': 'Reading',
  'qc-read-criteria': 'Reading',
  'qc-read-classification': 'Practical',
  'qc-read-classification-cmd': 'Practical',
  'qc-short-read-practical': 'Practical',
  'qc-assembly-criteria': 'Reading',
  'qc-assembly-exercise': 'Practical',
  'qc-glossary': 'Reference',
  'qc-further-reading': 'Reference',
}

export const qualityControl = {
  id: 'quality',
  title: 'Sequencing, Quality Control & Evidence Quality',
  name: 'Genomic quality control',
  path: `${coursePath}/quality-control`,
  image: '/images/quality-control-fastqc.png',
  description: 'Read sequencing and assembly quality reports, spot results that need a closer look, and decide what to check before using the data.',
  lessons: Object.keys(qualityActivities),
  activities: qualityActivities,
}

export const qualityControlAnswers = {
  'check-qc-answers': 'qc-assembly-exercise',
  'read-class-answers': 'qc-read-classification',
  'short-read-qc-answers': 'qc-short-read-practical',
  'short-read-qc-answers2': 'qc-short-read-practical',
}

const trainingOnlySections = [
  {
    id: 'computing',
    title: 'Computing, Environments & Reproducibility',
    lessons: ['linux-compression-intro', 'linux-gzip-intro'],
  },
  {
    id: 'workflows',
    title: 'Workflow Execution & Data Handling',
    lessons: ['bioinfo-formats-file-formats', 'bioinfo-formats-fastq-detail', 'bioinfo-formats-sequence-data'],
  },
  qualityControl,
]

export const trainingOnlyLessonSlugs = trainingOnlySections.flatMap(({ lessons }) => lessons)

export const courseSections = [
  ...trainingOnlySections,
  {
    id: 'interpretation',
    title: 'Interpretation Literacy, Visualisation & Support Skills',
    lessons: ['making-a-map-in-r', 'map-projections-in-r', 'advanced-map-making-in-r'],
  },
]

export const courseLessonSlugs = courseSections.flatMap(({ lessons }) => lessons)

export function courseLessonPath(slug) {
  return `${coursePath}/${slug}`
}

export function findCourseSection(slug) {
  return courseSections.find(({ lessons }) => lessons.includes(slug))
}

export const legacyLessonFiles = {
  'qc-short-read-practical': [
    'FastQC_oral.zip',
    'FastQC_pndm1.zip',
    'FastQC_pre-trimmed.zip',
    'FastQC_post-trimmed.zip',
  ],
  'qc-read-classification': [
    'Kraken2-Reports.zip',
    'Krona_pie_chart_on_data_85,_data_84,_and_others__HTML_html.html',
  ],
  'qc-assembly-exercise': [
    'Quast-qc-html.zip',
    'busco_short_summary.zip',
    'busco_summary_image.zip',
    'kraken_ass-report.zip',
    'mlst.tsv',
    'quast-qc.pdf',
    'quast-qc.tabular.txt',
  ],
}
