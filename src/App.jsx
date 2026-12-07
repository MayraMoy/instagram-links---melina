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
      <div className="relative min-h-screen overflow-hidden bg-[#FAF6F4] text-[#4a3f45] transition-colors duration-300 dark:bg-[#262023] dark:text-[#efe7e1]">
        {/* Decoración sutil de fondo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-32 flex justify-center overflow-hidden blur-3xl"
        >
          <div className="h-72 w-[36rem] rounded-full bg-gradient-to-b from-[#f8d7dc]/75 via-[#f1b8c4]/40 to-transparent dark:from-[#d88aa0]/20 dark:via-[#4a3f45]/25 dark:to-transparent" />
        </div>

        <main className="relative mx-auto flex min-h-screen w-full max-w-md flex-col justify-between px-5 py-8 sm:py-12">
          <div>
            {/* Barra superior: compartir y tema */}
            <div className="mb-6 flex items-center justify-between">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f1b8c4]/70 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-[#4a3f45] shadow-xs backdrop-blur-sm transition hover:border-[#d88aa0] hover:bg-white active:scale-95 dark:border-[#d88aa0]/30 dark:bg-[#4a3f45]/60 dark:text-[#f8d7dc] dark:hover:bg-[#4a3f45]"
                aria-label="Compartir página de enlaces"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#d88aa0] dark:text-[#f1b8c4]" />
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
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f1b8c4]/70 bg-white/90 text-[#4a3f45] shadow-xs backdrop-blur-sm transition hover:border-[#d88aa0] hover:bg-white active:scale-95 dark:border-[#d88aa0]/30 dark:bg-[#4a3f45]/60 dark:text-[#f8d7dc] dark:hover:bg-[#4a3f45]"
                aria-label={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>

            {/* Cabecera de perfil */}
            <header className="flex flex-col items-center text-center">
              <div className="relative mb-4 rounded-full bg-gradient-to-tr from-[#4a3f45] via-[#d88aa0] to-[#f1b8c4] p-1 shadow-md shadow-[#d88aa0]/25">
                {PROFILE.avatarUrl ? (
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    className="h-24 w-24 rounded-full border-2 border-white bg-[#efe7e1] object-contain p-2.5 dark:border-[#262023] dark:bg-[#f8d7dc]"
                  />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-white bg-[#4a3f45] text-2xl font-bold tracking-tight text-[#f8d7dc] dark:border-[#262023] dark:bg-[#4a3f45]">
                    {PROFILE.initials}
                  </div>
                )}
              </div>

              <h1 className="text-xl font-bold tracking-tight text-[#4a3f45] dark:text-[#efe7e1]">
                {PROFILE.name}
              </h1>
              <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[#4a3f45]/80 dark:text-[#f8d7dc]/85">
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
                      ? 'bg-gradient-to-r from-[#4a3f45] via-[#8f6272] to-[#d88aa0] text-white shadow-md shadow-[#4a3f45]/20 hover:from-[#3d3439] hover:to-[#cc7b92] hover:shadow-lg hover:shadow-[#d88aa0]/30 dark:border dark:border-[#f1b8c4]/25 dark:from-[#6b4856] dark:via-[#966173] dark:to-[#c97c93] dark:shadow-black/30 dark:hover:from-[#785160] dark:hover:to-[#d88aa0]'
                      : 'border border-[#f1b8c4]/70 bg-white/95 text-[#4a3f45] shadow-xs backdrop-blur-sm hover:border-[#d88aa0] hover:bg-white hover:shadow-md dark:border-[#d88aa0]/25 dark:bg-[#4a3f45]/55 dark:text-[#efe7e1] dark:hover:border-[#f1b8c4]/55 dark:hover:bg-[#4a3f45]/80'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                        link.featured
                          ? 'bg-white/15 text-white'
                          : 'bg-[#f8d7dc]/65 text-[#4a3f45] group-hover:bg-[#f1b8c4]/60 dark:bg-[#262023]/80 dark:text-[#f1b8c4] dark:group-hover:bg-[#d88aa0]/30'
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
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#f8d7dc]/40 bg-[#f8d7dc]/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                            <Sparkles className="h-2.5 w-2.5" />
                            {link.badge}
                          </span>
                        )}
                      </div>
                      <p
                        className={`truncate text-xs ${
                          link.featured
                            ? 'text-[#f8d7dc]'
                            : 'text-[#4a3f45]/70 dark:text-[#f8d7dc]/75'
                        }`}
                      >
                        {link.subtitle}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      link.featured
                        ? 'text-[#f8d7dc] group-hover:text-white'
                        : 'text-[#d88aa0] group-hover:text-[#4a3f45] dark:text-[#f1b8c4]/80 dark:group-hover:text-[#f8d7dc]'
                    }`}
                  />
                </a>
              ))}
            </section>
          </div>

          {/* Pie de página */}
          <footer className="mt-10 flex flex-col items-center gap-1.5 text-center text-xs text-[#4a3f45]/75 dark:text-[#f8d7dc]/75">
            {PROFILE.location && (
              <p className="inline-flex items-center gap-1 font-medium">
                <MapPin className="h-3.5 w-3.5 text-[#d88aa0] dark:text-[#f1b8c4]" />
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
