// checkAccommodation.js
require('dotenv').config();
const puppeteer = require('puppeteer');
const nodemailer = require('nodemailer');
const fs = require('fs-extra');
const path = require('path');

const STATE_FILE = path.join(__dirname, 'last_state.json');

// ======= EDIT THESE SELECTORS (from DevTools) =======
const MATRIC_SELECTOR = '#email';
const PASSWORD_SELECTOR = '#password';
const LOGIN_BUTTON_SELECTOR =
    'body > app-root > app-login-page > app-auth-layout > main > section > div > section > form > div:nth-child(6) > app-button-primary > button';
// ====================================================

const LOGIN_URL = process.env.PORTAL_LOGIN_URL;
const ACCOM_URL = process.env.ACCOMMODATION_URL;

const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

// ---------------- EMAIL SENDER ----------------
async function sendEmail(subject, text) {
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '465'),
        secure: true,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });

    await transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to: process.env.EMAIL_TO,
        subject,
        text,
    });
}

// ---------------- STATE ----------------
async function loadState() {
    try {
        return await fs.readJson(STATE_FILE);
    } catch {
        return { containerCount: 0, checkedAt: null };
    }
}
async function saveState(s) {
    await fs.writeJson(STATE_FILE, s, { spaces: 2 });
}

// ---------------- COUNT ACCOMMODATION CARDS ----------------
async function findAccommodationCount(page) {
    return await page.evaluate(() => {
        const cards = document.querySelectorAll(
            'app-root app-accommodation-index app-dashboard-layout main section main section app-dashboard-card'
        );

        // Grab the inner text of each card
        const texts = Array.from(cards).map((el, i) => {
            const txt = (el.innerText || '').trim().replace(/\s+/g, ' ');
            console.log(`Card ${i + 1}:`, txt);
            return txt;
        });

        return { count: cards.length, texts };
    });
}


// ---------------- MAIN CHECK FUNCTION ----------------
async function checkOnce() {
    console.log('=== Starting Unilag Accommodation Watcher ===');
    const browser = await puppeteer.launch({
        headless: process.env.HEADLESS !== 'false', // set HEADLESS=false in .env to see browser
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
    });

    const page = await browser.newPage();

    try {
        console.log(`[${new Date().toLocaleTimeString()}] Navigating to login page...`);
        await page.goto(LOGIN_URL, { waitUntil: 'networkidle2', timeout: 60000 });

        console.log(`[${new Date().toLocaleTimeString()}] Typing matric number...`);
        await page.waitForSelector(MATRIC_SELECTOR, { timeout: 15000 });
        await page.type(MATRIC_SELECTOR, process.env.MATRIC, { delay: 80 });

        console.log(`[${new Date().toLocaleTimeString()}] Typing password...`);
        await page.type(PASSWORD_SELECTOR, process.env.PASSWORD, { delay: 80 });

        console.log(`[${new Date().toLocaleTimeString()}] Clicking login button...`);
        await page.waitForSelector(LOGIN_BUTTON_SELECTOR, { visible: true, timeout: 15000 });
        await Promise.all([
            page.click(LOGIN_BUTTON_SELECTOR),
            page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 20000 }).catch(() => {
                console.warn('⚠️ Login navigation timeout, continuing...');
            }),
        ]);

        console.log(`[${new Date().toLocaleTimeString()}] Navigating to accommodation page...`);
        await page.goto(ACCOM_URL, { waitUntil: 'networkidle2', timeout: 60000 });

        console.log(`[${new Date().toLocaleTimeString()}] Waiting for accommodation section...`);
        try {
            await page.waitForSelector(
                'app-root app-accommodation-index app-dashboard-layout main section main section',
                { timeout: 15000 }
            );
        } catch (e) {
            console.warn('⚠️ Accommodation section not visible in time, sleeping 2s...');
            await sleep(2000);
        }

        console.log(`[${new Date().toLocaleTimeString()}] Counting accommodation cards...`);
        const { count, texts } = await findAccommodationCount(page);
        const prev = await loadState();

        console.log(`[${new Date().toLocaleTimeString()}] Found ${count} cards (previously ${prev.containerCount}).`);
        if (texts.length) {
            console.log("🧾 Card texts:");
            texts.forEach((t, i) => console.log(`  [${i + 1}] ${t}`));
        }


        if (count > 1 && count > (prev.containerCount || 0)) {
            console.log('🚨 Balloting change detected! Sending ENABLED email...');
            const subject = 'Unilag: Accommodation/Balloting POSSIBLY ENABLED 🚀';
            const body = `Detected ${count} accommodation dashboard cards (previously ${prev.containerCount}).\n\n${ACCOM_URL}`;
            await sendEmail(subject, body);
            console.log('✅ Enabled alert email sent successfully.');
        } else {
            console.log('ℹ️ Balloting still not enabled — sending status email...');
            const subject = 'Unilag: Balloting Not Yet Enabled ❌';
            const body = `Balloting still closed as of ${new Date().toLocaleString()}.\nDetected ${count} dashboard card(s).\n\n${ACCOM_URL}`;
            await sendEmail(subject, body);
            console.log('📧 "Not Yet Enabled" email sent successfully.');
        }


        await saveState({ containerCount: count, checkedAt: new Date().toISOString() });
        console.log('💾 State saved.');
    } catch (err) {
        console.error('❌ Check failed:', err.message || err);
    } finally {
        await page.close();
        await browser.close();
        console.log('🧹 Browser closed. Check complete.\n');
    }
}

// ---------------- RUN ONCE ----------------
checkOnce();
