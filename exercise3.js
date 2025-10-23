const { Builder, By, Key, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

async function fillForm() {
  let options = new chrome.Options();
  options.addArguments("--disable-notifications");
  options.addArguments("--disable-popup-blocking");
  options.addArguments("--disable-blink-features=AutomationControlled");
  options.setUserPreferences({
    "profile.default_content_setting_values.notifications": 2,
    "profile.default_content_setting_values.cookies": 1,
  });

  let driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(options)
    .build();

  try {
    await driver.get(
      "https://www.w3schools.com/html/tryit.asp?filename=tryhtml_form_submit"
    );
    console.log("Leht laetud edukalt!");

    await driver.switchTo().frame("iframeResult");

    let firstNameField = await driver.findElement(By.name("fname"));
    await firstNameField.sendKeys("John");
    console.log("Eesnimi sisestatud.");

    let lastNameField = await driver.findElement(By.name("lname"));
    await lastNameField.sendKeys("Doe");
    console.log("Perekonnanimi sisestatud.");

    let submitButton = await driver.findElement(By.css("input[type='submit']"));

    await driver.executeScript(
      "arguments[0].scrollIntoView(true);",
      submitButton
    );
    await driver.sleep(500);

    await submitButton.click();
    console.log("Vorm esitatud.");

    await driver.sleep(3000);
  } catch (error) {
    console.error("Tekkis viga:", error.message);
  } finally {
    await driver.quit();
  }
}

fillForm();
