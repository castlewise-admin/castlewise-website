import type { CSSProperties } from "react";

type Style = CSSProperties & Record<`--${string}`, string | number>;

export function HomeView() {
  return (
    <>
<header><div className="pill"><a className="logo" href="#top" aria-label="Castlewise home"><img src="/castlewise-logo-final.png" alt="Castlewise, it’s a deal!" width="130" height="52" /></a>
<nav id="nv" aria-label="Primary"><span className="ind"></span><a href="#top">Journey</a><a href="#portal">Portal</a><a href="#guide">Guide</a><a href="#ecosystem">Ecosystem</a><a href="#models">Models</a><a href="#pricing">Plans</a></nav>
<a className="btn b1 sm go" href="https://platform.castlewise.in">Open portal <i>→</i></a><button className="mb" id="mb" aria-label="Menu" aria-expanded="false"><span></span><span></span></button></div></header>
<main id="main">
<div className="stage" id="top"><div className="spot"></div><div className="w hero"><div><div className="tag"><i></i>GR-compliant redevelopment · 2026</div>
<h1><span className="ln">Redevelopment made</span><span className="ln">faster, simpler,</span><span className="ln g">transparent.</span></h1>
<p className="lead">One portal for enquiry, member voting, digital tendering and construction compliance, built for housing societies and the developers they choose.</p>
<div className="cta"><a className="btn b1" href="https://platform.castlewise.in">Open the portal</a><a className="btn b2" href="https://www.castlewise.in">Raise an enquiry</a></div></div>
<div className="tw"><svg id="tw" viewBox="0 0 400 590" role="group" aria-label="Five-stage redevelopment journey drawn as an isometric tower"></svg>
<div id="pn" aria-live="polite"><small id="ps"></small><h3 id="pt"></h3><ul id="pu"></ul></div></div></div></div>
<div className="mq" aria-hidden="true"><div className="mq-track"><span>Legal and technical analysis</span><span>Feasibility report</span><span>Deal structuring</span><span>Tendering compliance</span><span>Developer shortlisting</span><span>MoU execution</span><span>Development agreement</span><span>Construction validation</span><span>New building conveyance</span><span>Legal and technical analysis</span><span>Feasibility report</span><span>Deal structuring</span><span>Tendering compliance</span><span>Developer shortlisting</span><span>MoU execution</span><span>Development agreement</span><span>Construction validation</span><span>New building conveyance</span></div></div>

<section id="portal"><div className="w"><div className="hd rv"><h2>Your whole redevelopment, in one place.</h2><p>Every number below moves as members act: votes, offers, documents and milestones.</p></div>
<div className="bg6">
<div className="bt rv" style={{ gridColumn: "1/5", gridRow: "1/3" } as Style}><h3>Live society dashboard</h3><p>Progress, approvals and participation, updating as members act.</p>
<div className="mini"><div><b>Castlewise</b><span>Dashboard</span><span>Members</span><span>Approvals</span><span>Documents</span></div><div className="mp"><div className="st"><div>Members<b data-c="248">0</b></div><div>Approvals<b data-c="36">0</b></div><div>Documents<b data-c="128">0</b></div><div>New<b data-c="5">0</b></div></div>
<div className="sp"><span className="d">Planning</span><span className="c">Approvals</span><span>Tender</span><span>Build</span><span>Handover</span></div>
<div className="cht"><small>Member participation</small><svg viewBox="0 0 300 80" preserveAspectRatio="none"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b8fc1" stopOpacity=".35"/><stop offset="1" stopColor="#1b8fc1" stopOpacity="0"/></linearGradient></defs><path className="ar" d="M0 62C40 58 60 34 100 38S170 20 210 26 270 8 300 10V80H0Z" fill="url(#ag)"/><path className="la" pathLength="1" d="M0 62C40 58 60 34 100 38S170 20 210 26 270 8 300 10" fill="none" stroke="#1b8fc1" strokeWidth="3" strokeLinecap="round"/></svg></div></div></div></div>
<div className="bt rv" style={{ gridColumn: "5/7", ["--d"]: ".1s" } as Style}><h3>Verified developers</h3><div className="big"><span data-c="200">0</span><sup>+</sup></div><div className="dg" id="dg" aria-hidden="true"></div></div>
<div className="bt rv" style={{ gridColumn: "5/7", ["--d"]: ".2s" } as Style}><h3>Secured e-voting</h3><div className="big" style={{ fontSize: "3rem" } as Style}><span data-c="67">0</span><sup>%</sup></div><div className="dg vm" id="vm" aria-hidden="true"></div><p>56 of 84 members voted in favour, from anywhere.</p></div>
<div className="bt rv" style={{ gridColumn: "1/4" } as Style}><span className="best">Best offer</span><h3>Digital tendering</h3><p>Float tenders and compare every offer side by side. Illustrative.</p><div className="of"><span>Offer A</span><div className="bar" style={{ ["--w"]: "82%" } as Style}><i></i></div><span>Offer B</span><div className="bar" style={{ ["--w"]: "64%" } as Style}><i></i></div><span>Offer C</span><div className="bar" style={{ ["--w"]: "48%" } as Style}><i></i></div></div></div>
<div className="bt rv" style={{ gridColumn: "4/7", ["--d"]: ".1s" } as Style}><h3>Real-time alerts</h3><div className="ch"><span style={{ ["--k"]: "0" } as Style}>Tender documents uploaded · 2h ago</span><span style={{ ["--k"]: "1" } as Style}>Developer query received · 5h ago</span><span style={{ ["--k"]: "2" } as Style}>Society meeting scheduled · 1d ago</span></div></div>
<div className="bt rv" style={{ gridColumn: "1/3" } as Style}><h3>Secure document vault</h3><p>Agreements, plans and NOCs in one place.</p><div className="stk"><i>Development Agreement.pdf</i><i>Architectural Plans.pdf</i><i>Fire NOC.pdf</i></div></div>
<div className="bt rv" style={{ gridColumn: "3/5", ["--d"]: ".1s" } as Style}><h3>Free market test</h3><p>See which developers want societies like yours.</p><svg className="rip" viewBox="0 0 200 100" aria-hidden="true"><circle className="rp" cx="100" cy="50" r="14"/><circle className="rp" cx="100" cy="50" r="14"/><circle className="rp" cx="100" cy="50" r="14"/><circle cx="100" cy="50" r="6" fill="#14124f"/><circle className="pu" cx="40" cy="30" r="4"/><circle className="pu" cx="160" cy="26" r="4" style={{ animationDelay: ".5s" } as Style}/><circle className="pu" cx="150" cy="78" r="4" style={{ animationDelay: "1s" } as Style}/><circle className="pu" cx="52" cy="76" r="4" style={{ animationDelay: "1.5s" } as Style}/></svg></div>
<div className="bt rv" style={{ gridColumn: "5/7", ["--d"]: ".2s" } as Style}><h3>Consultant access</h3><p>Your consultant, inside your workflow.</p><svg className="rip" viewBox="0 0 200 100" aria-hidden="true"><path className="dsh" d="M40 50H100M100 50H160"/><circle cx="40" cy="50" r="16"/><circle cx="100" cy="50" r="16"/><circle cx="160" cy="50" r="16"/><text x="40" y="82">Society</text><text x="100" y="82">PMC</text><text x="160" y="82">Developer</text></svg></div>
</div></div></section>

<section id="guide"><div className="w"><div className="hd rv"><h2>Know the rules before you vote.</h2><p>Maharashtra reset the redevelopment procedure with the Government Resolution of 30 September 2026. Here is what it means for your society.</p></div>
<div className="bg6">
<div className="bt rv" style={{ gridColumn: "1/3" } as Style}><div className="big"><span data-c="51">0</span><sup>%</sup></div><div className="dg vm" id="pd" aria-hidden="true"></div><p>of total members must approve redevelopment at a Special General Body Meeting.</p></div>
<div className="bt rv" style={{ gridColumn: "3/5", ["--d"]: ".1s" } as Style}><h3>An official in the room</h3><svg className="tk" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26"/><path pathLength="1" d="M18 31l8 8 16-18"/></svg><p>The Registrar’s authorised officer must attend when the developer is selected.</p></div>
<div className="bt rv" style={{ gridColumn: "5/7", ["--d"]: ".2s" } as Style}><h3>Open books</h3><div className="ln3" aria-hidden="true"><i></i><i></i><i></i><i></i></div><p>Members can inspect PMC reports, tenders, comparative statements and draft agreements free of charge.</p></div>
<div className="bt qz rv" id="qz" style={{ gridColumn: "1/7" } as Style}><div className="qh"><small id="qs"></small><div className="qp"><i id="qb"></i></div></div><div id="qa"></div></div>
</div><p className="nt">Rules differ by land type and city, and may change again. Confirm the current Government Resolution with your legal adviser.</p></div></section>

<section id="ecosystem" className="eco-sec"><div className="w">
<div className="eco-head rv"><h2>Our Digital Ecosystem</h2><p>One connected platform built for every stakeholder in the redevelopment journey.</p></div>
<div className="eco-stage rv" id="orb">
  <div className="eco-orbit" aria-label="Castlewise digital ecosystem">
    <div className="eco-rings" aria-hidden="true">
      <span className="eco-glow"></span>
      <span className="eco-ring eco-ring-gold"></span>
      <span className="eco-ring eco-ring-navy"></span>
      <span className="eco-ring eco-ring-pulse"></span>
      <span className="eco-dots"></span>
    </div>
    <div className="eco-hub">
      <img src="/castlewise-logo-final.png" alt="Castlewise" width="140" height="56" />
    </div>
    <button type="button" className="eco-node" data-k="0" data-pos="n" style={{ ["--a"]: "0deg" } as Style} aria-label="Developers">
  <span className="eco-badge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6M9 11h.01M15 11h.01M12 11h.01"/></svg></span>
  <span className="eco-label"><b>Developers</b><span>Access to qualified deals</span></span>
</button>
<button type="button" className="eco-node" data-k="1" data-pos="ne" style={{ ["--a"]: "72deg" } as Style} aria-label="Investors">
  <span className="eco-badge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19h16M6 16l3.2-5 3 3.5L16 8l3 4"/></svg></span>
  <span className="eco-label"><b>Investors</b><span>Access to secured real estate investment opportunities</span></span>
</button>
<button type="button" className="eco-node" data-k="2" data-pos="se" style={{ ["--a"]: "144deg" } as Style} aria-label="Landowners">
  <span className="eco-badge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M5 20V10l7-5 7 5v10"/><path d="M10 20v-5h4v5"/></svg></span>
  <span className="eco-label"><b>Landowners</b><span>Access to verified buyers</span></span>
</button>
<button type="button" className="eco-node" data-k="3" data-pos="sw" style={{ ["--a"]: "216deg" } as Style} aria-label="Channel partners">
  <span className="eco-badge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 13c-2.2 0-4 1.4-4 3.2V19h8v-2.8C12 14.4 10.2 13 8 13z"/><circle cx="8" cy="9" r="2.6"/><path d="M16.2 13.2c1.7.3 3 1.5 3 3.1V19h-5"/><circle cx="15.8" cy="9.2" r="2.2"/></svg></span>
  <span className="eco-label"><b>Channel partners</b><span>Access to business opportunities</span></span>
</button>
<button type="button" className="eco-node" data-k="4" data-pos="nw" style={{ ["--a"]: "288deg" } as Style} aria-label="Societies">
  <span className="eco-badge"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><circle cx="16" cy="9" r="2.4"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5S14 16 14.6 19M13.2 14.2c1.7-.4 3.5.2 4.8 2.3"/></svg></span>
  <span className="eco-label"><b>Societies</b><span>Access to 200+ developers</span></span>
</button>
  </div>
</div>
</div></section>

<section id="models"><div className="w"><div className="hd rv"><h2>Choose how much of the road you drive.</h2><p>Three redevelopment models, and four levels of offline support to match.</p></div>
<div className="gm">
<div className="bt lsd rv" style={{ gridColumn: "1/3", gridRow: "1/3" } as Style}><span className="fb">Flagship</span><h3>Limited Self Development</h3><p>Self-development’s control and value, with a developer-led model’s expertise and risk management.</p><ul><li><b>Higher value:</b> more area than conventional deals</li><li><b>Complete control</b> over planning and key decisions</li><li><b>Collective buying</b> at negotiated rates</li><li><b>Lower execution risk</b> through professional project management</li></ul></div>
<div className="bt rv" style={{ gridColumn: "3/5", ["--d"]: ".1s" } as Style}><h3>Developer-led</h3><p>A developer runs everything from planning to execution. Simplest for societies that want less involvement.</p></div>
<div className="bt rv" style={{ gridColumn: "3/5", ["--d"]: ".2s" } as Style}><h3>Self Development</h3><p>The society takes the wheel and works with appointed experts to maximise value and decision-making power.</p></div>
<div className="bt rv"><h3>Silver</h3><p>Developer-led. Essential legal, technical and managerial support.</p></div>
<div className="bt rv" style={{ ["--d"]: ".1s" } as Style}><h3>Gold</h3><p>Developer-led. Deeper legal, technical and project coordination help.</p></div>
<div className="bt rv" style={{ ["--d"]: ".2s" } as Style}><h3>Platinum</h3><p>Limited Self Development. Greater control with professional expertise.</p></div>
<div className="bt rv" style={{ ["--d"]: ".3s" } as Style}><h3>Diamond</h3><p>Self Development. End-to-end legal, technical, managerial and financial support.</p></div>
</div></div></section>

<section id="pricing"><div className="w"><div className="hd rv"><h2>Start small. Upgrade when you’re ready.</h2><p>Two digital tendering plans, plus Ultra for societies that want Castlewise end to end.</p></div>
<div className="pl">
<div className="bt pc rv"><h3>Standard</h3><div className="pr">₹2,400<small> / 6 months</small></div><ul><li>Society dashboard and consultant access</li><li>Verified developer pool and profiles</li><li>Online tenders, voting and market test</li><li>Document vault and progress alerts</li><li className="x">Interest-expressed developer tagging</li></ul></div>
<div className="bt pc pop rv" style={{ ["--d"]: ".1s" } as Style}><span className="fb" style={{ alignSelf: "flex-start", margin: "0" } as Style}>Most popular</span><h3>Premium</h3><div className="pr">₹4,800<small> / 12 months</small></div><ul><li>Everything in Standard</li><li className="n">Interest-expressed developer tagging</li><li className="n">Broader outreach, larger credit pool</li><li className="x">Document version availability</li></ul></div>
<div className="bt pc rv" style={{ ["--d"]: ".2s" } as Style}><h3>Ultra · end to end</h3><div className="pr">₹9,600<small> / 12 months</small></div><ul><li>Everything in Premium</li><li className="n">Appointed developer information display</li><li className="n">Document version availability</li><li>For societies on any Castlewise offline plan</li></ul></div></div>
<p className="nt">Example packaging from the product demo; live prices load when you register. Offline service fees are separate. Launch offer runs until 31-12-2026.</p></div></section>


</main>
<footer id="ft"><div className="w"><div className="fbox">
<div className="cta2 rv"><div className="glow"></div><h2>Ready to start your society’s redevelopment?</h2><p>Register on the portal, or raise an enquiry and our team will walk you through it.</p><div className="acts"><a className="btn b1" href="https://platform.castlewise.in">Open the portal</a><a className="btn b2" href="https://www.castlewise.in">Raise an enquiry</a></div></div>
<div className="fc2"><div className="fgrid"><div><img src="/castlewise-logo-final.png" alt="Castlewise" width="150" height="60" style={{ display: "block" } as Style} /><p>GR-compliant redevelopment for 2026. Legal, technical, financial and project capability, with a transparent online portal.</p><span className="live"><i></i>Portal online</span></div>
<div><h4>Product</h4><a href="#portal">Portal features</a><a href="#guide">Redevelopment guide</a><a href="#pricing">Plans and pricing</a><a href="https://platform.castlewise.in">Open the portal</a></div>
<div><h4>Services</h4><a href="#models">Redevelopment models</a><a href="#models">Offline plans</a><a href="#top">Society journey</a><a href="#ecosystem">Developer network</a></div>
<div><h4>Reach us</h4><a href="tel:+919096969827">+91 90969 69827</a><a href="https://www.castlewise.in">www.castlewise.in</a><span>302, Shree Vidyanand Terraces Society, Dr Ketkar Rd, Erandwane, Pune 411004</span></div></div>
<div className="fbot"><span>© 2026 Castlewise. All rights reserved.</span><span>Castlewise facilitates tendering and acts as PMC only when members appoint it. It is not the developer.</span><a href="#top">Back to top ↑</a></div></div></div>
<div className="wm" aria-hidden="true"><svg id="sk" viewBox="0 0 1200 170" preserveAspectRatio="xMidYMax slice"></svg><div className="wt">Castlewise</div></div></div></footer>
    </>
  );
}
