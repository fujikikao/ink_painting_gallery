import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import LandscapePage from "./pages/LandscapePage";
import FlowersPage from "./pages/FlowersPage";
import BirdsPage from "./pages/BirdsPage";
import AnimalsPage from "./pages/AnimalsPage";
import FiguresPage from "./pages/FiguresPage";
import CalligraphyPage from "./pages/CalligraphyPage";
import PlumOrchidBambooPage from "./pages/PlumOrchidBambooPage";
import StillLifePage from "./pages/StillLifePage";


function Router() {
  return (
    <Switch>
      <Route path={"\\"} component={Home} />
      <Route path={"/landscape"} component={LandscapePage} />
      <Route path={"/flowers"} component={FlowersPage} />
      <Route path={"/birds"} component={BirdsPage} />
      <Route path={"/animals"} component={AnimalsPage} />
      <Route path={"/figures"} component={FiguresPage} />
      <Route path={"/calligraphy"} component={CalligraphyPage} />
      <Route path={"/plum-orchid-bamboo-chrysanthemum"} component={PlumOrchidBambooPage} />
      <Route path={"/still-life"} component={StillLifePage} />
      <Route path={"/:slug"} component={CategoryPage} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
