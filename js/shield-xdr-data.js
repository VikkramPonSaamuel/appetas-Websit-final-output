/* ═══════════════════════════════════════════════════════════════════════
   AEPTTAS SHIELD XDR — VERIFIED MODULE DATA & ILLUSTRATIVE UI RENDERER
   Source of truth: Aepttas-security/in-google-cloud- repository structure
   ═══════════════════════════════════════════════════════════════════════ */

window.SHIELD_XDR_MODULES = [
  {
    id: 'authentication',
    num: 'MODULE 01',
    title: 'Authentication & Access Control',
    screen: 'LoginScreen.tsx',
    shortDesc: 'Access-control layer supporting email, phone, and OTP-based sign-in workflows.',
    fullDesc: 'Authentication provides an essential access-control layer for Aepttas Shield XDR, ensuring that security dashboards, parental pairing controls, and device telemetry are gated behind verified user sessions.',
    note: 'Designed as the application access-control boundary supporting email, phone, and OTP verification flows.',
    features: [
      'Email-based authentication',
      'Phone-based authentication',
      'OTP authentication interface',
      'User login interface',
      'Secure application access experience'
    ],
    iconSvg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    mockupHtml: `
      <div style="font-size:11px; color:#b6add4; font-family:'Space Mono',monospace; margin-bottom:10px;">LoginScreen.tsx</div>
      <div style="font-size:16px; font-weight:700; margin-bottom:4px;">Sign in to Shield XDR</div>
      <div style="font-size:11.5px; color:#b6add4; margin-bottom:14px;">Email, Phone &amp; OTP Access Control</div>
      <div style="display:flex; gap:6px; margin-bottom:12px;">
        <span style="flex:1; text-align:center; padding:6px; border-radius:8px; background:rgba(188,19,254,0.22); border:1px solid #bc13fe; font-size:11px; font-weight:600;">Email</span>
        <span style="flex:1; text-align:center; padding:6px; border-radius:8px; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); font-size:11px; color:#b6add4;">Phone / OTP</span>
      </div>
      <div style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12); border-radius:10px; padding:9px 11px; font-size:11.5px; color:#dcd6f2; margin-bottom:8px;">analyst@organization.tld</div>
      <div style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12); border-radius:10px; padding:9px 11px; font-size:11.5px; color:#b6add4; margin-bottom:12px;">OTP: • • • • • •</div>
      <div style="background:linear-gradient(135deg,#8e0ed0,#5d00ff); border-radius:10px; padding:10px; text-align:center; font-size:12px; font-weight:700;">Verify &amp; Continue</div>
    `
  },
  {
    id: 'dashboard',
    num: 'MODULE 02',
    title: 'Security Dashboard',
    screen: 'DashboardScreen.tsx',
    shortDesc: 'Central control interface uniting subscription status, quick actions, and module navigation.',
    fullDesc: 'The Security Dashboard serves as the central control interface of Aepttas Shield XDR, giving users a unified view of subscription details and direct quick-action tiles into every protection module.',
    note: 'Centralizes navigation across all mobile security capabilities and subscription management.',
    features: [
      'Centralized security dashboard',
      'Subscription information & status',
      'Subscription management modal',
      'Quick-action tiles',
      'Direct access to security modules',
      'Unified security experience'
    ],
    iconSvg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
    mockupHtml: `
      <div style="font-size:11px; color:#b6add4; font-family:'Space Mono',monospace; margin-bottom:10px;">DashboardScreen.tsx</div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <div>
          <div style="font-size:15px; font-weight:700;">Shield XDR Hub</div>
          <div style="font-size:11px; color:#ebb2ff;">Plan: Suite Active</div>
        </div>
        <span class="xdr-status-chip">MODAL READY</span>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
        <div style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:10px; font-size:11px; font-weight:600;">Malware Scan</div>
        <div style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:10px; font-size:11px; font-weight:600;">CVE &amp; Risk</div>
        <div style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:10px; font-size:11px; font-weight:600;">Caller Intel</div>
        <div style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:10px; font-size:11px; font-weight:600;">Parental &amp; Geo</div>
      </div>
    `
  },
  {
    id: 'geotracking',
    num: 'MODULE 03',
    title: 'Geo Tracking',
    screen: 'GeoTrackingScreen.tsx',
    shortDesc: 'IP geolocation, latitude/longitude coordinates, and map-based location insights.',
    fullDesc: 'Geo Tracking surfaces IP-based geolocation, latitude and longitude coordinates, and map visualizations to provide location-related security context within the application.',
    note: 'Important: IP geolocation provides approximate geographic information (region/city level) and should not be interpreted as exact physical GPS device tracking.',
    features: [
      'IP geolocation lookup',
      'Latitude and longitude information',
      'Interactive map location visualization',
      'Geographic network context',
      'Location-related security insights'
    ],
    iconSvg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    mockupHtml: `
      <div style="font-size:11px; color:#b6add4; font-family:'Space Mono',monospace; margin-bottom:10px;">GeoTrackingScreen.tsx</div>
      <div style="height:86px; border-radius:12px; background:radial-gradient(circle at 55% 48%, rgba(188,19,254,0.35), rgba(255,255,255,0.04) 60%); border:1px solid rgba(188,19,254,0.3); display:flex; align-items:center; justify-content:center; margin-bottom:10px; position:relative;">
        <div style="width:14px; height:14px; border-radius:50%; background:#bc13fe; box-shadow:0 0 16px #bc13fe; border:2px solid #fff;"></div>
        <span style="position:absolute; bottom:6px; right:8px; font-size:9.5px; color:#dcd6f2; font-family:'Space Mono',monospace;">APPROX. IP REGION</span>
      </div>
      <div class="xdr-mini-row"><span>Coordinates</span><span style="font-family:'Space Mono',monospace; color:#ebb2ff;">Lat / Lng</span></div>
      <div class="xdr-mini-row"><span>Source</span><span class="xdr-status-chip">IP Geolocation</span></div>
    `
  },
  {
    id: 'malware',
    num: 'MODULE 04',
    title: 'Malware Analysis',
    screen: 'MalwareAnalysisScreen.tsx',
    shortDesc: 'Android APK selection, heuristic risk assessment, scan history, and quarantine management.',
    fullDesc: 'Malware Analysis helps users identify potentially harmful Android application packages (APKs) through file selection, risk classification, scan history tracking, and quarantine file management.',
    note: 'Distinction: Risk assessments are heuristic- and rule-based indicators rather than a claim of universal AI/ML deep binary inspection or verified detection against all possible malware.',
    features: [
      'Android APK scanning interface',
      'APK file selection & inspection',
      'Heuristic malware risk assessment',
      'Suspicious application identification',
      'Risk classification & scan history',
      'Quarantine management interface',
      'File management and deletion functionality'
    ],
    iconSvg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',
    mockupHtml: `
      <div style="font-size:11px; color:#b6add4; font-family:'Space Mono',monospace; margin-bottom:10px;">MalwareAnalysisScreen.tsx</div>
      <div style="background:rgba(255,255,255,0.06); border:1px dashed rgba(235,178,255,0.35); border-radius:12px; padding:12px; text-align:center; margin-bottom:10px;">
        <div style="font-size:12px; font-weight:700;">Select Android APK</div>
        <div style="font-size:10.5px; color:#b6add4; margin-top:2px;">Heuristic Risk Classification</div>
      </div>
      <div class="xdr-mini-row"><span>Risk Tier</span><span class="xdr-status-chip">LOW / MED / HIGH</span></div>
      <div class="xdr-mini-row"><span>Quarantine</span><span style="font-size:11px; color:#ebb2ff;">Isolate / Delete</span></div>
    `
  },
  {
    id: 'parental',
    num: 'MODULE 05',
    title: 'Parental Control',
    screen: 'ParentalControlScreen.tsx',
    shortDesc: 'Dynamic QR-code device pairing and parent-side monitoring for child device safety.',
    fullDesc: 'Parental Control is designed to help parents establish a managed connection with a child’s device using dynamic QR-code pairing and a dedicated parent-side control interface.',
    note: 'Intended to help parents manage child-device safety and oversee paired device status.',
    features: [
      'Parent-child device pairing',
      'Dynamic QR-code pairing workflow',
      'Child device monitoring view',
      'Parent-side control interface',
      'Guided device connection experience'
    ],
    iconSvg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    mockupHtml: `
      <div style="font-size:11px; color:#b6add4; font-family:'Space Mono',monospace; margin-bottom:10px;">ParentalControlScreen.tsx</div>
      <div style="display:flex; align-items:center; gap:12px; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:12px; padding:12px; margin-bottom:10px;">
        <div style="width:48px; height:48px; border-radius:8px; background:#fff; color:#0d0b1f; display:grid; place-items:center; font-family:'Space Mono',monospace; font-size:10px; font-weight:700; flex-shrink:0;">QR</div>
        <div>
          <div style="font-size:12.5px; font-weight:700;">Dynamic QR Pairing</div>
          <div style="font-size:11px; color:#b6add4;">Link parent &amp; child devices</div>
        </div>
      </div>
      <div class="xdr-mini-row"><span>Child Device</span><span class="xdr-status-chip">Paired View</span></div>
    `
  },
  {
    id: 'caller',
    num: 'MODULE 06',
    title: 'Caller Intelligence',
    screen: 'CallerIntelligenceScreen.tsx',
    shortDesc: 'Spam identification, call-blocking, blocked-number management, and scam alerts.',
    fullDesc: 'Caller Intelligence helps users identify suspicious or spam callers, manage blocked numbers, and review scam awareness categories including banking OTP scams, digital arrest scams, courier fraud, AI voice scams, and suspicious calls.',
    note: 'Combines suspicious caller classification, blocked-number management, and scam category intelligence.',
    features: [
      'Spam caller identification',
      'Suspicious caller classification',
      'Call-blocking & blocked-number management',
      'Scam categories: Banking OTP, Digital Arrest, Courier Fraud, AI Voice',
      'Caller-related security alerts',
      'Contact-related functionality'
    ],
    iconSvg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mockupHtml: `
      <div style="font-size:11px; color:#b6add4; font-family:'Space Mono',monospace; margin-bottom:10px;">CallerIntelligenceScreen.tsx</div>
      <div style="background:rgba(217,20,40,0.16); border:1px solid rgba(255,100,120,0.35); border-radius:12px; padding:10px 12px; margin-bottom:10px;">
        <div style="font-size:11.5px; font-weight:700; color:#ffb4ab;">Suspicious Caller Alert</div>
        <div style="font-size:10.5px; color:#f2d8dc;">Category: Banking OTP / AI Voice Scam</div>
      </div>
      <div class="xdr-mini-row"><span>Digital Arrest / Courier</span><span class="xdr-status-chip">Flagged</span></div>
      <div class="xdr-mini-row"><span>Blocked Numbers</span><span style="font-size:11px; color:#ebb2ff;">Manage List</span></div>
    `
  },
  {
    id: 'vulnerability',
    num: 'MODULE 07',
    title: 'Vulnerability Detection',
    screen: 'VulnerabilityDetectionScreen.tsx',
    shortDesc: 'CVE searching, CERT-In advisories, permission analysis, and outdated app checks.',
    fullDesc: 'Vulnerability Detection enables users to search CVE records, review CERT-In security advisories, analyze sensitive application permissions, and identify outdated applications to better understand device exposure.',
    note: 'Combines public CVE/CERT-In advisory lookup with application permission and version risk insights.',
    features: [
      'CVE vulnerability searching',
      'CERT-In security advisories',
      'Application permission analysis',
      'Sensitive permission identification',
      'Application risk assessment',
      'Outdated application identification',
      'Actionable security-related insights'
    ],
    iconSvg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v3"/><path d="M11 14h.01"/></svg>',
    mockupHtml: `
      <div style="font-size:11px; color:#b6add4; font-family:'Space Mono',monospace; margin-bottom:10px;">VulnerabilityDetectionScreen.tsx</div>
      <div style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12); border-radius:10px; padding:8px 11px; font-size:11px; color:#b6add4; margin-bottom:10px;">Search CVE-ID or CERT-In Advisory...</div>
      <div class="xdr-mini-row"><span>Permissions Audit</span><span class="xdr-status-chip">Sensitive</span></div>
      <div class="xdr-mini-row"><span>Outdated Apps</span><span style="font-size:11px; color:#ebb2ff;">Risk Insight</span></div>
    `
  },
  {
    id: 'childmode',
    num: 'MODULE 08',
    title: 'Child Safety Mode',
    screen: 'ChildModeScreen.tsx / ChildLinkScreen.tsx',
    shortDesc: 'Restricted child interface, QR-based linking, and dedicated SOS functionality.',
    fullDesc: 'Child Safety Mode provides a restricted, child-focused device interface paired with parent-child QR linking and quick-access SOS functionality to support family digital safety.',
    note: 'Designed to provide additional safety controls and rapid SOS signaling for children’s devices.',
    features: [
      'Restricted child mode interface',
      'Parent-child device linking (ChildLinkScreen)',
      'Child-device safety interface (ChildModeScreen)',
      'Dedicated SOS functionality',
      'QR-based device connection workflow'
    ],
    iconSvg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
    mockupHtml: `
      <div style="font-size:11px; color:#b6add4; font-family:'Space Mono',monospace; margin-bottom:10px;">ChildModeScreen.tsx</div>
      <div style="background:rgba(188,19,254,0.14); border:1px solid rgba(188,19,254,0.35); border-radius:12px; padding:12px; text-align:center; margin-bottom:10px;">
        <div style="font-size:12px; font-weight:700;">Restricted Child Mode</div>
        <div style="font-size:10.5px; color:#dcd6f2; margin-top:2px;">Linked via ChildLinkScreen QR</div>
      </div>
      <div style="background:linear-gradient(135deg,#d91428,#93000a); border-radius:12px; padding:10px; text-align:center; font-size:12px; font-weight:700; letter-spacing:0.06em;">SOS EMERGENCY TRIGGER</div>
    `
  }
];
