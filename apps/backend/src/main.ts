/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import dotenv from "dotenv";
import * as path from "path";

// Load .env from backend app directory (Nx runs from workspace root)
dotenv.config({ path: path.join(process.cwd(), "apps/backend", ".env") });

import express from "express";
import { Fields } from "./model/fields";
import Mongoose from "mongoose";
import cors from "cors";

const app = express();

app.use("/assets", express.static(path.join(__dirname, "assets")));
app.use(
  cors({
    origin: ["http://localhost:4200"],
    credentials: true,
  })
);

app.get("/api/getAutoComplete", async ({ query }, res) => {
  try {
    const fields = await Fields.find({
      title: { $regex: new RegExp(query.field as string) },
    });
    const fieldsCopy = fields.slice(0, 10);
    const result: object[] = [];
    for (const field of fieldsCopy) {
      if (field.fieldName === "neighborhood") {
        const city = await Fields.findOne({
          fieldName: "city",
          id: "" + field.parentId,
        });
        result.push({ city: city.title, neighborhood: field.title });
        continue;
      }
      result.push({ neighborhood: field.title });
    }
    //Group by field name
    const agg = result.reduce((acc, res) => {
      let childField = [];
      //@ts-expect-error part of
      if (acc[res.city] && acc[res.city].length) {
        //@ts-expect-error part of
        childField = [...acc[res.city], res.neighborhood];
        //@ts-expect-error part of
      } else if (res.city && res.neighborhood) {
        //@ts-expect-error part of
        childField = [res.neighborhood];
      } else {
        childField = null;
      }

      return {
        ...acc,
        //@ts-expect-error part of the object
        [res.city || res.neighborhood]: childField,
      };
    }, {});
    res.status(200).send({ data: agg });
  } catch (err) {
    console.log(err);
    res.status(400).send({ message: "error" });
  }
});

const mongoUri = process.env.MONGO_URI;
if (!mongoUri) {
  console.error(
    "MONGO_URI is not set. Add it to apps/backend/.env or set the environment variable."
  );
  process.exit(1);
}

Mongoose.connect(mongoUri);

const db = Mongoose.connection;
db.on("error", (err) => {
  console.error("MongoDB connection error:", err);
  process.exit(1);
});
db.once("open", () => {
  console.log("Connection with database succeeded.");
  const port = process.env.PORT || 3333;
  const server = app.listen(port, () => {
    console.log(`Listening at http://localhost:${port}/api`);
  });
  server.on("error", console.error);
});
