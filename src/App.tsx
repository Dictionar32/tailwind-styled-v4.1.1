import { tw, cv } from "tailwind-styled-v4"

const Page    = tw.div`min-h-screen bg-zinc-950 text-zinc-50 p-8`
const Stack   = tw.div`flex flex-col gap-6`
const Row     = tw.div`flex flex-row gap-4 items-center flex-wrap`
const Heading = tw.h1`text-3xl font-bold tracking-tight text-zinc-50`

const Card = tw.div({
  base: "rounded-2xl border p-6 transition-colors",
  variants: {
    variant: {
      default:  "bg-zinc-900 border-zinc-800",
      elevated: "bg-zinc-900 border-zinc-700 shadow-xl shadow-black/30",
    }
  },
  defaultVariants: { variant: "default" }
})

const Button = tw.button({
  base: "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200",
  variants: {
    variant: {
      primary: "bg-blue-600 text-white hover:bg-blue-700",
      ghost:   "bg-transparent border border-zinc-700 text-zinc-300 hover:bg-zinc-800",
    },
    size: {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
    }
  },
  defaultVariants: { variant: "primary", size: "md" }
})

const badgeCv = cv({
  base: "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
  variants: {
    color: {
      blue:  "bg-blue-900/30 text-blue-300",
      green: "bg-green-900/30 text-green-300",
    }
  },
  defaultVariants: { color: "blue" }
})

export default function App() {
  return (
    <Page>
      <Stack>
        <div>
          <Heading>tailwind-styled-v4</Heading>
          <span className={badgeCv({ color: "green" })}>Vite Example</span>
        </div>

        <Card>
          <Row>
            <Button variant="primary" size="sm">Primary SM</Button>
            <Button variant="primary" size="md">Primary MD</Button>
            <Button variant="primary" size="lg">Primary LG</Button>
          </Row>
        </Card>

        <Card variant="elevated">
          <Row>
            <Button variant="ghost" size="md">Ghost</Button>
          </Row>
        </Card>

        {/* Responsive props */}
        <Card>
          <p className="text-zinc-400 text-sm mb-3">Responsive props:</p>
          <div
            style={{ display: "grid" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {[1,2,3].map(i => (
              <div key={i} className="bg-zinc-800 rounded-lg p-4 text-center text-zinc-400">
                Item {i}
              </div>
            ))}
          </div>
        </Card>
      </Stack>
    </Page>
  )
}
