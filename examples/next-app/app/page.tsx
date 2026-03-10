/**
 * Home page — Demo lengkap semua fitur tailwind-styled-v4
 */
import { tw } from "tailwind-styled-v4"

// Components
import DemoPage from "../components"
import { ThemeDemo }  from "../components/ThemeDemo"
import { PluginDemo } from "../components/PluginDemo"

// Layout components
const PageWrapper = tw.main`min-h-screen bg-zinc-950`

const Header = tw.header`
  sticky top-0 z-50
  border-b border-zinc-800/80
  bg-zinc-950/80 backdrop-blur-xl
`

const HeaderInner = tw.div`
  max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
  h-16 flex items-center justify-between
`

const Logo = tw.span`
  text-lg font-bold text-zinc-50 tracking-tight
`

const LogoAccent = tw.span`text-blue-400`

const NavBadge = tw.span`
  px-2 py-0.5 text-xs font-mono
  bg-blue-950/50 text-blue-400
  border border-blue-800/50 rounded-full
`

const ContentWrapper = tw.div`
  max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
  py-12 space-y-16
`

const HeroSection = tw.div`
  text-center py-16 space-y-4
`

const HeroTitle = tw.h1`
  text-5xl sm:text-6xl font-bold tracking-tight text-zinc-50
`

const HeroSub = tw.p`
  text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed
`

const HeroTagline = tw.div`
  flex items-center justify-center gap-2 flex-wrap
`

const Tag = tw.span`
  px-3 py-1 rounded-full text-xs font-medium
  bg-zinc-800/80 text-zinc-400
  border border-zinc-700/50
`

export default function Page() {
  return (
    <PageWrapper>
      {/* Header */}
      <Header>
        <HeaderInner>
          <div className="flex items-center gap-3">
            <Logo>
              tailwind-styled<LogoAccent>-v4</LogoAccent>
            </Logo>
            <NavBadge>PRO</NavBadge>
          </div>
          <div className="flex items-center gap-3">
            <NavBadge>v1.0.0</NavBadge>
            <NavBadge>58k classes</NavBadge>
          </div>
        </HeaderInner>
      </Header>

      {/* Content */}
      <ContentWrapper>
        {/* Hero */}
        <HeroSection>
          <HeroTitle>
            The PRO Engine for<br />
            <span className="text-blue-400">Tailwind + styled-components</span>
          </HeroTitle>
          <HeroSub>
            Template literals · Object config · Variant system · Responsive props ·
            Zero-runtime compile · Plugin ecosystem · 58k IntelliSense classes
          </HeroSub>
          <HeroTagline>
            {[
              "Next.js 16", "React 19", "Tailwind v4",
              "styled-components v6", "TypeScript 5", "shadcn/ui"
            ].map(t => <Tag key={t}>{t}</Tag>)}
          </HeroTagline>
        </HeroSection>

        {/* Component demos */}
        <DemoPage />

        {/* Theme demo */}
        <ThemeDemo />

        {/* Plugin demo */}
        <PluginDemo />
      </ContentWrapper>
    </PageWrapper>
  )
}
