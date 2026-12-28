import { Header } from "./components/layout/Header";
import { Button } from "./components/ui/Button";

function App() {
  return (
    <div>
      <Header />
      <Button href="/modules/1">Start with module 1 →</Button>
    </div>
  );
}

export default App;
