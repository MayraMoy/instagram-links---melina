import logoImg from '../assets/logo.webp'

export const PROFILE = {
  name: 'Melina Yanella Moyano',
  bio: 'Marketing Digital, Branding & Diseño Web',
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
      'bg-[#2B2A2E] text-white hover:bg-[#1E1E22] dark:border dark:border-[#454247] dark:bg-[#2F2E33] dark:text-[#F2EFF1] dark:hover:bg-[#3C3A40]',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/cmdigital_yanellamoyano',
    bgClass:
      'bg-[#A8516B] text-white hover:bg-[#91435A] dark:bg-[#A8516B] dark:text-white dark:hover:bg-[#91435A]',
  },
  {
    id: 'portfolio',
    label: 'Portafolio',
    url: 'https://melina-henna.vercel.app/',
    bgClass:
      'bg-gradient-to-tr from-[#2B2A2E] to-[#A8516B] text-white hover:opacity-95',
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
    id: 'services',
    title: 'Servicios y Precios',
    subtitle: 'Planes de Community Manager, edición y diseño',
    url: 'https://trello.com/b/XmTE70dp',
    icon: 'services',
    featured: false,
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
    subtitle: 'Perfil profesional · Yanella Moyano',
    url: 'https://www.linkedin.com/in/yanella-moyano-606692408/',
    icon: 'linkedin',
    featured: false,
  },
]
