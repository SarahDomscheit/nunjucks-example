import "dotenv/config";
import express, { Request, Response } from "express";
import nunjucks from "nunjucks";
import cors from "cors";
import fruitsData from "./data/fruits.json";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

nunjucks.configure("src/templates", {
  autoescape: true,
  express: app,
});

// app.get("/", (req: Request, res: Response) => {
//   res.setHeader("Content-Type", "text/html");
//   res.send(homeTemplate("Home Site of Test Nunjucks"));
// });

app.get("/", (req: Request, res: Response) => {
  res.render("home.html", {
    title: "Nunjucks Example",
  });
});

app.get("/about", (req: Request, res: Response) => {
  res.render("about.html", {
    title: "Nunjucks About page",
  });
});

app.get("/fruits", (req: Request, res: Response) => {
  res.render("fruits.html", {
    title: "List of fruits",
    fruitsData,
  });
});

app.listen(PORT, () => {
  console.log(`Server: http://localhost:${PORT}`);
});
