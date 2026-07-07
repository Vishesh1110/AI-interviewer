import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { toast } from "sonner";
import axios from "axios";
import { BACKEND_URL } from "../lib/config";


export function Form() {
    const [github, setGithub] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function onSubmit() {
        if (!github) {
            // TODO: add more validation for github url
            toast("Enter valid GitHub URL");
            return;
        }

        try {
            setIsSubmitting(true);
            await axios.post(`${BACKEND_URL}/api/v1/pre-interview`, {
                github
            });
            toast.success("Interview setup complete");
        } catch (error) {
            const message = axios.isAxiosError(error)
                ? error.response?.data?.error || "Unable to start interview. Please check that the backend is running."
                : "Unable to start interview";

            toast.error(message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="h-screen w-screen flex justify-center items-center">
            <div>
                <h2 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
                    AI Interviewer
                </h2>
                <div className="p-2">
                    <Input placeholder="GitHub URL" onChange={(e) => setGithub(e.target.value)} />
                </div>
                <div className="flex justify-center p-4">
                    <Button onClick={onSubmit} disabled={isSubmitting}>
                        {isSubmitting ? "Starting..." : "Start Interview"}
                    </Button>
                </div>
            </div>
        </div>
    );
}
