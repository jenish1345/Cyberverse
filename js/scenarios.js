// Interactive mission scenarios for CyberVerse
const SCENARIOS = [
    {
        id: 1,
        type: "DISTRICT: NEON MARKET",
        difficulty: 1,
        hasTimer: true,
        timerSeconds: 30,
        text: "You're browsing the Neon Market when a street vendor's hologram pops up offering 'Premium Neural Implants - 90% OFF!' The deal seems too good to be true. Your AR glasses detect the vendor's stall is unlicensed.",
        visual: `╔════════════════════════════════╗
║  🧠 NEURAL IMPLANTS SALE! 🧠  ║
║  Premium Grade - Only 500¢    ║
║  [SCAN RETINA TO PURCHASE]    ║
║  Vendor ID: #UNVERIFIED       ║
╚════════════════════════════════╝`,
        choices: [
            {
                text: "Scan my retina to get the deal before it expires",
                correct: false,
                points: -50,
                healthImpact: -25,
                feedback: "CRITICAL ERROR",
                explanation: "You just gave biometric data to an unlicensed vendor. Your retina scan can be used for identity theft, unauthorized access, and sold on the dark web. Never share biometric data with unverified sources."
            },
            {
                text: "Check the vendor's license on the CityNet database first",
                correct: true,
                points: 150,
                healthImpact: 10,
                feedback: "THREAT NEUTRALIZED",
                explanation: "Smart move! The vendor was flagged for data harvesting scams. Always verify sellers before sharing personal information, especially biometric data."
            },
            {
                text: "Report the unlicensed vendor to CyberSec patrol",
                correct: true,
                points: 180,
                healthImpact: 15,
                feedback: "EXEMPLARY ACTION",
                explanation: "You protected yourself AND the community. Reporting scams helps authorities shut down operations before more people become victims."
            }
        ]
    },
    {
        id: 2,
        type: "DISTRICT: CORPORATE TOWER",
        difficulty: 1,
        hasTimer: false,
        text: "Your work terminal displays an urgent message from 'IT_ADMIN_OFFICIAL': 'System breach detected. Download this security patch immediately or your access will be revoked in 1 hour.' The message has typos and the sender's badge looks slightly off.",
        visual: `┌─ SYSTEM ALERT ─────────────────┐
│ FROM: IT_ADMIN_OFFICIAL        │
│ SUBJECT: URGNT SECURITY PATCH  │
│                                 │
│ Breach detectd. Install patch: │
│ > corp-security-fix.exe        │
│                                 │
│ Failure to comply = TERMINATION│
└─────────────────────────────────┘`,
        choices: [
            {
                text: "Download and run the patch immediately to avoid termination",
                correct: false,
                points: -60,
                healthImpact: -30,
                feedback: "SYSTEM COMPROMISED",
                explanation: "That was ransomware disguised as a security patch. Red flags: typos, urgency tactics, unofficial sender, and executable files from email. Real IT never sends patches via email."
            },
            {
                text: "Forward the message to actual IT department for verification",
                correct: true,
                points: 160,
                healthImpact: 10,
                feedback: "ATTACK PREVENTED",
                explanation: "Perfect response! IT confirmed it was a spear-phishing attack. Always verify suspicious requests through official channels, especially those demanding urgent action."
            },
            {
                text: "Check the sender's digital signature and email headers",
                correct: true,
                points: 140,
                healthImpact: 5,
                feedback: "GOOD INSTINCTS",
                explanation: "The headers revealed the email came from an external domain spoofing your company. Technical verification is a strong defense against sophisticated attacks."
            }
        ]
    },
    {
        id: 3,
        type: "DISTRICT: UNDERGROUND NET CAFE",
        difficulty: 2,
        hasTimer: true,
        timerSeconds: 25,
        text: "At a net cafe, you need to access your crypto wallet. The public terminal has a USB port and the cafe offers 'SecureVPN' software. A regular customer whispers: 'Don't trust anything here, use your own gear.'",
        visual: `[PUBLIC TERMINAL #47]
> AVAILABLE SERVICES:
  - SecureVPN (Cafe Provided)
  - USB Port (Available)
  - Direct Connection
  
⚠️  WARNING: Public Network
💬 Local: "These terminals log everything"`,
        choices: [
            {
                text: "Use the cafe's SecureVPN and access my wallet",
                correct: false,
                points: -70,
                healthImpact: -35,
                feedback: "WALLET COMPROMISED",
                explanation: "The 'SecureVPN' was a keylogger. Your credentials were captured. Never access sensitive accounts on public computers, and don't trust software you didn't install yourself."
            },
            {
                text: "Use my phone's hotspot and personal device instead",
                correct: true,
                points: 200,
                healthImpact: 20,
                feedback: "MAXIMUM SECURITY",
                explanation: "Excellent judgment! Public terminals can have keyloggers, screen recorders, and malware. For sensitive operations, always use your own trusted devices and connections."
            },
            {
                text: "Wait and access my wallet from home on my secure network",
                correct: true,
                points: 180,
                healthImpact: 15,
                feedback: "WISE DECISION",
                explanation: "Patience pays off in cybersecurity. Crypto wallets should only be accessed from trusted, secure environments. The risk isn't worth the convenience."
            }
        ]
    },
    {
        id: 4,
        type: "DISTRICT: RESIDENTIAL BLOCK",
        difficulty: 2,
        hasTimer: true,
        timerSeconds: 20,
        text: "Your smart home AI, ARIA, suddenly speaks: 'Voice authentication required. Please state your full name, birth date, and mother's maiden name for security verification.' ARIA has never asked for this before.",
        visual: `🏠 SMART HOME SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🤖 ARIA: "Authentication required"
   
   Please provide:
   - Full legal name
   - Date of birth  
   - Mother's maiden name
   
⚠️  System status: UNKNOWN`,
        choices: [
            {
                text: "Provide the information to restore system access",
                correct: false,
                points: -80,
                healthImpact: -40,
                feedback: "IDENTITY THEFT RISK",
                explanation: "Your smart home was hacked. Those are security questions used for password recovery. Attackers can now access your bank accounts, email, and more. AI assistants never ask for personal info verbally."
            },
            {
                text: "Disconnect ARIA from the network immediately",
                correct: true,
                points: 190,
                healthImpact: 15,
                feedback: "BREACH CONTAINED",
                explanation: "Quick thinking! Your device was compromised. Disconnecting prevented data exfiltration. Smart home devices are vulnerable - always have a physical disconnect option."
            },
            {
                text: "Check ARIA's system logs and network connections",
                correct: true,
                points: 220,
                healthImpact: 25,
                feedback: "EXPERT RESPONSE",
                explanation: "You discovered an unauthorized remote connection. Logs showed the attack origin. This evidence helps authorities and prevents future attacks. Always monitor IoT device activity."
            }
        ]
    },
    {
        id: 5,
        type: "DISTRICT: FINANCIAL SECTOR",
        difficulty: 3,
        hasTimer: true,
        timerSeconds: 30,
        text: "You receive a video call from your bank's 'Fraud Department.' The caller's face and voice match the bank manager you met last week. They say suspicious activity was detected and need you to verify transactions by providing your 2FA codes.",
        visual: `📹 INCOMING CALL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 Sarah Chen - Fraud Dept.
   CityBank Official

"We've detected unauthorized 
 access. Read me the 6-digit
 codes from your authenticator
 app to secure your account."

[CALLER ID: VERIFIED ✓]`,
        choices: [
            {
                text: "Read the 2FA codes to help secure my account",
                correct: false,
                points: -100,
                healthImpact: -50,
                feedback: "ACCOUNT DRAINED",
                explanation: "That was an AI deepfake using stolen footage. 2FA codes are NEVER shared with anyone, including your bank. The codes gave attackers real-time access to your accounts."
            },
            {
                text: "End call and contact bank using the number on my card",
                correct: true,
                points: 250,
                healthImpact: 30,
                feedback: "PERFECT PROTOCOL",
                explanation: "Textbook response! The bank confirmed no such call was made. Deepfake technology is sophisticated - always verify through independent, trusted channels. Never share 2FA codes."
            },
            {
                text: "Ask security questions only the real manager would know",
                correct: false,
                points: 50,
                healthImpact: -10,
                feedback: "INSUFFICIENT DEFENSE",
                explanation: "While better than complying, attackers research targets thoroughly. They answered correctly using social media data. The only safe response is to verify through official channels."
            }
        ]
    },
    {
        id: 6,
        type: "DISTRICT: DATA HAVEN",
        difficulty: 3,
        hasTimer: true,
        timerSeconds: 35,
        text: "A mysterious contact offers you leaked corporate data about your employer's unethical practices. They want you to download it via an encrypted link and expose the truth. The whistleblower's identity seems legitimate, but the link requires disabling your antivirus.",
        visual: `🔒 ENCRYPTED MESSAGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FROM: Anonymous Whistleblower
SUBJECT: Corporate Corruption

"I have proof of illegal activity.
 Download: darknet://x7k9m2p
 
 NOTE: Disable AV to decrypt
 
 The public deserves to know."

[PGP SIGNATURE: UNVERIFIED]`,
        choices: [
            {
                text: "Disable antivirus and download the files to expose the truth",
                correct: false,
                points: -90,
                healthImpact: -45,
                feedback: "MALWARE INSTALLED",
                explanation: "The 'leaked data' was ransomware. Legitimate whistleblowers use secure methods that don't require disabling security. This exploited your emotions to compromise your system."
            },
            {
                text: "Report the suspicious contact to cybersecurity team",
                correct: true,
                points: 200,
                healthImpact: 20,
                feedback: "THREAT IDENTIFIED",
                explanation: "The message was a targeted attack using social engineering. Real whistleblowers work with journalists and lawyers, not random employees. Your report helped identify a broader campaign."
            },
            {
                text: "Verify the whistleblower's identity through secure channels first",
                correct: true,
                points: 230,
                healthImpact: 25,
                feedback: "METHODICAL APPROACH",
                explanation: "You attempted verification and found inconsistencies. If you believe in whistleblowing, work with established organizations like journalists or legal advocates who have secure protocols."
            }
        ]
    }
];
