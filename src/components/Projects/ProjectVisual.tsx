type ProjectVisualProps = {
  type: "medvision" | "anatomy" | "machineLearning";
};

function ProjectVisual({ type }: ProjectVisualProps) {
  /* =========================================================
     MEDVISION AI
     ========================================================= */

  if (type === "medvision") {
    return (
      <div className="projectVisual medvisionVisual">
        <svg
          viewBox="0 0 600 340"
          role="img"
          aria-label="Medical imaging and AI visual"
        >
          <defs>
            <pattern
              id="medvisionGrid"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M20 0 L0 0 0 20"
                fill="none"
                stroke="#eeeeee"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          <rect
            width="600"
            height="340"
            fill="url(#medvisionGrid)"
          />

          {/* Imaging frame */}

          <rect
            x="105"
            y="45"
            width="270"
            height="245"
            fill="#fafafa"
            stroke="#d5d5d5"
            strokeWidth="1"
          />

          {/* Scan rings */}

          <circle
            cx="240"
            cy="165"
            r="82"
            fill="none"
            stroke="#d2d2d2"
            strokeWidth="1"
          />

          <circle
            cx="240"
            cy="165"
            r="58"
            fill="none"
            stroke="#dddddd"
            strokeWidth="1"
          />

          <circle
            cx="240"
            cy="165"
            r="30"
            fill="none"
            stroke="#e1e1e1"
            strokeWidth="1"
          />

          {/* Anatomical contour */}

          <path
            d="
              M205 105
              C175 120 170 155 180 185
              C190 215 215 230 242 225
              C270 220 292 198 296 170
              C300 140 280 112 252 103
              C235 98 218 99 205 105
            "
            fill="none"
            stroke="#b8b8b8"
            strokeWidth="1.5"
          />

          {/* Segmentation contour */}

          <path
            d="
              M214 125
              C195 140 193 164 202 184
              C211 204 230 211 249 206
              C269 201 281 181 280 160
              C279 139 263 122 244 118
              C232 116 222 119 214 125
            "
            fill="none"
            stroke="#6d86e8"
            strokeWidth="2"
          />

          {/* Crosshair */}

          <line
            x1="240"
            y1="75"
            x2="240"
            y2="255"
            stroke="#d0d0d0"
            strokeWidth="1"
          />

          <line
            x1="150"
            y1="165"
            x2="330"
            y2="165"
            stroke="#d0d0d0"
            strokeWidth="1"
          />

          {/* AI point */}

          <circle
            cx="265"
            cy="143"
            r="5"
            fill="#6d86e8"
          />

          <circle
            cx="265"
            cy="143"
            r="11"
            fill="none"
            stroke="#6d86e8"
            strokeWidth="1"
            opacity="0.35"
          />

          {/* Reference line */}

          <line
            x1="265"
            y1="143"
            x2="430"
            y2="95"
            stroke="#bdbdbd"
            strokeWidth="1"
          />

          <text
            x="442"
            y="98"
            fontSize="9"
            letterSpacing="2"
            fill="#777"
          >
            AI SEGMENTATION
          </text>

          {/* Measurement */}

          <line
            x1="330"
            y1="230"
            x2="430"
            y2="230"
            stroke="#c7c7c7"
            strokeWidth="1"
          />

          <line
            x1="330"
            y1="225"
            x2="330"
            y2="235"
            stroke="#c7c7c7"
          />

          <line
            x1="430"
            y1="225"
            x2="430"
            y2="235"
            stroke="#c7c7c7"
          />

          <text
            x="355"
            y="220"
            fontSize="8"
            letterSpacing="1.5"
            fill="#888"
          >
            ROI
          </text>

          <text
            x="25"
            y="315"
            fontSize="9"
            letterSpacing="2"
            fill="#777"
          >
            DICOM / SEGMENTATION / AI
          </text>
        </svg>
      </div>
    );
  }

  /* =========================================================
     COMPUTATIONAL ANATOMY
     ========================================================= */

  if (type === "anatomy") {
    return (
      <div className="projectVisual anatomyVisual">
        <svg
          viewBox="0 0 600 340"
          role="img"
          aria-label="Computational anatomy and geometric modelling visual"
        >
          <defs>
            <pattern
              id="anatomyGrid"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M20 0 L0 0 0 20"
                fill="none"
                stroke="#eeeeee"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          <rect
            width="600"
            height="340"
            fill="url(#anatomyGrid)"
          />

          {/* Anatomical form */}

          <ellipse
            cx="260"
            cy="145"
            rx="82"
            ry="62"
            fill="none"
            stroke="#c9c9c9"
            strokeWidth="1.5"
          />

          <ellipse
            cx="260"
            cy="145"
            rx="58"
            ry="42"
            fill="none"
            stroke="#d5d5d5"
            strokeWidth="1"
          />

          {/* Geometry */}

          <path
            d="
              M185 145
              L210 105
              L270 90
              L330 120
              L335 175
              L290 205
              L225 195
              Z
            "
            fill="none"
            stroke="#999999"
            strokeWidth="1"
          />

          {/* Internal planes */}

          <line
            x1="210"
            y1="105"
            x2="225"
            y2="195"
            stroke="#c2c2c2"
          />

          <line
            x1="270"
            y1="90"
            x2="290"
            y2="205"
            stroke="#c2c2c2"
          />

          <line
            x1="330"
            y1="120"
            x2="225"
            y2="195"
            stroke="#c2c2c2"
          />

          {/* Segmentation nodes */}

          <circle cx="210" cy="105" r="4" fill="#6d86e8" />
          <circle cx="270" cy="90" r="4" fill="#6d86e8" />
          <circle cx="330" cy="120" r="4" fill="#6d86e8" />
          <circle cx="335" cy="175" r="4" fill="#6d86e8" />
          <circle cx="290" cy="205" r="4" fill="#6d86e8" />
          <circle cx="225" cy="195" r="4" fill="#6d86e8" />

          {/* Measurement */}

          <line
            x1="170"
            y1="260"
            x2="350"
            y2="260"
            stroke="#c2c2c2"
          />

          <line
            x1="170"
            y1="254"
            x2="170"
            y2="266"
            stroke="#c2c2c2"
          />

          <line
            x1="350"
            y1="254"
            x2="350"
            y2="266"
            stroke="#c2c2c2"
          />

          <text
            x="238"
            y="252"
            fontSize="8"
            letterSpacing="1.5"
            fill="#888"
          >
            GEOMETRY
          </text>

          {/* Reference */}

          <line
            x1="330"
            y1="120"
            x2="450"
            y2="80"
            stroke="#bdbdbd"
          />

          <text
            x="460"
            y="83"
            fontSize="9"
            letterSpacing="2"
            fill="#777"
          >
            3D MODEL
          </text>

          <text
            x="25"
            y="315"
            fontSize="9"
            letterSpacing="2"
            fill="#777"
          >
            ANATOMY / GEOMETRY / SEGMENTATION
          </text>
        </svg>
      </div>
    );
  }

  /* =========================================================
     MACHINE LEARNING SYSTEMS
     ========================================================= */

  return (
    <div className="projectVisual machineLearningVisual">
      <svg
        viewBox="0 0 600 340"
        role="img"
        aria-label="Machine learning system and neural network visual"
      >
        <defs>
          <pattern
            id="mlGrid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M20 0 L0 0 0 20"
              fill="none"
              stroke="#eeeeee"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect
          width="600"
          height="340"
          fill="url(#mlGrid)"
        />

        {/* Input layer */}

        <circle cx="150" cy="105" r="6" fill="#111" />
        <circle cx="150" cy="170" r="6" fill="#111" />
        <circle cx="150" cy="235" r="6" fill="#111" />

        {/* Hidden layer */}

        <circle cx="300" cy="80" r="6" fill="#6d86e8" />
        <circle cx="300" cy="145" r="6" fill="#6d86e8" />
        <circle cx="300" cy="210" r="6" fill="#6d86e8" />
        <circle cx="300" cy="275" r="6" fill="#6d86e8" />

        {/* Output layer */}

        <circle cx="450" cy="135" r="6" fill="#111" />
        <circle cx="450" cy="205" r="6" fill="#111" />

        {/* Input → hidden */}

        <line x1="150" y1="105" x2="300" y2="80" stroke="#c8c8c8" />
        <line x1="150" y1="105" x2="300" y2="145" stroke="#c8c8c8" />
        <line x1="150" y1="170" x2="300" y2="80" stroke="#c8c8c8" />
        <line x1="150" y1="170" x2="300" y2="145" stroke="#c8c8c8" />
        <line x1="150" y1="170" x2="300" y2="210" stroke="#c8c8c8" />
        <line x1="150" y1="235" x2="300" y2="145" stroke="#c8c8c8" />
        <line x1="150" y1="235" x2="300" y2="210" stroke="#c8c8c8" />
        <line x1="150" y1="235" x2="300" y2="275" stroke="#c8c8c8" />

        {/* Hidden → output */}

        <line x1="300" y1="80" x2="450" y2="135" stroke="#c8c8c8" />
        <line x1="300" y1="145" x2="450" y2="135" stroke="#c8c8c8" />
        <line x1="300" y1="145" x2="450" y2="205" stroke="#c8c8c8" />
        <line x1="300" y1="210" x2="450" y2="135" stroke="#c8c8c8" />
        <line x1="300" y1="210" x2="450" y2="205" stroke="#c8c8c8" />
        <line x1="300" y1="275" x2="450" y2="205" stroke="#c8c8c8" />

        {/* Reference labels */}

        <text
          x="125"
          y="65"
          fontSize="9"
          letterSpacing="2"
          fill="#777"
        >
          INPUT
        </text>

        <text
          x="272"
          y="48"
          fontSize="9"
          letterSpacing="2"
          fill="#777"
        >
          MODEL
        </text>

        <text
          x="425"
          y="105"
          fontSize="9"
          letterSpacing="2"
          fill="#777"
        >
          OUTPUT
        </text>

        <text
          x="25"
          y="315"
          fontSize="9"
          letterSpacing="2"
          fill="#777"
        >
          DATA / MODEL / INFERENCE
        </text>
      </svg>
    </div>
  );
}

export default ProjectVisual;