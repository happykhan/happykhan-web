import Image from 'next/image'
import PreviewImage from '@/components/PreviewImage'
import { sitePageClassName } from './SiteHeader'
import { siteMetadata } from '@/siteMetadata'
import { listBlogPosts } from '@/lib/content.mjs'
import { pageMetadata } from '@/lib/page-metadata.mjs'
import styles from './home.module.css'
import editorial from './editorial.module.css'

export const metadata = {
  ...pageMetadata({ title: siteMetadata.title, description: siteMetadata.description, path: '/' }),
  title: { absolute: siteMetadata.title },
}

function Arrow() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none">
      <path d="M3 13 13 3M3 3h10v10" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

const writingDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export default async function HomePage() {
  const recentPosts = (await listBlogPosts()).slice(0, 3)
  return (
    <div className={sitePageClassName}>
      <section className={styles.hero} id="introduction" tabIndex={-1} aria-labelledby="introduction-title">
        <div className={styles.heroInner}>
          <div className={styles.introduction}>
            <h1 id="introduction-title">Nabil-Fareed Alikhan</h1>
            <p className={styles.role}>Senior Bioinformatician, University of Oxford</p>
            <p className={styles.promise}>I use microbial genomics to understand how pathogens spread and build tools for public health. I’m also exploring where AI helps in scientific software.</p>
            <nav className={styles.heroLinks} aria-label="About my work">
              <a href="/science">Research <span aria-hidden="true">→</span></a>
              <a href="/cv">CV <span aria-hidden="true">→</span></a>
            </nav>
          </div>
          <div className={styles.portrait}>
            <PreviewImage
              className={styles.dayPortrait}
              src="/images/nabil-interview-colour.webp"
              alt="Nabil-Fareed Alikhan beside a window, wearing glasses and a bow tie"
              fill
              sizes="(max-width: 680px) 100vw, 74vw"
              style={{ objectFit: 'cover', objectPosition: 'var(--portrait-position)' }}
              preload
            />
            <PreviewImage
              className={styles.nightPortrait}
              src="/images/nabil-interview-candlelit.webp"
              alt="Nabil-Fareed Alikhan beside a candlelit window at night, wearing glasses and a bow tie"
              fill
              sizes="(max-width: 680px) 100vw, 74vw"
              style={{ objectFit: 'cover', objectPosition: 'var(--portrait-position)' }}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className={editorial.selected} aria-labelledby="selected-work">
        <div className={editorial.sheet}>
          <span id="tinted" className={editorial.variantAnchor} aria-hidden="true" />
          <h2 className={editorial.sectionLabel} id="selected-work">Selected work</h2>
          <article className={editorial.lead}>
            <div className={editorial.leadCopy}>
              <h3>
                <a href="https://doi.org/10.1371/journal.pgen.1010174">
                  From Brazilian flocks to British case <span className={editorial.linkEnd}>records <Arrow /></span>
                </a>
              </h3>
              <p className={editorial.deck}>Two types of Salmonella became more common in Brazilian chickens. We looked for a corresponding rise in human cases in the UK. The surveillance records showed none.</p>
              <p className={editorial.byline}>Nabil-Fareed Alikhan and colleagues<br /><cite>PLOS Genetics</cite> · June 2022</p>
            </div>
            <figure>
              <a className={editorial.figureLink} href="https://doi.org/10.1371/journal.pgen.1010174.g001" aria-label="Open the published Salmonella phylogeny">
                <Image src="/images/salmonella-poultry-phylogeny.png" width={1000} height={707} sizes="(max-width: 680px) 90vw, 43vw" alt="Published phylogenetic tree of Salmonella from Brazilian poultry and UK imports" />
              </a>
              <figcaption>Alikhan et al. (2022), <a href="https://doi.org/10.1371/journal.pgen.1010174.g001">Figure 1</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></figcaption>
            </figure>
          </article>

          <div className={editorial.dispatches}>
            <article>
              <p className={editorial.source}>Pandemic surveillance · Quadram Institute</p>
              <h3><a href="/science#quadram">Behind the genome releases at <span className={editorial.linkEnd}>Quadram <Arrow /></span></a></h3>
              <p>I built and ran the COG-UK infrastructure at Quadram that supported the release of more than 80,000 coronavirus genomes. In <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8461472/">our Norfolk study</a>, local sequencing helped the team rule out a suspected hospital outbreak.</p>
            </article>
            <article>
              <p className={editorial.source}>MicroBinfie · Episode 150 · March 2026</p>
              <h3><a href="https://microbinfie.github.io/2026/03/12/150-genomicx.html">Could I trust the browser <span className={editorial.linkEnd}>version? <Arrow /></span></a></h3>
              <p>Researchers wanted to use familiar tools without installing Linux or uploading their files. AI helped me build the browser interface. When I asked it to compare the browser and desktop versions of Mash, it reported matching results on one small test. A full benchmark was still ahead.</p>
            </article>
          </div>
          <nav className={editorial.archives} aria-label="Research archives">
            <a href="/science">Research and impact <span aria-hidden="true">→</span></a>
            <a href="/publications">All publications <span aria-hidden="true">→</span></a>
          </nav>
        </div>
      </section>

      <section className={editorial.index} aria-labelledby="software-title">
        <div className={editorial.sheet}>
          <header className={editorial.indexHeader}>
            <h2 id="software-title">Software</h2>
            <a href="/software">All software <span aria-hidden="true">→</span></a>
          </header>
          <div className={editorial.indexBody}>
            <article className={editorial.brig}>
              <div>
                <h3><a href="https://brig.sourceforge.net/">BRIG</a></h3>
                <p>I wrote BRIG to compare several bacterial genomes against one reference. The rings show where the genomes differ.</p>
              </div>
              <figure>
                <a href="/images/brig-published-comparison.jpg" aria-label="View the full-size BRIG figure">
                  <Image src="/images/brig-published-comparison.jpg" width={1200} height={1075} sizes="(max-width: 800px) 235px, 18vw" alt="A BRIG comparison plot made of concentric coloured rings." />
                </a>
                <figcaption>Each comparison gets a ring. <a href="https://doi.org/10.1186/1471-2164-12-402">Alikhan et al., 2011, fig. 1</a>. <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.</figcaption>
              </figure>
            </article>
            <div className={editorial.tools}>
              <article>
                <h3><a href="https://enterobase.warwick.ac.uk/">EnteroBase</a></h3>
                <p>At Warwick I helped build the database and API that let researchers compare bacterial genomes across studies.</p>
              </article>
              <article>
                <h3><a href="https://genomicx.org/">GenomicX</a></h3>
                <p>Try tools like Mash and samtools in your browser. Your files stay on your computer.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className={editorial.writing} aria-labelledby="writing-title">
        <div className={editorial.sheet}>
          <header className={editorial.indexHeader}>
            <h2 id="writing-title">Recent writing</h2>
            <a href="/posts">All posts <span aria-hidden="true">→</span></a>
          </header>
          <ul className={editorial.writingList}>
            {recentPosts.map(({ slug, title, date }) => (
              <li key={slug}>
                <h3><a href={`/posts/${slug}`}>{title}</a></h3>
                {date && <time dateTime={new Date(date).toISOString().slice(0, 10)}>{writingDate.format(new Date(date))}</time>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.contact} id="contact" tabIndex={-1} aria-labelledby="contact-title">
        <div className={styles.contactInner}>
          <h2 id="contact-title">Contact</h2>
          <div className={styles.contactLinks}>
            <a className={styles.email} href="mailto:nabil@happykhan.com">nabil@happykhan.com <Arrow /></a>
            <a className={styles.textLink} href="/nabil-fareed-alikhan.vcf" download>Save my contact <Arrow /></a>
            <div className={styles.socialLinks}>
              <a href="https://github.com/happykhan">GitHub</a>
              <a href="https://mstdn.science/@happykhan" rel="me">Mastodon</a>
              <a href="/about#contact">Full contact details</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
