import { Shield, FileText, Globe, AlertCircle, DollarSign } from "lucide-react";

export function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-[#F5F5F0] to-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#335CFF]/10 text-[#003049] rounded-full mb-6">
            <FileText className="w-3.5 h-3.5" />
            <span className="text-xs">Legal Terms</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl text-gray-900 mb-6">
            Odola Ltd Terms and Conditions
          </h1>
          
          <p className="text-sm text-gray-500">
            Updated: 16.10.2025
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="space-y-12">
            
            {/* Introduction */}
            <div>
              <h2 className="text-2xl text-gray-900 mb-4">
                Introduction
              </h2>
              
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  These Terms and Conditions govern your use of our products and services, including digital banking tools and card issuance powered through our regulated partner, PayrNet Limited.
                </p>
                
                <p>
                  By accessing or using our services via the Odola app,  you agree to be bound by the terms set forth below, including PayrNet Limited Terms and Conditions. Parties to the agreement are:
                </p>
                
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>You, the account holder.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>Odola Ltd (Company No. 16180580), acting as a Distributor of PayrNet Limited.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>PayrNet Limited (company number 09883437), authorised by the Financial Conduct Authority as an Electronic Money Institution (firm reference 900594), trades under the brand name 'Railsr' for certain services. In these Terms, we refer to PayrNet Limited as 'Railsr'.</span>
                  </li>
                </ul>
                
                <p className="pt-4">
                  Odola Ltd. offers a range of services, enabling users to:
                </p>
                
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>View past transaction conducted on Odola</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>Make and receive payments within the UK utilizing the Faster Payment System</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>Hold a balance and keep funds safely stored as electronic money (not a bank deposit).</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>Check your account balance within the Odola app</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>Receive and use a debit card</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27D163] flex-shrink-0 mt-2" />
                    <span>In-app statements</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Odola Services */}
            <div>
              <h2 className="text-2xl text-gray-900 mb-4">
                Odola Services and Legal Structure
              </h2>
              
              <div className="text-gray-700 leading-relaxed">
                <p>
                  Odola Ltd acts as a distributor of Railsr. Your account is issued and operated by Railsr, who is responsible for safeguarding your funds and providing payment services under the applicable regulatory framework. These services are accessed via the Odola app.
                </p>
              </div>
            </div>

            {/* Fees Support */}
            <div>
              <h2 className="text-2xl text-gray-900 mb-4">
                Fees, Support and Dispute Resolution
              </h2>
              
              <div className="text-gray-700 leading-relaxed space-y-4">
                <p>
                  You may be subject to service fees in accordance with your agreement with Odola or any third-party arrangements disclosed within the platform. Payment terms and dispute timelines are governed by your specific onboarding documentation and our standard payment policies.
                </p>
                
                <p>
                  Support requests, service cancellation, transaction disputes, and fraud reports should be directed through the Odola platform's support channels. For escalations related to your account with Railsr, we will assist you in contacting them as appropriate.
                </p>
              </div>
            </div>

            {/* PayrNet Terms - Main Section */}
            <div className="border-t-2 border-[#27D163]/20 pt-8">
              <div className="p-6 bg-[#F5F5F0] rounded-xl mb-8">
                <h2 className="text-2xl text-gray-900 mb-2">
                  PayrNet Terms and Conditions for Electronic Money and Card Services
                </h2>
              </div>

              {/* Your agreement with us */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Your agreement with us
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    <strong>What this agreement covers.</strong> These are the terms and conditions for your account with us (the "Account"), the use of any card connected with the Account (the "Card") (if this is available to you) and any other services we provide as part of our services ("Services"). They form a binding legal agreement between you, as the account holder, and us. You indicate your acceptance of these terms by the use of our Services.
                  </p>
                </div>
              </div>

              {/* Information about us */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Information about us
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    <strong>Who we are and how we are regulated.</strong> We are Railsr, a company registered in England and Wales with company number is 09883437, with its registered office at 3rd Floor, Vintners' Place, 68 Upper Thames Street, London EC4V 3BJ. We are authorised by the Financial Conduct Authority in relation to the issuing of electronic money and the provision of payment services (firm reference number 900594) and can be contacted at our registered address.
                  </p>
                  
                  <p>
                    <strong>Who we work with when providing you with the Services.</strong> We work with your service provider (the "Distributor") who we have appointed as an agent or distributor of our services. This means they are authorised to distribute or redeem electronic money on our behalf. However, any payment service related to redemption of electronic money from your Account will be provided by us, and not by the Distributor.
                  </p>
                  
                  <p>
                    <strong>Means of accessing the Services.</strong> The Distributor is responsible for the interface, being their mobile app or website, which you use to access our Services (the "Distributor Interface").
                  </p>
                  
                  <p>
                    <strong>Point of Contact.</strong> The Distributor will be your first point of contact in relation to these terms. Please contact the Distributor via the support channels available on their Distributor Interface if you:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>wish to close your Account, cancel a Card or complain about the Services;</li>
                    <li>need to let us know that the Card has been lost, stolen or misappropriated;</li>
                    <li>report unauthorised transactions relating to your Account or Card.</li>
                  </ul>
                  
                  <p>
                    <strong>How we may contact you.</strong> If we have to contact, you we will do so by e-mail or by post to the personal details you provided to us or the Distributor. Please make sure to keep your details up to date via the Distributor's support channels.
                  </p>
                  
                  <p>
                    <strong>Other services.</strong> Not all the services which may be made available to you in connection with the Account are provided by us. We or your Distributor may partner with third parties to provide you access to other financial services and notify you as such at the time. You may have to agree to the terms and conditions of these third parties before you can use them.
                  </p>
                  
                  <p>
                    We do not offer advice on any matter including (without limit) the merits or otherwise of any foreign currency transactions, on taxation, or markets.
                  </p>
                </div>
              </div>

              {/* Establishing your identity */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Establishing your identity
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    You may only use our Services if:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>you are over the age of 18 and have legal capacity to comply with your obligations under these terms, and</li>
                    <li>you use our Services only for yourself and not on behalf of any other person</li>
                  </ul>
                  
                  <p>
                    <strong>3.2.</strong> Before you can use our Services, and from time to time, you will need to provide information and documentation we or the Distributor requests to verify your identity and run due diligence checks which we deem appropriate to ensure we comply with our legal and regulatory obligations.
                  </p>
                  
                  <p>
                    If satisfactory evidence is not promptly provided, we cannot accept your instructions, will not be able to process transactions for you, and may suspend or terminate your use of the Services.
                  </p>
                  
                  <p>
                    The personal information we have collected from you may be shared with third parties who will use it to prevent fraud and money-laundering or to verify your identity. When you apply for an Account, we check your record with fraud prevention agencies such as CIFAS and we may share information about you with them. If fraud is detected, you could be refused certain services, finance, or employment.
                  </p>
                  
                  <p>
                    We will treat all information provided in accordance with our data protection obligations. Further details of how your information will be used by us, and any third parties who we use for fraud prevention, can be found in our privacy policy at https://www.railsr.com/privacy-policy. For more information about how CIFAS use your data, see CIFAS fair processing notice (https://www.cifas.org.uk/fpn).
                  </p>
                </div>
              </div>

              {/* Your Account with us */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Your Account with us
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    <strong>Access to Account.</strong> You can manage and access details of your Account (and any associated Services) via the Distributor's Interface.
                  </p>
                  
                  <p>
                    <strong>Issue of e-money.</strong> When we receive a payment for your Account, or you add money to it, we will issue you the equivalent value of electronic money ("e-money") in your Account. As the account holder, you will be the only person with legal rights to redemption of the balance of your Account.
                  </p>
                  
                  <p>
                    <strong>Adding funds.</strong> You may add money to your Account by the methods made available to you by the Distributor's Interface. We do not accept cash or cheques.
                  </p>
                  
                  <p>
                    Your Account will not be credited if:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>any limit applied to the Account has been reached;</li>
                    <li>the Account has been suspended or closed;</li>
                    <li>we have received incorrect details for your Account from the sender of the money; or</li>
                    <li>we reasonably suspect the transfer of money is prohibited under these terms.</li>
                  </ul>
                  
                  <p>
                    If an unauthorised or incorrect transfer is paid into your Account and the payer or the payer's bank requests a reversal of funds, the crediting of funds to your Account may be reversed. If this occurs, we may promptly return the money to the payer's bank and deduct the balance on your Account for the transfer.
                  </p>
                  
                  <p>
                    <strong>Interest.</strong> As your Account is an e-money account, we are not permitted to pay interest on the Account.
                  </p>
                  
                  <p>
                    <strong>Account Statements.</strong> On the Distributor's Interface:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>you can view the available balance in your Account and view the details of any payments; and</li>
                    <li>access account statement information for each Account (and you consent to receive statements this way).</li>
                  </ul>
                  
                  <p>
                    You must keep the credentials to obtain access to or use the Account safe and not disclose them to anyone.
                  </p>
                </div>
              </div>

              {/* Keeping your money safe */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Keeping your money safe
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    As your Account is an e-money account, it is not covered by the Financial Services Compensation Scheme. Instead, we are responsible for safeguarding the relevant funds we receive from you or on your behalf. This means that client funds are kept separate from our own funds and placed in a secure account with an authorised bank or covered through an insurance policy or similar guarantee.
                  </p>
                  
                  <p>
                    To use the Services, you will create login details for the Distributor's Interface, which you should not disclose to anyone else and must keep them safe, secure and confidential, along with any device you use to access the Services.
                  </p>
                  
                  <p>
                    You must contact the Distributor as soon as possible if you have reason to believe that:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>your Card is lost or stolen; or</li>
                    <li>there may be unauthorised access to your security credentials, your Account or your Card.</li>
                  </ul>
                </div>
              </div>

              {/* Use of your Card */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Use of your Card (if available to you)
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    The Card shall remain our property and will be delivered by us, or on our behalf, by the Distributor.
                  </p>
                  
                  <p>
                    You may be issued with:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>a physical Card, which will have the details of the primary account number (PAN), the expiry date and the CVV2 code printed on it; or</li>
                    <li>a virtual Card, in which case you will not receive a physical Card but will receive details of the PAN, the expiry date and the CVV2 code of the card).</li>
                  </ul>
                  
                  <p>
                    To start using the Card, you may be required to activate it in accordance with the instructions given to you by the Distributor. You must keep your physical Card and the details of the virtual Card (as applicable) in a safe place and protect it against unauthorised access or use by third parties.
                  </p>
                  
                  <p>
                    <strong>Security Credentials.</strong> If you are issued with a physical Card, you may receive a personal identification number ("PIN") by the Distributor for security purposes. You must not keep details of your security credentials (such as the PIN) with the Card. You must never disclose to, or permit the use of, your PIN or other security credentials associated with our Services by any other person, not even us. If you have not protected your PIN or other security credentials, and your Card or Account are used without your knowledge, you may be liable for any losses you experience under these Terms.
                  </p>
                  
                  <p>
                    <strong>Expiry of Card.</strong> The Card shall remain valid until the expiry date printed on the Card after which date you will not be able to use it. You can request a replacement Card from the Distributor. A replacement charge may be charged in accordance with Annex A (Charges).
                  </p>
                </div>
              </div>

              {/* Payments using our Services */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Payments using our Services
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    You can redeem the e-money you hold with us by authorising a payment by credit transfer from your Account, or by use of your Card using the Distributor's Interface.
                  </p>
                  
                  <p>
                    For a payment by credit transfer from your Account, you will be asked to provide (a) the amount of the payment you wish to make; (b) the unique account details for the person you wish to pay (the "payee") and (c) such other details that may be requested from you.
                  </p>
                  
                  <p>
                    We will process your payment when we receive instructions from you via the Distributor's Interface. Instructions received after 4.30pm on a Business Day or on a day which is not a Business Day will not be processed until the next Business Day.
                  </p>
                  
                  <p>
                    When setting up a payee or making a payment, make sure to add the correct details of the person you want to pay. If they are not correct, your payment may be delayed, or you might lose money if it is sent to the wrong account.
                  </p>
                  
                  <p>
                    If we process your payment in accordance with the unique account details you provide, we will not be responsible if the payment goes to the wrong account or is not processed because the details you have given are incorrect.
                  </p>
                  
                  <p>
                    If a Card is associated with your Account, you may (depending on your permitted usage) use your Card to:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>make cash withdrawals at an automatic teller machine (ATM);</li>
                    <li>pay merchants by a 'point of sale' transaction in-store or online, or over the phone; and</li>
                    <li>make payments using a mobile payment wallet (such as Google Pay or Apple Pay) on your device.</li>
                  </ul>
                  
                  <p>
                    The amount of the payment, together with any applicable fees, will be deducted from the balance of your Account.
                  </p>
                  
                  <p>
                    It is your responsibility to ensure that there is available balance on your Account for any payments. If there is not sufficient balance on your Account, we may refuse to process a payment. Should the Account at any time and for any reason have a negative balance, you shall repay the deficit amount immediately and in full.
                  </p>
                  
                  <p>
                    Your use of our Services may be subject to certain limits, including the disablement of certain transaction types and spending limits. We and the Distributor have the right to review and change the limits on the Services at any time. You will be notified of any such changes via the Distributor's Interface.
                  </p>
                  
                  <p>
                    The time it takes for a credit transfer from your Account to arrive at its destination will depend on the currency, the time we receive your payment instructions and the location of the Account. Our usual processing times for payment are:
                  </p>
                  
                  <div className="overflow-x-auto mt-4">
                    <table className="w-full border border-gray-200 rounded-lg text-sm">
                      <thead>
                        <tr className="bg-[#F5F5F0]">
                          <th className="px-4 py-3 text-left border-b border-gray-200">Payment</th>
                          <th className="px-4 py-3 text-left border-b border-gray-200">Processing time</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-200">
                          <td className="px-4 py-3">Payment in sterling to an account in the UK</td>
                          <td className="px-4 py-3">Within 2 hours or up to three Business Days depending on the type of payment made</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="px-4 py-3">Payment in sterling or euros to an account in the EEA</td>
                          <td className="px-4 py-3">By the end of the next Business Day</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="px-4 py-3">All other payments in EEA currencies to accounts in the EEA</td>
                          <td className="px-4 py-3">No later than 4 Business Days</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3">Payments to accounts outside the EEA or in non-EEA currencies</td>
                          <td className="px-4 py-3">3 to 5 Business Days depending on the country where funds are being sent to</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Payment Authorisation */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Payment Authorisation
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    We will treat you as having authorised a payment by credit transfer from your Account if:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>you authorised the payment by credit transfer through the Distributor's Interface by using your security credentials;</li>
                    <li>a Third-Party Provider has initiated a payment from your Account; or</li>
                    <li>you have set up a Direct Debit payment to be taken from your Account with a merchant.</li>
                  </ul>
                  
                  <p>
                    We will treat you as having authorised a payment by your Card if you use your PIN or other security credentials personal to you or the Card to validate the payment.
                  </p>
                  
                  <p>
                    We will be entitled to rely on your authorisation of a payment unless you notify the Distributor on becoming aware that money has been stolen from your Account or that your payment instructions have not been followed correctly. You must notify the Distributor as soon as possible but in any event within thirteen (13) months of the date of the relevant payment.
                  </p>
                  
                  <p>
                    For most payments, once you have authorised a payment, the payment cannot be stopped or revoked.
                  </p>
                  
                  <p>
                    There are certain circumstances where a payee may require the balance available on your Account to be greater than the value of the payment which you wish to make. Merchants may request this as they may need to access more funds than you initially planned to spend, for example when making a hotel or rental card reservations. You will only be charged for the actual and final value of the payment. If a Merchant has prior authorisation on the Card, you will not have access to the authorised balance until the payment is completed or if sooner, up to a period of thirty (30) days. We will only block access to the exact amount of funds authorised by the relevant Card.
                  </p>
                </div>
              </div>

              {/* APP Scams */}
              <div className="mb-8 p-6 bg-[#27D163]/5 border border-[#27D163]/20 rounded-xl">
                <h3 className="text-xl text-gray-900 mb-3 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#27D163]" />
                  Reimbursement for Authorised Push Payment (APP) Scams
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    If you believe you have been the victim of an APP scam (where you were tricked into making a payment to a fraudster), you must notify the Distributor as soon as possible and in any event within thirteen (13) months of the date of the relevant payment. You must provide all requested information to assist us in investigating your claim.
                  </p>
                  
                  <p>
                    You may be entitled to a reimbursement under applicable rules issued by the Payment Systems Regulator (PSR) if the payment was made using the Faster Payments or CHAPS payment systems. We will assess your claim in accordance with these rules and notify you of the outcome.
                  </p>
                  
                  <p>
                    You will not be entitled to reimbursement if we determine that you:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>acted fraudulently; or</li>
                    <li>acted with gross negligence, meaning you ignored effective warnings about the scam or made the payment in circumstances where a reasonable person would have realised it was a scam, based on the information and warnings provided to you.</li>
                  </ul>
                  
                  <p>
                    You will not be charged any fee for raising or processing an APP scam claim. We will provide a copy of our APP Scam Reimbursement Policy upon request or if you submit a claim.
                  </p>
                  
                  <p>
                    We will aim to provide you with a decision as soon as possible and within 35 Business Days as required by applicable PSR rules. The PSR's reimbursement rules can be found at www.psr.org.uk.
                  </p>
                </div>
              </div>

              {/* Direct Debit payments */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Direct Debit payments
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    Your Account may permit Direct Debit payments. "Direct Debit" is a service allowing a payee (such as a merchant) to collect pre-authorised funds from your Account electronically on agreed dates.
                  </p>
                  
                  <p>
                    If Direct Debits are available to you, you can set up a Direct Debit payment by signing a Direct Debit mandate authorising the payee to collect payments from your Account.
                  </p>
                  
                  <p>
                    It is your responsibility to ensure that there is available balance on your Account for any Direct Debit payments on the day they are due for payment. If the Account has insufficient balance, we may (at our discretion):
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>reject the Direct Debit payment;</li>
                    <li>retry the Direct Debit payment at a future date; or</li>
                    <li>allow the Direct Debit payment which may cause your Account to incur a negative balance. If this happens, you will be obliged to promptly repay us any negative balance on your Account.</li>
                  </ul>
                  
                  <p>
                    Cancelling the Direct Debit mandate does not cancel the underlying obligation to pay the payee under your contract with them. You will need to notify the payee taking the Direct Debit of your cancellation and make alternative payment arrangements with them.
                  </p>
                </div>
              </div>

              {/* Foreign exchange services */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Foreign exchange services
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    If a payment by Card is made in a currency other than the currency denomination of the Card, the value of the transaction may be converted into the currency of the Card by the relevant Card Scheme at a rate set by the Card Scheme. For Card usage conducted in other currencies (other than the currency of the Card), you shall accept the exchange rate used by the card scheme (e.g. Visa, Mastercard), which can be found on the card scheme's website. Any changes in exchange rates may be applied immediately and without notice.
                  </p>
                  
                  <p>
                    If we offer you Accounts in currencies other than British pounds sterling, you will be able to exchange an amount from one currency to other available currencies by transferring money to another Account. If we accept the credit transfer to another Account in a different currency, you will be legally bound by the transaction.
                  </p>
                  
                  <p>
                    We may at our discretion refuse to permit the credit transfer if:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>you have suffered an Insolvency Event;</li>
                    <li>we are unable to debit the Account with the amount of money you wish to exchange or it would cause the Account to have a negative balance;</li>
                    <li>if we have reason to believe that you are using our Services for investment or speculative purposes; or</li>
                    <li>where circumstances arise (or where we reasonably believe that they have arisen or will arise) which gives us the right to suspend Services or terminate these Terms.</li>
                  </ul>
                  
                  <p>
                    If we execute the credit transfer at an exchange rate that is materially inconsistent with the prevailing market rate as determined by us, we may (in our sole discretion):
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>make available a revised exchange rate to you instead of the erroneous rate;</li>
                    <li>decline to complete on the credit transfer based on the erroneous rate; or</li>
                    <li>cancel any credit transfer that has been completed using the erroneous rates.</li>
                  </ul>
                  
                  <p>
                    If you become aware or suspect there to be an erroneous rate, you must notify the Distributor immediately.
                  </p>
                </div>
              </div>

              {/* Refund of unauthorised or incorrect payments */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Refund of unauthorised or incorrect payments
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    If it is shown that a payment was not authorised by you, we will refund the amount of the unauthorised payment and any fees and charges so that your Account is put in the same state it was in immediately before the unauthorised payment was made.
                  </p>
                  
                  <p>
                    We will refund you as soon as possible and no later than the end of the Business Day after you notify us of the unauthorised payment.
                  </p>
                  
                  <p>
                    If we reasonably suspect you have acted fraudulently, we are not obliged to refund you.
                  </p>
                  
                  <p>
                    You will not be responsible for any losses you incur on an unauthorised payment and we will refund the amount of the payment if:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>the payment occurred after you notified the Distributor of the loss, theft or misappropriation of the Card or your security credentials or the Distributor failed to provide you with an appropriate a way to notify them that this has occurred;</li>
                    <li>you used the Card in a distance contract, for example, for an online purchase; or</li>
                    <li>We or the Distributor were required by Applicable Law to apply Strong Customer Authentication but failed to do so.</li>
                  </ul>
                  
                  <p>
                    You may be responsible in certain circumstances for an unauthorised payment on your Account. We may require you to pay up to a maximum of £35 (for a GBP-denominated Account) (or EUR 50 in the case of a EURO-denominated Account) for any losses incurred by you using your Card or Account unless:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>the loss, theft or misappropriation of the Card was not detectable by you before the unauthorised payment took place;</li>
                    <li>the losses were caused by an act or omission of any employee or agent of ours or any person which carries out activities on our behalf.</li>
                  </ul>
                  
                  <p>
                    You will be liable for all losses incurred in respect of an unauthorised payment if you have acted fraudulently or you have intentionally or carelessly failed to notify the Distributor of the loss, theft or misappropriation of the Card or your security credentials.
                  </p>
                  
                  <p>
                    If our investigations show that any disputed payment was authorised by you or you may have acted fraudulently or carelessly, we may reverse any refund made by giving you reasonable notice.
                  </p>
                  
                  <p>
                    If you notify the Distributor that a payment has been made incorrectly, we will refund the amount of the unauthorised payment and any fees and charges so that your Account is put in the same state it was in immediately before the unauthorised payment was made. This will not apply if:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>you fail to notify us of the incorrect payment as soon as possible and in any case within thirteen (13) months after the date of the payment;</li>
                    <li>The unique account details for the payee were incorrect. We will make reasonable efforts to recover the funds and may charge a fee to cover our costs in doing so; or</li>
                    <li>we can show that the payment was received by the merchant's payment service provider.</li>
                  </ul>
                  
                  <p>
                    If you believe there has been an error with a Direct Debit payment, you must notify the Distributor as soon as possible. If an error has occurred, we will refund you the amount paid from your Account. This includes refunds for payments taken on the wrong date, amount, or frequency, or after a direct debit instruction has been cancelled.
                  </p>
                  
                  <p>
                    If money is paid into your Account by mistake, we can deduct it from your Account without prior notice to you.
                  </p>
                </div>
              </div>

              {/* Refunds for payments by Card */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Refunds for payments by Card
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    Where you have agreed to pay a third party using your Card, you may claim a refund for the amount of the payment provided that your authorisation did not specify the exact amount when you authorised the payment, and the amount of the payment exceeded the amount that you could reasonably have expected it to be, taking into account your previous spending pattern on the Card and the relevant circumstances.
                  </p>
                  
                  <p>
                    To qualify for a refund:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>the refund must be requested from the Distributor within eight (8) weeks of the amount being deducted from the Account; and</li>
                    <li>the person you paid is in the EEA.</li>
                  </ul>
                  
                  <p>
                    Any refund or refusal of a refund will be provided by the Distributor within 10 Business Days of receiving your request, or within 10 Business Days of receiving any information requested from you concerning the refund.
                  </p>
                </div>
              </div>

              {/* Limitation of liability */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Limitation of liability
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    Subject to clause 4.11, our liability to you under or in connection with these Terms (whether in contract, tort (including negligence) or otherwise), will be limited as follows:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>we are not liable for any loss of profit, business or revenue (whether direct or indirect), nor for any indirect or consequential loss;</li>
                    <li>we are not liable for any loss you suffer because of something that is outside our reasonable control, including where you lose or disclose your PIN or other security credentials (subject to clause 4.11);</li>
                    <li>where money is taken from your Account incorrectly due to our failure, our liability is dealt with in clause 4.11;</li>
                    <li>if your Card is defective, our liability is limited to replacing it free of charge, or (if you wish) to closing the Account and returning the amount in it to you;</li>
                    <li>we will not be responsible for the Services being unavailable, as we make no promise or guarantee that the Services or your access to them will always be available;</li>
                    <li>we accept no responsibility for any delays attributed to the late arrival of funds or instruction of payments relative to the cut off times of the designated bank or for delays or faults due to the clearing banks or banking systems;</li>
                    <li>we are not liable for any charges of correspondent banks or payment service  providers that you incur by sending money to your Account;</li>
                    <li>in all other circumstances (save to the extent mandated by Applicable Law) our liability is limited to a refund of the amount in your Account.</li>
                  </ul>
                  
                  <p>
                    Nothing in these Terms limits or excludes our liability for death or personal injury caused by our negligence, or liability as result of fraud or to the extent that the liability may not be excluded or limited by any Applicable Laws.
                  </p>
                </div>
              </div>

              {/* Suspension of Services or refusal of a payment */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Suspension of Services or refusal of a payment
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    We may at any time suspend, restrict or refuse any use of an Account or a Card where:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>we are concerned about the security of, or access to, your Account(s) or Cards;</li>
                    <li>we reasonably suspect that, your Account(s) or Card(s) are being used without authorisation, illegally or in a fraudulent manner;</li>
                    <li>you haven't given us the information we need, or we believe that any of the information that you have provided to us was incorrect or false;</li>
                    <li>we are required to do so for the security of our systems or to comply with the law;</li>
                    <li>you have materially breached these Terms;</li>
                    <li>there is an insufficient balance on your Account for the payment or otherwise breach any Limit; or</li>
                    <li>If an Insolvency Event has been commenced against you or we reasonably believe that you are at risk of such an event occurring.</li>
                  </ul>
                  
                  <p>
                    Where it is legally permissible to do so, the Distributor will notify you as soon as reasonably practicable of any refusal of the Services and give you reasons for doing so. Where the refusal is reasonably justified, a charge may be incurred as set out in Annex A (Charges).
                  </p>
                </div>
              </div>

              {/* Third Party Providers */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Third Party Providers
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    You may permit open banking providers and other third-party providers to have access to your information on your Account or to make payments on your behalf from your Account ("Third Party Provider" or "TPP"). If we are concerned about unauthorised or fraudulent access by a TPP, we may deny access to any TPP. We will notify you as soon as possible before we deny service (unless it is not reasonably practicable to do so) or subsequently to our denial, unless doing so would compromise security or is unlawful
                  </p>
                </div>
              </div>

              {/* Fees and charges */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Fees and charges
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    You are liable for paying all fees for your use of the Services as charged to you by the Distributor. Additional charges may be charged for the Services as set out in the table in Annex A (Charges).
                  </p>
                </div>
              </div>

              {/* Ceasing to provide Services */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Ceasing to provide Services
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    <strong>Dormant Accounts.</strong> We may close your Account (and stop providing Services) by giving you at least two (2) months' notice if there have been no transactions on your Account for twelve (12) months.
                  </p>
                  
                  <p>
                    <strong>Termination.</strong> We can terminate our Services and close your Account immediately:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>if you breach these Terms; or</li>
                    <li>if any of the circumstances entitling us to suspend or refuse Services to you apply; or</li>
                    <li>if the Distributor notifies us that its agreement with you has terminated.</li>
                  </ul>
                  
                  <p>
                    We may terminate these Terms at any time and for any reason by giving you not less than two (2) months' written notice.
                  </p>
                  
                  <p>
                    You can terminate these Terms and close your Account(s) at any time and for any reason by cancelling your agreement with the Distributor.
                  </p>
                  
                  <p>
                    Upon the effective date of termination:
                  </p>
                  <ul className="ml-6 space-y-1 list-disc">
                    <li>you will no longer be able to use the Services;</li>
                    <li>you may redeem the balance of your Account by transferring it to another account of the same currency in your name, less any amounts which are due and owing to us.</li>
                  </ul>
                  
                  <p>
                    We may charge dormant account charges as published in Annex A (Charges). We may also charge for any redemption of e-money after a period of twelve (12) months of termination of these Terms.
                  </p>
                  
                  <p>
                    If we hold a balance on your Account for you for more than twelve (12) months after termination of these Terms, we shall use reasonable endeavours to contact you to redeem the e-money and return the corresponding funds to you. You may redeem any e-money at any time prior to six (6) years after termination of these terms after which time your claim for redemption shall be extinguished.
                  </p>
                </div>
              </div>

              {/* Changes to these Terms */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Changes to these Terms
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    We may change these Terms for any reason by the Distributor or us giving you notice. You will be deemed to have accepted the changes if you raise no objection before the notice expires. You may terminate these Terms and close your Account by giving notice at any time if you do not accept them.
                  </p>
                  
                  <p>
                    For all changes relating to payment services and e-money (including fees and Limits), we will give two (2) months' notice. Otherwise, we may provide less notice of any change.
                  </p>
                </div>
              </div>

              {/* Complaints */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Complaints
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    If you are not happy with the Services provided, we recommend you address your complaint to the Distributor in the first instance to ensure your concerns are addressed promptly.
                  </p>
                  
                  <p>
                    If the Distributor is unable to resolve your concerns, you may request the complaint be escalated to us for consideration. All complaints follow our complaints procedure.
                  </p>
                  
                  <p>
                    We will endeavour to handle your complaint fairly and within our stated timeframes. If you are not satisfied with the outcome, you may contact the Financial Ombudsman Service within six-months of the date we sent (or should have sent) our final response to you. The address for the Financial Ombudsman Services is: Exchange Tower, London E14 9SR.
                  </p>
                  
                  <p>
                    Details of their services are available at http://www.financial-ombudsman.org.uk.
                  </p>
                </div>
              </div>

              {/* Other important terms */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Other important terms
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    <strong>Communications.</strong> The Terms and all communications will be in English. You may request a copy of these Terms from the Distributor at any time.
                  </p>
                  
                  <p>
                    <strong>Interpretation.</strong> Clause headings shall not affect the interpretation of these Terms and references to clauses are to the clauses of these Terms. Any words following the terms including, include for example or any similar expression shall be construed as illustrative and shall not limit the sense of the words, description, definition, phrase or term preceding those terms. Unless the context otherwise requires, words in the singular shall include the plural and, in the plural, shall include the singular. A reference to a statute or statutory provision is a reference to it as amended, extended or reenacted from time to time and reference to a statute or statutory provision shall include all subordinate legislation made from time to time.
                  </p>
                  
                  <p>
                    <strong>What if something unexpected happens?</strong> We shall have no liability to you under these Terms or otherwise if we are prevented from or delayed in performing our obligations under these Terms, or from carrying on our business, by acts beyond our reasonable control, including, without limitation, strikes, lockouts or other industrial disputes, failure of a utility service or transport or telecommunications network, act of God, war, riot, or civil commotion, provided that you are notified of such an event and its expected duration.
                  </p>
                  
                  <p>
                    <strong>Privacy.</strong> You agree that we can use your personal data in accordance with these Terms and our privacy policy, which is set out on https://www.railsr.com/privacy-policy. This privacy policy includes details of the personal information that we collect, how it will be used, and who we pass it to. You can tell us if you do not want to receive any marketing materials from us.
                  </p>
                  
                  <p>
                    <strong>We may transfer this agreement to someone else.</strong> We may transfer our rights and obligations under these Terms at any time and without prior written notice to you. These Terms are personal to you, and you may only transfer your rights or your obligations to another person if we agree to this in writing.
                  </p>
                  
                  <p>
                    <strong>Nobody else has any rights under this contract.</strong> This contract is between you and us. No other person shall have any rights to enforce any of its terms.
                  </p>
                  
                  <p>
                    <strong>Illegality.</strong> If any court or relevant authority decides that any of them are unlawful, the remaining clauses will remain in full force and effect.
                  </p>
                  
                  <p>
                    <strong>Delay in enforcement.</strong> If we delay in taking steps against you for a breach of these Terms, we shall not be taken to have waived your breach and does not prevent us taking steps against you later.
                  </p>
                  
                  <p>
                    <strong>Applicable law.</strong> These Terms are governed by English law and, by using our Services, you agree to submit to the exclusive jurisdiction of the courts of England and Wales.
                  </p>
                </div>
              </div>

              {/* Definitions */}
              <div className="mb-8">
                <h3 className="text-xl text-gray-900 mb-4">
                  Definitions
                </h3>
                
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                  <p>
                    Unless otherwise defined in the body of these Terms, the following definitions apply:
                  </p>
                  
                  <p>
                    <strong>"Applicable Laws"</strong> means, in respect of a person, all applicable laws and regulations in any jurisdiction to which that person is subject in respect of the performance of its obligations under these Terms;
                  </p>
                  
                  <p>
                    <strong>"EEA"</strong> means the European Economic Area;
                  </p>
                  
                  <p>
                    <strong>"Insolvency Event"</strong> means with respect to a person, (a) entering into a composition or arrangement with its creditors other than for the sole purpose of a solvent reconstruction; (b) an inability to pay its debts as they become due; (c) a person becoming entitled to appoint or appointing a receiver or an administrative receiver over that party's assets; (d) a creditor or encumbrancer attaches or takes possession of the whole or any part of that party's assets which is not discharged within fourteen (14) days; or (e) any event occurs, or proceeding is taken, in any jurisdiction that has an effect equivalent or similar to any of the events mentioned in (a) to (d) above; and
                  </p>
                  
                  <p>
                    <strong>"Strong Customer Authentication"</strong> means the additional authentication steps which we are obliged to carry out on your Account to make your Account more secure required under Regulation 100 of the Payment Services Regulations 2017
                  </p>
                </div>
              </div>

            </div>

            {/* Annex A - Charges */}
            <div className="border-t-2 border-[#EAC86A]/20 pt-8">
              <h2 className="text-2xl text-gray-900 mb-6">
                Annex A – Charges
              </h2>
              
              <div className="overflow-x-auto">
                <table className="w-full border border-gray-200 rounded-lg">
                  <thead>
                    <tr className="bg-[#F5F5F0]">
                      <th className="px-4 py-3 text-left text-gray-900 border-b border-gray-200">CHARGES</th>
                      <th className="px-4 py-3 text-left text-gray-900 border-b border-gray-200"></th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr className="border-b border-gray-200">
                      <td className="px-4 py-3 text-gray-900">Dormant account (post-termination)</td>
                      <td className="px-4 py-3 text-gray-700">GBP 5.00 per account per month</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-gray-900">Redemption Fee (12 months post-termination)</td>
                      <td className="px-4 py-3 text-gray-700">GBP 10.00 on redemption</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Annex B - Global Send */}
            <div className="border-t-2 border-[#335CFF]/20 pt-8">
              <h2 className="text-2xl text-gray-900 mb-4 flex items-center gap-2">
                <Globe className="w-6 h-6 text-[#335CFF]" />
                Annex B – Cross-Border Transfers (Global Send)
              </h2>
              
              <div className="space-y-6">
                {/* Overview */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Overview</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      The Cross-Border Transfer service ("Global Send") enables you to send funds from your Odola Account to recipients in other countries through our international payout network and local payout partners
                    </p>
                    <p>
                      This Annex supplements and forms part of the Odola Terms and Conditions. In the event of any conflict, this Annex shall prevail in relation to cross-border transfers.
                    </p>
                  </div>
                </div>

                {/* Service Description */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Service Description</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      Global Send allows you to transfer funds to supported countries and currencies as listed within the Odola app.
                    </p>
                    <p>
                      The service supports payout methods including bank transfers, mobile wallets, and cash pick-up, depending on destination availability.
                    </p>
                    <p>
                      Odola acts as a distributor of PayrNet Limited ("Railsr") and facilitates international remittance services via our payout network providers.
                    </p>
                    <p>
                      Odola Group Inc. provides the Global Send service as a distributor of PayrNet Limited (authorised by the FCA under FRN 900594). PayrNet Limited is the regulated payment service provider responsible for safeguarding customer funds and executing payment transactions.
                    </p>
                  </div>
                </div>

                {/* Access and Eligibility */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Access and Eligibility</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      The service is available to verified users who hold an active Odola Account in good standing and have completed all required Know-Your-Customer ("KYC") and anti-money laundering ("AML") checks.
                    </p>
                    <p>
                      Odola and PayrNet reserve the right to suspend or refuse access to Global Send in accordance with risk, compliance, or regulatory requirements.
                    </p>
                  </div>
                </div>

                {/* Funding and Execution */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Funding and Execution</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      Cross-border transfers are funded from your Odola Account balance.
                    </p>
                    <p>
                      Once you confirm a transfer, Odola will debit the corresponding amount and applicable fees from your Account.
                    </p>
                    <p>
                      Funds will be remitted to the recipient's account, wallet, or payout agent through our payout network and local payout partners.
                    </p>
                    <p>
                      Processing times vary by corridor and payout method. At the time of quotation, the app will display an indicative delivery range specific to your selected corridor and payout method. Delivery ranges exclude time taken for any required compliance checks, incomplete/incorrect recipient details, or recipient-side issues.
                    </p>
                  </div>
                </div>

                {/* Currency Exchange and Quotation */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Currency Exchange and Quotation</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      Odola provides real-time quotations based on live foreign exchange ("FX") rates obtained through its FX partners.
                    </p>
                    <p>
                      Each transfer includes Odola's fee(s) and any applicable FX spread. Before you confirm, we show an "all-in" total and the net amount expected to arrive with the recipient
                    </p>
                    <p>
                      Quotes are time-limited and expire automatically if not used within the validity window shown in the App (typically a few minutes). Expired quotes must be refreshed before proceeding.
                    </p>
                    <p>
                      You acknowledge that FX rates fluctuate and that Odola does not guarantee any particular rate until a quote is accepted and confirmed.
                    </p>
                  </div>
                </div>

                {/* Limits and Restrictions */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Limits and Restrictions</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      Transaction and frequency limits apply to all Global Send transfers and may vary by corridor, currency, or regulatory requirements.
                    </p>
                    <p>
                      You are required to disclose the reason for your international transfer - reasons permitted include: family support, gift and other donations, personal transfer and travel reasons. You may not use Global Send for business or commercial purposes.
                    </p>
                    <p>
                      Odola may block or reverse any transaction suspected of violating sanctions, AML, or fraud regulations.
                    </p>
                    <p>
                      You must not use Global Send for: sanctioned parties/countries, illegal goods/services, gambling where prohibited, purchase/sale of virtual assets where barred, or payments on behalf of third parties for consideration.
                    </p>
                  </div>
                </div>

                {/* Recipient Information and Verification */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Recipient Information and Verification</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      You are responsible for ensuring that all recipient details are accurate.
                    </p>
                    <p>
                      Our payout partners may verify recipient account or wallet details before transfer completion.
                    </p>
                    <p>
                      If verification fails, your transfer may be delayed or cancelled. Odola is not responsible for losses caused by incorrect recipient details.
                    </p>
                  </div>
                </div>

                {/* Cancellations and Refunds */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Cancellations and Refunds</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      Refunds for failed or rejected transactions will be credited back to your Odola Account in the original sending currency.
                    </p>
                    <p>
                      Once a transfer has been confirmed, it cannot be cancelled if the payout has already been initiated. If payout has not been completed, we will use reasonable efforts to recall; success is not guaranteed and third-party fees may apply.
                    </p>
                    <p>
                      Refund amounts may exclude certain third-party or intermediary fees incurred during processing.
                    </p>
                  </div>
                </div>

                {/* Fees and Charges */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Fees and Charges</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      All applicable fees are displayed prior to confirmation and are non-refundable once the transaction is executed.
                    </p>
                    <p>
                      Odola reserves the right to change its fee schedule, with at least two (2) months' notice as required under the main Terms. Fee changes apply prospectively and do not affect transfers already confirmed. Corridor FX rates and per-transaction quotes (including any FX spread and per-transfer fee) are set at the time of the quote and may change without prior notice; the price you see before you confirm is the price that applies to that transfer.
                    </p>
                  </div>
                </div>

                {/* Compliance and AML */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Compliance and AML</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      All transfers are subject to compliance screening under global compliance regulations.
                    </p>
                    <p>
                      Odola and PayrNet may disclose transaction data to relevant authorities or our payout network partners for the purposes of fraud prevention, sanctions screening, or regulatory reporting. We share only the data necessary to process your transfer, in line with our Privacy Policy.
                    </p>
                    <p>
                      Transfers may be delayed or rejected if additional information is required to satisfy compliance obligations.
                    </p>
                  </div>
                </div>

                {/* Error Handling and Liability */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Error Handling and Liability</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      If a payment is delayed, misrouted, or rejected due to an error by Odola or its partners, we will investigate and, if appropriate, refund the principal amount and applicable fees.
                    </p>
                    <p>
                      Odola shall not be liable for any delay, non-execution, or error in execution of a cross-border transfer where such delay or error is due to (a) inaccurate or incomplete recipient information provided by you; (b) interruptions or failures in third-party networks outside our reasonable control; or (c) compliance reviews or investigations required by law or undertaken by payment network partners. Nothing in this clause limits or excludes liability for Odola's own negligence, fraud, or any statutory rights to a refund under applicable payment services law. Intermediary and correspondent institutions may deduct their own fees from the principal before delivery; such third-party deductions are outside our control.
                    </p>
                  </div>
                </div>

                {/* Termination or Suspension */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Termination or Suspension</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      Odola may suspend or terminate access to Global Send in the event of regulatory restrictions, partner unavailability, or user misconduct.
                    </p>
                    <p>
                      Where feasible, notice will be provided before termination, except where required by law to act immediately.
                    </p>
                  </div>
                </div>

                {/* Governing Law */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Governing Law</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      This Annex is governed by the same law and jurisdiction provisions stated in Clause 4.21.9 of the main Terms — the laws of England and Wales, under the exclusive jurisdiction of the courts of England and Wales.
                    </p>
                  </div>
                </div>

                {/* Definitions */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Definitions</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      For the purpose of this Annex:
                    </p>
                    <p>
                      <strong>"Payout Partner"</strong> refers to any local bank, mobile money operator, or cash agent contracted via our payout network providers.
                    </p>
                    <p>
                      <strong>"Global Send"</strong> refers to the Odola cross-border payment feature described in this Annex.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Annex C - Gold Trading Terms */}
            <div className="border-t-2 border-[#EAC86A]/20 pt-8">
              <h2 className="text-2xl text-gray-900 mb-4 flex items-center gap-2">
                <DollarSign className="w-6 h-6 text-[#EAC86A]" />
                Annex C – Gold Trading Terms (Odola FZCO)
              </h2>
              
              <div className="space-y-6">
                {/* Service, roles and regulatory status */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Service, roles and regulatory status</h3>
                  <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                    <p>
                      <strong>What the service is.</strong> The Gold Account is a feature in the Odola app that lets you buy and sell exposure to physical gold.
                    </p>
                    
                    <p>
                      <strong>Who provides what?</strong>
                    </p>
                    <p>
                      Odola Ltd (UK) provides the  app and your e‑money account in partnership with PayrNet Limited (Railsr), which is authorised by the FCA to issue e‑money and provide payment services.
                    </p>
                    <p>
                      Odola FZCO (Dubai) is our Dubai Multi Commodities Centre Authority (DMCC) licensed entity that operates the gold buying and selling service inside the app (activity: "Non‑Manufactured Precious Metal Trading").
                    </p>
                    
                    <p>
                      <strong>Regulatory status.</strong> Gold is not a UK regulated product and not protected by the UK Financial Services Compensation Scheme (FSCS). Your e-money balance (cash) is issued and safeguarded by Railsr under UK rules, separately from gold.
                    </p>
                    
                    <p>
                      <strong>No advice.</strong> We do not provide investment, legal or tax advice. Information in‑app is general only; you must decide if gold is right for you.
                    </p>
                    
                    <p>
                      <strong>Capacity and conflicts.</strong> When you buy or sell in-app, Odola FZCO acts as principal (not as your agent). Our revenue may include spread to the mid-market price and/or fees disclosed before you confirm.
                    </p>
                    
                    <p>
                      <strong>Precedence.</strong> If there is any inconsistency between this Annex and the Agreement in relation to the Gold feature, this Annex prevails.
                    </p>
                  </div>
                </div>

                {/* Enabling gold and your confirmations */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Enabling gold and your confirmations</h3>
                  <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                    <p>
                      <strong>Incorporation and acceptance at onboarding.</strong> This Annex C forms part of the Odola Terms and Conditions you accept during app onboarding. By completing onboarding (including KYC/AML), you agree to this Annex and acknowledge the Risk Disclosures (Section C8). We record the version and timestamp of your acceptance.
                    </p>
                    
                    <p>
                      <strong>Automatic feature set-up (no holdings until you buy).</strong> We may set up your Gold Account automatically once your Odola account is active and you have passed KYC/AML. Auto set-up does not execute any transactions and does not create any gold holdings. You only hold gold after a buy order completes.
                    </p>
                    
                    <p>
                      <strong>Pre-trade reminders (informational)</strong> Before your first gold transaction (and from time to time), we may show an in-app reminder of key risks and disclosures. This is informational only and not a new acceptance of terms.
                    </p>
                    
                    <p>
                      <strong>No fees with a zero balance.</strong> No storage or other gold-related fees accrue while your gold balance is zero.
                    </p>
                    
                    <p>
                      <strong>Opt-out / disable / close.</strong> You may disable the Gold feature or close your Gold Account at any time in the app or via Customer Support. If you hold gold, you must sell or arrange delivery of your holdings first (see Section C3.5 for delivery).
                    </p>
                    
                    <p>
                      <strong>Changes to this Annex.</strong> We may update this Annex under the change-notice process in the main Odola Terms. If you do not agree to changes, you may disable or close your Gold Account (subject to settling any open positions).
                    </p>
                  </div>
                </div>

                {/* Nature of holdings and custody */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Nature of holdings and custody</h3>
                  <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                    <p>
                      <strong>Definitions.</strong>
                    </p>
                    <p>
                      "Vault Operator" means a professional precious-metals vaulting provider we appoint from time to time.
                    </p>
                    
                    <p>
                      <strong>Title and custody model (pooled allocated; nominee).</strong> Creating a Gold Account does not give you title to gold. You obtain a gold interest only when your buy order completes. Odola FZCO (or its nominee) holds legal title to identified bars on a pooled allocated basis, and you hold a beneficial interest in that pool. Client metal is segregated from Odola's own metal, held on trust, and is not available to Odola's creditors.
                    </p>
                    
                    <p>
                      <strong>Storage and evidence of holdings.</strong> Your gold is stored with a professional Vault Operator in the UAE. Title and possession are evidenced by the Vault Operator's warehouse/inventory records together with our client sub-ledgers. We reconcile pooled client balances to vault/bar-list records daily.
                    </p>
                    
                    <p>
                      <strong>Storage insurance (scope and limits).</strong> Gold held with the Vault Operator is covered by all-risk vault insurance against physical loss or damage, customary for precious-metals custody. Insurance is subject to the insurer's terms, exclusions and limits and does not cover market price movements. You are not a party to the insurance. If a covered loss occurs, we will pursue recovery and credit any net proceeds to affected customers pro rata.
                    </p>
                    
                    <p>
                      <strong>Physical delivery (UAE only, ≥ 1 g; via Customer Support).</strong>
                    </p>
                    <p>
                      <strong>Availability.</strong> Physical delivery is available only within the United Arab Emirates; we do not ship internationally.
                    </p>
                    <p>
                      <strong>Minimum and whole grams.</strong> Minimum deliverable quantity is 1 gram; requests must be for whole-gram amounts. Any fractional remainder stays in your in-app balance unless you sell it.
                    </p>
                    <p>
                      <strong>(c) How to request.</strong> Delivery is not available in-app. Contact Customer Support (support@odola.com) with your account details, grams to deliver, and your UAE delivery option (vault collection or approved courier).
                    </p>
                    <p>
                      <strong>(d) Eligibility checks.</strong> We may require additional identity/address and AML/sanctions checks. Delivery proceeds only from cleared, available grams.
                    </p>
                    <p>
                      <strong>(e) Form/denominations.</strong> Subject to availability. We may de-allocate from pooled bars and, if needed, fabricate or source deliverable units (e.g., 1 g/5 g/10 g), which may incur fabrication/handling fees.
                    </p>
                    <p>
                      <strong>Fees and acceptance.</strong> Support will provide a fee quote (including any fabrication/handling, courier and incremental insurance) and timeline. Your request is accepted only when you (the account holder) confirm in writing and we acknowledge.
                    </p>
                    <p>
                      <strong>Timing.</strong> We will provide an estimated readiness/dispatch window; timeframes depend on fabrication, availability and security checks and are not guaranteed.
                    </p>
                    <p>
                      <strong>Risk and title.</strong> Risk and title transfer when (i) you/your authorised representative collect at the designated Vault Operator and sign for receipt; or (ii) for courier, on first delivery scan/signature at your UAE address (subject to courier restrictions). Courier delivery is not available to PO Boxes, hotels or restricted locations; re-delivery charges may apply
                    </p>
                    <p>
                      <strong>Cancellation.</strong> After acceptance, we may begin fabrication and/or vault release. Requests may then be final and non-cancellable; where cancellation is possible, a reasonable processing/restocking fee may apply. If delivery cannot be fulfilled, we will either complete delivery as soon as practicable or credit back grams and refund delivery fees paid, acting reasonably and in good faith.
                    </p>
                    <p>
                      <strong>Operational limits.</strong> We may refuse, delay or cancel a delivery request (and re-credit grams) where required for AML/sanctions, legal or security reasons, or due to operational constraints (including denomination shortages). Daily/address limits may apply.
                    </p>
                    
                    <p>
                      <strong>Fractional holdings and reconciliation.</strong> Your in-app balance may be fractional grams. Because vault units are typically whole bars, we operate a pooled allocation and reconcile the pool to vault bar-lists daily. Rounding rules are disclosed in-app.
                    </p>
                    
                    <p>
                      <strong>No rehypothecation.</strong> We do not lend, pledge or rehypothecate client gold. Client metal is held on trust on a pooled-allocated basis and remains off our balance sheet.
                    </p>
                  </div>
                </div>

                {/* Pricing, quotes, execution and settlement */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Pricing, quotes, execution and settlement</h3>
                  <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                    <p>
                      <strong>Pricing.</strong> We source prices from recognised OTC market data and apply a spread and any fees shown to you before you confirm.
                    </p>
                    
                    <p>
                      <strong>Firm quotes and expiry.</strong> When you request a quote we show an executable price valid for a short period (the TTL). When the TTL passes, the quote expires and cannot be used.
                    </p>
                    
                    <p>
                      <strong>No cooling-off after execution.</strong> Because prices depend on market fluctuations outside our control, you do not have a statutory cooling-off right once an Order has been executed (without prejudice to our manifest error and AML/sanctions rights).
                    </p>
                    
                    <p>
                      <strong>Orders.</strong> When you accept a live quote in-app, you place an Order. We show price, spread and fees immediately before you confirm.
                    </p>
                    
                    <p>
                      <strong>Delivery-versus-Payment (DvP) settlement (two legs).</strong> Settlement occurs as two legs that may be executed by separate services and in sequence:
                    </p>
                    <p>
                      (a) Payment leg (GBP). Your e-money (GBP) is debited/credited.
                    </p>
                    <p>
                      (b) Gold leg (grams). Your gold grams are debited/credited (and, for physical delivery, de-allocated and released per 3.5).
                    </p>
                    <p>
                      If one leg completes and the other cannot, we will use reasonable efforts to complete the remaining leg promptly or reverse the completed leg and restore your prior position.
                    </p>
                    
                    <p>
                      <strong>Payment failure / reversal.</strong> If the payment leg fails or is reversed (e.g., insufficient funds, chargeback) after the gold leg has completed, you authorise us to reverse the gold leg (debit grams), place a hold, or sell sufficient gold to cover the shortfall and fees, crediting any net balance to your account.
                    </p>
                    
                    <p>
                      <strong>Cancellations and manifest error.</strong> We may cancel or reverse an Order where required by law, for AML/sanctions, suspected fraud/abuse, system error, or manifest pricing error, acting reasonably and in good faith. If only one leg has posted, we will seek to reverse it. "Manifest error" means an obvious mis-quote or systems error that a reasonable person would recognise. If we void or re-price, we will act reasonably and in good faith and provide a brief explanation on request.
                    </p>
                    
                    <p>
                      <strong>Trading hours and outages.</strong> We may pause quoting or execution for maintenance, market stress or price-feed disruption. During a pause, new quotes and orders may be unavailable or delayed. Orders may be blocked where the price feed is stale or outside trading windows.
                    </p>
                    
                    <p>
                      <strong>Fees and charges.</strong> We disclose spreads, execution fees and any storage fees in-app before you confirm. We do not charge gold-related fees while your gold balance is zero. We may change fees on notice under the Agreement. If storage fees apply and remain unpaid 14 days after notice, we may sell the minimum whole-gram amount necessary (in ≥0.1 g increments) at a price based on the LBMA Gold Price (AM/PM, as applicable) or a reputable OTC mid-market quote at the time of execution, applying our standard disclosed execution spread. We will apply proceeds first to unpaid storage/charges and credit any balance to your Odola e-money balance. We will provide a post-sale statement showing quantity, price source, time, proceeds and application.
                    </p>
                    
                    <p>
                      <strong>Delivery fees.</strong> For physical delivery arranged via Customer Support, any fabrication/handling, courier/insurance and processing fees will be quoted and must be accepted in writing before we proceed.
                    </p>
                    
                    <p>
                      <strong>Right of set-off and lien.</strong> We have a lien over, and a right of set-off against, your gold holdings and e-money for any amounts you owe under this Annex (including storage, delivery and processing fees). We will give at least 14 days' notice before exercising a lien-sale for unpaid storage, act proportionately, and sell no more than reasonably necessary. Any remaining balance will be promptly credited to your account.
                    </p>
                  </div>
                </div>

                {/* Governing law and complaints */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Governing law and complaints</h3>
                  <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                    <p>
                      Your Odola app and e-money account remain governed by English law, and complaints can be made per the Agreement (including, where eligible, access to the UK Financial Ombudsman Service for e-money matters only). Mandatory consumer protections of your country of residence are unaffected, and where required by law you may bring proceedings in your local courts.
                    </p>
                    
                    <p>
                      The custody/title aspects of gold (including storage, bailment, vault release/collection and physical delivery) are governed by the laws of the United Arab Emirates and the applicable vaulting/warehouse terms of our appointed Vault Operator in the UAE. You are not a party to the Vault Operator contract; your contractual relationship is with Odola FZCO. Nothing in this Annex limits your consumer law rights where applicable.
                    </p>
                  </div>
                </div>

                {/* Data and privacy */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Data and privacy</h3>
                  <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
                    <p>
                      We use your Odola account data to set up and operate the Gold feature and to meet legal/AML duties (lawful bases include performance of contract, legal obligation and/or legitimate interests). The following applies in addition to our Privacy Policy:
                    </p>
                    
                    <p>
                      <strong>Intra-group sharing.</strong> To provide and support the Gold feature, Odola Ltd (UK) shares relevant personal data with Odola FZCO (Dubai), including identity/KYC information, contact details, account identifiers, device/risk signals and gold-related transaction data. Odola FZCO uses this data to operate the Gold feature, perform AML/sanctions checks, manage risk, provide support and comply with law.
                    </p>
                    
                    <p>
                      <strong>Roles.</strong> Odola Ltd is the controller for the app/e-money service. Odola FZCO is the controller for the Gold feature. Each entity determines its own purposes and means for its respective service and complies with applicable data-protection laws.
                    </p>
                    
                    <p>
                      <strong>International transfers.</strong> Sharing with Odola FZCO and certain service partners involves transfers of personal data to the UAE. We use appropriate safeguards recognised under UK data-protection law (for example, the UK IDTA or SCCs with the UK Addendum) and conduct transfer risk assessments.
                    </p>
                    
                    <p>
                      <strong>Service partners.</strong> We may share limited data with our Vault Operator and courier partners to fulfil storage and UAE-only physical delivery requests, and—where applicable—with insurers. Partners act under contract and only receive what is necessary for their role.
                    </p>
                    
                    <p>
                      <strong>Your rights & contact.</strong> You can exercise your data-protection rights and contact us via the details in our Privacy Policy. We will coordinate with Odola FZCO where needed to respond.
                    </p>
                  </div>
                </div>

                {/* Risk disclosures */}
                <div className="p-6 bg-amber-50 border border-amber-200 rounded-xl">
                  <h3 className="text-lg text-gray-900 mb-3 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-amber-600" />
                    Risk disclosures
                  </h3>
                  <div className="space-y-3 text-sm text-gray-700">
                    <p>
                      <strong>Market risk.</strong> Gold prices can go down as well as up; you may receive back less than you put in.
                    </p>
                    
                    <p>
                      <strong>No FSCS.</strong> Gold holdings are not e-money, not a bank deposit and not FSCS-protected. Your e-money remains safeguarded by Railsr under UK rules.
                    </p>
                    
                    <p>
                      <strong>Liquidity/operational risk.</strong> We may limit sizes or pause trading; outages or third-party failures may delay execution.
                    </p>
                    
                    <p>
                      <strong>Custody risk.</strong> Gold is held on a pooled-allocated, segregated, trust basis with a professional Vault Operator. Although we maintain all-risk vault insurance against physical loss or damage (which does not cover price movements), any recovery is subject to insurer terms and timing, and net proceeds (if any) would be credited pro rata to affected customers.
                    </p>
                    
                    <p>
                      <strong>FX risk.</strong> If your base currency is not GBP, conversions create FX exposure.
                    </p>
                    
                    <p>
                      <strong>Regulatory/tax risk.</strong> Laws and tax treatment may change.
                    </p>
                  </div>
                </div>

                {/* Limits, compliance and sanctions */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Limits, compliance and sanctions</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      We may set or change minimum/maximum order sizes, step sizes and position limits, and we may delay, decline or reverse orders or delivery requests for KYC/AML/sanctions checks or other legal requirements. We may suspend or close the Gold feature at our discretion where necessary for legal, security or operational reasons.
                    </p>
                  </div>
                </div>

                {/* Tax */}
                <div>
                  <h3 className="text-xl text-gray-900 mb-3">Tax</h3>
                  <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                    <p>
                      We do not provide tax advice. You are responsible for any taxes on gains, income or transactions. We may provide annual statements and may withhold taxes where required by law.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="border-t-2 border-gray-200 pt-8">
              <div className="p-6 bg-[#F5F5F0] border border-gray-200 rounded-xl text-sm text-gray-600 leading-relaxed">
                <p className="mb-3">
                  Odola Ltd (Company No. 16180580) is incorporated in the United Kingdom and operates as a Distributor for Railsr. PayrNet Limited trading as "Railsr" (09883437) is authorised by the FCA as an EMI (Firm Ref No. 900594). Registered address: 3rd Floor, Vintners' Place, 68 Upper Thames Street, London EC4V 3BJ.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
