const { Builder, By, until } = require("selenium-webdriver");
const fs = require("fs");

async function findLaptops() {
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    await driver.get("https://www.demoblaze.com/");
    console.log(" Leht avatud");

    let laptopsCategory = await driver.wait(
      until.elementLocated(By.linkText("Laptops")),
      5000
    );
    await laptopsCategory.click();
    console.log(" Laptops kategooria valitud");

    await driver.sleep(2000);

    let products = await driver.findElements(By.css(".card-title a"));

    let first5Products = products.slice(0, 5);

    console.log("\n Esimesed 5 sülearvutit:");

    for (let i = 0; i < first5Products.length; i++) {
      let productName = await first5Products[i].getText();
      console.log(`${i + 1}. ${productName}`);
    }

    let screenshot = await driver.takeScreenshot();
    fs.writeFileSync("laptops_screenshot.png", screenshot, "base64");
    console.log("\n Screenshot salvestatud: laptops_screenshot.png");

    await driver.sleep(2000);
  } catch (error) {
    console.error(" Viga:", error.message);
  } finally {
    await driver.quit();
    console.log(" Brauser suletud");
  }
}

findLaptops();
