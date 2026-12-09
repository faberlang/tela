export default async function (page) {
  await page.waitFor(`document.querySelector(".count").textContent === "0"`, "controller mounted (count 0)");
  page.expect(await page.text(".count"), "0", "initial count");
  await page.click("button");
  await page.click("button");
  await page.click("button");
  await page.waitFor(`document.querySelector(".count").textContent === "3"`, "count reaches 3");
  page.expect(await page.text(".count"), "3", "count after three clicks");
}
