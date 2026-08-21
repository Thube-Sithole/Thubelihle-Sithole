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

          <rect
            width="600"
            height="340"
            fill="url(#medicalGrid)"
          />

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

          <circle
            cx="342"
            cy="105"
            r="5"
            fill="#6d86e8"
          />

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

          <rect
            width="600"
            height="340"
            fill="url(#miningGrid)"
          />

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
          <circle
            cx="350"
            cy="209"
            r="4"
            fill="#8b8b8b"
          />

          <circle
            cx="390"
            cy="192"
            r="4"
            fill="#8b8b8b"
          />

          <circle
            cx="430"
            cy="175"
            r="4"
            fill="#8b8b8b"
          />

          <circle
            cx="470"
            cy="158"
            r="4"
            fill="#8b8b8b"
          />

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
        aria-label="Financial data and investment chart visual"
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

        <rect
          width="600"
          height="340"
          fill="url(#financeGrid)"
        />

        {/* Chart axes */}
        <line
          x1="70"
          y1="265"
          x2="530"
          y2="265"
          stroke="#c5c5c5"
        />

        <line
          x1="70"
          y1="65"
          x2="70"
          y2="265"
          stroke="#c5c5c5"
        />

        {/* Chart */}
        <polyline
          points="
            70,230
            135,215
            185,225
            240,175
            290,190
            340,145
            395,160
            450,105
            530,75
          "
          fill="none"
          stroke="#6d86e8"
          strokeWidth="3"
        />

        {/* Data points */}
        <circle
          cx="135"
          cy="215"
          r="4"
          fill="#6d86e8"
        />

        <circle
          cx="240"
          cy="175"
          r="4"
          fill="#6d86e8"
        />

        <circle
          cx="340"
          cy="145"
          r="4"
          fill="#6d86e8"
        />

        <circle
          cx="450"
          cy="105"
          r="4"
          fill="#6d86e8"
        />

        <circle
          cx="530"
          cy="75"
          r="5"
          fill="#6d86e8"
        />

        {/* Reference line */}
        <line
          x1="70"
          y1="120"
          x2="530"
          y2="120"
          stroke="#d0d0d0"
          strokeDasharray="4 6"
        />

        <text
          x="82"
          y="92"
          fontSize="9"
          letterSpacing="2"
          fill="#777"
        >
          PERFORMANCE
        </text>

        <text
          x="30"
          y="310"
          fontSize="9"
          letterSpacing="2"
          fill="#777"
        >
          FINANCIAL SYSTEMS / INVESTMENT
        </text>
      </svg>
    </div>
  );
}

export default ExperienceVisual;