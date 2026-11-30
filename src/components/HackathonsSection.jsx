import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { ArrowLeft, ExternalLink, Calendar, Tag, ArrowUpRight } from 'lucide-react'

const hackathons = [
  {
    id: 'hackrice-16',
    title: 'HackRice 16',
    organization: 'HackRice',
    period: 'September 2026',
    category: 'Hackathon',
    description: '1st Place, Work & Productivity Track at HackRice 16 for Callback.',
    longDescription:
      'HackRice 16 was a 36-hour hackathon at Rice University with more than 500 participants split across four tracks: Healthcare, Finance, Games & Gamification, and Work & Productivity. My teammates Luke Washam and [Tyler Belken](https://github.com/Tbelkk) and I built Callback, an AI interview coach that reads both what a candidate says and how their body responds while saying it — pulse, breathing, stress, gaze, and posture from a webcam, paired with STAR-method and Gemini-based scoring of the answer itself. We won 1st Place in the Work & Productivity track for combining those signals into a single coaching loop that gets more useful the more a user practices.',
    challenges: 'Coordinating three people across biometrics, backend, and interview logic in one 36-hour window meant integrating unfamiliar SDKs — SmartSpectra for pulse and MediaPipe for gaze — fast enough to have something demoable by Sunday morning, without losing the whole weekend chasing a flaky heart-rate signal.',
    learned: 'I learned how much a hackathon rewards picking one honest signal over ten flashy ones — showing real biometric data, even when incomplete, read as more credible to judges than a polished mock-up would have. It was also a good lesson in dividing a project cleanly across three people so each piece could be built and tested in parallel.',
    image: '/Images/hackrice16_welcome.webp',
    tags: ['Electron', 'Biometrics', 'Gemini AI', 'TimescaleDB'],
    link: 'https://devpost.com/software/callback-73cyk2',
    highlights: [
      'Won 1st Place in the Work & Productivity Track',
      'Built a real-time webcam biometric pipeline for stress, gaze, and posture',
      'Combined STAR-method scoring with Gemini-generated interview feedback',
    ],
  },
  {
    id: 'hackai-2026',
    title: 'HackAi 2026',
    organization: 'HackAi',
    period: 'March 2026',
    category: 'Hackathon',
    description: 'Sponsor Track Winner at HackAi 2026 for commut.r.',
    longDescription:
      'This was my first hackathon ever attended and, fortunately enough, my first win. My partner [Tyler Belken](https://github.com/Tbelkk) and I came up with the idea for commut.r as commuters ourselves. We won the NebulaLabs Sponsored track, which was one of the 4 main sponsors of the event, due to our unique use of their API during development. The student data provided from their API was the root of our formula that calculated predictions. It was a very good experience overall and I look forward to future hackathons.',
    challenges: 'Developing a reliable parking prediction algorithm in under 24 hours while learning the Nebula API on the fly was an intense challenge. We had to quickly iterate on our logic to ensure the predictions were both accurate and useful.',
    learned: 'I learned how to work under extreme time constraints and the power of leveraging community-driven APIs to solve local problems. It also taught me the importance of rapid prototyping and effective teamwork.',
    image: '/Images/hackai_logo_v2.webp',
    tags: ['Nebula API', 'Flask', 'React', 'Innovation'],
    link: 'https://hackai-2026.devpost.com/',
    highlights: [
      'Won the NebulaLabs Sponsored Track',
      'Developed an AI parking predictor in 24 hours',
      'Integrated real-time student data for predictions',
    ],
  },  {
    id: 'openai-build-week-2026',
    title: 'OpenAI Build Week',
    organization: 'OpenAI × Devpost',
    period: 'July 13–21, 2026',
    category: 'Hackathon',
    description: 'Submitted TokenGuard to the Developer Tools track of OpenAI Build Week, a global Codex and GPT-5.6 challenge.',
    longDescription:
      'OpenAI Build Week brought together developers, creators, founders, and students worldwide to experiment with GPT-5.6 and Codex, share their work, and compete for recognition and prizes. I submitted [TokenGuard](https://tokenguardopenai2026.onrender.com/), a local monitoring and guardrail system for AI coding sessions, to the Developer Tools track.\n\nThe challenge called for working projects built with Codex and GPT-5.6 across four tracks: Apps for Your Life, Work & Productivity, Developer Tools, and Education. TokenGuard focuses on developer safety by surfacing repeated-edit spirals, observed token use, and guardrail warnings while an AI coding session is running.',
    challenges: 'The submission needed to communicate a complete, testable developer-tool workflow—not only a polished dashboard. That meant documenting the local daemon, live monitoring experience, Codex plugin guardrails, and the system’s current limitation around interrupting commands already in progress.',
    learned: 'I learned how important it is to pair a novel AI developer-tool idea with a concrete, runnable experience and transparent product boundaries. The Build Week challenge also reinforced the value of showing exactly how Codex and GPT-5.6 accelerated the project workflow.',
    image: '/Images/openai_build_week_2026.webp',
    tags: ['Codex', 'GPT-5.6', 'Developer Tools', 'TokenGuard'],
    link: 'https://openai.devpost.com/',
    highlights: [
      'Submitted TokenGuard to the Developer Tools track',
      'Built with Codex and GPT-5.6',
      'Global online challenge run by OpenAI and Devpost',
    ],
  },
  {
    id: 'hackutd-2026',
    title: 'HackUTD 2026',
    organization: 'HackUTD',
    period: 'November 2026',
    category: 'Hackathon',
    description: 'Built RESTore (submitted as Facade), an NVIDIA Nemotron agent system that modernizes legacy software, at HackUTD 2026: ZeroDay.',
    longDescription:
      'HackUTD 2026: ZeroDay was a security-themed hackathon at UT Dallas. My teammates [Tyler Belken](https://github.com/Tbelkk), Lee Ballard III, Luke Washam, and I built RESTore (submitted under the name Facade), a team of NVIDIA Nemotron AI agents that modernizes legacy software without rewriting it. The agents explore an existing system, layer a modern API and interface on top of it, close security gaps, and validate every change against the original system’s behavior so nothing breaks — upscaling old software the way DLSS upscales old graphics. Spacetime kept the agents synchronized with each other and streamed their progress to a live dashboard.',
    challenges: 'Four of us had to get productive with NVIDIA’s Nemotron agent framework and Spacetime — both new to the team — fast enough to have agents reliably modernizing a real legacy codebase by demo time, without the agents’ own changes breaking the system they were supposed to be improving.',
    learned: 'I learned that the hard part of agentic code modernization isn’t getting an agent to write new code — it’s proving, automatically, that the new code still behaves like the old code. Validating every agent change against the original system ended up mattering as much as the modernization itself.',
    image: '/Images/hackutd_2026.webp',
    tags: ['Python', 'Spacetime', 'NVIDIA Nemotron', 'AI Agents'],
    link: 'https://devpost.com/software/facade-gdqvc2',
    highlights: [
      'Built RESTore, an NVIDIA Nemotron agent system that modernizes legacy software without rewriting it',
      'Layered a modern API and interface onto an existing codebase while validating every change against the original behavior',
      'Used Spacetime to synchronize multiple agents and stream live progress to a dashboard',
    ],
  },

]

const categoryColors = {
  Hackathon: { text: 'text-[#88C0D0]', bg: 'bg-[#88C0D0]/15', border: 'border-[#88C0D0]/30' },
}

function HackathonModal({ hackathon, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const cat = categoryColors[hackathon.category] ?? categoryColors['Hackathon']

  return (
    <motion.div
      key="hackathon-modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[400] overflow-y-auto"
      style={{ backgroundColor: '#2E3440' }}
    >
      <div
        className="fixed inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(136,192,208,0.25) 1px, transparent 0)`,
          backgroundSize: '36px 36px',
        }}
      />

      <div className="fixed top-0 left-0 right-0 z-[450] flex items-center justify-between px-6 py-4"
        style={{ backgroundColor: 'rgba(46,52,64,0.92)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(136,192,208,0.12)' }}
      >
        <motion.button
          onClick={onClose}
          whileHover={{ x: -3 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 text-[#88C0D0] hover:text-[#ECEFF4] transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-bold">Back to Portfolio</span>
        </motion.button>

        <span className={`px-3 py-1 rounded-full text-xs border ${cat.bg} ${cat.text} ${cat.border}`}>
          {hackathon.category}
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5, type: 'spring', damping: 28 }}
        className="relative z-0 max-w-4xl mx-auto px-6 pt-28 pb-24"
      >
        <div className="relative rounded-2xl overflow-hidden mb-10" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
          <ImageWithFallback
            src={hackathon.image}
            alt={hackathon.title}
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #2E3440 0%, transparent 60%)' }} />
        </div>

        <div className="flex flex-wrap items-center gap-4 mb-4">
          <div className="flex items-center gap-2 text-[#88C0D0]/70 text-sm">
            <Calendar className="w-4 h-4" />
            {hackathon.period}
          </div>
          <div className="w-1 h-1 rounded-full bg-[#ECEFF4]/20" />
          <span className="text-[#ECEFF4]/60 text-sm font-medium">{hackathon.organization}</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-[#ECEFF4] mb-4">{hackathon.title}</h1>
        <div className="w-16 h-0.5 mb-8" style={{ background: 'linear-gradient(to right, #A3BE8C, #88C0D0)' }} />

        {/* Structured Description */}
        <div className="space-y-8 mb-12">
          <div>
            <h3 className="text-[#88C0D0] text-sm uppercase tracking-widest font-bold mb-3">Event Overview</h3>
            <p className="text-[#ECEFF4]/75 leading-relaxed text-base md:text-lg whitespace-pre-line">
              {hackathon.longDescription.split(/(\[.*?\]\(.*?\))/g).map((part, i) => {
                const match = part.match(/\[(.*?)\]\((.*?)\)/)
                if (match) {
                  return (
                    <a
                      key={i}
                      href={match[2]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#88C0D0] hover:underline font-bold"
                    >
                      {match[1]}
                    </a>
                  )
                }
                return part
              })}
            </p>
          </div>

          {hackathon.challenges && (
            <div className="pl-6 border-l-2 border-[#D08770]/30">
              <h3 className="text-[#D08770] text-sm uppercase tracking-widest font-bold mb-3">Challenges</h3>
              <p className="text-[#ECEFF4]/75 leading-relaxed text-base italic">
                {hackathon.challenges}
              </p>
            </div>
          )}

          {hackathon.learned && (
            <div className="pl-6 border-l-2 border-[#A3BE8C]/30">
              <h3 className="text-[#A3BE8C] text-sm uppercase tracking-widest font-bold mb-3">What I Learned</h3>
              <p className="text-[#ECEFF4]/75 leading-relaxed text-base">
                {hackathon.learned}
              </p>
            </div>
          )}
        </div>

        <div className="mb-10 p-6 rounded-xl border" style={{ backgroundColor: 'rgba(59,66,82,0.7)', borderColor: 'rgba(136,192,208,0.15)' }}>
          <h3 className="text-[#88C0D0] text-sm uppercase tracking-widest font-bold mb-4">Key Highlights</h3>
          <ul className="space-y-3">
            {hackathon.highlights.map((h, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.07 }}
                className="flex items-start gap-3 text-[#ECEFF4]/80 font-medium"
              >
                <span className="mt-1.5 w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: '#A3BE8C' }} />
                {h}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <Tag className="w-4 h-4 text-[#88C0D0]/60" />
            <span className="text-[#ECEFF4]/40 text-sm uppercase tracking-wider font-bold">Tags</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {hackathon.tags.map((tag) => (
              <span key={tag} className="px-3 py-1.5 rounded-lg text-sm text-[#88C0D0] border font-medium"
                style={{ backgroundColor: 'rgba(136,192,208,0.1)', borderColor: 'rgba(136,192,208,0.2)' }}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {hackathon.link && (
          <motion.a
            href={hackathon.link}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-[#2E3440] font-bold transition-all duration-300"
            style={{ backgroundColor: '#A3BE8C', boxShadow: '0 4px 20px rgba(163,190,140,0.3)' }}
          >
            <ArrowUpRight className="w-4 h-4" />
            View on Devpost
          </motion.a>
        )}
      </motion.div>
    </motion.div>
  )
}

export function HackathonsSection() {
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const handleClose = () => setSelected(null)
    window.addEventListener('close-all-modals', handleClose)
    return () => window.removeEventListener('close-all-modals', handleClose)
  }, [])

  return (
    <section id="hackathons" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#ECEFF4] mb-6">Hackathons</h2>
          <div className="w-24 h-1 mx-auto" style={{ background: 'linear-gradient(to right, #A3BE8C, #88C0D0)' }} />
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
          {hackathons.map((hackathon, index) => {
            const cat = categoryColors[hackathon.category] ?? categoryColors['Hackathon']
            return (
              <div
                key={hackathon.id}
                onClick={() => setSelected(hackathon)}
                className="interactive-card group cursor-pointer rounded-2xl overflow-hidden border w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] max-w-sm"
                style={{
                  backgroundColor: 'rgba(59,66,82,0.7)',
                  borderColor: 'rgba(136,192,208,0.12)',
                }}
              >
                <div className="interactive-card__media relative overflow-hidden h-44">
                  <ImageWithFallback
                    src={hackathon.image}
                    alt={hackathon.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 transition-opacity duration-300"
                    style={{ background: 'linear-gradient(to top, rgba(59,66,82,0.9) 0%, rgba(46,52,64,0.2) 100%)' }} />

                  <div className="interactive-card__overlay absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full text-[#2E3440] text-sm font-bold"
                      style={{ backgroundColor: '#A3BE8C' }}>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      View Experience
                    </div>
                  </div>

                  <div className="absolute top-3 left-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs border ${cat.bg} ${cat.text} ${cat.border} font-bold`}>
                      {hackathon.category}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-3.5 h-3.5 text-[#88C0D0]/50" />
                    <span className="text-[#ECEFF4]/40 text-xs font-medium">{hackathon.period}</span>
                  </div>
                  <h3 className="text-[#ECEFF4] font-bold mb-1 group-hover:text-[#88C0D0] transition-colors duration-300">
                    {hackathon.title}
                  </h3>
                  <p className="text-[#ECEFF4]/50 text-xs mb-3 font-medium">{hackathon.organization}</p>
                  <p className="text-[#ECEFF4]/60 text-sm line-clamp-2 mb-4 font-medium">{hackathon.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {hackathon.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded text-xs font-medium"
                        style={{ backgroundColor: 'rgba(136,192,208,0.12)', color: 'rgba(136,192,208,0.8)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && <HackathonModal hackathon={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
