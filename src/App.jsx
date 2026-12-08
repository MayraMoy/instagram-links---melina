import { useState } from 'react'
import { ArrowUpRight, Check, MapPin, Moon, Share2, Sparkles, Sun } from 'lucide-react'
import { BrandIcon } from './components/Icons'
import { MAIN_LINKS, PROFILE, SOCIAL_LINKS } from './data/profile'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    const shareUrl = window.location.href

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${PROFILE.name} | Enlaces`,
          text: PROFILE.bio,
          url: shareUrl,
        })
        return
      } catch {
        // El usuario canceló o no está disponible; pasamos a copiar al portapapeles
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback silencioso si el navegador bloquea el portapapeles
    }
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="relative min-h-screen overflow-hidden bg-[#F2EFF1] text-[#2B2A2E] transition-colors duration-300 dark:bg-[#1E1E22] dark:text-[#F2EFF1]">
        {/* Decoración sutil de fondo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-32 flex justify-center overflow-hidden blur-3xl"
        >
          <div className="h-72 w-[36rem] rounded-full bg-gradient-to-b from-[#DFDADF]/80 via-[#E8E4E7]/40 to-transparent dark:from-[#A8516B]/20 dark:via-[#2F2E33]/40 dark:to-transparent" />
        </div>

        <main className="relative mx-auto flex min-h-screen w-full max-w-md flex-col justify-between px-5 py-8 sm:py-12">
          <div>
            {/* Barra superior: compartir y tema */}
            <div className="mb-6 flex items-center justify-between">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D8D3D6] bg-white/95 px-3.5 py-1.5 text-xs font-medium text-[#2B2A2E] shadow-xs backdrop-blur-sm transition hover:border-[#A8516B] hover:bg-white active:scale-95 dark:border-[#454247] dark:bg-[#2F2E33]/90 dark:text-[#F2EFF1] dark:hover:border-[#A8516B] dark:hover:bg-[#3C3A40]"
                aria-label="Compartir página de enlaces"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#A8516B]" />
                    <span>¡Enlace copiado!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" />
                    <span>Compartir</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D3D6] bg-white/95 text-[#2B2A2E] shadow-xs backdrop-blur-sm transition hover:border-[#A8516B] hover:bg-white active:scale-95 dark:border-[#454247] dark:bg-[#2F2E33]/90 dark:text-[#F2EFF1] dark:hover:border-[#A8516B] dark:hover:bg-[#3C3A40]"
                aria-label={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>

            {/* Cabecera de perfil */}
            <header className="flex flex-col items-center text-center">
              <div className="relative mb-4 rounded-full bg-[#A8516B] p-1 shadow-md shadow-[#A8516B]/20">
                {PROFILE.avatarUrl ? (
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    className="h-24 w-24 rounded-full border-2 border-white bg-white object-contain p-2.5 dark:border-[#1E1E22] dark:bg-[#F2EFF1]"
                  />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-white bg-[#2B2A2E] text-2xl font-bold tracking-tight text-[#F2EFF1] dark:border-[#1E1E22] dark:bg-[#2F2E33]">
                    {PROFILE.initials}
                  </div>
                )}
              </div>

              <h1 className="text-xl font-bold tracking-tight text-[#2B2A2E] dark:text-[#F2EFF1]">
                {PROFILE.name}
              </h1>
              <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[#5E575B] dark:text-[#B8B3B6]">
                {PROFILE.bio}
              </p>
            </header>

            {/* Íconos sociales rápidos (estilo referencia) */}
            <nav
              aria-label="Accesos rápidos"
              className="mt-6 flex items-center justify-center gap-3"
            >
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 ${social.bgClass}`}
                >
                  <BrandIcon id={social.id} className="h-5 w-5" />
                </a>
              ))}
            </nav>

            {/* Lista principal de enlaces */}
            <section aria-label="Enlaces principales" className="mt-8 space-y-3.5">
              {MAIN_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between rounded-2xl px-4 py-3.5 transition duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${
                    link.featured
                      ? 'bg-[#A8516B] text-white shadow-md shadow-[#A8516B]/25 hover:bg-[#91435A] hover:shadow-lg hover:shadow-[#A8516B]/30 dark:border dark:border-[#A8516B] dark:bg-[#A8516B] dark:shadow-black/35 dark:hover:bg-[#91435A]'
                      : 'border border-[#DCD7DA] bg-white/95 text-[#2B2A2E] shadow-xs backdrop-blur-sm hover:border-[#A8516B] hover:bg-white hover:shadow-md dark:border-[#454247] dark:bg-[#2F2E33]/90 dark:text-[#F2EFF1] dark:hover:border-[#A8516B] dark:hover:bg-[#3C3A40]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                        link.featured
                          ? 'bg-white/15 text-white'
                          : 'bg-[#F2EFF1] text-[#A8516B] group-hover:bg-[#A8516B] group-hover:text-white dark:bg-[#1E1E22] dark:text-[#A8516B] dark:group-hover:bg-[#A8516B] dark:group-hover:text-white'
                      }`}
                    >
                      <BrandIcon id={link.icon} className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 text-left">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-bold tracking-tight">
                          {link.title}
                        </span>
                        {link.badge && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#F2EFF1]/40 bg-[#F2EFF1]/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                            <Sparkles className="h-2.5 w-2.5" />
                            {link.badge}
                          </span>
                        )}
                      </div>
                      <p
                        className={`truncate text-xs ${
                          link.featured
                            ? 'text-[#F2EFF1]'
                            : 'text-[#5E575B] dark:text-[#B8B3B6]'
                        }`}
                      >
                        {link.subtitle}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      link.featured
                        ? 'text-[#F2EFF1] group-hover:text-white'
                        : 'text-[#8C8489] group-hover:text-[#A8516B] dark:text-[#B8B3B6] dark:group-hover:text-[#A8516B]'
                    }`}
                  />
                </a>
              ))}
            </section>
          </div>

          {/* Pie de página */}
          <footer className="mt-10 flex flex-col items-center gap-1.5 text-center text-xs text-[#5E575B] dark:text-[#B8B3B6]">
            {PROFILE.location && (
              <p className="inline-flex items-center gap-1 font-medium">
                <MapPin className="h-3.5 w-3.5 text-[#A8516B]" />
                <span>{PROFILE.location}</span>
              </p>
            )}
            <p>Creado por mayra_moyano.dev</p>
          </footer>
        </main>
      </div>
    </div>
  )
}

export default App
