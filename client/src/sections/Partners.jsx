import {
  ArrowUpRight,
  Building2,
  Clock,
  Globe,
  Handshake,
  Palette,
  Code2,
  Rocket,
  Shield,
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle.jsx';

const PARTNER_SLOTS = [
  { id: 'slot-01', label: 'Agency', name: 'Partner 01', logo: null, Icon: Building2 },
  { id: 'slot-02', label: 'Product Team', name: 'Partner 02', logo: null, Icon: Globe },
  { id: 'slot-03', label: 'Security & API', name: 'Partner 03', logo: null, Icon: Shield },
  { id: 'slot-04', label: 'Startup Venture', name: 'Partner 04', logo: null, Icon: Rocket },
  { id: 'slot-05', label: 'Open Source', name: 'Community', logo: null, Icon: Code2 },
  { id: 'slot-06', label: 'UI/UX Collab', name: 'Design Partner', logo: null, Icon: Palette },
];

/**
 * Trusted Partners & Collaborations section with an infinite slot marquee
 * and interactive Become a Partner CTA scrolling to #contact.
 */
function Partners() {
  return (
    <section
      id="partners"
      className="section"
      aria-labelledby="partners-heading"
    >
      <div className="container">
        <div className="partners-header-row">
          <SectionTitle
            eyebrow={
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Handshake size={14} strokeWidth={1.5} aria-hidden="true" />
                <span>[ 04 // NETWORK ]</span>
              </span>
            }
            title="Trusted Partners & Collaborations"
            lead="Reserved collaboration slots for upcoming agency, startup, and open-source engineering partnerships."
            titleId="partners-heading"
          />

          <span className="partners-status-pill">
            <Clock size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>Open for Agency &amp; Startup Partnerships · Coming Soon</span>
          </span>
        </div>

        <div className="partner-marquee" role="region" aria-label="Collaboration categories">
          <div className="partner-marquee-track">
            {[false, true].map((isDuplicate) => (
              <ul
                key={isDuplicate ? 'duplicate' : 'original'}
                className="partner-marquee-group"
                aria-hidden={isDuplicate ? 'true' : undefined}
              >
                {PARTNER_SLOTS.map((slot) => {
                  const SlotIcon = slot.Icon;
                  return (
                    <li key={slot.id} className="partner-slot-card">
                      {slot.logo ? (
                        <img className="partner-slot-logo" src={slot.logo} alt={`${slot.name} logo`} />
                      ) : (
                        <span className="partner-slot-icon" aria-hidden="true">
                          <SlotIcon size={20} strokeWidth={1.6} />
                        </span>
                      )}
                      <span className="partner-slot-title">{slot.label}</span>
                      <span className="partner-slot-name">{slot.name}</span>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>

        <div className="partner-cta-card mt-10">
          <div>
            <h3 className="partner-slot-title">Interested in collaborating on a product?</h3>
            <p className="partner-cta-copy">
              Available for full-stack web builds, UI engineering, and technical partnerships.
            </p>
          </div>
          <a href="#contact" className="btn btn-primary">
            <span>Become a Partner</span>
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Partners;
