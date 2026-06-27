// In-memory fake replacing Firebase — no emulator or credentials needed

const JOBS = [
  {
    id: 'CsnMjh9rPU6d0aDjXW9d',
    title: 'Senior Marketing Manager',
    company: { name: 'uptodate', logoUrl: null, email: 'jobs@uptodate.de' },
    place: 'München',
    remote: true,
    language: 'englisch',
    description: 'You will own the full marketing strategy for our B2B SaaS product.',
    tags: ['marketing', 'senior', 'manager', 'organisation', 'produkt'],
    startDate: { seconds: 1648764000, nanoseconds: 0 },
    creationDate: { seconds: 1642719600, nanoseconds: 0 },
    detailsDescription: [
      {
        title: 'Deine Aufgaben',
        points: [
          'Entwicklung und Umsetzung der Marketing-Strategie',
          'Steuerung von Online- und Offline-Kampagnen',
          'Enge Zusammenarbeit mit dem Produktteam',
          'Analyse und Reporting der Marketing-KPIs',
        ],
      },
      {
        title: 'Dein Profil',
        points: [
          'Mehrjährige Erfahrung im B2B-Marketing',
          'Kenntnisse in SEO, SEA und Social Media',
          'Analytische Denkweise und Kommunikationsstärke',
          'Sehr gute Englischkenntnisse',
        ],
      },
      {
        title: 'Wir bieten',
        points: [
          'Remote-freundliche Arbeitskultur',
          'Kompetitives Gehalt',
          'Modernes Büro in München',
        ],
      },
    ],
  },
  {
    id: 'KHeqNQEDGZaUEPwxdcWc',
    title: 'Sales Manager',
    company: { name: 'GoodJobs', logoUrl: null, email: 'karriere@goodjobs.de' },
    place: 'Stuttgart',
    remote: false,
    language: 'englisch',
    description: 'Drive new business by managing a pipeline of SME accounts.',
    tags: ['vertrieb', 'sales', 'manager'],
    startDate: { seconds: 1648764000, nanoseconds: 0 },
    creationDate: { seconds: 1642633200, nanoseconds: 0 },
    detailsDescription: [
      {
        title: 'Deine Aufgaben',
        points: [
          'Akquise und Betreuung von Neukunden im KMU-Segment',
          'Verhandlungsführung und Vertragsabschluss',
          'Pipeline-Management im CRM',
        ],
      },
      {
        title: 'Dein Profil',
        points: [
          'Erfahrung im B2B-Vertrieb',
          'Verhandlungssicheres Deutsch und Englisch',
          'Eigeninitiative und Abschlussstärke',
        ],
      },
      {
        title: 'Wir bieten',
        points: [
          'Attraktives Fixgehalt plus Provision',
          'Firmenwagen',
          'Zentrales Büro in Stuttgart',
        ],
      },
    ],
  },
  {
    id: 'abc123ProductDesigner',
    title: 'Product Designer',
    company: { name: 'DesignHub', logoUrl: null, email: 'hello@designhub.io' },
    place: 'Berlin',
    remote: true,
    language: 'englisch',
    description: 'Shape the UX of our consumer app.',
    tags: ['design', 'ux', 'figma', 'produkt'],
    startDate: { seconds: 1651356000, nanoseconds: 0 },
    creationDate: { seconds: 1642806000, nanoseconds: 0 },
    detailsDescription: [
      {
        title: 'Deine Aufgaben',
        points: [
          'Gestaltung von Nutzeroberflächen in Figma',
          'Durchführung von User Research und Usability-Tests',
          'Enge Abstimmung mit Engineering und Product',
        ],
      },
      {
        title: 'Dein Profil',
        points: [
          'Nachweisbare Erfahrung im Product Design',
          'Sicherer Umgang mit Figma',
          'Empathie für Nutzer und Datenaffinität',
        ],
      },
      {
        title: 'Wir bieten',
        points: [
          'Vollständig remote möglich',
          'Modernes Tech-Stack',
          'Kleines, ambitioniertes Team',
        ],
      },
    ],
  },
  {
    id: 'def456SoftwareEngineer',
    title: 'Software Engineer (React)',
    company: { name: 'TechCo', logoUrl: null, email: 'jobs@techco.dev' },
    place: 'Hamburg',
    remote: true,
    language: 'englisch',
    description: 'Build and maintain customer-facing React applications.',
    tags: ['engineering', 'react', 'javascript', 'frontend'],
    startDate: { seconds: 1651356000, nanoseconds: 0 },
    creationDate: { seconds: 1642892400, nanoseconds: 0 },
    detailsDescription: [
      {
        title: 'Deine Aufgaben',
        points: [
          'Entwicklung von React-Komponenten und Features',
          'Code Reviews und Mentoring von Juniors',
          'Performance-Optimierung der Web-App',
        ],
      },
      {
        title: 'Dein Profil',
        points: [
          'Mehrjährige Erfahrung mit React',
          'Solide JavaScript / TypeScript Kenntnisse',
          'Teamplayer mit hohem Qualitätsanspruch',
        ],
      },
      {
        title: 'Wir bieten',
        points: [
          'Remote-first Kultur',
          'Weiterbildungsbudget',
          'Flexible Arbeitszeiten',
        ],
      },
    ],
  },
]

// In-memory auth state
let currentUser = null
const authListeners = []

const FAKE_USERS = {}
const userFavorites = {}

const notifyAuthListeners = () => {
  authListeners.forEach(({ setUser, setLoading }) => {
    setUser(currentUser)
    setLoading(false)
  })
}

export const getAllJobs = async () => JOBS

export const getMatchingJobs = async (searchInput) =>
  JOBS.filter((job) => job.tags.includes(searchInput))

export const getUserFavorites = async () => {
  if (!currentUser) return []
  const ids = userFavorites[currentUser.uid] || []
  return JOBS.filter((job) => ids.includes(job.id))
}

export const removeUserFavoriteFromDb = async (favoriteId) => {
  if (!currentUser) return
  const ids = userFavorites[currentUser.uid] || []
  userFavorites[currentUser.uid] = ids.filter((id) => id !== favoriteId)
}

export const addUserFavoriteToDb = async (favoriteId) => {
  if (!currentUser) return
  const ids = userFavorites[currentUser.uid] || []
  if (!ids.includes(favoriteId)) {
    userFavorites[currentUser.uid] = [...ids, favoriteId]
  }
}

export const getCompanyLogos = async (jobLogos) =>
  jobLogos.reduce((acc, { id }) => {
    acc[id] = null // no real logos; components should handle null gracefully
    return acc
  }, {})

export const registerNewUser = async (email, password) => {
  if (FAKE_USERS[email]) {
    return Promise.reject({ code: 'auth/email-already-in-use' })
  }
  const uid = `uid-${Date.now()}`
  FAKE_USERS[email] = { uid, email, password }
  currentUser = { uid, email }
  notifyAuthListeners()
  return { user: currentUser }
}

export const loginUserWithEmail = async (email, password) => {
  const stored = FAKE_USERS[email]
  if (!stored || stored.password !== password) {
    return Promise.reject({ code: 'auth/wrong-password' })
  }
  currentUser = { uid: stored.uid, email }
  notifyAuthListeners()
  return { user: currentUser }
}

export const loginUserWithGithub = async () => {
  // Fake GitHub login — auto-signs in as a demo user
  currentUser = { uid: 'github-demo-user', email: 'github@demo.local' }
  notifyAuthListeners()
}

export const sendResetEmail = async (email) => {
  // no-op in fake mode
}

export const signOutUser = async () => {
  currentUser = null
  notifyAuthListeners()
}

export const addUserChangeListener = (setUser, setLoading) => {
  authListeners.push({ setUser, setLoading })
  // Resolve immediately as "no user logged in"
  setTimeout(() => {
    setUser(currentUser)
    setLoading(false)
  }, 0)
}
