import { Shield, Lock, Eye, Database, Users, Mail, FileText, Globe, Clock } from "lucide-react";

export function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-[#F5F5F0] to-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#27D163]/10 text-[#003049] rounded-full mb-6">
            <Shield className="w-3.5 h-3.5" />
            <span className="text-xs">Privacy and Data Protection</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl text-gray-900 mb-6">
            Privacy Policy
          </h1>
          
          <p className="text-sm text-gray-500 mb-8">
            Last updated: October 31, 2025
          </p>

          {/* At a Glance */}
          <div className="p-6 md:p-8 bg-white border-2 border-[#27D163]/20 rounded-2xl">
            <h2 className="text-xl text-gray-900 mb-4">
              At a glance
            </h2>
            
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                <strong>Who we are</strong> – Odola Ltd is a UK-based financial services company empowering customers with better financial services via our mobile app.
              </p>
              <p>
                <strong>Why we collect data</strong> – To open your account, keep it safe, meet the law and, if you agree, tell you about new Odola features.
              </p>
              
              <div className="mt-4">
                <p className="text-gray-900 mb-2">Key facts:</p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>We never sell your data.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>We keep your information in the UK or apply strict safeguards if it ever leaves.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>You're in control – you can see, download or ask us to delete your data.</span>
                  </li>
                </ul>
              </div>
              
              <p className="pt-4">
                <strong>Need help?</strong> Email{" "}
                <a href="mailto:privacy@odola.com" className="text-[#27D163] hover:text-[#1FBA54] transition-colors">
                  privacy@odola.com
                </a>
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-600 leading-relaxed">
            <p>
              For the purposes of these laws, Odola Ltd (Company No. 16180580) with registered office at 9th Floor, 107 Cheapside, London, EC2V 6DN, is the data controller of the personal data described in this Policy. This Privacy Policy has been prepared in compliance with the UK General Data Protection Regulation (UK GDPR), the Data Protection Act 2018, and the Privacy and Electronic Communications Regulations (PECR). We are committed to protecting your privacy and handling your personal information in a fair, transparent, and secure manner.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="space-y-12">
            
            {/* Section 1 - Who this notice covers */}
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#27D163]/10 border border-[#27D163]/20 flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-[#27D163]" />
                </div>
                <div>
                  <h2 className="text-2xl text-gray-900 mb-3">
                    1. Who this notice covers
                  </h2>
                </div>
              </div>
              
              <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
                <p>
                  This notice applies to anyone who uses the Odola app and our marketing website. By creating or using an Odola account you agree to the practices below. If anything is unclear, please contact the Odola Support team for guidance.
                </p>
                
                <div className="pl-4 border-l-2 border-[#27D163]/30 mt-4">
                  <p className="text-gray-900 mb-2">1.1 Who can use Odola?</p>
                  <p className="text-sm text-gray-600">
                    Odola is not for people under 18. We do not knowingly collect children's data and will delete it if we discover it. Parents can contact us at the address above to remove a child's data.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 2 - The data we collect */}
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#335CFF]/10 border border-[#335CFF]/20 flex items-center justify-center flex-shrink-0">
                  <Database className="w-5 h-5 text-[#335CFF]" />
                </div>
                <div>
                  <h2 className="text-2xl text-gray-900 mb-3">
                    2. The data we collect
                  </h2>
                </div>
              </div>
              
              <div className="ml-14 space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full border border-gray-200 rounded-lg">
                    <thead>
                      <tr className="bg-[#F5F5F0]">
                        <th className="px-4 py-3 text-left text-sm text-gray-900 border-b border-gray-200">Category</th>
                        <th className="px-4 py-3 text-left text-sm text-gray-900 border-b border-gray-200">Examples</th>
                        <th className="px-4 py-3 text-left text-sm text-gray-900 border-b border-gray-200">Why we need it</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      <tr className="border-b border-gray-200">
                        <td className="px-4 py-3 text-gray-900">Identification</td>
                        <td className="px-4 py-3 text-gray-700">Name, date of birth, ID document and a selfie/video (biometric data)</td>
                        <td className="px-4 py-3 text-gray-700">To prove who you are</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="px-4 py-3 text-gray-900">Contact</td>
                        <td className="px-4 py-3 text-gray-700">Email, phone, address</td>
                        <td className="px-4 py-3 text-gray-700">Send statements and security alerts</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="px-4 py-3 text-gray-900">Account</td>
                        <td className="px-4 py-3 text-gray-700">Sort code, account number, debit-card PAN, balance, transactions</td>
                        <td className="px-4 py-3 text-gray-700">Provide and protect your account</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="px-4 py-3 text-gray-900">Usage</td>
                        <td className="px-4 py-3 text-gray-700">Log-ins, device and IP</td>
                        <td className="px-4 py-3 text-gray-700">Improve app and spot fraud</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="px-4 py-3 text-gray-900">Communications</td>
                        <td className="px-4 py-3 text-gray-700">Chats, emails, call recordings</td>
                        <td className="px-4 py-3 text-gray-700">Customer support and training</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-gray-900">Third-party checks</td>
                        <td className="px-4 py-3 text-gray-700">Sanctions flags and PEP Screening</td>
                        <td className="px-4 py-3 text-gray-700">Meet AML and KYC rules</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                <p className="text-gray-700 leading-relaxed pt-2">
                  We do not seek special-category data such as health or ethnicity. If you choose to share it, we'll handle it carefully and may ask for consent.
                </p>
              </div>
            </div>

            {/* Section 3 - How we use your data */}
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#EAC86A]/10 border border-[#EAC86A]/20 flex items-center justify-center flex-shrink-0">
                  <Eye className="w-5 h-5 text-[#EAC86A]" />
                </div>
                <div>
                  <h2 className="text-2xl text-gray-900 mb-3">
                    3. How we use your data (and the legal bases)
                  </h2>
                </div>
              </div>
              
              <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
                <p>
                  <strong>Running your account</strong> – in keeping with our contractual obligations, we open, operate and service your Odola products using the data you have consensually provided.
                </p>
                
                <p>
                  <strong>Safety and compliance</strong> – We have a legal obligation and public interest to verify identity, fight fraud and money-laundering.
                </p>
                
                <p>
                  <strong>Improve Odola</strong> – we have a legitimate interest to analyse anonymised usage to fix bugs and build new features that make Odola work better for you.
                </p>
                
                <p>
                  <strong>Talk to you</strong> – in keeping with our contractual obligations and legitimate interest, we will send statements, updates and security warnings to keep you in the loop.
                </p>
                
                <p>
                  <strong>Marketing</strong> – emails or push messages about Odola features only with your consent (or the PECR soft-opt-in for existing customers). You can opt out at any time by clicking unsubscribe.
                </p>
                
                <p className="pt-2">
                  Automated tools (including AI) help us flag risky activity, but a trained specialist always reviews any decision that could significantly affect you. You can ask for human review or to challenge a decision.
                </p>
              </div>
            </div>

            {/* Section 4 - Sharing your data */}
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#003049]/10 border border-[#003049]/20 flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-[#003049]" />
                </div>
                <div>
                  <h2 className="text-2xl text-gray-900 mb-3">
                    4. Sharing your data
                  </h2>
                </div>
              </div>
              
              <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
                <p>
                  We never sell your information. We only share it with:
                </p>
                
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>Trusted service partners who host our platform, deliver SMS/email, print cards or run ID checks – all under contracts that keep your data safe.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>Regulators, courts or law-enforcement when the law says we must.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>Fraud-prevention and credit-reference agencies to confirm identity and protect the financial system.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>Other Odola group companies on a need-to-know basis.</span>
                  </li>
                </ul>

                <div className="pl-4 border-l-2 border-[#27D163]/30 mt-6">
                  <p className="text-gray-900 mb-2">4.1 International transfers</p>
                  <p className="text-sm text-gray-600">
                    Most data sits on servers in the UK. Some suppliers (for example cloud hosting) are in the EEA. When we transfer data abroad we rely on one of: An adequacy decision (EEA) - The UK Addendum to the EU Standard Contractual Clauses or the UK IDTA - Binding corporate rules adopted by our supplier. We keep a list of international transfers – ask us if you'd like to see it.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 5 - How long we keep your data */}
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#27D163]/10 border border-[#27D163]/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-[#27D163]" />
                </div>
                <div>
                  <h2 className="text-2xl text-gray-900 mb-3">
                    5. How long we keep your data
                  </h2>
                </div>
              </div>
              
              <div className="ml-14 space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full border border-gray-200 rounded-lg">
                    <thead>
                      <tr className="bg-[#F5F5F0]">
                        <th className="px-4 py-3 text-left text-sm text-gray-900 border-b border-gray-200">Record type</th>
                        <th className="px-4 py-3 text-left text-sm text-gray-900 border-b border-gray-200">How long we keep it</th>
                        <th className="px-4 py-3 text-left text-sm text-gray-900 border-b border-gray-200">Statutory / business reason</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      <tr className="border-b border-gray-200">
                        <td className="px-4 py-3 text-gray-900">Customer profile and ID documents</td>
                        <td className="px-4 py-3 text-gray-700">5 years after account closure</td>
                        <td className="px-4 py-3 text-gray-700">UK Money-Laundering Regulations</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="px-4 py-3 text-gray-900">Transaction records</td>
                        <td className="px-4 py-3 text-gray-700">7 years</td>
                        <td className="px-4 py-3 text-gray-700">Taxes, audits, AML</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="px-4 py-3 text-gray-900">Customer-service chats and call recordings</td>
                        <td className="px-4 py-3 text-gray-700">6 years</td>
                        <td className="px-4 py-3 text-gray-700">Quality, dispute resolution</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="px-4 py-3 text-gray-900">Marketing preferences (opt-out list)</td>
                        <td className="px-4 py-3 text-gray-700">Indefinite</td>
                        <td className="px-4 py-3 text-gray-700">Honour your choice</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="px-4 py-3 text-gray-900">Device and usage logs</td>
                        <td className="px-4 py-3 text-gray-700">2 years</td>
                        <td className="px-4 py-3 text-gray-700">Security and troubleshooting</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-gray-900">Anonymised or aggregated data</td>
                        <td className="px-4 py-3 text-gray-700">No personal data – can be kept indefinitely</td>
                        <td className="px-4 py-3 text-gray-700">Analytics</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                <p className="text-gray-700 leading-relaxed pt-2">
                  We delete or irreversibly anonymise your data once these periods expire. You can ask for more detail at any time.
                </p>
              </div>
            </div>

            {/* Section 6 - Cookies */}
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#335CFF]/10 border border-[#335CFF]/20 flex items-center justify-center flex-shrink-0">
                  <Globe className="w-5 h-5 text-[#335CFF]" />
                </div>
                <div>
                  <h2 className="text-2xl text-gray-900 mb-3">
                    6. Cookies and similar tech
                  </h2>
                </div>
              </div>
              
              <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Our mobile app does not use tracking cookies or ad SDKs. The Odola website uses essential cookies to make the site work and, with your consent, optional analytics cookies. For full details see our Cookie Policy and banner at first visit.
                </p>
              </div>
            </div>

            {/* Section 7 - Your rights */}
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#EAC86A]/10 border border-[#EAC86A]/20 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-[#EAC86A]" />
                </div>
                <div>
                  <h2 className="text-2xl text-gray-900 mb-3">
                    7. Your rights
                  </h2>
                </div>
              </div>
              
              <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
                <p>
                  You can:
                </p>
                
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span><strong>Access</strong> – get a copy of the data we hold.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span><strong>Correct</strong> – fix inaccurate information.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span><strong>Delete</strong> – ask us to erase data we no longer need.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span><strong>Restrict</strong> – pause certain processing.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span><strong>Object</strong> – especially to direct marketing.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span><strong>Port</strong> – move data you gave us to another provider.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span><strong>Challenge automated decisions</strong> – request human review.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span><strong>Withdraw consent</strong> – at any time, where consent is the basis.</span>
                  </li>
                </ul>
                
                <p className="pt-4">
                  We usually reply within one month. To exercise a right, email{" "}
                  <a href="mailto:privacy@odola.com" className="text-[#27D163] hover:text-[#1FBA54] transition-colors">
                    privacy@odola.com
                  </a>.
                </p>
              </div>
            </div>

            {/* Section 8 - Keeping your data safe */}
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#003049]/10 border border-[#003049]/20 flex items-center justify-center flex-shrink-0">
                  <Lock className="w-5 h-5 text-[#003049]" />
                </div>
                <div>
                  <h2 className="text-2xl text-gray-900 mb-3">
                    8. Keeping your data safe
                  </h2>
                </div>
              </div>
              
              <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
                <p>
                  We use encryption at rest and in transit, multi-factor log-ins, strict access controls, 24/7 monitoring and regular penetration tests. You can help by keeping your device secure and never sharing your PIN.
                </p>
              </div>
            </div>

            {/* Section 9 - Complaints */}
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#27D163]/10 border border-[#27D163]/20 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-[#27D163]" />
                </div>
                <div>
                  <h2 className="text-2xl text-gray-900 mb-3">
                    9. Complaints
                  </h2>
                </div>
              </div>
              
              <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
                <p>
                  We hope we can resolve any concern. If not, you can complain to the Information Commissioner's Office at{" "}
                  <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-[#27D163] hover:text-[#1FBA54] transition-colors">
                    ico.org.uk
                  </a>{" "}
                  or on 0303 123 1113. If you live in the EEA you may complain to your local authority.
                </p>
              </div>
            </div>

            {/* Section 10 - Changes */}
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#335CFF]/10 border border-[#335CFF]/20 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-[#335CFF]" />
                </div>
                <div>
                  <h2 className="text-2xl text-gray-900 mb-3">
                    10. Changes to this notice
                  </h2>
                </div>
              </div>
              
              <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
                <p>
                  We'll post any changes in-app and on our website. If the update is significant, we'll email or notify you. The date at the top tells you when we last changed the notice.
                </p>
              </div>
            </div>

          </div>

          {/* Closing */}
          <div className="mt-16 p-8 bg-gradient-to-br from-[#27D163]/5 to-[#335CFF]/5 border border-[#27D163]/20 rounded-2xl text-center">
            <p className="text-lg text-gray-900">
              Thank you for choosing Odola.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
