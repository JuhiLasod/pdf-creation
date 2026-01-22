import express from "express";
import fs from "fs"
import path from "path";
import puppeteer from "puppeteer";
import mapping from "./mapping.json" with { type: "json" };
import functionMap from "./public/functionMap.js";
import { htmlWrapper } from "./htmlWrapper.js";
import cors from "cors"

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173"
}));

app.get("/api", (req, res) => {
    res.send("Hello World!");
});
const headerImgBase64 = fs.readFileSync("./public/assets/headerImg.jpg", "base64");
let headerHtml = fs.readFileSync("./public/header.html", "utf8");
headerHtml = headerHtml.replace("{{HEADER_IMAGE}}", headerImgBase64);

const footerImgBase64 = fs.readFileSync("./public/assets/footerImg.jpg", "base64");
let footerHtml = fs.readFileSync("./public/footer.html", "utf8");
footerHtml = footerHtml.replace("{{FOOTER_IMAGE}}", footerImgBase64);

// const headerHtml = fs.readFileSync("./public/header.html", "utf8");
// const footerHtml = fs.readFileSync("./public/footer.html", "utf8");

let browser;

const getBrowser = async () => {
    if (!browser) {
        browser = await puppeteer.launch({
            headless: "new",
            args: ["--no-sandbox", "--disable-setuid-sandbox"]
        });
    }
    return browser;
};

app.post("/get-blob", async (req, res) => {
    console.log("BODY:", req.body);
    
    const filesToSend = mapping[Number(req.body.id)];
    console.log("FILES TO SEND:", filesToSend);
    if (!filesToSend) {
        return res.status(400).json({
            data: null,
            message: "No files found for the given ID"
        });
    }

    let bodyContent = ""

    // for (let k = 0; k < 100; k++) {
        let html;
        for (const filePath of filesToSend) {
            html = functionMap[filePath](req.body.rows);
            bodyContent += `<div>${html}</div>`;

        }
    // }
    const mergedHtml = htmlWrapper(bodyContent);
    console.log("MERGED HTML:", mergedHtml);

    try {

        const browser = await getBrowser();
        const page = await browser.newPage();
        await page.setContent(mergedHtml);
        const pdfPath = `./public/merged-${Date.now()}.pdf`;
        const pdfStream = await page.pdf({
            path: pdfPath,
            format: "A4",
            displayHeaderFooter: true,
            margin: {
                top: "170px",
                bottom: "100px",
                left: "30px",
                right: "30px",
            },
            headerTemplate: `<div style="margin:0;padding:0;">${headerHtml}</div>`,
            footerTemplate: `<div style="margin:0;padding:0;">${footerHtml}</div>`,

        });
        await page.close();

        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="merged.pdf"`,
        });

        const readStream = fs.createReadStream(pdfPath);
        readStream.pipe(res);

        readStream.on("end", () => {
            fs.unlinkSync(pdfPath);
        });
    }
    catch (err) {
        console.error("Error gen pdf:", err);
        return res.status(500).json({
            data: null,
            message: "Error gen pdf"
        });
    }
    // res.json({
    //     data: filesToSend,
    //     message: "Data received successfully"
    // });
});


app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});