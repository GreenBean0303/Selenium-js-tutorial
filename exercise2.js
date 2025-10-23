const { Builder } = require("selenium-webdriver");

async function titleSearch() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("https://www.wikipedia.org");
    let title = await driver.getTitle();
    console.log("Lehe pealkiri on:", title);
  } finally {
    await driver.quit();
  }
}

titleSearch();
