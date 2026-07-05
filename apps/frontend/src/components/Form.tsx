import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { toast } from "sonner";
import axios from "axios";
import { BACKEND_URL } from "../lib/config";


export function Form() {

    const [linkedin, setLinkedin] = useState("");
    const [github, setGithub] = useState("");

    async function onSubmit() {
        if (!linkedin || !github) {
            // TODO: add more validation for linkedin and github urls
            toast("Enter valid Profile URLs");
            return;
        }

        await axios.post(`${BACKEND_URL}/api/v1/pre-interview`, {
            linkedin,
            github
        });
    }

    return (
        <div className="h-screen w-screen flex justify-center items-center">
            <div>
                <h2 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
                    AI Interviewer
                </h2>
                <div className="p-2">
                    <Input placeholder="LinkedIn URL" onChange={(e) => setLinkedin(e.target.value)} />
                </div>
                <div className="p-2">
                    <Input placeholder="GitHub URL" onChange={(e) => setGithub(e.target.value)} />
                </div>
                <div className="flex justify-center p-4">
                    <Button onClick={onSubmit}>Start Interview</Button>
                </div>
            </div>
        </div>
    );
}