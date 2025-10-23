const { Builder, By, Key, until } = require("selenium-webdriver");
const fs = require("fs");

async function basicSearch() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("https://duckduckgo.com");
    await driver
      .findElement(By.name("q"))
      .sendKeys("Selenium WebDriver", Key.RETURN);

    let firstResult = await driver.wait(
      until.elementLocated(By.css("h2 a")),
      10000
    );
    console.log("Esimene otsingutulemus:", await firstResult.getText());

    let screenshot = await driver.takeScreenshot();
    fs.writeFileSync("screenshot.png", screenshot, "base64");
    console.log("Ekraanipilt salvestatud kui screenshot.png");
  } catch (error) {
    console.error("Tekkis viga:", error.message);
  } finally {
    await driver.quit();
  }
}

basicSearch();
