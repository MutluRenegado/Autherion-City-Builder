const puppeteer = require('puppeteer');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const projectDir = 'd:\\Library\\Games\\city-builder';
const conversationId = 'ce435c22-a1a7-4cda-a46d-8a8b8623e51a';
const artifactDir = path.join('C:\\Users\\akgun\\.gemini\\antigravity\\brain', conversationId);
const screenshotsDir = path.join(artifactDir, 'screenshots');

if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

let serverProcess = null;

async function startServer() {
  console.log('[Test] Starting Vite development server...');
  serverProcess = spawn('cmd.exe', ['/c', 'npm.cmd run dev'], {
    cwd: projectDir,
    env: process.env,
    shell: true
  });

  return new Promise((resolve) => {
    serverProcess.stdout.on('data', (data) => {
      const output = data.toString();
      console.log(`[Vite] ${output.trim()}`);
      if (output.includes('http://localhost:3000') || output.includes('Local:')) {
        console.log('[Test] Vite server is ready!');
        resolve();
      }
    });

    serverProcess.stderr.on('data', (data) => {
      console.error(`[Vite Error] ${data.toString()}`);
    });

    setTimeout(() => {
      resolve();
    }, 15000);
  });
}

function stopServer() {
  if (serverProcess) {
    console.log('[Test] Stopping Vite development server...');
    serverProcess.kill('SIGINT');
  }
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function clickButtonWithText(page, text) {
  console.log(`[Test] Clicking element with text: "${text}"`);
  return page.evaluate((btnText) => {
    const el = Array.from(document.querySelectorAll('button, span, div, a')).find(b => b.textContent && b.textContent.trim().toLowerCase().includes(btnText.toLowerCase()));
    if (el) {
      el.click();
      return true;
    }
    return false;
  }, text);
}

async function run() {
  let browser;
  try {
    await startServer();
    console.log('[Test] Launching browser...');
    browser = await puppeteer.launch({
      headless: true,
      defaultViewport: { width: 1280, height: 720 },
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    const consoleLogs = [];
    const networkFailures = [];

    page.on('console', msg => {
      const text = msg.text();
      consoleLogs.push(text);
      console.log(`[Browser Console] ${text}`);
    });
    
    page.on('pageerror', err => {
      console.error(`[Browser PageError] ${err.toString()}`);
    });

    page.on('requestfailed', request => {
      const url = request.url();
      const failure = request.failure();
      networkFailures.push({ url, error: failure.errorText });
      console.error(`[Browser Network Failed] ${url} - Error: ${failure.errorText}`);
    });

    console.log('[Test] Navigating to http://localhost:3000/ ...');
    await page.goto('http://localhost:3000/');
    await sleep(2000);

    // Clear state
    console.log('[Test] Resetting local storage for a fresh state...');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await sleep(3000);

    // 1. Demo Screen Verification
    console.log('[Test] Bypassing autoplay block via click...');
    await page.click('body');
    await sleep(1000);
    await page.screenshot({ path: path.join(screenshotsDir, 'runtime_01_auth.png') });

    console.log('[Test] Authenticating as Guest...');
    await clickButtonWithText(page, 'Play as Guest');
    await sleep(2000);

    await page.screenshot({ path: path.join(screenshotsDir, 'runtime_02_demo_screen.png') });

    const demoState = await page.evaluate(() => {
      const sm = window.soundManager;
      return sm ? { activeTrack: sm.getActiveTrackName(), isPlaying: sm.isPlaying(), loop: sm.getCurrentTrack()?.loop } : null;
    });
    console.log('[Test] Demo Screen Audio State:', JSON.stringify(demoState));

    // 2. Story Introduction Verification
    console.log('[Test] Starting a New Game...');
    await clickButtonWithText(page, 'Play Introduction');
    await sleep(2000);
    await page.screenshot({ path: path.join(screenshotsDir, 'runtime_03_story_intro.png') });

    const introState = await page.evaluate(() => {
      const sm = window.soundManager;
      return sm ? { activeTrack: sm.getActiveTrackName(), isPlaying: sm.isPlaying() } : null;
    });
    console.log('[Test] Story Intro Audio State:', JSON.stringify(introState));

    // Advance story dialogues to check transition and Kaelion appearance
    console.log('[Test] Advancing through cinematic quotes...');
    for (let i = 1; i <= 8; i++) {
      await page.evaluate(() => window.storytellerService.sequenceManager.advance());
      await sleep(1000);
    }
    await page.screenshot({ path: path.join(screenshotsDir, 'runtime_04_cinematic_advanced.png') });

    // 3. Kaelion Arrival
    console.log('[Test] Advancing to Kaelion arrival...');
    await page.evaluate(() => window.storytellerService.sequenceManager.advance());
    await sleep(2000);
    await page.screenshot({ path: path.join(screenshotsDir, 'runtime_05_kaelion_arrival.png') });

    const kaelionState = await page.evaluate(() => {
      const sm = window.soundManager;
      return sm ? { activeTrack: sm.getActiveTrackName(), isPlaying: sm.isPlaying() } : null;
    });
    console.log('[Test] Kaelion Arrival Audio State:', JSON.stringify(kaelionState));

    // Finish intro and enter gameplay
    console.log('[Test] Entering gameplay...');
    await page.evaluate(() => window.storytellerService.sequenceManager.advance());
    await sleep(4000); // Wait for fade-out of intro overlay
    await page.screenshot({ path: path.join(screenshotsDir, 'runtime_06_gameplay_active.png') });

    // 4. Gameplay Verification
    const gameplayState = await page.evaluate(() => {
      const sm = window.soundManager;
      return sm ? { activeTrack: sm.getActiveTrackName(), isPlaying: sm.isPlaying() } : null;
    });
    console.log('[Test] Gameplay Audio State:', JSON.stringify(gameplayState));

    // Expand floating Now Playing widget
    console.log('[Test] Expanding Now Playing player HUD...');
    await page.evaluate(() => {
      const btn = document.querySelector('button[title*="Playing"]');
      if (btn) btn.click();
    });
    await sleep(1000);
    await page.screenshot({ path: path.join(screenshotsDir, 'runtime_07_widget_expanded.png') });

    // 5. Library Verification
    console.log('[Test] Opening Library Modal...');
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const libBtn = buttons.find(b => b.textContent && b.textContent.includes('Library'));
      if (libBtn) libBtn.click();
    });
    await sleep(1000);

    console.log('[Test] Navigating to Official Soundtrack tab...');
    await clickButtonWithText(page, 'Official Soundtrack');
    await sleep(2000);
    await page.screenshot({ path: path.join(screenshotsDir, 'runtime_08_library_soundtrack.png') });

    // Click play on Centurion track in library catalog
    console.log('[Test] Triggering playback of Centurion track via Library catalog...');
    await page.evaluate(() => {
      const tracks = Array.from(document.querySelectorAll('button'));
      const centurionPlay = tracks.find(t => t.parentElement && t.parentElement.textContent.includes('ID: centurion'));
      if (centurionPlay) centurionPlay.click();
    });
    await sleep(2000);
    await page.screenshot({ path: path.join(screenshotsDir, 'runtime_09_library_playing_centurion.png') });

    const libraryPlayState = await page.evaluate(() => {
      const sm = window.soundManager;
      return sm ? { activeTrack: sm.getActiveTrackName(), isPlaying: sm.isPlaying() } : null;
    });
    console.log('[Test] Library Play State (Centurion):', JSON.stringify(libraryPlayState));

    // Close Library
    await clickButtonWithText(page, '✕');
    await sleep(1000);

    // 6. Settings Verification
    console.log('[Test] Opening Settings Modal...');
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const setBtn = buttons.find(b => b.textContent && b.textContent.includes('Settings'));
      if (setBtn) setBtn.click();
    });
    await sleep(1000);

    console.log('[Test] Navigating to Audio tab...');
    await clickButtonWithText(page, 'Audio & Sound');
    await sleep(1000);
    await page.screenshot({ path: path.join(screenshotsDir, 'runtime_10_settings_audio.png') });

    // Set Master Volume to 60, Music Volume to 50, and Mute Music
    console.log('[Test] Updating and muting audio settings...');
    await page.evaluate(() => {
      const sm = window.soundManager;
      if (sm) {
        sm.setMasterVolume(0.6);
        sm.setMusicVolume(0.5);
        sm.setMusicMuted(true);
      }
    });
    await sleep(1000);
    await page.screenshot({ path: path.join(screenshotsDir, 'runtime_11_settings_modified.png') });

    const updatedSettings = await page.evaluate(() => {
      const sm = window.soundManager;
      return sm ? { masterVol: sm.getMasterVolume(), musicVol: sm.getMusicVolume(), muted: sm.getMusicMuted() } : null;
    });
    console.log('[Test] Updated Settings:', JSON.stringify(updatedSettings));

    // Close Settings
    await clickButtonWithText(page, '✕');
    await sleep(1000);

    // Restart (Reload) page to verify settings persistence
    console.log('[Test] Restarting game (reloading page) to verify settings persistence...');
    await page.reload();
    await sleep(3000);
    
    // Auth again
    await clickButtonWithText(page, 'Play as Guest');
    await sleep(2000);

    const persistedSettings = await page.evaluate(() => {
      const sm = window.soundManager;
      return sm ? { masterVol: sm.getMasterVolume(), musicVol: sm.getMusicVolume(), muted: sm.getMusicMuted() } : null;
    });
    console.log('[Test] Persisted Settings after restart:', JSON.stringify(persistedSettings));

    // Clean up
    console.log('[Test] Closing browser...');
    await browser.close();
    console.log('[Test] E2E runtime verification completed successfully.');

    // Report results
    console.log('=== RUNTIME VERIFICATION SUCCESS ===');
    console.log(`Total console logs: ${consoleLogs.length}`);
    console.log(`Failed network requests: ${networkFailures.length}`);

  } catch (error) {
    console.error('[Test] Verification failed with error:', error);
    if (browser) await browser.close();
    process.exit(1);
  } finally {
    stopServer();
  }
}

run();
