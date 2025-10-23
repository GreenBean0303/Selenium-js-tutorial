const { Builder } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

(async function example() {
  let options = new chrome.Options();
  options.addArguments("--user-data-dir=/tmp/chrome-selenium-" + Date.now());
  options.addArguments("--no-sandbox");
  options.addArguments("--disable-dev-shm-usage");

  let driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(options)
    .build();

  try {
    await driver.get("https://www.google.com");
    console.log("Chrome avas edukalt Google'i!");
    await driver.sleep(3000);
  } finally {
    await driver.quit();
  }
})();
