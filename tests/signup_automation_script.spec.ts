import { test, expect } from '@playwright/test';

test.setTimeout(300000);

test('Fully Automated Signup with Email Verification', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  // random data so each run is unique
  const randomNum = Math.floor(Math.random() * 90000) + 10000;
  const emailUser = `test.Madhu.${randomNum}`;
  const email = `${emailUser}@yopmail.com`;
  const phone = `98${Math.floor(10000000 + Math.random() * 90000000)}`;

  console.log('Email:', email);

  // go to site and start signup
  await page.goto('https://authorized-partner.vercel.app/');
  await page.getByRole('link', { name: 'Get Started' }).getByRole('button').click();
  await page.getByRole('checkbox', { name: 'I agree to the Terms of' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  // fill signup form
  await page.getByRole('textbox', { name: 'First Name' }).fill('Madhu');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Magar');
  await page.getByRole('textbox', { name: 'Email Address' }).fill(email);
  await page.getByRole('textbox', { name: 'Phone Number' }).fill(phone);
  await page.locator('input[name="password"]').fill('Iceagent2003@');
  await page.locator('input[name="confirmPassword"]').fill('Iceagent2003@');
  await page.getByRole('button', { name: 'Next' }).click();

  // wait for the verification email to be sent
  await page.waitForTimeout(10000);

  // open yopmail in a new tab to get the OTP
  const emailPage = await context.newPage();
  await emailPage.goto('https://yopmail.com/', { timeout: 30000, waitUntil: 'domcontentloaded' });
  await emailPage.waitForTimeout(2000);

  // type our email and check inbox
  await emailPage.locator('#login').waitFor({ state: 'visible', timeout: 15000 });
  await emailPage.locator('#login').fill(emailUser);

  try {
    await emailPage.locator('#refreshbut button, .sbut').first().click({ timeout: 5000 });
  } catch {
    await emailPage.locator('#login').press('Enter');
  }

  await emailPage.waitForTimeout(3000);

  // if captcha shows up, pause so i can solve it manually
  try {
    await emailPage.frameLocator('#ifmail').locator('body').waitFor({ timeout: 10000 });
  } catch {
    await emailPage.pause();
    try {
      await emailPage.locator('#login').fill(emailUser);
      try {
        await emailPage.locator('#refreshbut button, .sbut').first().click({ timeout: 5000 });
      } catch {
        await emailPage.locator('#login').press('Enter');
      }
      await emailPage.waitForTimeout(5000);
    } catch {}
  }

  const frame = emailPage.frameLocator('#ifmail');
  let otpCode = '';

  // keep checking for the email, retry up to 12 times
  for (let i = 0; i < 12; i++) {
    try {
      await expect(frame.getByText('email verification')).toBeVisible({ timeout: 5000 });

      const body = await frame.locator('body').innerText();
      const match = body.match(/\d{6}/);
      if (match) {
        otpCode = match[0];
        console.log('OTP found:', otpCode);
        break;
      }
    } catch {
      try {
        await emailPage.locator('#refresh').click();
      } catch {
        await emailPage.reload({ waitUntil: 'domcontentloaded' });
      }
      await emailPage.waitForTimeout(5000);
    }
  }

  // if email didnt come, pause so i can check manually
  if (!otpCode) {
    await emailPage.pause();
    try {
      const body = await frame.locator('body').innerText();
      const match = body.match(/\d{6}/);
      if (match) otpCode = match[0];
    } catch {}
  }

  if (!otpCode) throw new Error('Could not get OTP code');

  await emailPage.close();

  // go back to the app and enter the OTP
  await page.bringToFront();
  await page.waitForTimeout(1000);

  const otpInput = page.getByRole('textbox').first();
  await otpInput.waitFor({ state: 'visible', timeout: 10000 });
  await otpInput.click();
  await page.keyboard.type(otpCode, { delay: 150 });
  await page.getByRole('button', { name: 'Verify Code' }).click();

  await page.waitForTimeout(2000);

  // step 2 - agency details
  await page.getByRole('textbox', { name: 'Name' }).fill('Cloud');
  await page.getByRole('textbox', { name: 'Role in Agency' }).fill('HR');
  await page.getByRole('textbox', { name: 'Email Address' }).fill(email);
  await page.getByRole('textbox', { name: 'Website' }).fill('cloud.com');
  await page.getByRole('textbox', { name: 'Address', exact: true }).fill('Paris');
  await page.getByRole('combobox').click();
  await page.locator('div').filter({ hasText: /^France$/ }).click();
  await page.getByRole('button', { name: 'Next' }).click();

  // step 3 - experience
  await page.getByRole('combobox', { name: 'Years of Experience' }).click();
  await page.getByRole('option', { name: '5 years' }).click();
  await page.getByRole('spinbutton', { name: 'Number of Students Recruited' }).fill('5');
  await page.getByRole('textbox', { name: 'Focus Area' }).fill('Undergraduate admission');
  await page.getByRole('spinbutton', { name: 'Success Metrics' }).fill('80');
  await page.locator('div').filter({ hasText: /^Career Counseling$/ }).click();
  await page.getByRole('button', { name: 'Next' }).click();

  // step 4 - preferences and documents
  await page.getByRole('textbox', { name: 'Business Registration Number' }).fill('5665787890');
  await page.getByRole('combobox', { name: 'Preferred Countries' }).click();
  await page.locator('div').filter({ hasText: /^Canada$/ }).click();
  await page.keyboard.press('Escape'); // close dropdown before clicking checkbox
  await page.getByRole('checkbox', { name: 'Universities' }).check();

  // upload documents
  await page.locator('input[type="file"]').first().setInputFiles('tests/test_doc1.png');
  await page.locator('input[type="file"]').last().setInputFiles('tests/test_doc1.png');

  // submit
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.waitForTimeout(5000);
});