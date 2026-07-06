import express from "express";
import { PreInterviewBody } from "./types.ts";
import axios from "axios";

const app = express();
app.use(express.json());

app.post("/api/v1/pre-interview", async (req, res) => {
    const {success, data} = PreInterviewBody.safeParse(req.body);

    if (!success) {
        res.status(411).json({
            error: "Invalid request body"
        });
        return
    }

    const linkedinUrl = data.linkedin.endsWith("/") ? data.linkedin.slice(0, -1) : data.linkedin;
    const githubUrl = data.github.endsWith("/") ? data.github.slice(0, -1) : data.github;

    const githubusername = githubUrl.split("/").pop();
    const linkedinusername = linkedinUrl.split("/").pop();

    const userRepos = await axios.get(`https://api.github.com/users/${githubusername}/repos`);
    const filteredUserRepos = userRepos.data.map((x: any) => ({
        description: x.description,
        name: x.name,
        fullName: x.full_name,
        starCount: x.stargazers_count,
    }));

    

})

app.listen(3001);