"use client";

import { motion, useReducedMotion } from "motion/react";
import { Building2, Handshake, House, TrendingUp, Users } from "lucide-react";
import "./EcosystemSection.css";

const stakeholders = [
  {
    title: "Society",
    description: "Access to verified developers",
    Icon: Users,
    position: "society",
  },
  {
    title: "Developer",
    description: "Access to qualified business opportunities",
    Icon: Building2,
    position: "developer",
  },
  {
    title: "Investor",
    description: "Access to secured real estate investment opportunities",
    Icon: TrendingUp,
    position: "investor",
  },
  {
    title: "Landowners",
    description: "Access to verified developers",
    Icon: House,
    position: "landowners",
  },
  {
    title: "Channel Partners",
    description: "Access to qualified business opportunities & verified developers",
    Icon: Handshake,
    position: "partners",
  },
] as const;

function CastlewiseLogo() {
  return (
    <div className="eco-logo">
      <svg viewBox="0 0 90 100" className="eco-symbol" aria-hidden="true">
        <path d="M23 24L31 7L43 19L56 6L64 26L45 36Z" fill="#0780AE" />
        <path d="M45 26C65 26 76 42 70 59C66 70 53 78 45 88L20 65C5 50 18 26 45 26Z" fill="#143B8C" />
        <path d="M46 34C59 34 64 47 56 58L38 77L27 66L44 48C49 43 46 39 41 39C36 39 32 42 29 46L20 38C26 30 36 34 46 34Z" fill="white" />
        <path d="M29 63L43 49L55 61L41 75Z" fill="#DCE5EF" />
        <path d="M41 75L54 62L63 71L50 84Z" fill="#102B64" />
      </svg>
      <div className="eco-wordmark">CASTLEWISE</div>
      <div className="eco-tagline">It&apos;s a deal!</div>
    </div>
  );
}

function ArchitectureIllustration() {
  return (
    <svg className="eco-drawing" viewBox="0 0 400 330" fill="none" aria-hidden="true">
      <g stroke="#A9BDCF" strokeWidth="1">
        <path d="M0 310L400 310" />
        <path d="M10 310V88L82 53L132 126V310Z" fill="#E7F0F7" />
        <path d="M10 88L132 126" />
        <path d="M10 130L132 169" />
        <path d="M10 174L132 212" />
        <path d="M10 218L132 256" />
        <path d="M32 77V310" />
        <path d="M56 66V310" />
        <path d="M82 53V310" />
        <path d="M106 89V310" />
        <path d="M132 310V177L176 159L204 190V310Z" />
        <path d="M132 177L204 190" />
        <path d="M132 220L204 236" />
        <path d="M132 262L204 280" />
        <path d="M155 168V310" />
        <path d="M179 176V310" />
        <path d="M242 310V155L270 135L298 155V310" />
        <path d="M242 190H298" />
        <path d="M242 225H298" />
        <path d="M242 260H298" />
        <path d="M270 135V310" />
        <path d="M314 310V207L340 188L366 207V310" />
        <path d="M314 240H366" />
        <path d="M314 273H366" />
        <path d="M340 188V310" />
      </g>
      <g stroke="#C3D1DF">
        <path d="M210 310V270L193 251L210 270L226 246" />
        <path d="M224 310V277L212 260" />
        <path d="M235 310V287L246 268" />
      </g>
    </svg>
  );
}

export function EcosystemSection() {
  const reducedMotion = useReducedMotion();

  const entrance = {
    hidden: { opacity: 0, y: 25 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: i * 0.2,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  return (
    <section className="eco-section" aria-labelledby="ecosystem-heading">
      <div className="eco-glow" aria-hidden="true" />

      <div className="eco-intro">
        <motion.div
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          variants={entrance}
          custom={0}
        >
          <span className="cw-eyebrow">
            <span className="cw-eyebrow-dot" aria-hidden="true" />
            The Castlewise Network
          </span>

          <h2 id="ecosystem-heading">
            Our digital
            <br />
            <span style={{ color: "var(--cw-cyan)" }}>ecosystem</span>
          </h2>

          <div className="eco-gold-line" aria-hidden="true" />

          <p className="eco-lead">
            One connected platform
            <br />
            built for every stakeholder
            <br />
            in the redevelopment journey.
          </p>
        </motion.div>

        <motion.div
          className="eco-architecture"
          initial={reducedMotion ? false : { opacity: 0, x: -40 }}
          whileInView={{ opacity: 0.8, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <ArchitectureIllustration />
        </motion.div>
      </div>

      <div className="eco-diagram">
        <div className="eco-orbit">
          <svg className="eco-orbit-svg" viewBox="0 0 650 650" fill="none" aria-hidden="true">
            <motion.circle
              cx="325"
              cy="325"
              r="245"
              stroke="#172F83"
              strokeWidth="1.5"
              initial={reducedMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2 }}
            />
            <motion.circle
              cx="325"
              cy="325"
              r="178"
              stroke="#E4AD35"
              strokeWidth="1.3"
              initial={reducedMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.4 }}
            />
            <circle cx="325" cy="325" r="190" stroke="#E1E5EC" strokeWidth="1" />
            {[
              [325, 80],
              [490, 145],
              [570, 325],
              [490, 505],
              [325, 570],
              [160, 505],
              [80, 325],
              [160, 145],
            ].map(([cx, cy], index) => (
              <circle key={`outer-${index}`} cx={cx} cy={cy} r="5" fill="#152F83" />
            ))}
            {[
              [325, 147],
              [503, 325],
              [325, 503],
              [147, 325],
            ].map(([cx, cy], index) => (
              <circle key={`inner-${index}`} cx={cx} cy={cy} r="3.5" fill="#E4AD35" />
            ))}
          </svg>

          {!reducedMotion && (
            <div className="eco-rotator" aria-hidden="true">
              <span />
            </div>
          )}

          <div className="eco-center">
            <motion.div
              className="eco-center-face"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <CastlewiseLogo />
            </motion.div>
          </div>

          {stakeholders.map(({ title, description, Icon, position }, index) => (
            <div key={position} className={`eco-node eco-node--${position}`}>
              <motion.div
                className="eco-node-inner"
                initial={reducedMotion ? false : { opacity: 0, scale: 0.7, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.7 + index * 0.2 }}
                whileHover={reducedMotion ? undefined : { y: -6, transition: { duration: 0.25 } }}
              >
                <div className="eco-node-icon">
                  <Icon strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="eco-node-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
