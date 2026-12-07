import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FaBriefcase, FaBrain, FaShieldAlt, FaWordpress, FaUsers,
  FaMapMarkerAlt, FaExternalLinkAlt, FaCamera, FaTimes,
  FaChevronLeft, FaChevronRight, FaLinkedin, FaChalkboardTeacher,
  FaNewspaper, FaArrowRight, FaArrowLeft, FaLanguage,
  FaPause, FaPlay, FaImages,
} from 'react-icons/fa';
import './Journey.css';

const communityPage = 'https://www.linkedin.com/company/wordpress-puttur/';
const profile = 'https://profiles.wordpress.org/ashwini02/';
const activity = 'https://www.linkedin.com/in/ashwini22/recent-activity/all/';
const article = 'https://central.wordcamp.org/news/2026/11/wordpress-puttur-community-from-first-time-organizers-to-a-growing-wordpress-community-through-campus-connect/';
const meetupUrl = 'https://www.meetup.com/bengaluruwordpress/';

const internships = [
  { title: 'AI/ML Intern', organization: 'Zephyr Technologies & Solutions Pvt. Ltd., Mangaluru', label: '1 Month', description: 'Gained practical exposure to AI, machine learning and technical project development.', icon: FaBrain },
  { title: 'Cyber Security Intern', organization: 'Thiranex', label: 'Project-based internship', description: 'Completed a project-based internship involving cybersecurity concepts and security practices.', icon: FaShieldAlt },
];
const workshops = [
  { id: 'spc-facilitator', title: 'From Learning to Sharing', college: 'St Philomena College', organization: 'St Philomena College (Autonomous), Puttur', role: 'Facilitator', description: 'Introduced WordPress fundamentals and guided participants as they built their own portfolio websites through practical learning.', url: 'https://events.wordpress.org/campusconnect/2026/st-philomena-college-puttur-2/', recap: 'https://events.wordpress.org/campusconnect/2026/st-philomena-college-puttur-2/latest-update/' },
  { id: 'sacred-heart', title: 'WordPress Campus Connect', college: 'Sacred Heart College', organization: 'Sacred Heart College, Madanthyar', role: 'Facilitator', description: 'Facilitated hands-on WordPress learning and helped students explore website creation with the WordPress Puttur Community.', url: 'https://events.wordpress.org/campusconnect/2026/puttur/' },
  { id: 'first-workshop', title: 'Building Web Apps with WordPress', college: 'St Philomena College', organization: 'St Philomena College, Puttur', role: 'Participant', description: 'Participated in a practical workshop introducing WordPress and web application development.', url: 'https://events.wordpress.org/campusconnect/2026/st-philomena-college-puttur/latest-update/' },
];
const meetup = { id: 'bengaluru-meetup', title: 'WordPress Bengaluru Meetup', organization: 'Bengaluru WordPress Community', description: 'Connecting with the WordPress community, exchanging ideas and exploring opportunities to learn and collaborate.' };

// Existing photos and filename prefixes continue to work automatically.
const imageFiles = import.meta.glob('../assets/memories/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, query: '?url', import: 'default' });
function getPhotos(event) {
  return Object.entries(imageFiles)
    .filter(([path]) => path.split('/').pop().startsWith(`${event.id}-`))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, src], index) => ({ key: path, src, alt: `${event.title} – memory ${index + 1}`, college: event.college, role: event.role }));
}
const workshopPhotos = workshops.flatMap(getPhotos);
const facilitatorPhotos = workshops.filter(item => item.role === 'Facilitator').flatMap(getPhotos);
const meetupPhotos = getPhotos(meetup);
const pageLink = page => `#/experience/${page}`;

function ExternalLink({ href, children, primary = false }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={`journey-link${primary ? ' journey-primary' : ''}`}>{children}<FaExternalLinkAlt aria-hidden="true" /></a>;
}
function InternalLink({ page, children, primary = true }) {
  return <a className={`journey-link${primary ? ' journey-primary' : ''}`} href={pageLink(page)}>{children}<FaArrowRight aria-hidden="true" /></a>;
}
function Cover({ photo, icon: Icon, label }) {
  return <div className="wp-cover">{photo ? <img src={photo.src} alt={photo.alt} loading="lazy" /> : <div className="wp-empty-cover"><Icon aria-hidden="true" /><span>{label}</span></div>}</div>;
}
function Tags({ items }) { return <div className="journey-tags">{items.map(item => <span key={item}>{item}</span>)}</div>; }
function Impact() {
  return <div className="journey-stats wp-impact" aria-label="Collective WordPress Puttur community impact">
    <small>OUR COMMUNITY IMPACT</small>
    {[['190+', 'Students reached'], ['4', 'Workshops'], ['2', 'Colleges']].map(([count, label]) => <div key={label}><strong>{count}</strong><span>{label}</span></div>)}
    <small>Collective community achievements</small>
  </div>;
}

function PhotoStrip({ photos, reverse = false }) {
  return (
    <div className="wp-strip">
      <div
        className={`wp-track ${
          reverse ? "wp-track-reverse" : ""
        }`}
      >
        {photos.map((photo) => (
          <img
            key={photo.key}
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            draggable="false"
          />
        ))}
      </div>
    </div>
  );
}

function MemoryArchive() {
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const firstRow = workshopPhotos.filter((_, index) => index % 2 === 0);
  const secondRow = workshopPhotos.filter((_, index) => index % 2 === 1);
  return <div className={`wp-archive${paused || reduce ? ' wp-paused' : ''}`}>
    <div className="wp-archive-intro"><span className="section-label"><FaCamera aria-hidden="true" /> THE MEMORY ARCHIVE</span><h3>Moments Beyond the Classroom.</h3><p>Little moments, meaningful connections and unforgettable experiences with the WordPress community.</p></div>
    {workshopPhotos.length > 1 ? <>
      <PhotoStrip photos={firstRow} />
      <PhotoStrip photos={secondRow} reverse />
    </> : workshopPhotos.length === 1 ? <div className="wp-single-memory"><img src={workshopPhotos[0].src} alt={workshopPhotos[0].alt} loading="lazy" /></div> : <p className="wp-no-photos">Workshop photographs will appear here when added.</p>}
    <div className="wp-archive-actions"><InternalLink page="workshops">Explore All Memories</InternalLink>
      {workshopPhotos.length > 1 && !reduce && <button type="button" className="journey-link wp-pause" onClick={() => setPaused(value => !value)}>{paused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}{paused ? 'Resume animation' : 'Pause animation'}</button>}
    </div>
  </div>;
}

export default function Experience() {
  const reduce = useReducedMotion();
  const reveal = (index = 0) => ({ initial: reduce ? false : { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.1 }, transition: { duration: reduce ? 0 : 0.45, delay: reduce ? 0 : index * 0.08 } });
  return <section id="experience" className="section-shell journey-section">
    <div className="section-container">
      <motion.div className="section-heading" {...reveal()}><span className="section-label"><FaBriefcase aria-hidden="true" /> EXPERIENCE &amp; COMMUNITY</span><h2>Beyond the Classroom.</h2><p>Learning, connecting, contributing and growing through technology and community.</p></motion.div>
      <h3 className="journey-subtitle"><FaBriefcase aria-hidden="true" /> Professional Experience</h3>
      <div className="journey-grid">{internships.map(({ icon: Icon, ...item }, i) => <motion.article key={item.title} className="journey-card journey-intern" {...reveal(i)}><div className="journey-top"><span className="journey-icon"><Icon aria-hidden="true" /></span><span className="journey-tag">{item.label}</span></div><h3>{item.title}</h3><p className="journey-org">{item.organization}</p><p>{item.description}</p></motion.article>)}</div>
      <motion.div className="wp-heading" {...reveal()}><span className="section-label"><FaWordpress aria-hidden="true" /> MY WORDPRESS JOURNEY</span><h3>Learn. Connect. Contribute.</h3><p>From learning WordPress to sharing knowledge and being part of its community.</p></motion.div>
      <div className="journey-grid wp-feature-grid">
        <motion.article className="journey-card wp-feature-card" {...reveal()}>
          <Cover photo={facilitatorPhotos[0]} icon={FaChalkboardTeacher} label="Facilitator journey" />
          <div className="wp-feature-body"><span className="section-label"><FaChalkboardTeacher aria-hidden="true" /> LEADERSHIP &amp; MENTORING</span><h3>WordPress Campus Connect Facilitator</h3><p>From learner to facilitator, sharing practical WordPress knowledge and guiding students across colleges.</p><Tags items={['Leadership', 'Mentoring', 'Open Source']} /><Impact />
          <div className="journey-actions"><InternalLink page="facilitator">Explore Facilitator Journey</InternalLink><ExternalLink href={communityPage}>WordPress Puttur</ExternalLink></div></div>
        </motion.article>
        <motion.article className="journey-card wp-feature-card" {...reveal(1)}>
          <Cover photo={meetupPhotos[0]} icon={FaUsers} label="Bengaluru meetup" />
          <div className="wp-feature-body"><span className="section-label"><FaUsers aria-hidden="true" /> COMMUNITY &amp; NETWORKING</span><h3>{meetup.title}</h3><p className="journey-org"><FaMapMarkerAlt aria-hidden="true" /> Bengaluru, Karnataka</p><p>{meetup.description}</p><Tags items={['Networking', 'Community', 'Collaboration']} /><div className="journey-actions"><InternalLink page="bengaluru-meetup">Explore Meetup Experience</InternalLink><ExternalLink href={meetupUrl}>Meetup Community</ExternalLink></div></div>
        </motion.article>
      </div>
      <motion.div className="wp-heading wp-contribution-heading" {...reveal()}><span className="section-label">OPEN-SOURCE CONTRIBUTIONS</span><h3>Contributing to WordPress.</h3><p>Small contributions. Meaningful impact.</p></motion.div>
      <div className="journey-grid wp-badge-grid">
        <motion.article className="journey-card wp-badge-card" {...reveal()}><span className="wp-badge-icon wp-photo-badge"><FaCamera aria-hidden="true" /></span><h3>Photo Contributor</h3><p>WordPress Photo Directory</p></motion.article>
        <motion.article className="journey-card wp-badge-card" {...reveal(1)}><span className="wp-badge-icon wp-translation-badge"><FaLanguage aria-hidden="true" /></span><h3>Translation Contributor</h3><p>WordPress Polyglots</p></motion.article>
      </div>
      <motion.div {...reveal()}><MemoryArchive /></motion.div>
      <motion.article className="journey-card journey-news" {...reveal()}><span className="journey-icon"><FaNewspaper aria-hidden="true" /></span><div><span className="journey-meta">COMMUNITY STORY</span><h3>Growing the WordPress Puttur Community</h3><p>Read about our Campus Connect workshops and student facilitator team featured on WordCamp Central.</p><div className="journey-actions"><ExternalLink href={article} primary>Read official article</ExternalLink><ExternalLink href={profile}>My WordPress profile</ExternalLink><ExternalLink href={activity}><FaLinkedin aria-hidden="true" /> LinkedIn updates</ExternalLink></div></div></motion.article>
    </div>
  </section>;
}

function PhotoGallery({ photos }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef(null);
  const move = step => setIndex(current => (current + step + photos.length) % photos.length);
  if (!photos.length) return <p className="wp-no-photos">No photographs added to this collection yet.</p>;
  return <><div className="wp-gallery-grid">{photos.map((photo, i) => <button type="button" className="wp-gallery-tile" key={photo.key} onClick={() => { setIndex(i); dialog.current.showModal(); }} aria-label={`View ${photo.alt}`}><img src={photo.src} alt={photo.alt} loading="lazy" /><span className="wp-gallery-zoom"><FaImages aria-hidden="true" /></span></button>)}</div>
    <dialog ref={dialog} className="journey-dialog" aria-label="Memory photograph viewer" onKeyDown={event => { if (event.key === 'ArrowLeft') move(-1); if (event.key === 'ArrowRight') move(1); }}>
      <div className="journey-dialog-header"><span>{photos[index]?.alt}</span><button type="button" onClick={() => dialog.current.close()} aria-label="Close photograph"><FaTimes aria-hidden="true" /></button></div>
      {photos[index] && <img src={photos[index].src} alt={photos[index].alt} />}
      <div className="journey-dialog-footer"><button type="button" disabled={photos.length < 2} onClick={() => move(-1)} aria-label="Previous photograph"><FaChevronLeft aria-hidden="true" /></button><span aria-live="polite">{index + 1} / {photos.length}</span><button type="button" disabled={photos.length < 2} onClick={() => move(1)} aria-label="Next photograph"><FaChevronRight aria-hidden="true" /></button></div>
    </dialog></>;
}
function WorkshopArchivePage() {
  const [college, setCollege] = useState('All');
  const filtered = workshopPhotos.filter(photo => college === 'All' || photo.college === college);
  return <><div className="wp-detail-heading"><span className="section-label"><FaCamera aria-hidden="true" /> THE MEMORY ARCHIVE</span><h1>Workshop Memories.</h1><p>Different campuses. One community. All our workshop memories in one place.</p></div>
    <div className="journey-filters" role="group" aria-label="Filter photographs by college">{['All', 'St Philomena College', 'Sacred Heart College'].map(name => <button type="button" key={name} aria-pressed={college === name} onClick={() => setCollege(name)}>{name}</button>)}</div>
    <PhotoGallery key={college} photos={filtered} />
    <h2 className="wp-detail-subtitle">Workshops &amp; stories</h2>
    <div className="journey-grid">{workshops.map(item => <article className="journey-card journey-intern" key={item.id}><span className="journey-tag wp-fit">{item.role}</span><h3>{item.title}</h3><p className="journey-org">{item.organization}</p><p>{item.description}</p><div className="journey-actions"><ExternalLink href={item.url}>Official event website</ExternalLink>{item.recap && <ExternalLink href={item.recap}>Event recap</ExternalLink>}</div></article>)}</div></>;
}
function FacilitatorPage() {
  return <><div className="wp-detail-heading"><span className="section-label"><FaChalkboardTeacher aria-hidden="true" /> COMMUNITY LEADERSHIP</span><h1>From Learner to Facilitator.</h1><p>Sharing practical WordPress knowledge, mentoring students and helping them explore website creation across colleges.</p></div>
    <div className="wp-detail-cover"><Cover photo={facilitatorPhotos[0]} icon={FaChalkboardTeacher} label="Facilitator journey" /></div>
    <Impact />
    <h2 className="wp-detail-subtitle">Campuses &amp; workshops</h2><div className="journey-grid">{workshops.filter(item => item.role === 'Facilitator').map(item => <article className="journey-card journey-intern" key={item.id}><h3>{item.organization}</h3><p>{item.description}</p><div className="journey-actions"><ExternalLink href={item.url}>Official event website</ExternalLink></div></article>)}</div>
    <div className="journey-actions wp-detail-actions"><InternalLink page="workshops">View All Workshop Memories</InternalLink><ExternalLink href={communityPage}>WordPress Puttur</ExternalLink><ExternalLink href={activity}>LinkedIn updates</ExternalLink></div></>;
}
function MeetupPage() {
  return <><div className="wp-detail-heading"><span className="section-label"><FaUsers aria-hidden="true" /> COMMUNITY &amp; NETWORKING</span><h1>{meetup.title}.</h1><p><FaMapMarkerAlt aria-hidden="true" /> Bengaluru, Karnataka</p></div>
    <div className="wp-detail-cover"><Cover photo={meetupPhotos[0]} icon={FaUsers} label="Bengaluru meetup" /></div>
    <h2 className="wp-detail-subtitle">My meetup experience</h2><p className="wp-detail-copy">{meetup.description}</p><Tags items={['Community', 'Networking', 'Collaboration']} />
    <h2 className="wp-detail-subtitle">Meetup memories</h2><PhotoGallery photos={meetupPhotos} />
    <div className="journey-actions wp-detail-actions"><ExternalLink href={meetupUrl} primary>Explore Bengaluru Community</ExternalLink><ExternalLink href={activity}>LinkedIn updates</ExternalLink></div></>;
}

// Rendered by App.jsx when a visitor opens one of the three hash routes.
export function ExperienceDetails({ page }) {
  const reduce = useReducedMotion();
  return <main className="section-shell journey-section wp-detail-page" id="main-content"><div className="section-container">
    <nav className="wp-detail-nav" aria-label="Experience navigation"><a href="#experience" className="journey-link"><FaArrowLeft aria-hidden="true" /> Back to Experience</a><span className="wp-detail-brand">ashwini.</span></nav>
    <motion.div key={page} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.35 }}>
      {page === 'workshops' ? <WorkshopArchivePage /> : page === 'facilitator' ? <FacilitatorPage /> : <MeetupPage />}
    </motion.div>
    <div className="wp-detail-end"><a href="#experience" className="journey-link"><FaArrowLeft aria-hidden="true" /> Back to Portfolio</a></div>
  </div></main>;
}
