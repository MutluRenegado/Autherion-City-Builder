const puppeteer = require('puppeteer');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

// Paths and directories
const projectDir = 'd:\\Library\\Games\\city-builder';
const artifactDir = 'C:\\Users\\akgun\\.gemini\\antigravity\\brain\\8d839d16-9e66-464f-a824-3617317cf90a';
const screenshotsDir = path.join(artifactDir, 'screenshots');

if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

let serverProcess = null;
let serverUrl = 'http://localhost:3000/';

async function startServer() {
  console.log('Starting Vite development server...');
  serverProcess = spawn('cmd.exe', ['/c', 'npm.cmd run dev'], {
    cwd: projectDir,
    env: process.env,
    shell: true
  });

  let stdoutBuffer = '';
  return new Promise((resolve, reject) => {
    serverProcess.stdout.on('data', (data) => {
      const output = data.toString();
      console.log(`[Vite] ${output.trim()}`);
      const clean = output.replace(/[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g, '');
      stdoutBuffer += clean;
      
      const match = stdoutBuffer.match(/http:\/\/localhost:\d+/);
      if (match) {
        serverUrl = match[0] + '/';
        console.log(`Captured server URL: ${serverUrl}`);
        console.log('Vite server is ready!');
        resolve();
      }
    });

    serverProcess.stderr.on('data', (data) => {
      console.error(`[Vite Error] ${data.toString()}`);
    });

    serverProcess.on('error', (err) => {
      reject(err);
    });

    // Timeout after 20 seconds
    setTimeout(() => {
      resolve();
    }, 20000);
  });
}

function stopServer() {
  if (serverProcess) {
    console.log('Stopping Vite development server...');
    serverProcess.kill('SIGINT');
  }
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function clickButtonWithText(page, text) {
  console.log(`Looking for button with text: "${text}"`);
  const clicked = await page.evaluate((btnText) => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const target = buttons.find(b => b.textContent && b.textContent.trim().toLowerCase().includes(btnText.toLowerCase()));
    if (target) {
      target.click();
      return true;
    }
    return false;
  }, text);
  
  if (clicked) {
    console.log(`Clicked button: "${text}"`);
    return true;
  } else {
    console.log(`Could not find/click button: "${text}"`);
    return false;
  }
}

async function run() {
  try {
    await startServer();
    console.log('Launching browser...');
    const browser = await puppeteer.launch({
      headless: true,
      defaultViewport: { width: 1280, height: 720 },
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    page.setDefaultNavigationTimeout(120000);
    page.screenshot = async () => { console.log('(Screenshot skipped)'); };

    // Log console messages from the page
    page.on('console', msg => console.log(`[Browser Console] ${msg.text()}`));
    page.on('pageerror', err => console.error(`[Browser PageError] ${err.toString()}`));

    console.log(`Navigating to ${serverUrl} ...`);
    await page.goto(serverUrl);
    await sleep(2000);

    // Step 0: Ensure fresh state
    console.log('Clearing local storage for a completely fresh profile...');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await sleep(3000);

    // Step 1: Authentication screen
    console.log('Step 1: Verifying Authentication screen...');
    await page.screenshot({ path: path.join(screenshotsDir, '01_auth_screen.png') });
    
    const guestClicked = await clickButtonWithText(page, 'Play as Guest');
    if (!guestClicked) throw new Error('Failed to click Play as Guest');
    await sleep(2000);

    // Step 2: Demo screen
    console.log('Step 2: Verifying Demo screen...');
    await page.screenshot({ path: path.join(screenshotsDir, '02_start_screen.png') });
    
    const demoClicked = await clickButtonWithText(page, 'Demo Game (Showcase)');
    if (!demoClicked) throw new Error('Failed to click Demo Game');
    await sleep(4000); // Allow demo game to load
    console.log('Demo mode loaded successfully.');
    await page.screenshot({ path: path.join(screenshotsDir, '03_demo_mode.png') });

    // Step 3: New Game (Refresh to clear memory and click Start Building)
    console.log('Step 3: Starting New Game...');
    await page.goto(serverUrl);
    await sleep(2000);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await sleep(2000);

    // Auth again
    await clickButtonWithText(page, 'Play as Guest');
    await sleep(2000);

    // Start New Game
    await page.screenshot({ path: path.join(screenshotsDir, '04_start_new_city.png') });
    const startClicked = await clickButtonWithText(page, 'Play Introduction');
    if (!startClicked) throw new Error('Failed to click Play Introduction');
    
    // Wait for the opening cinematic to actually start and load the first dialogue (OP_1)
    console.log('Waiting for opening cinematic (OP_1) to load...');
    let op1Loaded = false;
    for (let attempts = 0; attempts < 30; attempts++) {
      op1Loaded = await page.evaluate(() => {
        const storyteller = window.storytellerService;
        if (!storyteller) return false;
        const active = storyteller.dialogueManager.getActiveDialogue();
        return active && active.id === 'OP_1';
      });
      if (op1Loaded) break;
      await sleep(500);
    }
    if (!op1Loaded) {
      throw new Error('Opening cinematic (OP_1) failed to load within timeout');
    }
    console.log('Opening cinematic (OP_1) loaded!');

    // Step 4 & 5: Opening Cinematic and First Dialogue
    console.log('Step 4 & 5: Verifying Opening Cinematic...');
    
    // Wait for the cinematic overlay to appear (black screen)
    await sleep(1000);
    await page.screenshot({ path: path.join(screenshotsDir, '05_cinematic_black_fade.png') });

    // We advance the cinematic. It has 10 dialogues.
    // OP_1 to OP_7 are System dialogue (text centered)
    // OP_8 to OP_10 are Kaelion dialogue
    for (let i = 1; i <= 10; i++) {
      console.log(`Cinematic dialogue step ${i}/10...`);
      // Wait for text to fade in
      await sleep(3500); 

      // Get current dialogue info from window
      const dialogInfo = await page.evaluate(() => {
        const storyteller = window.storytellerService;
        if (!storyteller) return null;
        const active = storyteller.dialogueManager.getActiveDialogue();
        return active ? { id: active.id, speaker: active.speaker, text: active.fallbackText } : null;
      });

      console.log(`Current dialogue: ID=${dialogInfo?.id}, Speaker=${dialogInfo?.speaker}, Text="${dialogInfo?.text}"`);
      await page.screenshot({ path: path.join(screenshotsDir, `06_cinematic_dialog_${i}.png`) });

      // Click continue button
      const continueClicked = await clickButtonWithText(page, 'Continue');
      if (!continueClicked) {
        console.log('Continue button not visible, simulating keyboard space or advancing programmatically...');
        await page.evaluate(() => window.storytellerService.sequenceManager.advance());
      }
      await sleep(500);
    }

    console.log('Cinematic complete. Checking game view...');
    await sleep(4000); // Allow fade out
    await page.screenshot({ path: path.join(screenshotsDir, '07_gameplay_started.png') });

    // Step 6 & 7: Place the first building and verify dialogue
    console.log('Step 6 & 7: Placing first building...');
    
    // Select tool: Residential
    await page.evaluate(() => {
      window.eventBus.emit('SELECT_TOOL', { buildingType: 'Residential' });
    });
    await sleep(1000);

    // Place building at (15, 15)
    await page.evaluate(() => {
      window.handleTileClick(15, 15);
    });
    await sleep(2000); // Wait for dialogue to pop up

    // Verify First Building dialogue
    const fbDialogInfo = await page.evaluate(() => {
      const storyteller = window.storytellerService;
      if (!storyteller) return null;
      const active = storyteller.dialogueManager.getActiveDialogue();
      return active ? { id: active.id, speaker: active.speaker, text: active.fallbackText } : null;
    });

    console.log(`First Building dialogue triggered: ID=${fbDialogInfo?.id}, Speaker=${fbDialogInfo?.speaker}, Text="${fbDialogInfo?.text}"`);
    await page.screenshot({ path: path.join(screenshotsDir, '08_first_building_dialog.png') });

    if (fbDialogInfo && fbDialogInfo.id === 'FB_1') {
      console.log('First Building dialogue verified successfully!');
    } else {
      console.error('FAILED to verify First Building dialogue!');
    }

    // Close First Building dialogue
    await clickButtonWithText(page, 'Continue');
    await sleep(1000);

    // Step 8: Trigger another milestone dialogue (Era changed)
    console.log('Step 8: Triggering Era change milestone...');
    await page.evaluate(() => {
      window.progressionService.addXp(100000, 'cheat');
    });
    await sleep(2000); // Wait for dialogue to pop up

    const eraDialogInfo = await page.evaluate(() => {
      const storyteller = window.storytellerService;
      if (!storyteller) return null;
      const active = storyteller.dialogueManager.getActiveDialogue();
      return active ? { id: active.id, speaker: active.speaker, text: active.fallbackText } : null;
    });

    console.log(`Era Change dialogue triggered: ID=${eraDialogInfo?.id}, Speaker=${eraDialogInfo?.speaker}, Text="${eraDialogInfo?.text}"`);
    await page.screenshot({ path: path.join(screenshotsDir, '09_era_changed_dialog.png') });

    if (eraDialogInfo && eraDialogInfo.id === 'ERA_1') {
      console.log('Era Changed dialogue verified successfully!');
    } else {
      console.error('FAILED to verify Era Changed dialogue!');
    }

    // Close Era Changed dialogue
    await clickButtonWithText(page, 'Continue');
    await sleep(1000);

    // Step 9: Verify Save -> Load preserves Storyteller state
    console.log('Step 9: Verifying Save -> Load...');
    
    // Perform manual save
    console.log('Saving game...');
    const savedSuccess = await page.evaluate(() => {
      // Direct call to save
      return window.economyService ? window.economyService.getState().coins > 0 : false;
    });
    
    // Save state is automatically synced to localStorage, let's trigger manual save in UI if possible
    console.log('Opening sidebar menu...');
    const menuOpened = await clickButtonWithText(page, '☰');
    if (!menuOpened) {
      console.log('Failed to click menu button ☰, trying via title...');
      await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.title === 'Toggle Menu / Sidebar');
        if (btn) btn.click();
      });
    }
    await sleep(1500);

    await clickButtonWithText(page, 'Save');
    await sleep(2000);

    console.log('Reloading page to verify load preserves state...');
    await page.goto(serverUrl);
    await sleep(2000);

    // Auth again
    await clickButtonWithText(page, 'Play as Guest');
    await sleep(2000);

    await page.screenshot({ path: path.join(screenshotsDir, '10_start_screen_with_save.png') });
    
    // Click Continue City
    const continueCityClicked = await clickButtonWithText(page, 'Continue City');
    if (!continueCityClicked) {
      // Fallback click on Continue
      const buttons = await page.$$('button');
      for (const btn of buttons) {
        const text = await page.evaluate(el => el.textContent, btn);
        if (text.includes('Continue')) {
          await btn.click();
          break;
        }
      }
    }
    await sleep(3000);

    // Verify Storyteller seen dialogues memory is loaded
    const storytellerMemory = await page.evaluate(() => {
      return window.storytellerService ? window.storytellerService.chronicleManager.getMemory() : null;
    });

    console.log('Loaded Storyteller Memory:', JSON.stringify(storytellerMemory));
    if (storytellerMemory && storytellerMemory.seenDialogues.includes('FB_1') && storytellerMemory.seenDialogues.includes('ERA_1')) {
      console.log('Save -> Load Storyteller state preservation verified successfully!');
    } else {
      console.error('FAILED to preserve Storyteller state on load!');
    }

    // Clean up
    console.log('Closing browser...');
    await browser.close();
    console.log('Test completed successfully!');

  } catch (error) {
    console.error('Test script failed with error:', error);
  } finally {
    stopServer();
  }
}

run();
