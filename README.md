7# 🧠 Unilag Accommodation Balloting Bot  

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

### 2️⃣ Install Dependencies

npm install

### 3️⃣ Configure Environment Variables

Create a .env file and fill in your details:

PORTAL_LOGIN_URL=https://portal.unilag.edu.ng/login
ACCOMMODATION_URL=https://portal.unilag.edu.ng/accommodation
MATRIC=your_matric_number
PASSWORD=your_password
RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=Your Name <verified@yourdomain.com>
EMAIL_TO=recipient@example.com
HEADLESS=true

### 4️⃣ Run Locally

node accommodation.js


👨‍💻 Author

Oyewole Agboola (Delmar)
🎓 University of Lagos
💼 GitHub • LinkedIn


---

⭐ If you like this project, give it a star!


