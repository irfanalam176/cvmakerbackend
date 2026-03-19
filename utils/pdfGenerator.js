import puppeteer from "puppeteer";

export const generatePDF = async (html) => {
  const browser = await puppeteer.launch({
    headless: "new",
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--allow-file-access-from-files", // ✅ lets Puppeteer read file:/// paths
      "--disable-web-security",          // ✅ allows local file access in setContent
    ],
  });

  const page = await browser.newPage();

  // ✅ Use setContent with a baseURL so file:/// paths resolve correctly
  await page.setContent(html, {
    waitUntil: "networkidle0",
  });

  const pdf = await page.pdf({
    format: "A4",
    printBackground: true,
    margin: {
      top: "10mm",
      bottom: "10mm",
      left: "10mm",
      right: "10mm",
    },
  });

  await browser.close();
  return pdf;
};

