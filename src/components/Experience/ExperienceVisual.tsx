
import "./ExperienceVisual.css";

type ExperienceVisualProps = {
  type: "precise" | "nms" | "liberty";
};

function ExperienceVisual({ type }: ExperienceVisualProps) {
  if (type === "precise") {
    return (
      <div className="experienceVisual preciseVisual">
        <svg
          viewBox="0 0 600 340"
          role="img"
          aria-label="Technical skull and titanium implant visual"
        >
          <defs>
            <pattern
              id="medicalGrid"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#eeeeee"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          <rect width="600" height="340" fill="url(#medicalGrid)" />

          {/* Skull */}
          <ellipse
            cx="300"
            cy="160"
            rx="105"
            ry="120"
            fill="none"
            stroke="#cfcfcf"
            strokeWidth="1.5"
          />

          <path
            d="
              M235 145
              C235 95 270 65 315 65
              C365 65 395 105 390 150
              C387 180 372 198 350 210
              L350 240
              L315 265
              L280 240
              L280 210
              C252 195 235 175 235 145
            "
            fill="none"
            stroke="#bdbdbd"
            strokeWidth="1.5"
          />

          {/* Eye sockets */}
          <ellipse
            cx="275"
            cy="145"
            rx="23"
            ry="18"
            fill="none"
            stroke="#d1d1d1"
          />

          <ellipse
            cx="345"
            cy="145"
            rx="23"
            ry="18"
            fill="none"
            stroke="#d1d1d1"
          />

          {/* Titanium implant */}
          <path
            d="
              M342 105
              C370 115 385 140 380 168
              L365 207
              L330 193
              L345 158
              C350 140 348 122 342 105
            "
            fill="none"
            stroke="#6d86e8"
            strokeWidth="4"
          />

          <circle cx="342" cy="105" r="5" fill="#6d86e8" />

          {/* Reference lines */}
          <line
            x1="342"
            y1="105"
            x2="470"
            y2="70"
            stroke="#b8b8b8"
          />

          <line
            x1="365"
            y1="207"
            x2="470"
            y2="245"
            stroke="#b8b8b8"
          />

          <text
            x="480"
            y="72"
            fontSize="9"
            letterSpacing="2"
            fill="#777"
          >
            IMPLANT
          </text>

          <text
            x="480"
            y="250"
            fontSize="9"
            letterSpacing="2"
            fill="#777"
          >
            TITANIUM
          </text>

          <text
            x="28"
            y="312"
            fontSize="9"
            letterSpacing="2"
            fill="#777"
          >
            MEDICAL DESIGN / VSP
          </text>
        </svg>
      </div>
    );
  }

  if (type === "nms") {
    return (
      <div className="experienceVisual nmsVisual">
        <svg
          viewBox="0 0 600 340"
          role="img"
          aria-label="Mining and crushing equipment visual"
        >
          <defs>
            <pattern
              id="miningGrid"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#eeeeee"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          <rect width="600" height="340" fill="url(#miningGrid)" />

          {/* Mountain / quarry */}
          <path
            d="M30 255 L120 170 L185 225 L270 105 L360 220 L430 150 L570 255"
            fill="none"
            stroke="#c8c8c8"
            strokeWidth="2"
          />

          {/* Crusher */}
          <path
            d="M175 175 L285 175 L315 225 L145 225 Z"
            fill="none"
            stroke="#a9a9a9"
            strokeWidth="2"
          />

          <path
            d="M185 175 L210 125 L275 125 L285 175"
            fill="none"
            stroke="#a9a9a9"
            strokeWidth="2"
          />

          {/* Conveyor */}
          <line
            x1="315"
            y1="225"
            x2="505"
            y2="145"
            stroke="#999"
            strokeWidth="3"
          />

          <line
            x1="315"
            y1="238"
            x2="505"
            y2="158"
            stroke="#d0d0d0"
            strokeWidth="1"
          />

          {/* Conveyor supports */}
          <line
            x1="370"
            y1="202"
            x2="370"
            y2="265"
            stroke="#aaa"
          />

          <line
            x1="445"
            y1="170"
            x2="445"
            y2="235"
            stroke="#aaa"
          />

          {/* Material flow */}
          <circle cx="350" cy="209" r="4" fill="#8b8b8b" />
          <circle cx="390" cy="192" r="4" fill="#8b8b8b" />
          <circle cx="430" cy="175" r="4" fill="#8b8b8b" />
          <circle cx="470" cy="158" r="4" fill="#8b8b8b" />

          <text
            x="30"
            y="310"
            fontSize="9"
            letterSpacing="2"
            fill="#777"
          >
            MINING / CRUSHING SYSTEMS
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="experienceVisual libertyVisual">
      <svg
        viewBox="0 0 600 340"
        role="img"
        aria-label="Financial systems relationship model showing risk, protection, investment and financial decision-making"
      >
        <defs>
          <pattern
            id="financeGrid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#eeeeee"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="600" height="340" fill="url(#financeGrid)" />

        {/* SYSTEM CONNECTIONS */}
        <g
          fill="none"
          stroke="#c9c9c9"
          strokeWidth="1.5"
        >
          <path d="M300 165 L155 85" />
          <path d="M300 165 L445 85" />
          <path d="M300 165 L155 250" />
          <path d="M300 165 L445 250" />
          <path d="M155 85 L155 250" strokeDasharray="4 5" />
          <path d="M445 85 L445 250" strokeDasharray="4 5" />
          <path d="M155 85 Q300 15 445 85" />
          <path d="M155 250 Q300 315 445 250" />
        </g>

        {/* CENTRAL DECISION SYSTEM */}
        <circle
          cx="300"
          cy="165"
          r="48"
          fill="#fff"
          stroke="#bdbdbd"
          strokeWidth="1.5"
        />

        <circle
          cx="300"
          cy="165"
          r="35"
          fill="none"
          stroke="#e0e0e0"
        />

        <circle
          cx="300"
          cy="165"
          r="5"
          fill="#6d86e8"
        />

        <text
          x="300"
          y="225"
          textAnchor="middle"
          fontSize="9"
          letterSpacing="1.5"
          fill="#777"
        >
          DECISION
        </text>

        {/* FINANCIAL NODES */}
        {[
          { x: 155, y: 85 },
          { x: 445, y: 85 },
          { x: 155, y: 250 },
          { x: 445, y: 250 },
        ].map((node, index) => (
          <g key={index}>
            <circle
              cx={node.x}
              cy={node.y}
              r="25"
              fill="#fff"
              stroke="#c9c9c9"
              strokeWidth="1.5"
            />

            <circle
              cx={node.x}
              cy={node.y}
              r="5"
              fill="#6d86e8"
            />
          </g>
        ))}

        {/* NODE LABELS */}
        <g
          fontSize="9"
          letterSpacing="1.5"
          fill="#777"
          textAnchor="middle"
        >
          <text x="155" y="43">PROTECTION</text>
          <text x="445" y="43">INVESTMENT</text>
          <text x="155" y="295">RISK</text>
          <text x="445" y="295">FINANCIAL NEEDS</text>
        </g>

        {/* SYSTEM MARKERS */}
        <g fill="#b8b8b8">
          <circle cx="225" cy="125" r="2.5" />
          <circle cx="375" cy="125" r="2.5" />
          <circle cx="225" cy="207" r="2.5" />
          <circle cx="375" cy="207" r="2.5" />
        </g>

        <text
          x="28"
          y="325"
          fontSize="9"
          letterSpacing="2"
          fill="#777"
        >
          FINANCIAL SYSTEMS / RISK / DECISION-MAKING
        </text>
      </svg>
    </div>
  );
}

export default ExperienceVisual;
