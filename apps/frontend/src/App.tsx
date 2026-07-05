import { useState } from "react";
import "../styles/globals.css";
import { Form } from "./components/Form";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Result } from "./components/Result";
import { Interview } from "./components/Interview";
import { Toaster } from "sonner";

export function App() {

  const [page, setpage] = useState<"form" | "interview" | "result">("form");

  return (
    <div>

      {page == "form" && <Form />}
      {page == "interview" && <Interview />}
      {page == "result" && <Result />}
      <Toaster />

    </div>
  );
}

export default App;
