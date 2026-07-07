import express from "express";
import { PreInterviewBody } from "./types.ts";
import axios from "axios";

const app = express();

// app.use((req, res, next) => {
//     res.setHeader("Access-Control-Allow-Origin", "*");
//     res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
//     res.setHeader("Access-Control-Allow-Headers", "Content-Type");

//     if (req.method === "OPTIONS") {
//         res.sendStatus(204);
//         return;
//     }

//     next();
// });

app.use(express.json());

app.post("/api/v1/pre-interview", async (req, res) => {
    const { success, data } = PreInterviewBody.safeParse(req.body);

    if (!success) {
        res.status(411).json({
            error: "Invalid request body"
        });
        return
    }

    const githubUrl = data.github.endsWith("/") ? data.github.slice(0, -1) : data.github;
    const githubusername = githubUrl.split("/").pop();

    try {
        const userRepos = await axios.get(`https://api.github.com/users/${githubusername}/repos`);
        const filteredUserRepos = userRepos.data.map((x: any) => ({
            description: x.description,
            name: x.name,
            fullName: x.full_name,
            starCount: x.stargazers_count,
        }));

        res.json({
            githubusername,
            repos: filteredUserRepos,
        });
    } catch (error) {
        res.status(502).json({
            error: "Unable to fetch GitHub profile data"
        });
    }
})

app.listen(3001);
