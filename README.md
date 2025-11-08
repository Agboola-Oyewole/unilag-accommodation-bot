# 🧠 Unilag Accommodation Balloting Bot  

> ⚡ Automating Unilag hostel balloting checks — so you don’t have to.  

![Node.js](https://img.shields.io/badge/Node.js-18+-green?logo=node.js)
![Puppeteer](https://img.shields.io/badge/Puppeteer-Automation-blue?logo=google-chrome)
![Railway](https://img.shields.io/badge/Hosted%20on-Railway-purple?logo=railway)
![Status](https://img.shields.io/badge/Status-Automated-brightgreen)

---

## 🚀 Overview  
A fully automated **Node.js + Puppeteer** bot that logs into the **University of Lagos accommodation portal**, checks if hostel balloting has opened, and sends **email alerts** using the **Resend API**.  
Deployed on **Railway**, it runs automatically every 30 minutes between **9 PM – 9 AM**, without manual effort.

---

## ✨ Features  
- ✅ **Automated Login** — securely logs in with stored credentials  
- 🕒 **Scheduled Checks** — runs every 30 mins via Railway cron jobs  
- 📧 **Email Notifications** — sends updates via Resend API  
- 💾 **State Tracking** — remembers last known ballot state  
- ☁️ **Fully Cloud-Hosted** — zero local setup after deployment  

---

## 🛠️ Tech Stack  

| Tool | Use |
|------|-----|
| **Node.js** | Core runtime environment |
| **Puppeteer** | Browser automation |
| **Resend API** | Email notifications |
| **dotenv** | Environment configuration |
| **fs-extra** | File storage for state tracking |
| **Railway** | Hosting & scheduling (cron jobs) |

---

## ⚙️ Setup  

### 1️⃣ Clone the Repository  
```bash
git clone https://github.com/yourusername/unilag-accommodation-bot.git
cd unilag-accommodation-bot

2️⃣ Install Dependencies

npm install

3️⃣ Configure Environment Variables

Create a .env file and fill in your details:

PORTAL_LOGIN_URL=https://portal.unilag.edu.ng/login
ACCOMMODATION_URL=https://portal.unilag.edu.ng/accommodation
MATRIC=your_matric_number
PASSWORD=your_password
RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=Your Name <verified@yourdomain.com>
EMAIL_TO=recipient@example.com
HEADLESS=true

4️⃣ Run Locally

node accommodation.js


---

☁️ Deploy on Railway

1. Push this repo to GitHub.


2. Create a new Railway project and connect your repo.


3. Add all .env values under Variables.


4. Add a Cron Job:



Setting	Value

Schedule	*/30 21-23,0-8 * * *
Command	node accommodation.js
Name	accommodation-night-job


🕒 Runs every 30 minutes between 9 PM and 9 AM daily.


---

📫 Email Alerts

Uses Resend for transactional emails.

> ⚠️ You must verify your sending domain (e.g. @yourdomain.com) in Resend to send messages successfully.




---

📂 Project Structure

├── accommodation.js       # Main bot logic
├── last_state.json        # Tracks last known ballot state
├── .env                   # Environment variables
├── package.json
└── README.md


---

💻 Example Log

=== Starting Unilag Accommodation Watcher ===
[21:00:15] Navigating to login page...
[21:00:22] Counting accommodation cards...
Found 3 cards (previously 1).
🚨 Balloting change detected! Sending ENABLED email...
📨 Email sent successfully via Resend.
💾 State saved.
🧹 Browser closed. Check complete.


---

🧩 Future Plans

🌐 Web dashboard for logs & last check time

💬 Telegram bot notifications

👥 Multi-user ballot monitoring

🔁 Proxy rotation for reliability



---

👨‍💻 Author

Oyewole Agboola (Delmar)
🎓 University of Lagos
💼 GitHub • LinkedIn


---

⭐ If you like this project, give it a star!

---

Would you like me to tweak it for **GitHub SEO** — like adding keywords so it ranks better when people search for “Node.js automation,” “Puppeteer cron bot,” or “student portal checker”?

