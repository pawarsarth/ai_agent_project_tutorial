import express from "express";
import cors from "cors";
import { groq } from "@ai-sdk/groq";
import { generateText } from "ai";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/generate", async (req, res) => {
  try {
    const { prompt } = req.body;

    const { text } = await generateText({
      model: groq("qwen/qwen3-32b"),
      prompt,
    });

    // console.log(text);

    res.json({
      text,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Something went wrong",
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});