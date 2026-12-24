import { CONTACT } from '../lib/contact.js'
import Page from '../components/Page.jsx'
import { Link } from 'react-router-dom'

export default function AreasWeServe() {
  return (
    <Page
      title="Truck Dispatch Across the Lower 48: Regions & Lanes | FiveWheels"
      description="FiveWheels dispatches carriers across the Northeast, Midwest, South and West. See regions, states and popular lanes."
      crumbs={[['Areas we serve','/areas-we-serve']]}
    >
 <section className="page-hero">
<div className="container">
<nav className="crumbs" aria-label="Breadcrumb">
<Link to="/">Home</Link>
<span aria-hidden="true">/</span>
<span>Areas we serve</span>
</nav>
<h1>Lanes from coast to coast</h1>
<p className="lead">We dispatch carriers across the lower 48, organized into four regions. </p>
</div>
</section>
<section className="sec sec--angle s-dark" id="northeast" aria-labelledby="northeast-h">
<div className="container regiongrid">
<div className="rg__head reveal">
<p className="eyebrow" style={{ "color": "var(--amber)" }}>Region</p>
<h2 id="northeast-h">Northeast</h2>
<p className="lead">Dense freight, short hauls and major ports.</p>
</div>
<div className="rg__map">
<figure className="regionmap reveal reveal--left" aria-label="Northeast region outline">
<svg viewBox="-4 -4 284 241" role="img" aria-labelledby="map-northeast-t" preserveAspectRatio="xMinYMid meet">
<title id="map-northeast-t">Northeast region of the United States</title>
<path className="rm__shape" pathLength="1" d="M254 8L250 4L248 3L244 3L243 4L241 4L237 6L233 6L230 3L230 1L229 0L227 0L225 2L225 3L223 5L219 12L216 15L212 22L212 27L208 32L208 34L207 35L207 42L206 43L205 47L200 52L198 57L194 61L192 62L188 62L187 63L185 63L184 64L183 68L180 70L128 70L127 71L112 71L105 75L94 86L94 87L86 94L86 97L88 98L88 100L87 101L87 105L88 106L88 108L85 112L81 113L77 117L75 118L72 118L71 119L58 119L55 117L52 117L51 116L40 116L39 117L35 117L34 118L32 118L30 120L30 122L34 129L34 131L31 134L31 135L29 136L23 142L22 142L17 146L12 148L10 150L3 153L1 155L1 196L0 197L0 209L2 212L44 212L45 211L95 211L96 210L101 210L102 211L102 216L101 217L102 218L102 224L106 224L108 226L112 227L114 229L114 232L115 232L118 226L124 221L128 214L128 212L129 211L129 207L130 206L130 200L131 199L131 197L128 195L128 192L131 190L143 190L147 188L150 188L151 187L156 186L168 180L167 179L162 179L158 182L139 183L138 182L138 180L139 179L142 178L146 175L148 175L151 173L154 173L155 172L163 172L164 171L173 171L174 170L179 170L181 168L185 166L189 166L190 165L192 165L195 162L198 162L199 163L198 170L199 169L199 166L202 163L211 161L212 159L209 161L204 161L200 157L200 155L199 154L198 150L194 146L192 145L192 142L193 140L197 136L197 135L195 133L195 128L196 127L196 125L199 119L206 110L207 108L207 105L209 103L211 103L212 104L216 104L220 102L224 98L227 98L229 96L230 92L233 89L238 89L239 90L246 90L248 88L251 87L254 84L267 79L275 72L275 71L273 71L268 66L267 66L262 62L262 54L261 53L259 53L255 50L255 45L256 44L256 38L255 37L255 35L256 33L255 32L255 10Z" />
<text className="rm__label" x="124" y="140" fontSize="17" textAnchor="middle" dominantBaseline="central">NORTHEAST</text>
</svg>
</figure>
</div>
<div className="rg__lanes reveal" style={{ "--i": "1" }}>
<h3>Popular lanes</h3>
<ul className="ticks">
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-route" />
</svg>Newark → Boston</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-route" />
</svg>Philadelphia → Pittsburgh</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-route" />
</svg>Buffalo → Albany</li>
</ul>
</div>
<div className="card states-card reveal" style={{ "--i": "2" }}>
<h3>States <span className="states-card__n">9</span>
</h3>
<ul className="region-list">
<li>Connecticut</li>
<li>Maine</li>
<li>Massachusetts</li>
<li>New Hampshire</li>
<li>New Jersey</li>
<li>New York</li>
<li>Pennsylvania</li>
<li>Rhode Island</li>
<li>Vermont</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-paper" id="midwest" aria-labelledby="midwest-h">
<div className="container regiongrid">
<div className="rg__head reveal">
<p className="eyebrow">Region</p>
<h2 id="midwest-h">Midwest</h2>
<p className="lead">The crossroads of American freight.</p>
</div>
<div className="rg__map">
<figure className="regionmap reveal reveal--left" aria-label="Midwest region outline">
<svg viewBox="-4 -4 483 376" role="img" aria-labelledby="map-midwest-t" preserveAspectRatio="xMinYMid meet">
<title id="map-midwest-t">Midwest region of the United States</title>
<path className="rm__shape" pathLength="1" d="M1 11L0 13L0 236L1 237L5 237L6 238L29 238L30 237L35 237L36 238L39 238L40 239L40 266L41 267L41 339L43 340L167 340L168 341L187 341L190 344L190 348L192 352L274 352L275 353L279 353L282 357L282 361L280 363L280 366L281 367L282 366L287 366L289 364L289 362L290 361L290 354L293 351L297 349L297 343L301 338L304 338L305 337L308 337L310 338L311 337L311 334L312 332L314 330L315 330L319 326L319 325L324 321L326 321L327 320L342 320L344 318L352 318L353 315L355 313L364 313L365 310L367 309L368 307L371 305L372 301L376 297L378 297L379 296L381 296L382 297L385 295L385 289L388 287L393 287L396 289L396 290L400 295L402 296L407 296L410 298L415 298L416 297L424 297L428 299L433 304L435 304L439 299L439 295L441 293L441 291L442 290L446 289L446 288L454 281L457 281L464 274L464 271L467 266L467 264L470 258L471 247L473 245L473 227L474 226L473 225L473 219L474 218L473 215L472 214L469 214L464 217L460 218L458 220L456 220L456 221L451 225L445 225L441 227L429 227L425 224L420 223L415 218L415 215L419 211L419 208L422 204L423 201L425 199L426 196L428 194L432 194L433 193L433 191L434 190L434 183L433 182L433 175L432 174L432 171L431 170L431 164L430 163L429 159L426 156L422 156L420 157L416 161L416 163L411 167L407 167L404 165L404 159L411 153L411 151L415 147L416 145L416 142L417 141L417 135L415 131L416 123L411 118L398 112L397 111L397 109L394 106L390 106L388 104L388 101L391 98L393 98L394 99L398 99L399 100L410 100L411 99L409 98L407 99L404 99L403 97L401 96L401 94L400 93L400 87L399 85L395 85L394 86L385 86L383 84L382 82L382 79L381 78L376 78L375 79L364 79L363 80L360 80L356 83L353 83L352 84L349 84L348 85L339 85L335 83L330 78L329 75L328 75L326 73L324 73L323 72L322 73L315 73L314 72L314 68L320 62L321 60L322 60L326 57L318 57L316 59L315 59L307 67L304 68L301 71L300 71L299 73L295 75L290 75L277 82L271 82L270 81L268 81L266 79L266 77L269 74L269 72L267 71L265 71L262 73L260 73L249 79L242 79L240 77L240 75L244 72L245 72L245 71L247 69L248 69L253 64L254 64L255 62L264 53L265 53L266 51L269 50L271 48L273 48L281 44L283 44L287 42L287 41L283 40L281 38L279 38L278 37L277 38L269 38L265 35L262 35L256 39L251 39L246 35L242 33L241 31L234 32L230 27L229 27L226 24L222 22L217 22L216 23L213 23L210 25L207 25L202 21L200 21L199 20L195 20L194 19L190 19L187 15L187 12L186 11L186 8L185 7L185 3L183 0L181 0L179 3L180 7L175 11L173 11L172 10L170 11L168 11L167 10L4 10L3 11Z" />
<text className="rm__label" x="238" y="184" fontSize="66" textAnchor="middle" dominantBaseline="central">MIDWEST</text>
</svg>
</figure>
</div>
<div className="rg__lanes reveal" style={{ "--i": "1" }}>
<h3>Popular lanes</h3>
<ul className="ticks">
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-route" />
</svg>Chicago → Columbus</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-route" />
</svg>Kansas City → St. Louis</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-route" />
</svg>Minneapolis → Detroit</li>
</ul>
</div>
<div className="card states-card reveal" style={{ "--i": "2" }}>
<h3>States <span className="states-card__n">12</span>
</h3>
<ul className="region-list">
<li>Illinois</li>
<li>Indiana</li>
<li>Iowa</li>
<li>Kansas</li>
<li>Michigan</li>
<li>Minnesota</li>
<li>Missouri</li>
<li>Nebraska</li>
<li>North Dakota</li>
<li>Ohio</li>
<li>South Dakota</li>
<li>Wisconsin</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-dark" id="south" aria-labelledby="south-h">
<div className="container regiongrid">
<div className="rg__head reveal">
<p className="eyebrow" style={{ "color": "var(--amber)" }}>Region</p>
<h2 id="south-h">South</h2>
<p className="lead">Long hauls, produce and Gulf Coast freight.</p>
</div>
<div className="rg__map">
<figure className="regionmap reveal reveal--left" aria-label="South region outline">
<svg viewBox="-4 -4 645 384" role="img" aria-labelledby="map-south-t" preserveAspectRatio="xMinYMid meet">
<title id="map-south-t">South region of the United States</title>
<path className="rm__shape" pathLength="1" d="M636 52L630 45L630 42L629 41L629 38L628 37L628 34L627 33L627 28L625 24L529 24L526 20L526 18L527 17L526 15L526 8L527 6L526 5L526 0L525 0L524 1L524 7L523 8L522 15L516 28L510 34L504 36L494 45L493 49L491 52L491 54L488 57L484 56L483 54L481 53L481 52L477 50L469 50L468 51L464 51L460 49L454 49L450 46L449 43L447 41L441 40L438 42L438 49L437 50L427 50L424 58L421 61L420 61L416 66L407 66L406 69L404 71L400 70L394 73L384 72L383 73L379 73L375 75L364 86L364 89L363 90L356 90L350 95L350 101L347 104L345 104L343 106L343 115L342 117L340 119L337 119L336 120L333 120L332 119L332 116L334 113L334 110L333 109L333 107L331 105L329 106L324 106L323 105L246 105L243 103L242 101L242 96L240 94L170 94L169 93L97 93L96 94L85 94L84 95L78 95L77 96L74 96L74 100L73 101L73 134L72 135L72 209L71 210L71 216L69 218L1 218L0 219L0 221L4 223L7 226L7 227L11 231L12 231L16 235L17 235L18 237L22 241L23 241L27 245L28 245L31 248L32 248L36 252L39 258L39 261L40 262L40 267L42 269L42 271L47 276L48 276L53 280L64 285L66 287L69 287L73 285L78 273L81 270L85 268L94 268L95 269L103 269L105 270L119 283L131 307L134 310L134 311L137 314L137 315L144 321L144 323L145 324L145 331L150 338L152 345L154 347L158 348L159 349L161 349L170 354L176 354L177 355L180 355L185 358L189 357L190 355L190 351L189 350L189 347L188 346L188 343L187 342L187 339L186 338L186 328L187 327L187 324L189 321L189 319L193 314L193 313L202 304L203 304L206 301L217 295L221 294L224 291L227 290L230 287L231 287L238 280L239 280L242 277L249 273L252 273L253 272L255 272L256 271L260 271L261 270L274 270L282 274L285 274L286 275L289 275L290 274L294 274L295 275L305 274L309 277L310 281L311 282L316 283L319 285L321 285L324 282L328 282L332 284L335 282L335 279L336 278L339 278L342 281L345 282L348 285L348 286L350 287L351 286L353 286L354 284L350 280L345 278L343 276L343 273L347 269L348 269L351 261L357 255L359 255L361 257L370 256L374 259L380 259L381 258L386 258L387 257L392 257L393 256L398 256L399 255L408 255L409 256L413 256L420 260L430 271L434 272L435 273L437 273L439 271L442 270L451 263L455 262L456 263L460 264L469 274L471 278L476 283L479 284L482 287L482 289L483 290L483 303L482 304L482 307L481 308L480 315L484 318L484 325L488 333L492 338L493 343L496 346L498 346L500 348L500 351L501 352L502 356L504 358L506 358L510 361L510 362L513 366L514 374L516 375L520 375L521 374L525 374L526 375L528 375L530 372L530 366L533 362L533 358L534 357L534 352L535 351L535 334L533 331L533 329L532 328L531 323L529 320L528 315L525 310L525 299L524 298L524 296L521 293L521 291L519 289L515 281L515 279L513 276L513 274L511 270L511 267L510 266L510 263L509 262L509 258L508 257L508 253L507 252L507 244L508 243L508 240L509 239L509 235L518 217L529 206L532 205L534 203L538 201L543 196L544 196L547 193L551 191L553 188L553 185L558 177L559 177L562 174L568 171L578 171L578 169L580 165L590 155L594 153L596 153L597 152L607 152L612 147L610 145L606 143L606 140L607 138L610 135L615 135L619 131L620 131L620 130L622 129L622 128L626 124L621 114L620 106L619 105L618 100L617 98L614 97L610 92L610 88L611 87L611 72L610 71L610 65L609 64L609 61L610 60L613 60L620 67L620 69L619 70L623 72L623 74L618 83L618 90L619 91L620 89L620 86L623 83L625 77L633 68L633 66L636 60Z" />
<text className="rm__label" x="318" y="188" fontSize="89" textAnchor="middle" dominantBaseline="central">SOUTH</text>
</svg>
</figure>
</div>
<div className="rg__lanes reveal" style={{ "--i": "1" }}>
<h3>Popular lanes</h3>
<ul className="ticks">
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-route" />
</svg>Dallas → Atlanta</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-route" />
</svg>Houston → Memphis</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-route" />
</svg>Miami → Charlotte</li>
</ul>
</div>
<div className="card states-card reveal" style={{ "--i": "2" }}>
<h3>States <span className="states-card__n">17</span>
</h3>
<ul className="region-list">
<li>Alabama</li>
<li>Arkansas</li>
<li>Delaware</li>
<li>District of Columbia</li>
<li>Florida</li>
<li>Georgia</li>
<li>Kentucky</li>
<li>Louisiana</li>
<li>Maryland</li>
<li>Mississippi</li>
<li>North Carolina</li>
<li>Oklahoma</li>
<li>South Carolina</li>
<li>Tennessee</li>
<li>Texas</li>
<li>Virginia</li>
<li>West Virginia</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-paper" id="west" aria-labelledby="west-h">
<div className="container regiongrid">
<div className="rg__head reveal">
<p className="eyebrow">Region</p>
<h2 id="west-h">West</h2>
<p className="lead">Long miles, major ports and mountain passes.</p>
</div>
<div className="rg__map">
<figure className="regionmap reveal reveal--left" aria-label="West region outline">
<svg viewBox="-4 -4 466 509" role="img" aria-labelledby="map-west-t" preserveAspectRatio="xMinYMid meet">
<title id="map-west-t">West region of the United States</title>
<path className="rm__shape" pathLength="1" d="M2 20L0 24L1 30L6 39L6 43L7 44L7 46L10 52L10 57L11 58L12 66L15 70L15 76L14 77L14 83L15 84L15 107L14 108L14 122L13 123L13 131L12 132L12 146L11 147L11 154L10 155L10 158L7 164L7 167L6 168L6 171L5 172L5 175L4 176L4 180L5 181L5 185L6 186L6 195L8 198L9 205L12 210L12 230L6 243L7 244L8 248L16 257L18 261L18 272L19 273L19 277L21 281L21 284L26 289L26 290L28 291L29 293L32 295L32 296L34 298L36 306L39 307L40 309L44 312L45 322L46 323L46 325L48 329L49 329L50 331L51 331L53 333L56 333L58 335L58 340L56 343L56 347L57 349L62 354L65 360L76 371L77 374L80 377L81 381L82 382L82 389L83 390L84 394L89 394L90 395L96 395L97 396L100 396L101 397L106 397L115 405L121 405L122 406L124 406L126 408L128 412L136 415L144 421L144 422L147 425L149 429L151 438L156 441L162 441L163 440L175 440L176 439L184 439L185 438L197 438L200 440L200 442L203 444L205 444L208 446L210 446L211 447L219 449L222 451L227 452L230 454L235 455L238 457L246 459L249 461L251 461L252 462L260 464L263 466L265 466L266 467L268 467L271 469L274 469L275 470L329 470L331 468L332 462L334 460L359 460L360 459L362 459L365 455L432 455L435 452L435 419L436 418L436 363L437 362L437 334L440 332L452 332L453 331L455 331L457 328L457 245L456 244L456 228L418 228L415 225L415 196L416 195L416 4L415 3L415 0L41 0L40 1L40 5L41 7L45 11L45 16L46 17L46 21L47 22L47 37L45 41L45 43L46 44L45 50L44 52L40 56L37 56L35 54L35 51L36 50L36 47L37 46L37 41L38 40L38 34L40 30L40 27L39 26L16 26L13 24L8 23L4 20Z" />
<g transform="translate(0 413) scale(1.0)">
<path className="rm__shape rm__shape--sm" pathLength="1" d="M71 11L65 11L64 10L58 9L55 7L52 7L42 0L35 1L32 3L30 3L24 8L19 9L18 10L19 15L25 21L25 25L24 27L19 31L12 27L9 27L8 30L10 33L18 33L21 35L21 42L20 43L20 45L17 48L5 49L1 52L1 58L0 59L2 63L8 66L9 73L12 76L16 77L21 82L21 87L26 86L28 83L29 79L40 68L46 68L47 69L47 73L46 75L52 75L53 73L56 71L58 71L68 76L72 76L73 75L73 14ZM119 74L117 74L115 76L114 76L114 80L116 84L118 84L123 80L122 77ZM85.6 58.0a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0ZM93.2 61.0a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0ZM100.8 67.0a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0Z" />
</g>
<text className="rm__label" x="229" y="236" fontSize="64" textAnchor="middle" dominantBaseline="central">WEST</text>
</svg>
</figure>
</div>
<div className="rg__lanes reveal" style={{ "--i": "1" }}>
<h3>Popular lanes</h3>
<ul className="ticks">
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-route" />
</svg>Los Angeles → Phoenix</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-route" />
</svg>Seattle → Portland</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-route" />
</svg>Denver → Salt Lake City</li>
</ul>
</div>
<div className="card states-card reveal" style={{ "--i": "2" }}>
<h3>States <span className="states-card__n">13</span>
</h3>
<ul className="region-list">
<li>Alaska</li>
<li>Arizona</li>
<li>California</li>
<li>Colorado</li>
<li>Hawaii</li>
<li>Idaho</li>
<li>Montana</li>
<li>Nevada</li>
<li>New Mexico</li>
<li>Oregon</li>
<li>Utah</li>
<li>Washington</li>
<li>Wyoming</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-steel" aria-labelledby="band-h">
<div className="container cta" style={{ "alignItems": "center" }}>
<div>
<h2 id="band-h">Running a lane we did not list?</h2>
<p className="lead">Tell us where you run and we will tell you if we can cover it.</p>
</div>
<div className="btn-row">
<Link to="/contact#start" className="btn">Request Your Free Load List <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</Link>
<a className="btn btn--outline" href={CONTACT.phoneHref}>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-phone" />
</svg> Call {CONTACT.phoneDisplay}</a>
</div>
</div>
</section> 
    </Page>
  )
}
