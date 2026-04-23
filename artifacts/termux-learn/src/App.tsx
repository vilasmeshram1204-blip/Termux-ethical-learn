import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "@/pages/home";
import Termux from "@/pages/termux";
import TermuxTools from "@/pages/termux-tools";
import TermuxToolDetail from "@/pages/termux-tool-detail";
import LinuxCommands from "@/pages/linux-commands";
import FileManagement from "@/pages/file-management";
import TerminalUse from "@/pages/terminal-use";
import Programming from "@/pages/programming";
import SimpleScripts from "@/pages/simple-scripts";
import Privacy from "@/pages/privacy";
import TextEditing from "@/pages/text-editing";
import PackageInstall from "@/pages/package-install";
import BasicAutomation from "@/pages/basic-automation";
import TerminalGames from "@/pages/terminal-games";
import Nethunter from "@/pages/nethunter";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/termux" component={Termux} />
      <Route path="/termux-tools" component={TermuxTools} />
      <Route path="/linux-commands" component={LinuxCommands} />
      <Route path="/file-management" component={FileManagement} />
      <Route path="/terminal-use" component={TerminalUse} />
      <Route path="/programming" component={Programming} />
      <Route path="/simple-scripts" component={SimpleScripts} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/text-editing" component={TextEditing} />
      <Route path="/package-install" component={PackageInstall} />
      <Route path="/basic-automation" component={BasicAutomation} />
      <Route path="/terminal-games" component={TerminalGames} />
      <Route path="/termux-tools/:slug" component={TermuxToolDetail} />
      <Route path="/nethunter" component={Nethunter} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <ScrollToTop />
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
