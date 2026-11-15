
import styles from "../Brain.module.css";

function Anatomy() {
  return (
    <svg
      className={`${styles.layer} ${styles.anatomy}`}
      viewBox="0 0 600 600"
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      {/* Main lateral cerebral hemisphere */}
      <path
        d="
          M135 305
          C122 277 134 244 157 226
          C151 196 172 167 204 161
          C215 132 249 118 278 131
          C300 109 338 115 357 139
          C389 128 420 146 429 174
          C460 174 481 198 477 228
          C502 249 502 283 482 305
          C490 335 470 361 443 368
          C434 396 407 413 377 404
          C353 428 316 426 294 407
          C264 426 228 415 216 388
          C183 394 153 375 154 343
          C134 334 126 320 135 305
          Z
        "
        fill="none"
        stroke="#bfc2c6"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />

      {/* Frontal cortical folds */}
      <g
        fill="none"
        stroke="#d0d2d5"
        strokeWidth="1.2"
        strokeLinecap="round"
      >
        <path d="M163 225 C182 197 215 193 235 213 C251 229 247 251 230 267" />
        <path d="M151 282 C174 258 203 260 219 281 C233 300 223 321 205 331" />
        <path d="M178 345 C196 327 221 329 235 346 C248 363 237 382 220 390" />

        {/* Superior cortical folds */}
        <path d="M225 155 C246 171 252 194 242 213 C233 232 241 247 260 257" />
        <path d="M272 133 C291 154 294 178 279 197 C264 216 269 238 287 252" />
        <path d="M319 132 C339 151 340 177 325 195 C309 214 315 236 334 251" />
        <path d="M365 153 C384 170 385 194 370 211 C355 229 360 249 378 263" />

        {/* Central and parietal folds */}
        <path d="M260 271 C280 251 310 257 321 278 C332 299 318 319 298 331" />
        <path d="M319 266 C342 247 369 255 378 276 C387 298 373 317 352 328" />
        <path d="M389 224 C412 215 436 229 439 250 C442 270 426 284 407 287" />

        {/* Temporal folds */}
        <path d="M244 335 C266 316 293 323 303 344 C314 365 299 383 278 391" />
        <path d="M302 345 C325 324 353 333 361 354 C369 375 351 391 331 397" />
        <path d="M373 302 C397 285 421 295 428 315 C435 335 419 351 400 356" />
      </g>

      {/* Central sulcus */}
      <path
        d="
          M333 145
          C324 176 329 205 339 230
          C348 255 347 282 331 306
          C317 326 314 349 327 370
        "
        fill="none"
        stroke="#c2c6cc"
        strokeWidth="1.5"
      />

      {/* Cerebellum */}
      <path
        d="
          M373 378
          C394 365 425 371 441 391
          C456 410 448 437 429 449
          C408 463 379 455 365 437
          C352 419 355 391 373 378
          Z
        "
        fill="none"
        stroke="#c5c8cc"
        strokeWidth="1.5"
      />

      <g
        fill="none"
        stroke="#d4d6d9"
        strokeWidth="1"
      >
        <path d="M369 395 C391 389 414 398 433 416" />
        <path d="M365 410 C389 405 416 417 438 431" />
        <path d="M373 428 C394 420 415 431 428 443" />
      </g>

      {/* Brainstem */}
      <path
        d="
          M346 365
          C349 385 349 403 360 421
          C368 436 367 451 359 464
          C352 473 341 470 338 458
          C333 442 334 425 326 408
          C319 393 318 380 325 366
        "
        fill="none"
        stroke="#c5c8cc"
        strokeWidth="1.5"
      />

      {/* Subtle anatomical reference contour */}
      <path
        d="M157 305 C181 296 201 301 218 315"
        fill="none"
        stroke="#e0e2e5"
        strokeWidth="0.9"
      />
    </svg>
  );
}

export default Anatomy;
