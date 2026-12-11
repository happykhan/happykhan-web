import { courseLessonPath, courseLessonSlugs, coursePath, legacyLessonFiles, qualityControl, qualityControlAnswers, trainingUrl } from './lib/bioinformatics-course.mjs'

const publicAssets = ['./public/**/*']

/** @type {import('next').NextConfig} */
export default {
  // Enable typed routes for App Router
  typedRoutes: true,
  // These static pages read images or list PDFs at build time. The files are deployed as static assets.
  outputFileTracingExcludes: {
    '/': publicAssets,
    '/about': publicAssets,
    '/posts/\\[slug\\]': publicAssets,
    '/bioinformatics-course/\\[slug\\]': publicAssets,
    '/exercise-answers/\\[slug\\]': publicAssets,
    '/publications': ['./public/papers/**/*'],
  },
  images: {
    // Enable image optimization with AVIF and WebP support
    formats: ['image/avif', 'image/webp'],
    // Configure device sizes for responsive images
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async redirects() {
    return [
      { source: coursePath, destination: trainingUrl('/'), permanent: true },
      { source: qualityControl.path, destination: trainingUrl(qualityControl.path), permanent: true },
      ...courseLessonSlugs.flatMap((slug) => [
        { source: `/posts/${slug}`, destination: trainingUrl(courseLessonPath(slug)), permanent: true },
        { source: courseLessonPath(slug), destination: trainingUrl(courseLessonPath(slug)), permanent: true },
        { source: `/posts/${slug}/files/:file*`, destination: trainingUrl(`/posts/${slug}/files/:file*`), permanent: true },
      ]),
      ...Object.keys(qualityControlAnswers).map((slug) => ({
        source: `/exercise-answers/${slug}`,
        destination: trainingUrl(`/exercise-answers/${slug}`),
        permanent: true,
      })),
      ...Object.entries(legacyLessonFiles).flatMap(([slug, files]) => files.map((file) => ({
        source: `/posts/files/${file}`,
        destination: trainingUrl(`/posts/${slug}/files/${file}`),
        permanent: true,
      }))),
      ...Object.entries({
        '/concepts/fastq-in-detail': courseLessonPath('bioinfo-formats-fastq-detail'),
        '/posts/10-read-classification': courseLessonPath('qc-read-classification'),
        '/posts/40-assembly-qc': courseLessonPath('qc-assembly-criteria'),
        '/posts/50-assembly-qc-exercise': courseLessonPath('qc-assembly-exercise'),
        '/quality-control/10-read-classification': courseLessonPath('qc-read-classification'),
        '/quality-control/20-short-read-qc': courseLessonPath('qc-short-read-practical'),
        '/quality-control/50-assembly-qc-exercise': courseLessonPath('qc-assembly-exercise'),
        '/seq-analysis/ecoli-intro': '/posts/intro-mlst-ecoli',
      }).map(([source, destination]) => ({
        source,
        destination: destination.startsWith(`${coursePath}/`) ? trainingUrl(destination) : destination,
        permanent: true,
      })),
      {
        source: '/images/Nabil-FareedAlikhan-portSQ.jpg',
        destination: '/pages/Nabil-FareedAlikhan-portSQ.jpg',
        permanent: true,
      },
      {
        source: '/posts/legionella.png',
        destination: '/posts/support_for_rmlst/legionella.png',
        permanent: true,
      },
      {
        source: '/microbinfie-transcripts/episode-9.txt',
        destination: '/microbinfie-transcripts/episode-09.txt',
        permanent: true,
      },
      {
        source: '/quality-control/img/:file',
        destination: trainingUrl('/quality-control/img/:file'),
        permanent: true,
      },
      {
        source: '/posts/:id(\\d+)',
        destination: '/posts/',
        permanent: true,
      },
      {
        source: '/microbinfie/:id(\\d+)',
        destination: '/microbinfie/',
        permanent: true,
      },
    ];
  }
};
