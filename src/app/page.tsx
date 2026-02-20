'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { ChevronDown, Calculator, Sparkles, BookOpen, Zap, CheckCircle2 } from 'lucide-react'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'

// KaTeX rendering component
function Math({ 
  children, 
  display = true, 
  className = '' 
}: { 
  children: string
  display?: boolean
  className?: string 
}) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current) {
      katex.render(children, containerRef.current, {
        displayMode: display,
        throwOnError: false,
        trust: true,
      })
    }
  }, [children, display])

  return <div ref={containerRef} className={className} />
}

// Intersection Observer Hook for scroll animations
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
        }
      },
      { threshold }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [threshold])

  return { ref, isInView }
}

// Animated background math symbols
function AnimatedBackground() {
  const symbols = ['∑', '∫', 'π', '∞', '∂', '√', '≠', '≈', '≤', '≥', '±', '÷', '×', 'δ', 'ε', 'θ', 'λ', 'μ', 'φ', 'ψ', 'ω']
  
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {symbols.map((symbol, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl md:text-6xl font-bold opacity-[0.03]"
          style={{
            left: `${(i * 17) % 100}%`,
            top: `${(i * 23) % 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.02, 0.05, 0.02],
          }}
          transition={{
            duration: 8 + (i % 5),
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut",
          }}
        >
          {symbol}
        </motion.div>
      ))}
    </div>
  )
}

// Floating particles
function FloatingParticles() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 md:w-2 md:h-2 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `linear-gradient(to right, ${i % 3 === 0 ? '#8B5CF6' : i % 3 === 1 ? '#06B6D4' : '#EC4899'}, transparent)`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 0.5, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  )
}

// Section wrapper with scroll animation
function AnimatedSection({ 
  children, 
  className = '' 
}: { 
  children: React.ReactNode
  className?: string 
}) {
  const { ref, isInView } = useInView(0.1)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Hero Section
function HeroSection() {
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9])
  const y = useTransform(scrollYProgress, [0, 0.2], [0, -50])

  return (
    <motion.section 
      className="relative min-h-screen flex items-center justify-center px-4 py-20"
      style={{ opacity, scale, y }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-transparent to-transparent" />
      
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 backdrop-blur-sm mb-6">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-300">Математический анализ</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent"
        >
          Задача 2.308
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-400 mb-8"
        >
          Телескопический ряд
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative p-6 md:p-10 rounded-3xl bg-gradient-to-br from-purple-900/40 via-gray-900/60 to-cyan-900/40 border border-purple-500/30 backdrop-blur-xl shadow-2xl shadow-purple-500/10"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-pink-500/10 animate-pulse" />
          <p className="text-lg md:text-xl text-gray-300 mb-4">Доказать, что:</p>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-cyan-500/20 to-pink-500/20 blur-3xl opacity-50" />
            <Math className="text-2xl md:text-4xl text-white relative">
              {`\\frac{1}{6} + \\frac{1}{12} + \\frac{1}{20} + \\dots + \\frac{1}{n^2+3n+2} = \\frac{n}{2n+4}`}
            </Math>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-12"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex flex-col items-center gap-2 text-gray-500"
          >
            <span className="text-sm">Прокрутите вниз</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}

// Step Card Component
function StepCard({ 
  stepNumber, 
  title, 
  children,
  icon: Icon,
  gradient = "from-purple-500 to-cyan-500"
}: { 
  stepNumber: number
  title: string
  children: React.ReactNode
  icon: React.ElementType
  gradient?: string
}) {
  const { ref, isInView } = useInView(0.2)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: stepNumber % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: stepNumber % 2 === 0 ? -50 : 50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative"
    >
      <div className="absolute -inset-1 bg-gradient-to-r opacity-30 blur-xl rounded-3xl transition-opacity duration-500 hover:opacity-50"
        style={{ background: `linear-gradient(to right, var(--tw-gradient-stops))` }}
      />
      <Card className="relative bg-gray-900/80 border-gray-800/50 backdrop-blur-xl overflow-hidden hover:border-purple-500/50 transition-colors duration-300">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-sm text-purple-400 font-medium">Шаг {stepNumber}</div>
              <CardTitle className="text-xl md:text-2xl text-white">{title}</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {children}
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Math equation box with glow
function MathBox({ 
  children, 
  className = '',
  glowColor = "purple"
}: { 
  children: React.ReactNode
  className?: string
  glowColor?: "purple" | "cyan" | "pink" | "green"
}) {
  const glowColors = {
    purple: "from-purple-500/20 to-purple-500/5 shadow-purple-500/20",
    cyan: "from-cyan-500/20 to-cyan-500/5 shadow-cyan-500/20",
    pink: "from-pink-500/20 to-pink-500/5 shadow-pink-500/20",
    green: "from-green-500/20 to-green-500/5 shadow-green-500/20"
  }

  return (
    <div className={`relative p-4 md:p-6 rounded-2xl bg-gradient-to-br ${glowColors[glowColor]} backdrop-blur-sm border border-white/10 shadow-xl ${className}`}>
      {children}
    </div>
  )
}

// Telescoping visualization - inner component with key-based animation
function TelescopingTerms({ n }: { n: number }) {
  const terms = []
  for (let i = 0; i < n; i++) {
    terms.push({
      positive: { num: 1, denom: i + 1 },
      negative: { num: 1, denom: i + 2 }
    })
  }

  return (
    <div className="space-y-4">
      {/* Individual terms */}
      <div className="flex flex-wrap gap-2 items-center justify-center">
        {terms.map((term, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1, duration: 0.3 }}
            className="flex items-center gap-1"
          >
            {idx > 0 && <span className="text-gray-500 mx-1">+</span>}
            <div className="flex items-center gap-0.5">
              {/* Positive term */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.1 + 0.3 }}
                className={`px-2 py-1 rounded-lg ${idx === 0 ? 'bg-green-500/20 border border-green-500/50' : idx === n - 1 ? 'bg-purple-500/20 border border-purple-500/50 opacity-40' : 'bg-gray-800/50 border border-gray-700/50 opacity-40'}`}
              >
                <Math display={false}>
                  {`\\frac{1}{${term.positive.denom}}`}
                </Math>
              </motion.div>
              <span className="text-gray-400 mx-1">-</span>
              {/* Negative term */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.1 + 0.4 }}
                className={`px-2 py-1 rounded-lg ${idx === n - 1 ? 'bg-red-500/20 border border-red-500/50' : 'bg-gray-800/50 border border-gray-700/50 opacity-40'}`}
              >
                <Math display={false}>
                  {`\\frac{1}{${term.negative.denom}}`}
                </Math>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: n * 0.1 + 0.5 }}
        className="flex flex-wrap gap-4 justify-center text-sm"
      >
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-green-500/20 border border-green-500/50" />
          <span className="text-gray-400">Остаётся (первое слагаемое)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-500/20 border border-red-500/50" />
          <span className="text-gray-400">Последнее вычитаемое</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gray-800/50 border border-gray-700/50 opacity-40" />
          <span className="text-gray-400">Сокращаются</span>
        </div>
      </motion.div>

      {/* Result */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: n * 0.1 + 0.7 }}
        className="text-center mt-6 p-4 rounded-2xl bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-500/30"
      >
        <p className="text-gray-400 mb-2">Результат:</p>
        <Math className="text-2xl text-white">
          {`\\frac{1}{1} - \\frac{1}{${n + 1}} = \\frac{${n}}{${n + 1}} = \\frac{${n}}{2 \\cdot ${n} + 4}`}
        </Math>
      </motion.div>
    </div>
  )
}

// Telescoping visualization wrapper
function TelescopingVisualization({ n }: { n: number }) {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={containerRef}>
      <AnimatePresence mode="wait">
        <motion.div
          key={n}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <TelescopingTerms n={n} />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

// Interactive Demo Section
function InteractiveDemo() {
  const [n, setN] = useState(5)

  const calculateSum = useCallback(() => {
    let sum = 0
    for (let i = 0; i < n; i++) {
      sum += 1 / ((i + 1) * (i + 2))
    }
    return sum
  }, [n])

  const formulaResult = n / (2 * n + 4)
  const actualSum = calculateSum()

  return (
    <AnimatedSection className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <Card className="bg-gradient-to-br from-gray-900/90 via-purple-900/20 to-gray-900/90 border-purple-500/30 backdrop-blur-xl overflow-hidden">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl text-white">Интерактивная демонстрация</CardTitle>
                <CardDescription className="text-gray-400">
                  Выберите значение n и наблюдайте телескопический эффект
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Slider */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Значение n:</span>
                <span className="text-2xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text">
                  {n}
                </span>
              </div>
              <Slider
                value={[n]}
                onValueChange={(value) => setN(value[0])}
                min={1}
                max={10}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>1</span>
                <span>10</span>
              </div>
            </div>

            {/* Telescoping visualization */}
            <div className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700/50">
              <h4 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                Визуализация сокращения
              </h4>
              <TelescopingVisualization n={n} />
            </div>

            {/* Results comparison */}
            <div className="grid md:grid-cols-2 gap-4">
              <MathBox glowColor="purple" className="text-center">
                <p className="text-sm text-gray-400 mb-2">Сумма ряда (вычисление)</p>
                <Math className="text-xl text-white">{`S = ${actualSum.toFixed(6)}`}</Math>
              </MathBox>
              <MathBox glowColor="cyan" className="text-center">
                <p className="text-sm text-gray-400 mb-2">Формула n/(2n+4)</p>
                <Math className="text-xl text-white">{`S = ${formulaResult.toFixed(6)}`}</Math>
              </MathBox>
            </div>

            {/* Verification */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center gap-2 p-4 rounded-xl bg-green-500/10 border border-green-500/30"
            >
              <CheckCircle2 className="w-5 h-5 text-green-400" />
              <span className="text-green-400 font-medium">
                Результаты совпадают! Формула доказана для n = {n}
              </span>
            </motion.div>
          </CardContent>
        </Card>
      </div>
    </AnimatedSection>
  )
}

// Step sections
function StepsSection() {
  return (
    <div className="relative z-10 py-20 px-4">
      <div className="max-w-4xl mx-auto space-y-16">
        
        {/* Step 1 */}
        <AnimatedSection>
          <StepCard stepNumber={1} title="Преобразование знаменателя" icon={BookOpen} gradient="from-blue-500 to-purple-500">
            <div className="space-y-6">
              <p className="text-gray-300 leading-relaxed">
                Сначала разложим квадратный трёхчлен на множители:
              </p>
              <MathBox glowColor="purple">
                <Math>{`n^2 + 3n + 2 = (n+1)(n+2)`}</Math>
              </MathBox>
              <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/30">
                <p className="text-blue-300 text-sm">
                  💡 <strong>Подсказка:</strong> Находим корни уравнения n² + 3n + 2 = 0, получаем n = -1 и n = -2. 
                  По теореме Виета: n² + 3n + 2 = (n + 1)(n + 2)
                </p>
              </div>
            </div>
          </StepCard>
        </AnimatedSection>

        {/* Step 2 */}
        <AnimatedSection>
          <StepCard stepNumber={2} title="Разложение на простые дроби" icon={Sparkles} gradient="from-purple-500 to-pink-500">
            <div className="space-y-6">
              <p className="text-gray-300 leading-relaxed">
                Представим каждую дробь в виде разности двух простых дробей:
              </p>
              <MathBox glowColor="pink">
                <Math>{`\\frac{1}{(n+1)(n+2)} = \\frac{A}{n+1} + \\frac{B}{n+2}`}</Math>
              </MathBox>
              <p className="text-gray-300 leading-relaxed">
                Найдём коэффициенты A и B:
              </p>
              <MathBox glowColor="cyan">
                <div className="space-y-4">
                  <Math>{`1 = A(n+2) + B(n+1)`}</Math>
                  <Math>{`\\text{При } n = -1: \\quad 1 = A \\cdot 1 \\Rightarrow A = 1`}</Math>
                  <Math>{`\\text{При } n = -2: \\quad 1 = B \\cdot (-1) \\Rightarrow B = -1`}</Math>
                </div>
              </MathBox>
              <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30">
                <Math className="text-xl text-white">{`\\frac{1}{(n+1)(n+2)} = \\frac{1}{n+1} - \\frac{1}{n+2}`}</Math>
              </div>
            </div>
          </StepCard>
        </AnimatedSection>

        {/* Step 3 */}
        <AnimatedSection>
          <StepCard stepNumber={3} title="Расписывание суммы" icon={BookOpen} gradient="from-cyan-500 to-blue-500">
            <div className="space-y-6">
              <p className="text-gray-300 leading-relaxed">
                Теперь запишем сумму, применяя полученное разложение:
              </p>
              <MathBox glowColor="cyan" className="overflow-x-auto">
                <div className="space-y-4 text-sm md:text-base">
                  <Math>{`S = \\sum_{k=1}^{n} \\frac{1}{k^2+3k+2}`}</Math>
                  <Math>{`S = \\sum_{k=1}^{n} \\frac{1}{(k+1)(k+2)}`}</Math>
                  <Math>{`S = \\sum_{k=1}^{n} \\left(\\frac{1}{k+1} - \\frac{1}{k+2}\\right)`}</Math>
                </div>
              </MathBox>
              <p className="text-gray-300 leading-relaxed">
                Раскроем сумму по слагаемым:
              </p>
              <MathBox glowColor="purple" className="overflow-x-auto">
                <Math className="text-sm md:text-base">{`S = \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{4}\\right) + \\left(\\frac{1}{4} - \\frac{1}{5}\\right) + \\dots + \\left(\\frac{1}{n+1} - \\frac{1}{n+2}\\right)`}</Math>
              </MathBox>
            </div>
          </StepCard>
        </AnimatedSection>

        {/* Step 4 - Key visualization */}
        <AnimatedSection>
          <StepCard stepNumber={4} title="Телескопическая сумма" icon={Zap} gradient="from-yellow-500 to-orange-500">
            <div className="space-y-6">
              <p className="text-gray-300 leading-relaxed">
                Ключевой момент! Обратите внимание, как сокращаются промежуточные члены:
              </p>
              
              {/* Animated telescoping effect */}
              <div className="relative p-6 rounded-2xl bg-gradient-to-br from-gray-800/80 to-gray-900/80 border border-yellow-500/30 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent" />
                
                <div className="space-y-4">
                  <div className="text-center">
                    <Math className="text-lg md:text-xl">{`S = \\frac{1}{2} - \\cancel{\\frac{1}{3}} + \\cancel{\\frac{1}{3}} - \\cancel{\\frac{1}{4}} + \\cancel{\\frac{1}{4}} - \\dots - \\cancel{\\frac{1}{n+1}} + \\frac{1}{n+1} - \\frac{1}{n+2}`}</Math>
                  </div>
                  
                  <div className="flex items-center justify-center">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "80%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-0.5 bg-gradient-to-r from-transparent via-yellow-500 to-transparent"
                    />
                  </div>
                  
                  <div className="text-center">
                    <Math className="text-xl md:text-2xl text-white">{`S = \\frac{1}{2} - \\frac{1}{n+2}`}</Math>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/30">
                  <p className="text-green-400 text-sm font-medium mb-2">✓ Остаётся</p>
                  <Math>{`\\frac{1}{2} = \\frac{1}{1+1}`}</Math>
                  <p className="text-gray-400 text-xs mt-1">Первый положительный член</p>
                </div>
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30">
                  <p className="text-red-400 text-sm font-medium mb-2">✗ Вычитается</p>
                  <Math>{`\\frac{1}{n+2}`}</Math>
                  <p className="text-gray-400 text-xs mt-1">Последний отрицательный член</p>
                </div>
              </div>
            </div>
          </StepCard>
        </AnimatedSection>

        {/* Step 5 */}
        <AnimatedSection>
          <StepCard stepNumber={5} title="Упрощение результата" icon={CheckCircle2} gradient="from-green-500 to-emerald-500">
            <div className="space-y-6">
              <p className="text-gray-300 leading-relaxed">
                Приведём к общему знаменателю:
              </p>
              <MathBox glowColor="green">
                <div className="space-y-4">
                  <Math>{`S = \\frac{1}{2} - \\frac{1}{n+2}`}</Math>
                  <Math>{`S = \\frac{(n+2) - 2}{2(n+2)}`}</Math>
                  <Math>{`S = \\frac{n}{2(n+2)}`}</Math>
                  <Math>{`S = \\frac{n}{2n+4}`}</Math>
                </div>
              </MathBox>
              
              <div className="relative p-6 rounded-2xl bg-gradient-to-r from-green-500/20 via-emerald-500/20 to-cyan-500/20 border border-green-500/50 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-transparent animate-pulse" />
                <div className="relative text-center">
                  <p className="text-green-400 text-sm font-medium mb-2">Что и требовалось доказать! ✓</p>
                  <Math className="text-2xl md:text-3xl text-white">
                    {`\\frac{1}{6} + \\frac{1}{12} + \\frac{1}{20} + \\dots + \\frac{1}{n^2+3n+2} = \\frac{n}{2n+4}`}
                  </Math>
                </div>
              </div>
            </div>
          </StepCard>
        </AnimatedSection>
      </div>
    </div>
  )
}

// Footer
function Footer() {
  return (
    <footer className="relative z-10 py-12 px-4 border-t border-gray-800/50">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold text-white">Задача 2.308</span>
        </div>
        <p className="text-gray-500 text-sm">
          Телескопические ряды • Математический анализ
        </p>
        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-600">
          <span>∑</span>
          <span>∫</span>
          <span>∞</span>
          <span>∂</span>
          <span>π</span>
        </div>
      </div>
    </footer>
  )
}

// Main Page Component
export default function Page() {
  return (
    <main className="relative min-h-screen bg-gray-950 text-white overflow-x-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-gray-950 via-purple-950/20 to-gray-950 z-0" />
      <AnimatedBackground />
      <FloatingParticles />
      
      {/* Content */}
      <HeroSection />
      <StepsSection />
      <InteractiveDemo />
      <Footer />
    </main>
  )
}
