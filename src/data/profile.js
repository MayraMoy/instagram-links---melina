import logoImg from '../assets/logo.webp'

export const PROFILE = {
  name: 'Melina Yanella Moyano',
  bio: 'Marketing Digital, Branding & Diseño Web · Creando experiencias digitales a través de la innovación.',
  avatarUrl: logoImg,
  initials: 'YM',
  location: 'Argentina',
}

export const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/yanella-moyano-606692408/',
    bgClass:
      'bg-[#4a3f45] text-white hover:bg-[#3a3136] dark:border dark:border-[#d88aa0]/30 dark:bg-[#3A3035] dark:text-[#f8d7dc] dark:hover:bg-[#4a3f45]',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/cmdigital_yanellamoyano',
    bgClass:
      'bg-gradient-to-tr from-[#d88aa0] to-[#f1b8c4] text-white hover:opacity-95 dark:from-[#b06278] dark:to-[#d88aa0] dark:text-white',
  },
  {
    id: 'portfolio',
    label: 'Portafolio',
    url: 'https://melina-henna.vercel.app/',
    bgClass:
      'bg-gradient-to-tr from-[#4a3f45] via-[#8f6272] to-[#d88aa0] text-white hover:opacity-95 dark:from-[#6b4856] dark:to-[#d88aa0]',
  },
]

export const MAIN_LINKS = [
  {
    id: 'portfolio',
    title: 'Portafolio',
    subtitle: 'Proyectos de branding y diseño web · melina-henna.vercel.app',
    url: 'https://melina-henna.vercel.app/',
    icon: 'portfolio',
    featured: true,
  },
  {
    id: 'instagram',
    title: 'Instagram',
    subtitle: '@cmdigital_yanellamoyano · Contenido y servicios',
    url: 'https://www.instagram.com/cmdigital_yanellamoyano',
    icon: 'instagram',
    featured: false,
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    subtitle: 'Perfil profesional · /in/melina-yanella-moyano',
      url: 'https://www.linkedin.com/in/yanella-moyano-606692408/',
    icon: 'linkedin',
    featured: false,
  },
]
