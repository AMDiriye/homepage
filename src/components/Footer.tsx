import { Link } from "react-router-dom";
import odolaLogo from "figma:asset/4bdb211ccc5f31ddb33d9984996376d72bd0f2bd.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: "About", href: "#about" },
      { label: "Support", href: "/support" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms and Conditions", href: "/terms-and-conditions" },
    ],
  };

  return (
    <footer className="bg-gray-900 text-gray-400 relative overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:48px_48px]" />
      
      {/* Top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />

      <div className="container mx-auto px-6 py-16 md:py-20 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 max-w-5xl">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={odolaLogo} alt="Odola" className="h-8" />
            </div>
            <p className="text-sm leading-relaxed text-gray-400 mb-4">
              Money app that gets your journey.
            </p>

          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-white text-sm">Company</h4>
            <ul className="space-y-3 text-sm">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('/') ? (
                    <Link 
                      to={link.href} 
                      className="hover:text-white transition-colors duration-200 inline-flex items-center group"
                    >
                      <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                        {link.label}
                      </span>
                    </Link>
                  ) : (
                    <a 
                      href={link.href} 
                      className="hover:text-white transition-colors duration-200 inline-flex items-center group"
                    >
                      <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                        {link.label}
                      </span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4 text-white text-sm">Legal</h4>
            <ul className="space-y-3 text-sm">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('/') ? (
                    <Link 
                      to={link.href} 
                      className="hover:text-white transition-colors duration-200 inline-flex items-center group"
                    >
                      <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                        {link.label}
                      </span>
                    </Link>
                  ) : (
                    <a 
                      href={link.href} 
                      className="hover:text-white transition-colors duration-200 inline-flex items-center group"
                    >
                      <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                        {link.label}
                      </span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal Disclaimers */}
        <div className="mb-12 p-6 md:p-8 bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl text-xs text-gray-500 leading-relaxed">
          <div className="space-y-4">
            <p>
              Odola Ltd (Company No. 16180580) is a distributor of PayrNet Limited (company number 09883437). PayrNet is authorised by the Financial Conduct Authority in relation to the provision of payment services (firm reference number 900594) and can be contacted at its registered address: 3rd Floor, Vintners' Place, 68 Upper Thames Street, London EC4V 3BJ. Odola Ltd's registered address is: 9th Floor 107 Cheapside, London, United Kingdom, EC2V 6DN.
            </p>
            <p>
              The Financial Services Compensation Scheme does not cover electronic money products. No other compensation scheme exists to cover losses from your electronic money account. Your funds will be held in one or more segregated bank accounts with a regulated third-party credit institution, in accordance with the provisions of the Electronic Money Regulations 2011.
            </p>
            <p>
              Applicants must be UK residents aged 18 or over. Subject to successful identity and residency verification. See Terms and Conditions for full details.
            </p>
            <p>
              Visa is a registered trademark of Visa International Service Association. The Card is issued by PayrNet Limited pursuant to a license from Visa Europe Limited. PayrNet Limited is authorised by the Financial Conduct Authority under the Electronic Money Regulations 2011 (Firm Reference Number: 900594) for the issuing of electronic money. PayrNet Limited is a wholly owned subsidiary of Embedded Finance Ltd and operates under the trading name Railsr.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/10">
          <p className="text-xs text-gray-500">
            © {currentYear} Odola Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs">
            <Link to="/privacy-policy" className="hover:text-white transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors duration-200">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
