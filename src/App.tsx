import Home from "@/pages/Home"
import { Toaster } from "@/components/ui/sonner"
import { WhatsAppFab } from "@/components/WhatsAppFab"

function App() {
  return (
    <>
      <Home />
      <WhatsAppFab />
      <Toaster
        position="bottom-center"
        toastOptions={{
          classNames: {
            toast:
              "bg-surface text-text border border-line rounded-none font-sans",
            description: "text-muted-text",
            title: "text-text",
          },
        }}
      />
    </>
  )
}

export default App
