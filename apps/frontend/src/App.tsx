import "../styles/globals.css";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";

export function App() {
  return (
    <div className="h-screen w-screen flex justify-center items-center">
      <div>
        <Input placeholder="LinkedIn URL"/>
        <Input placeholder="GitHub URL"/>
        <Button>Start Interview</Button>
      </div>
    </div>
  );
}

export default App;
