import puppeteer from 'puppeteer';
import express from 'express';
import * as path from "node:path";

const app = express();
app.use(express.static(path.resolve('public')));

const server = app.listen(3000);

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.goto('http://localhost:3000/');

await page.pdf({
    displayHeaderFooter: true,
    format: "A4",
    path: 'index.pdf',
})
await browser.close();

server.close();
process.exit(0);