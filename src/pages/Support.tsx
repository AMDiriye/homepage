import { MessageCircle, Mail, Phone, ChevronDown, Clock, Globe, Shield, HelpCircle } from "lucide-react";

import { Button } from "../components/ui/button";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";

export function Support() {
  const faqCategories = [
    {
      title: "Getting Started",
      faqs: [
        {
          question: "Who can apply for an Odola account?",
          answer: "Anyone who is above the age of 18 years old and is a UK-based resident is welcome to apply for an Odola account."
        },
        {
          question: "How do I open an Odola account?",
          answer: "You can open an Odola account and begin enjoying all the benefits in a matter of minutes. Start by downloading the Odola app:\n\nAndroid: Google Play Store\n\niOS: App Store\n\nOnce downloaded, tap the \"Continue with\" button and follow the prompts. You will need to provide basic personal information, such as your name, address, date of birth, and a valid form of identification."
        },
        {
          question: "What documents are required to verify my identity?",
          answer: "To verify your identity, we will need a government-issued photo ID (e.g., driving licence, passport)."
        },
        {
          question: "My verification is pending. What does that mean?",
          answer: "We aim to verify your identity as quickly as possible. Once completed, we will notify you via email. We appreciate your patience."
        },
        {
          question: "My application has been rejected. What happens next?",
          answer: "Your application for an Odola account might have been rejected if your personal documents failed to pass our security criteria, or if the personal information you have submitted does not match your documents. Look out for an email from our customer support team who will be in touch to guide you through the next steps."
        },
        {
          question: "How do I update my personal details?",
          answer: "To edit your personal details you would need to email support@odola.com and send proof of the change such as ID or address."
        },
        {
          question: "How do I enable biometric login (Face ID or fingerprint)?",
          answer: "Once you've successfully created your Odola account, you'll be prompted to set up biometric login using Face ID or your fingerprint. Enabling this feature adds an extra layer of security and allows you to access your account quickly and securely."
        },
        {
          question: "What devices and operating systems does the app support?",
          answer: "The Odola app is available for both iOS and Android devices. You can download it directly from the Apple App Store or Google Play Store. Make sure your device is running a recent version of its operating system to ensure full functionality and security."
        }
      ]
    },
    {
      title: "Domestic Payments",
      faqs: [
        {
          question: "How do I send money to a local bank account?",
          answer: "In the app, go to 'Payments', select 'Bank Transfer', and either add a new recipient or choose from your existing recipients. Enter the amount you want to send and add an optional payment reference. Check that all details are correct, then tap 'Confirm Payment'. Your transfer will be processed and should arrive in your recipient's account shortly."
        },
        {
          question: "What details do I need to make a domestic transfer?",
          answer: "To carry out a domestic transaction to a new recipient, you will need:\n\n• Recipient's Full Name\n• Recipient's Sort Code and Account Number\n• Amount you want to send\n• (Optional) Payment reference to appear on the recipient's bank statement"
        },
        {
          question: "Can I save a recipient's details for future transactions?",
          answer: "Yes — once you've successfully sent a domestic payment, you can save the recipient's details in your account as a \"Recipient\". This makes future transactions faster because you won't need to re-enter their details each time."
        },
        {
          question: "How long do local bank transfers take to arrive?",
          answer: "Domestic transfers take place via the Faster Payments rails, which means the money should reach the receiving bank instantly. In some cases, it can take a few hours."
        },
        {
          question: "How do I view my transaction history or download a statement?",
          answer: "You can view your transaction history in the app under 'Statements; in your Profile Settings. To generate a statement, select the month, then choose 'Generate PDF'. You can save the file by clicking 'Download' once the statement opens."
        },
        {
          question: "Are domestic transactions covered by any protection scheme?",
          answer: "Domestic transactions through Odola use secure, regulated payment networks such as Faster Payments. Your money is safeguarded under e-money regulations, meaning it's held separately from company funds and protected by our FCA-regulated partners."
        },
        {
          question: "Can I set up a Direct Debit?",
          answer: "Yes, simply provide your Odola account number and sort-code to the company you wish to set-up the direct debit payment with - the funds will be automatically debited from your Odola account."
        },
        {
          question: "What happens if my payment fails?",
          answer: "If your transaction shows as 'failed', it means the payment didn't go through. Common reasons include:\n\n• Not enough funds in your account\n• Incorrect recipient details (name, account details)\n• A security check that blocked the transfer\n\nThe funds will not leave your account, and no money will be sent to the recipient.\n\nWhat to do next\n\n• Check your balance\n• Confirm the recipient's details\n• Try the payment again, or contact Odola Support if you need help."
        },
        {
          question: "Are there any fees for domestic transactions?",
          answer: "No. Domestic bank transfers within the UK are completely free - Odola never charges for sending or receiving money locally."
        }
      ]
    },
    {
      title: "Cards",
      faqs: [
        {
          question: "How do I order a physical card?",
          answer: "From the Home screen, go to the 'Cards' tab and select 'Add Physical Card'. Tap 'Continue' and follow the prompts to enter and confirm your delivery address. Your card will be sent to you by first class post. Once it arrives, follow the steps in the app to activate your card."
        },
        {
          question: "How do I activate my virtual card?",
          answer: "Once you have created your Odola account, your virtual card is automatically activated and ready to use for online payments. Navigate to the 'Cards' tab from the Home Screen to view your virtual card details."
        },
        {
          question: "How do I activate my physical card?",
          answer: "Once your physical card arrives, open the app and go to the 'Cards' tab from the Home screen. Swipe to find your physical card widget, then tap 'Activate Card'. Follow the prompts to enter and confirm the last four digits of your card number. Once confirmed, your physical card will be active. For your first in-store purchase, please use chip and PIN to complete the transaction. After that, you can make contactless payments. Online payments will be available immediately after activation."
        },
        {
          question: "How do I request a replacement card?",
          answer: "If your card is damaged, expired, or you believe your card details have been compromised, you can securely request a replacement in the app. From the Home screen, go to the 'Cards' tab and swipe to find the virtual or physical card you want to replace. Tap 'Lock' to prevent any further activity on the card. Then, tap 'New Card', select the reason for replacement, and follow the prompts to confirm your order. If you're replacing a virtual card, your new card will be ready to use immediately. For a physical card, it will be sent to you by First Class post. Your old card will be deactivated and removed from your Cards list once the replacement is issued."
        }
      ]
    },
    {
      title: "International Transfers",
      faqs: [
        {
          question: "What is Global Send?",
          answer: "Global Send lets you send money abroad directly from your Odola Account, with a clear quote upfront — showing the rate, fee, and exactly what your recipient will receive."
        },
        {
          question: "Where can I send money to, and which transfer types are available?",
          answer: "With Odola Global Send, you can send money from the United Kingdom to the following countries and payout methods:\n\n🇨🇲 Cameroon\n• Cash Pickup — Express Union\n• Mobile Wallet Transfer — MTN, Orange\n\n🇬🇭 Ghana\n• Mobile Wallet Transfer — MTN, Airtel, Vodafone\n\n🇮🇳 India\n• Bank Transfer — Available to all major banks\n\n🇰🇪 Kenya\n• Mobile Wallet Transfer — M-Pesa\n\n🇳🇬 Nigeria\n• Bank Transfer — Available to all major banks\n\n🇵🇭 Philippines\n• Cash Pickup — Any MLhuillier or Cebuana branch\n• Bank Transfer — Available to all major banks\n• Mobile Wallet Transfer — GCash\n\n🇸🇴 Somaliland\n• Cash Pickup — Any Juba Express branch\n• Mobile Wallet Transfer — Premier Wallet\n\n🇹🇿 Tanzania\n• Mobile Wallet Transfer — Airtel, M-Pesa\n\n🇺🇬 Uganda\n• Mobile Wallet Transfer — Airtel, MTN\n\n🇿🇼 Zimbabwe\n• Cash Pickup — Any BancABC or Steward Bank branch"
        },
        {
          question: "How can I pay for my transfer?",
          answer: "You can pay for your transfer directly from your Odola Account balance. If your balance isn't enough to cover the amount, the app will prompt you to top up your Odola Account before completing the transfer. Odola currently processes payments only through your account balance — this ensures faster delivery and instant refunds if a transaction fails."
        },
        {
          question: "How much can I send?",
          answer: "The maximum amount you can send depends on the destination country and the transfer type you choose. Each payout partner may have different sending limits, which can vary based on local regulations and network capacity. You'll see the applicable minimum and maximum amount displayed automatically when you enter your transfer details in the Odola app."
        },
        {
          question: "How do I make a transfer?",
          answer: "Make sure you have an Odola Account. If you don't have one yet, please register here.\n\n1. Log in to your Odola app.\n2. Tap Global Send, then select Start New Transfer.\n3. Choose:\n   • The country you want to send money to\n   • The amount you want to send\n   • The receive method (Bank Transfer, Mobile Wallet, or Cash Pickup)\n4. You'll see a live quote showing the fee, exchange rate, and total amount that will be debited from your Odola Account.\n5. Add a new recipient or select an existing one.\n6. Enter your recipient's details (if new) and confirm.\n7. Select your reason for sending.\n8. Review your transaction details, then continue to confirm.\n9. You'll see the full summary before you slide to pay."
        },
        {
          question: "How long will it take for the money to arrive?",
          answer: "In most cases, transfers sent using Odola Global Send arrive within minutes. You'll see the estimated delivery time after selecting the receive method. We aim to complete every transfer within that timeframe; however, some may take longer depending on the payout partner in the destination country. Occasionally, additional steps such as identity verification, payout partner processing delays, or incorrect recipient details may extend delivery time."
        },
        {
          question: "How do I add a new recipient?",
          answer: "Tap Add New Recipient and complete the required fields (these vary by country and transfer method). We validate details in real time (for example, account number format) and, where supported, verify them with the payout network before saving."
        },
        {
          question: "Can I quickly re-send to someone I've paid before?",
          answer: "Yes. Your most recent recipients appear on the Global Send Home screen, and you can tap View All to browse or search your full list of saved recipients."
        },
        {
          question: "Do you verify recipient account numbers?",
          answer: "Where available, Odola verifies the recipient's bank or wallet account before you send, to help reduce the risk of errors or failed transfers."
        },
        {
          question: "Where can my recipient receive my transfer?",
          answer: "They can receive funds through Bank Transfer, Mobile Wallet, or Cash Pickup, depending on the country where they live. The available payout methods and partners may vary by destination — please check your country's transfer options for full details."
        },
        {
          question: "Which payout partners do you use?",
          answer: "We connect to trusted local partners via our vendor network (e.g., GCash, BDO, M-Pesa, Airtel, MTN, Vodafone, JubaExpress, and others depending on the receive country and transfer type). These are subject to change and you'll see the current list during the transfer process."
        },
        {
          question: "What ID does my recipient need to collect cash?",
          answer: "The recipient must present a valid government-issued ID and the Odola cash pickup reference number at the selected cash pickup partner."
        },
        {
          question: "Will I see exactly what my recipient will get?",
          answer: "Yes. When using Odola Global Send, you'll always see the exact amount your recipient will receive before confirming your transfer. You can enter either the amount you want to send or the amount your recipient should receive, and the other value will automatically update using the current live quote."
        },
        {
          question: "How are Odola's exchange rates and fees set?",
          answer: "Rates are based on live market prices plus a small markup. You'll always see the rate before confirming your transfer. Odola shows fixed fees upfront. The total cost and amount your recipient will receive are clearly displayed before you confirm."
        },
        {
          question: "Do quotes expire?",
          answer: "Yes — every live quote has an expiry time. If your quote expires before you complete payment, you'll be prompted to refresh it without losing your transfer details. Completing your transfer before the expiry time locks the exchange rate for that transfer."
        },
        {
          question: "Why hasn't my recipient received the money yet?",
          answer: "Sometimes there may be delays due to:\n• Incorrect recipient details\n• Local payout partner processing times\n• Network or compliance checks\n\nYou can track the status in-app or contact Support if it takes longer than expected."
        },
        {
          question: "How can I track my transfer?",
          answer: "You can view your transfer status anytime in your Odola app, go to Global Send and under Transfers. You'll see real-time updates such as Processing, Failed, Cash Pickup Ready, or Completed."
        },
        {
          question: "What do the different transfer statuses mean?",
          answer: "Created: We've received your transfer and it's being reviewed.\n\nProcessing: Funds are being sent to your recipient.\n\nReady for Cash Pickup: Funds are available for your recipient to collect from your selected cash pickup network.\n\nCompleted: The transfer was successfully delivered.\n\nFailed: The transfer couldn't be completed, and your funds have been returned to your Odola Account."
        },
        {
          question: "What happens if the recipient details don't pass checks?",
          answer: "If the receiving bank or mobile wallet rejects the recipient's details, or if a verification check fails, you'll see a clear message in the app. You can then correct the information and resubmit your transfer."
        },
        {
          question: "Why is my transfer taking longer than expected?",
          answer: "Transfers may take longer due to payout partner delays or additional compliance checks. You'll be notified if we need further information."
        },
        {
          question: "Why is my transfer held for review?",
          answer: "Some transfers are reviewed for risk or compliance reasons. If your transfer is approved, it will continue processing automatically. If it's rejected, the full amount will be returned to your Odola Account balance. We'll keep you updated through in-app notifications."
        },
        {
          question: "Can I cancel my transfer?",
          answer: "You can request a cancellation only for cash pickup transfers still marked as Ready for Cash Pickup. Once the funds have been collected, cancellations are no longer possible."
        },
        {
          question: "What happens if my transfer fails?",
          answer: "If your transfer fails, the full amount is automatically refunded to your Odola Account."
        },
        {
          question: "Are there any fees for refunds or cancellations?",
          answer: "No — Odola does not charge additional fees for failed or refunded transfers."
        },
        {
          question: "How long does a refund take to appear?",
          answer: "Refunds usually appear instantly in your Odola Account."
        },
        {
          question: "Where can I find my transfer history?",
          answer: "In your Odola app, go to Global Send → Transfers → View All. You'll see a list of all your transfers, showing the recipient's name, date of transfer, and current status."
        },
        {
          question: "How do I contact Odola Support about a transfer?",
          answer: "You can reach us directly from the transfer screen by tapping Help icon, or contact us via Email: support@odola.com."
        },
        {
          question: "What details should I provide when reporting a transfer issue?",
          answer: "Include:\n• Your Name\n• Your transfer ID\n• Recipient country and method\n• Date and amount sent\n• A brief description of the issue (e.g., funds not received, wrong details)\n\nThis helps our Support Team resolve your issue faster."
        }
      ]
    },
    {
      title: "Gold Investing",
      faqs: [
        {
          question: "What is an Odola Gold account?",
          answer: "Odola Gold account lets you buy and sell physical gold and see your holdings in grams and a live GBP equivalent."
        },
        {
          question: "Who is eligible?",
          answer: "You'll need an existing Odola account (and to have passed Odola's standard KYC checks) to create a Gold account."
        },
        {
          question: "Who provides the service?",
          answer: "Odola Ltd (UK) provides the app and your e-money account (issued by PayrNet Limited (Railsr), an FCA-authorised e-money institution). Odola FZCO (Dubai), a DMCC-licensed entity, runs the gold buying and selling inside the app."
        },
        {
          question: "Is Gold regulated or FSCS-protected?",
          answer: "Gold itself isn't a UK-regulated product and isn't covered by the UK Financial Services Compensation Scheme (FSCS). Your e-money balance in the Odola app is safeguarded under UK e-money rules by Railsr; this is separate from gold."
        },
        {
          question: "How do I open a Gold account?",
          answer: "Open the Odola app and go to the 'Gold' tab from the navigation bar. From there, follow the prompts to open your account and start buying and selling gold. Remember to read the full Gold terms and risk disclosures in the main Terms and Conditions page."
        },
        {
          question: "Do I own physical gold?",
          answer: "Yes—when you buy, you obtain title to specific bullion that's identified and recorded on DMCC Tradeflow (a central registry). Ownership and (constructive) possession are evidenced by an electronic Tradeflow warrant in your name."
        },
        {
          question: "Where is the gold stored?",
          answer: "In DMCC-approved, fully insured vaults in the UAE. Vault insurance protects against physical loss or damage of stored metal (it doesn't cover price movements)."
        },
        {
          question: "Is my gold pooled or allocated?",
          answer: "Allocated. Odola FZCO holds identified bars and records your title via DMCC Tradeflow warrants."
        },
        {
          question: "What are the fees?",
          answer: "We show all charges up front in-app (e.g., spread, storage, and/or a transaction fee if applicable). If fees change, we'll notify you in line with our usual notice periods."
        },
        {
          question: "What's the minimum I can buy or sell?",
          answer: "The app will show you the current minimum and maximum limits based on your region and account."
        },
        {
          question: "How fast are transactions?",
          answer: "Once you confirm your gold purchase order, your Odola current account is debited/credited instantly and your grams are updated straight away, subject to system availability."
        },
        {
          question: "Can trading be paused?",
          answer: "Yes. We may pause buying/selling during maintenance or in extreme market conditions."
        },
        {
          question: "Can I take physical delivery?",
          answer: "Physical delivery isn't currently supported in the app. Manual pickup of your gold from the DMCC may be possible - please contact our Support team to discuss this."
        },
        {
          question: "Will I get statements or a transaction history?",
          answer: "Yes. Your Gold home shows your live grams, GBP equivalent, and recent transactions. You can open each transaction to view details and see your full history."
        },
        {
          question: "What risks should I know about?",
          answer: "Gold prices can go down as well as up, so you might get back less than you put in. Vault insurance covers physical loss or damage to stored metal, not market price moves."
        },
        {
          question: "Do you provide investment or tax advice?",
          answer: "No. Information in the app is general only. You should assess whether gold is right for you and seek professional advice if needed."
        },
        {
          question: "Which laws apply?",
          answer: "Your Odola app and e-money account remain under our UK-law terms with Railsr (please see main T&Cs). The commodity record and transfers on DMCC Tradeflow follow Dubai/UAE law under the Tradeflow rules."
        },
        {
          question: "How do I complain or get help?",
          answer: "Please email support@odola.com. We'll work to resolve your concern as quickly as possible in line with our complaints process."
        },
        {
          question: "How do you use my data for Gold?",
          answer: "We use the data you provided when opening your Odola account to set up and service Gold and to meet legal/AML duties, as explained in our Privacy Policy."
        }
      ]
    },
    {
      title: "Security and Regulation",
      faqs: [
        {
          question: "Is Odola regulated?",
          answer: "Yes. Odola Ltd is a distributor of PayrNet Ltd (09883437), which is authorised by the Financial Conduct Authority to provide payment services (FRN 900594). This means your money is protected through safeguarding requirements."
        },
        {
          question: "How is my money protected?",
          answer: "Every penny in your Odola account is safeguarded in a secure account with an authorised bank or covered through an insurance policy or similar guarantee. This means your funds are protected and separate from Odola's operating funds."
        },
        {
          question: "How do you protect my personal information?",
          answer: "We use bank-level encryption and security measures to protect your personal and financial information. We're registered with the Information Commissioner's Office (ICO) and comply with UK data protection regulations. We never share your data with third parties without your consent."
        },
        {
          question: "What should I do if I suspect fraud or unauthorised activity?",
          answer: "If you have any security concerns, we advise you to first lock your card to prevent any further suspicious transactions. Click on the \"card\" button from your home screen and click \"lock\" to do this. Contact customer support and we will guide you through the next steps to secure your account and investigate the suspicious activity."
        },
        {
          question: "Is my personal information secure?",
          answer: "Yes. We take your privacy seriously.\n\nAll your personal and payment data is encrypted when it's stored and transmitted.\n\nWe use secure servers hosted in certified data centres.\n\nOnly authorised staff can access your information, and we regularly review access controls.\n\nWe comply with UK data protection law (UK GDPR) and never sell your information to anyone."
        },
        {
          question: "How do you protect my account from fraud?",
          answer: "We use multiple layers of protection, including:\n\nMulti-factor authentication (MFA) when you log in or make payments.\n\nReal-time fraud monitoring that checks for suspicious activity.\n\nAutomatic alerts if we notice unusual logins or transactions.\n\nIf we ever suspect fraud, we'll contact you immediately and may temporarily pause transactions to keep your account safe."
        },
        {
          question: "What should I do if I think I've been scammed or my account has been hacked?",
          answer: "Please contact us as soon as possible through our support team or using the \"Report a problem\" option in the app/portal.\n\nWe'll:\n• Secure your account,\n• Investigate what happened, and\n• Help you recover any affected funds where possible.\n\nYou should also change your password right away and review recent transactions."
        },
        {
          question: "How can I protect myself from online fraud?",
          answer: "Here are some quick tips:\n\nNever share your password, PIN or verification code with anyone ��� not even us.\n\nAlways log in directly through our website or app — don't click on links in unexpected emails or messages.\n\nCheck that our website address starts with https:// and shows a padlock icon.\n\nIf something feels suspicious, stop and contact us first.\n\nWe'll never ask for your full password or PIN by email, phone, or message."
        },
        {
          question: "Do you work with third-party providers (like banks or payment processors)?",
          answer: "Yes — we partner with trusted, regulated banks and technology providers to process payments and store data securely.\n\nBefore working with any partner, we check their security standards, compliance, and financial stability.\n\nWe also monitor them regularly to ensure they continue to meet our safety requirements."
        },
        {
          question: "How often do you test your systems and security?",
          answer: "We regularly:\n\nRun security tests and independent audits of our systems,\n\nUpdate and patch our software, and\n\nReview our controls to stay ahead of new threats.\n\nOur systems are monitored 24/7 to detect and respond to potential issues quickly."
        },
        {
          question: "What should I do if I lose my card or device?",
          answer: "You can freeze your card instantly from your app or online account.\n\nIf your phone is lost or stolen, log in from another device and change your password, or contact us for help.\n\nWe'll make sure your account is secure before issuing replacements or unblocking access."
        },
        {
          question: "How do you ensure business continuity?",
          answer: "We have detailed business continuity and disaster-recovery plans to keep your services running, even if there's an outage, cyber-attack or other disruption.\n\nOur systems are hosted in multiple secure locations, with backup procedures to restore operations quickly."
        },
        {
          question: "What happens to my money if Odola stops trading?",
          answer: "If we ever ceased operations, your safeguarded funds would be returned to you as soon as possible.\n\nIndependent administrators would manage the process to ensure your money is returned securely and fairly."
        },
        {
          question: "How often should I update my password?",
          answer: "We recommend changing your password every few months and using a unique, strong password that includes a mix of letters, numbers and symbols.\n\nAvoid reusing passwords across websites — using a password manager can help keep them safe."
        },
        {
          question: "How does Odola safeguard customer money?",
          answer: "When you add money to your account, it's held in a dedicated safeguarding account at a reputable UK or EEA bank.\n\nThese funds are kept completely separate from our own company funds.\n\nIf we ever stopped trading, your safeguarded funds would be returned to you.\n\nThis is different from a bank's Financial Services Compensation Scheme (FSCS), but offers protection under FCA safeguarding rules."
        },
        {
          question: "Are my funds covered by the FSCS?",
          answer: "No — the FSCS (Financial Services Compensation Scheme) applies to banks and certain investment products.\n\nOdola safeguards customer funds under FCA electronic money regulations, meaning your money is held separately and protected, but it is not covered by the FSCS."
        },
        {
          question: "What is Know Your Customer (KYC)? Why do you need my ID?",
          answer: "KYC (\"Know Your Customer\") helps us confirm your identity and protect you from fraud and financial crime.\n\nWe ask for ID such as a passport or driver's licence and sometimes proof of address before you can use our services.\n\nThese checks are required by UK law and help prevent money laundering, terrorist financing, and identity theft.\n\nYour information is always stored securely and handled in line with UK GDPR."
        },
        {
          question: "How does Odola prevent money laundering and financial crime?",
          answer: "We have strict Anti-Money-Laundering (AML) and Counter-Terrorist-Financing (CTF) procedures, including:\n\nKYC checks on all customers and business partners\n\nOngoing monitoring of transactions to detect suspicious activity\n\nSanctions screening against UK and international watchlists\n\nStaff training and independent reviews of our AML systems\n\nIf we ever suspect unusual activity, we're legally obliged to investigate and, if needed, report it to the National Crime Agency (NCA)."
        },
        {
          question: "How does Odola protect my personal data?",
          answer: "We fully comply with the UK GDPR and Data Protection Act 2018.\n\nThis means:\n\nWe only collect information needed to provide our services.\n\nWe never sell your data.\n\nYou can request a copy of your data or ask for it to be deleted at any time.\n\nWe use strong encryption and secure systems to protect your information.\n\nFor details, see our Privacy Policy."
        },
        {
          question: "What happens if Odola changes ownership or stops operating?",
          answer: "If ownership changes, your money remains safeguarded and secure.\n\nIf we were ever to stop trading, independent administrators would oversee returning all safeguarded funds to customers in accordance with FCA safeguarding rules.\n\nWe also maintain a wind-down plan to ensure customer funds and data are handled safely in any such event."
        },
        {
          question: "How are complaints handled?",
          answer: "We want every customer to be satisfied. If something goes wrong:\n\nContact our support team at complaints@odola.com.\n\nWe'll investigate and reply within 15 business days (or up to 35 if complex).\n\nIf you're not happy with our response, you can contact the Financial Ombudsman Service for free, independent help.\n\nSee our Complaints Policy for full details."
        },
        {
          question: "Do you share my information with third parties?",
          answer: "Only when necessary – for example, with:\n\nBanks or payment networks to process your transactions,\n\nIdentity-verification partners for KYC, or\n\nRegulators and law-enforcement agencies when legally required.\n\nAll partners are vetted for security and compliance, and we have contracts in place to protect your information."
        },
        {
          question: "How do you ensure your partners and service providers are compliant?",
          answer: "We perform due diligence on every partner before working with them, checking:\n\nRegulatory status\n\nFinancial soundness\n\nData-security controls\n\nAML and sanctions procedures\n\nWe also monitor partners regularly and have the right to audit or terminate relationships if standards are not met."
        },
        {
          question: "How do you handle sanctions or politically exposed persons (PEP) screening?",
          answer: "We screen all customers, transactions, and beneficiaries against UK and international sanctions lists and identify politically exposed persons (PEPs).\n\nThis helps prevent misuse of our services and ensures we comply with all relevant sanctions laws."
        },
        {
          question: "Do you report transactions to regulators?",
          answer: "Yes, when required.\n\nWe may report suspicious or high-risk activity to the National Crime Agency (NCA) or the Financial Conduct Authority (FCA) as part of our legal obligations under the Money Laundering Regulations 2017."
        },
        {
          question: "How do I know I'm using a legitimate Odola service?",
          answer: "Always check you're on our official website: https://www.odola.com (with a padlock icon).\n\nIf you're unsure about an email, message, or call claiming to be from us, please contact security@odola.com before taking any action.\n\nWe'll confirm what's genuine."
        }
      ]
    },
    {
      title: "Your Account",
      faqs: [
        {
          question: "How do I view my transaction history or download a statement?",
          answer: "You can view your transaction history in the app under \"Statements\" in your Profile Settings. To generate a statement, select the month, then choose \"Generate PDF\". You can save the file by clicking \"Download\" once the statement opens."
        },
        {
          question: "How do I send money to a local bank account?",
          answer: "In the app, go to Payments, select Bank Transfer, and either add a new recipient or choose from your existing recipients. Enter the amount you want to send and add an optional payment reference. Check that all details are correct, then tap Confirm Payment. Your transfer will be processed and should arrive in your recipient's account shortly."
        },
        {
          question: "How do I top up my Odola account?",
          answer: "To add funds to your Odola account, simply open the app, tap Add Money, and follow the prompts. You can top up via bank transfer or debit card. Your balance will usually update within a few minutes, though bank transfers may take 1-3 business days."
        }
      ]
    }
  ];

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Support",
      description: "support@odola.com",
      availability: "Response within 24 hours",
      action: "Send Email",
      color: "from-[#335CFF] to-[#335CFF]/80"
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "+44 20 3879 9975",
      availability: "Mon-Fri, 9am-6pm GMT",
      action: "Call Now",
      color: "from-[#EAC86A] to-[#EAC86A]/80"
    }
  ];

  const helpTopics = [
    { icon: Globe, title: "Sending Money Abroad", count: "12 articles" },
    { icon: Shield, title: "Account Security", count: "8 articles" },
    { icon: HelpCircle, title: "Gold Investing", count: "10 articles" },
    { icon: Clock, title: "Transfer Times", count: "6 articles" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#101418] via-[#003049] to-[#101418] text-white pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-10 w-96 h-96 bg-[#27D163] rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#335CFF] rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl mb-6">
              How can we help you?
            </h1>
            <p className="text-xl text-gray-300">
              Get answers to your questions or connect with our support team
            </p>
          </div>
        </div>
      </section>

      {/* Popular Help Topics */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">
              Popular Help Topics
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
            {helpTopics.map((topic, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-8 text-center hover:border-[#27D163] cursor-pointer shadow-sm"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#27D163]/10 flex items-center justify-center mx-auto mb-6">
                  <topic.icon className="h-8 w-8 text-[#27D163]" />
                </div>
                <h3 className="text-gray-900 mb-2">{topic.title}</h3>
                <p className="text-sm text-gray-600">{topic.count}</p>
              </div>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-gray-600">
                Find quick answers to common questions
              </p>
            </div>

            <div className="space-y-8">
              {faqCategories.map((category, categoryIndex) => (
                <div key={categoryIndex}>
                  <h3 className="text-2xl text-gray-900 mb-4 pb-3 border-b-2 border-[#27D163]">
                    {category.title}
                  </h3>
                  <Accordion type="single" collapsible className="space-y-3">
                    {category.faqs.map((faq, faqIndex) => (
                      <AccordionItem
                        key={faqIndex}
                        value={`${categoryIndex}-${faqIndex}`}
                        className="bg-[#F5F5F0] rounded-xl px-6 border-none"
                      >
                        <AccordionTrigger className="text-left hover:no-underline py-5">
                          <span className="text-gray-900">
                            {faq.question}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600 pb-4 leading-relaxed whitespace-pre-line">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-[#F5F5F0]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-lg text-gray-600">
              Choose the best way to reach us
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-10 shadow-sm border border-gray-200 text-center"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${method.color} flex items-center justify-center mx-auto mb-6`}>
                  <method.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-gray-900 mb-3">
                  {method.title}
                </h3>
                <p className="text-gray-900 mb-4">
                  {method.description}
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mb-8">
                  <Clock className="h-4 w-4" />
                  {method.availability}
                </div>
                <Button className="w-full bg-[#27D163] hover:bg-[#1FBA54] text-white rounded-xl">
                  {method.action}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
