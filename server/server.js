import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const FILE_PATH = "./data.json";

app.post("/todo", (req, res) => {
    console.log(req.url);
    let dataArray = [];
    if (fs.existsSync(FILE_PATH)) {
        const fileData = fs.readFileSync(FILE_PATH, "utf-8");
        dataArray = JSON.parse(fileData);
    }

    dataArray.push(req.body);

    fs.writeFileSync(FILE_PATH, JSON.stringify(dataArray, null, 2));
    res.send("Data received and saved successfully!");
});

app.listen(8000, () => {
    console.log("Server listening on port 8000");
});
