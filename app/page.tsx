'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowRight, Zap, Microscope, Sparkles, Atom, Mail, Phone, MapPin } from 'lucide-react'
import { ParticleSystem } from '@/components/particle-system'

export default function SynchrotronPage() {
  const [scrollY, setScrollY] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const sectionsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up')
          }
        })
      },
      { threshold: 0.1 }
    )

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100" />
        <div 
          className="absolute top-20 -left-20 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"
          style={{ animationDelay: '0s' }}
        />
        <div 
          className="absolute top-40 right-20 w-96 h-96 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"
          style={{ animationDelay: '2s' }}
        />
        <div 
          className="absolute -bottom-20 left-1/3 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"
          style={{ animationDelay: '4s' }}
        />
      </div>

      {/* Particle System - летающие электроны на заднем фоне */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <ParticleSystem />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center">
                <Atom className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">Синхротрон</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">О проекте</a>
              <a href="#principle" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">Принцип работы</a>
              <a href="#applications" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">Применение</a>
              <a href="#gallery" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">Галерея</a>
              <a href="#contact" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">Контакты</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20 px-6 relative">
        {/* Орбитальные элементы на заднем фоне */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 opacity-20 pointer-events-none -z-10">
          <div className="absolute inset-0 border-2 border-blue-300 rounded-full animate-pulse" />
          <div className="absolute inset-8 border border-cyan-300 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-blue-500 rounded-full animate-orbit" />
          <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-cyan-400 rounded-full animate-orbit" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-blue-400 rounded-full animate-orbit" style={{ animationDelay: '2s' }} />
        </div>

        <div className="container mx-auto">
          <div className="max-w-5xl mx-auto text-center relative">
            <div 
              className="glass-strong rounded-3xl p-12 md:p-16 relative overflow-hidden"
              style={{
                transform: `translateY(${scrollY * 0.1}px)`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 pointer-events-none" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-8">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-foreground">Передовые научные исследования</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance">
                  Открывая новые горизонты науки
                </h1>
                <p className="text-xl md:text-2xl text-foreground/70 mb-10 leading-relaxed max-w-3xl mx-auto">
                  Современный синхротронный источник света для фундаментальных исследований в области физики, химии, биологии и материаловедения
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 transition-all hover:scale-105">
                    Узнать больше
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full px-8 glass-card text-foreground transition-all hover:scale-105 bg-transparent">
                    Связаться с нами
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section 
        id="about" 
        className="py-24 px-6"
        ref={(el) => el && (sectionsRef.current[0] = el)}
      >
        <div className="container mx-auto max-w-6xl">
          <div className="glass-strong rounded-3xl p-10 md:p-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center">
                <Atom className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">О синхротроне</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-lg text-foreground/80 leading-relaxed mb-6">
                  Синхротрон — это ускоритель заряженных частиц, создающий мощное синхротронное излучение. 
                  Это излучение в миллионы раз ярче солнечного света и позволяет исследовать структуру материи на атомном уровне.
                </p>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  Наш центр оснащен современным оборудованием последнего поколения, 
                  обеспечивающим уникальные возможности для научных исследований мирового уровня.
                </p>
              </div>
              <div className="glass-card rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">Ключевые параметры</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-foreground/70">Энергия электронов</span>
                    <span className="font-semibold text-foreground">3 ГэВ</span>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex items-center justify-between">
                    <span className="text-foreground/70">Периметр кольца</span>
                    <span className="font-semibold text-foreground">480 метров</span>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex items-center justify-between">
                    <span className="text-foreground/70">Экспериментальные станции</span>
                    <span className="font-semibold text-foreground">24</span>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex items-center justify-between">
                    <span className="text-foreground/70">Яркость излучения</span>
                    <span className="font-semibold text-foreground">10²¹ фотонов/с</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principle Section */}
      <section 
        id="principle" 
        className="py-24 px-6"
        ref={(el) => el && (sectionsRef.current[1] = el)}
      >
        <div className="container mx-auto max-w-6xl">
          <div className="glass-strong rounded-3xl p-10 md:p-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-400 rounded-2xl flex items-center justify-center">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">Принцип работы</h2>
            </div>
            <div className="space-y-8">
              <p className="text-lg text-foreground/80 leading-relaxed">
                Синхротрон работает по принципу ускорения электронов до скоростей, близких к скорости света. 
                Когда эти частицы движутся по криволинейной траектории в магнитном поле, 
                они излучают энергию в виде электромагнитного излучения.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="glass-card p-6 border-0 transition-all hover:shadow-lg relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center mb-4">
                      <span className="text-2xl font-bold text-white">1</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Инжекция</h3>
                    <p className="text-foreground/70 leading-relaxed">
                      Электроны создаются в электронной пушке и предварительно ускоряются в линейном ускорителе
                    </p>
                  </div>
                </Card>
                <Card className="glass-card p-6 border-0 transition-all hover:shadow-lg relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-400 rounded-2xl flex items-center justify-center mb-4">
                      <span className="text-2xl font-bold text-white">2</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Ускорение</h3>
                    <p className="text-foreground/70 leading-relaxed">
                      В синхротронном кольце частицы ускоряются до релятивистских скоростей с помощью радиочастотных полей
                    </p>
                  </div>
                </Card>
                <Card className="glass-card p-6 border-0 transition-all hover:shadow-lg relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center mb-4">
                      <span className="text-2xl font-bold text-white">3</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Излучение</h3>
                    <p className="text-foreground/70 leading-relaxed">
                      При отклонении магнитами электроны излучают мощный пучок света на экспериментальные станции
                    </p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section 
        id="applications" 
        className="py-24 px-6"
        ref={(el) => el && (sectionsRef.current[2] = el)}
      >
        <div className="container mx-auto max-w-6xl">
          <div className="glass-strong rounded-3xl p-10 md:p-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center">
                <Microscope className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">Применение</h2>
            </div>
            <p className="text-lg text-foreground/80 leading-relaxed mb-10">
              Синхротронное излучение применяется в широком спектре научных дисциплин, 
              от фундаментальной физики до разработки новых лекарств и материалов.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="glass-card p-8 rounded-2xl transition-all hover:shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="flex items-start gap-4 relative">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
                    <Microscope className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Структурная биология</h3>
                    <p className="text-foreground/70 leading-relaxed">
                      Определение трехмерной структуры белков, вирусов и других биомолекул для разработки лекарств
                    </p>
                  </div>
                </div>
              </div>
              <div className="glass-card p-8 rounded-2xl transition-all hover:shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="flex items-start gap-4 relative">
                  <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center shrink-0">
                    <Atom className="w-6 h-6 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Материаловедение</h3>
                    <p className="text-foreground/70 leading-relaxed">
                      Исследование кристаллической структуры и свойств новых материалов, включая наноматериалы
                    </p>
                  </div>
                </div>
              </div>
              <div className="glass-card p-8 rounded-2xl transition-all hover:shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="flex items-start gap-4 relative">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
                    <Sparkles className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Физика конденсированного состояния</h3>
                    <p className="text-foreground/70 leading-relaxed">
                      Изучение электронной структуры и магнитных свойств твердых тел и сверхпроводников
                    </p>
                  </div>
                </div>
              </div>
              <div className="glass-card p-8 rounded-2xl transition-all hover:shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="flex items-start gap-4 relative">
                  <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center shrink-0">
                    <Zap className="w-6 h-6 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Катализ и энергетика</h3>
                    <p className="text-foreground/70 leading-relaxed">
                      Исследование катализаторов для химической промышленности и разработка новых энергетических технологий
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section 
        id="gallery" 
        className="py-24 px-6"
        ref={(el) => el && (sectionsRef.current[3] = el)}
      >
        <div className="container mx-auto max-w-6xl">
          <div className="glass-strong rounded-3xl p-10 md:p-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-10 text-center">Галерея</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div 
                  key={i}
                  className="glass-card rounded-2xl overflow-hidden aspect-square group cursor-pointer transition-all hover:shadow-lg relative"
                >
                  <div className="w-full h-full bg-gradient-to-br from-blue-200 via-cyan-200 to-blue-300 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 pointer-events-none" />
                    
                    <Sparkles className="w-12 h-12 text-white/60 group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-blue-600/20 backdrop-blur-sm">
                      <span className="text-white font-semibold text-sm">Экспериментальная станция {i}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section 
        id="contact" 
        className="py-24 px-6"
        ref={(el) => el && (sectionsRef.current[4] = el)}
      >
        <div className="container mx-auto max-w-6xl">
          <div className="glass-strong rounded-3xl p-10 md:p-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-10 text-center">Контакты</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="glass-card p-8 rounded-2xl text-center transition-all hover:shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Email</h3>
                  <p className="text-foreground/70">Aldike0902@gmail.com</p>
                </div>
              </div>
              <div className="glass-card p-8 rounded-2xl text-center transition-all hover:shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Телефон</h3>
                  <p className="text-foreground/70">+7 775 240 1111</p>
                </div>
              </div>
              <div className="glass-card p-8 rounded-2xl text-center transition-all hover:shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Адрес</h3>
                  <p className="text-foreground/70">А. Байтурсынова 49А</p>
                </div>
              </div>
            </div>
            <div className="mt-10 text-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-10 transition-all hover:scale-105">
                Отправить заявку на сотрудничество
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="glass-card rounded-2xl p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center">
                  <Atom className="w-6 h-6 text-white" />
                </div>
                <span className="text-lg font-bold text-foreground">Синхротрон</span>
              </div>
              <p className="text-foreground/70 text-center">
                © 2024 Синхротрон. Все права защищены.
              </p>
              <div className="flex items-center gap-6">
                <a href="#" className="text-foreground/70 hover:text-foreground transition-colors">Политика конфиденциальности</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
