import { PrivacyChoices } from "@/components/shared/PrivacyChoices";
import { Logo } from "@/components/shared/Logo";
import { TrackedLink } from "@/components/shared/TrackedLink";

// Footer navigation. Hrefs are resolved against routes that actually
// exist, see /sitemap.xml. Two regressions fixed during the $1B
// credibility sprint:
//   - Product.Changelog used to point at /blog (different page entirely)
//   - Company.Careers used to point at /about#careers (dead anchor)
// Both now resolve to dedicated routes that ship in PR #102.
const COLS = {
  Product: [
    { label:"AEGIBIT Cortex", href:"/products/cortex"     },
    { label:"GoKarT",     href:"/products/gokart"     },
    { label:"PayMint",    href:"/products/paymint"    },
    { label:"Vestiq",     href:"/products/vestiq"     },
    { label:"LeadSync",   href:"/products/leadsync"   },
    { label:"MCP Shield", href:"/products/mcp-shield" },
    { label:"Platform",   href:"/features"            },
    { label:"Security",   href:"/security"            },
    { label:"Pricing",    href:"/pricing"             },
    { label:"Compare",    href:"/compare"             },
    { label:"Status",     href:"/status"              },
    { label:"Changelog",  href:"/changelog"           },
  ],
  Company: [
    { label:"Services", href:"/services" },
    { label:"Aira", href:"/products/aira" },
    { label:"About",   href:"/about"   },
    { label:"Work",    href:"/work"    },
    { label:"Blog",    href:"/blog"    },
    { label:"Contact", href:"/contact" },
    { label:"Careers", href:"/careers" },
    { label:"Press",   href:"/press"   },
    { label:"Web Development Kolkata", href:"/website-development-company-kolkata" },
    { label:"International Clients", href:"/international" },
  ],
  Legal: [
    { label:"Privacy",       href:"/privacy" },
    { label:"Terms",         href:"/terms"   },
    { label:"Refunds",       href:"/refund-policy" },
    { label:"Grievance",     href:"/grievance" },
    { label:"DPDP (India)",  href:"/dpdp"    },
    { label:"Security",      href:"/security" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.06)] bg-[#000]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          <div className="col-span-2 md:col-span-1">
            <Logo size="sm" />
            <p className="text-[#A1A1AA] text-xs mt-4 leading-relaxed max-w-[200px]">
              Business applications and websites built around your team&apos;s workflows.
            </p>
          </div>
          {Object.entries(COLS).map(([cat, links]) => (
            <div key={cat}>
              <p className="mono-label text-[#A1A1AA] mb-4">{cat}</p>
              <ul className="space-y-3">
                {links.map(l => (
                  <li key={l.href}>
                    <TrackedLink
                      href={l.href}
                      ctaId={`footer_${cat.toLowerCase()}_${l.label.toLowerCase().replace(/\W+/g, "_")}`}
                      ctaLabel={l.label}
                      ctaSection="footer"
                      className="text-xs text-[#A1A1AA] hover:text-white transition-colors">
                      {l.label}
                    </TrackedLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-[rgba(255,255,255,0.05)]">
          <p className="text-[#A1A1AA] text-xs">
            © {new Date().getFullYear()} AEGIBIT Global Consulting. All rights reserved.
          </p>
          <p className="text-[#A1A1AA] text-xs">MSME Registered · UDYAM-WB-10-0209203</p>
          <p className="text-[#A1A1AA] text-xs">🇮🇳 Built in India</p>
          <PrivacyChoices />
        </div>
      </div>
    </footer>
  );
}
