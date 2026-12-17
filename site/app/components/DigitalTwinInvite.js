"use client";

export default function DigitalTwinInvite() {
  return (
    <section className="digital-twin-band" id="digital-twin">
      <div className="shell twin-invite-inner">
        <div className="section-tag"><span>AI / 01</span> IN CONVERSATION</div>
        <div className="twin-invite-copy">
          <h2>Meet my <em>digital twin.</em></h2>
          <p>Ask about my career, Microsoft Fabric work, certifications, or how I build with agentic AI and vibe coding.</p>
        </div>
        <div className="twin-invite-action">
          <button type="button" onClick={() => window.dispatchEvent(new Event("open-career-chat"))}>
            <span>START A CONVERSATION</span><b>↗</b>
          </button>
          <small>GROUNDED IN MY CV &amp; PROFESSIONAL PROFILE</small>
        </div>
      </div>
    </section>
  );
}
