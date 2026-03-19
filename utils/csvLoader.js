import fs from "fs";
import csv from "csv-parser";

/* ---------- LOAD CSV FILE ---------- */

export const loadCSV = (filePath) => {

  return new Promise((resolve, reject) => {

    const results = [];

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return reject(new Error("CSV file not found"));
    }

    fs.createReadStream(filePath)
      .pipe(csv())

      .on("data", (data) => {
        results.push(data);
      })

      .on("end", () => {
        resolve(results);
      })

      .on("error", (error) => {
        console.error("CSV Read Error:", error.message);
        reject(error);
      });

  });

};