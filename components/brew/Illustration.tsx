import Image from 'next/image';

function Cup({ iced, milk }: { iced: boolean; milk: boolean }) {
  return iced ? (
    <g>
      <path d="M303 254H497L467 458Q400 474 333 458Z" fill="#fff8dcaa" />
      <path d="M313 297H487L464 451Q400 464 336 451Z" fill="#aa5830" />
      {[330, 385, 434].map((x, i) => (
        <rect
          key={x}
          x={x}
          y={290 + i * 11}
          width="47"
          height="45"
          rx="10"
          transform={'rotate(' + (i % 2 ? 25 : -17) + ' ' + x + ' 306)'}
          fill="#fff5dfaa"
        />
      ))}
      <path d="M327 274l23 153" stroke="#fff" strokeWidth="9" />
    </g>
  ) : (
    <g>
      <ellipse cx="400" cy="458" rx="169" ry="26" fill="#ffe4a2" />
      <path d="M514 330C630 296 595 422 500 410L507 386Q578 364 522 355Z" fill="#ec9d43" />
      <path d="M273 324Q278 470 400 462Q521 470 527 324" fill="#ffc554" />
      <ellipse cx="400" cy="324" rx="127" ry="25" fill="#ffe6a6" />
      <ellipse cx="400" cy="328" rx="111" ry="17" fill={milk ? '#be7746' : '#552418'} />
      <path d="M301 356Q306 391 327 404" fill="none" stroke="#ffedb2" strokeWidth="11" />
    </g>
  );
}

type Pour = { grind: number; ratio: number; strength: number; speed: number };
function Glass({ id, stage, pour }: { id: string; stage: string; pour?: Pour }) {
  const pressed = id === 'french-press';
  const cone = id === 'glass-pour-over';
  const empty = /Rinse|Level|Add grounds|Grind/.test(stage);
  const full = /drain|Pulse|Final|Share/.test(stage);
  const height = pour ? 419 - (pour.ratio - 12) * 9 : full ? 370 : /Second/.test(stage) ? 406 : 428;
  if (id === 'v60-pour-over')
    return (
      <g>
        <Cup iced={false} milk={false} />
        <path d="M515 168q95-22 15 52l-67 36" fill="none" strokeWidth="15" />
        <path d="M241 135H559L445 293H355Z" fill="#d85d38" />
        <path
          d="M289 163l75 108m-25-104 46 110m15-107v106m61-109-46 110m96-112-75 108"
          fill="none"
          stroke="#973a21"
        />
        <ellipse cx="400" cy="135" rx="159" ry="24" fill="#fff2d9" />
        {!stage.includes('Rinse') && <ellipse cx="400" cy="142" rx="129" ry="16" fill="#69351a" />}
        <rect x="265" y="287" width="270" height="17" rx="8" fill="#f38b4c" />
      </g>
    );
  if (id === 'aeropress')
    return (
      <g>
        <Cup iced={false} milk={false} />
        <path fill="#68867a" d="M323 125H477V277H323Z" />
        <path fill="#ffedd8" d="M345 133H455V272H345Z" />
        <path fill="#6d371e" d={'M345 ' + (empty ? 250 : 204) + 'H455V272H345Z'} />
        <path d="M301 279h198v17H301ZM324 296h152v23H324Z" fill="#332d26" />
        {(!stage || /plunger|Press/.test(stage)) && (
          <g className={stage.startsWith('Press') ? 'piston' : ''}>
            <path d="M361 48h78V155H361Z" fill="#394941" />
            <rect x="329" y="37" width="142" height="18" rx="6" fill="#202b25" />
            <rect x="347" y="153" width="106" height="27" rx="5" fill="#202b25" />
          </g>
        )}
      </g>
    );
  if (id === 'beginner-drip')
    return (
      <g>
        <path
          d="M210 451V98Q210 72 247 72H534Q569 72 569 117V164H310V429H564V464H210Z"
          fill="#46685b"
        />
        <rect x="311" y="152" width="244" height="32" rx="12" fill="#f0a743" />
        <circle cx="257" cy="122" r="18" fill="#ffdda1" />
        <path d="M523 262Q631 257 538 395" fill="none" strokeWidth="23" />
        <path d="M357 238H511L555 387Q565 424 526 426H336L310 387Z" fill="#fff5dbca" />
        {!empty && <path d="M344 307H525L549 389Q553 414 519 418H342L320 388Z" fill="#643117" />}
        <path d="M339 237H525" strokeWidth="16" />
        {stage.includes('brewing') && (
          <path d="M432 188V238" className="stream" stroke="#533121" strokeWidth="11" />
        )}
      </g>
    );
  if (id === 'cold-brew' && !stage.includes('ice'))
    return (
      <g>
        <rect x="275" y="142" width="250" height="319" rx="38" fill="#fff5dbac" />
        <rect x="280" y="118" width="240" height="40" rx="10" fill="#546a58" />
        <path
          d={'M283 ' + (empty ? 401 : 217) + 'H517V419Q517 453 474 453H326Q283 453 283 419Z'}
          fill="#6e371e"
        />
        <path d="M315 191v194" strokeWidth="10" stroke="#fff5db" />
      </g>
    );
  if (pressed)
    return (
      <g>
        <path d="M475 231C604 207 573 393 470 389" strokeWidth="25" fill="none" />
        <rect x="301" y="175" width="198" height="285" rx="13" fill="#fff7dfca" />
        <path d={'M309 ' + (empty ? 426 : 259) + 'H491V450H309Z'} fill="#70361a" />
        <rect x="291" y="161" width="218" height="27" rx="12" fill="#e68e33" />
        <g className={stage.startsWith('Press') ? 'plunge' : ''}>
          <path d="M400 94V227" strokeWidth="11" />
          <rect x="310" y="224" width="180" height="15" rx="5" fill="#ffc86e" />
          <rect x="361" y="73" width="78" height="30" rx="15" fill="#503523" />
        </g>
        <path d="M331 209V417" stroke="white" strokeWidth="9" />
      </g>
    );
  if (!cone)
    return (
      <g>
        <Cup
          iced={
            ['cold-brew', 'iced-latte', 'iced-phin', 'cold-foam'].includes(id) ||
            stage.includes('ice')
          }
          milk={id !== 'espresso'}
        />
        {['kopi', 'iced-phin'].includes(id) &&
          !stage.includes('serve') &&
          !stage.includes('ice') && (
            <g>
              <path
                d="M281 272H519M307 150H493L477 270H323Z"
                fill={id === 'kopi' ? '#f9e2ac' : '#a6bdb3'}
              />
              <ellipse cx="400" cy="150" rx="93" ry="15" fill="#62351f" />
              <path d="M400 275v30" stroke="#69381e" strokeWidth="8" />
            </g>
          )}
        {(id === 'espresso' || stage === 'Pull the shot') && !stage.includes('Taste') && (
          <g>
            <path d="M486 150L700 141" strokeWidth="30" />
            <path d="M300 137H500L475 208H325Z" fill="#b4c4b5" />
            <ellipse cx="400" cy="137" rx="100" ry="20" fill="#633319" />
            {stage === 'Tamp level' && (
              <g className="tamp">
                <path d="M400 52v74" strokeWidth="35" />
                <ellipse cx="400" cy="123" rx="83" ry="15" fill="#a9b3ae" />
              </g>
            )}
          </g>
        )}
      </g>
    );
  return (
    <g>
      <path
        fill="#fffbecb0"
        d="M245 140L335 291L262 417Q244 457 296 462Q400 474 504 462Q553 457 538 417L465 291L555 140Z"
      />
      {!empty && (
        <path
          d={
            'M' +
            (277 + (426 - height) * 0.57) +
            ' ' +
            height +
            'Q400 ' +
            (height + 22) +
            ' ' +
            (523 - (426 - height) * 0.57) +
            ' ' +
            height +
            'L531 422Q544 450 501 454Q400 467 299 454Q255 450 269 422Z'
          }
          fill={pour ? `hsl(24 64% ${42 - pour.strength}%)` : '#582811'}
        />
      )}
      <path d="M292 422L341 337M277 162L319 237" stroke="#fff9e6" strokeWidth="11" />
      {!stage.includes('Share') && (
        <>
          <path d="M252 142L270 112L460 118L515 96L547 142L446 278H351Z" fill="#fff1ce" />
          <path d="M253 141Q400 180 547 141L446 278H351Z" fill="#e8d4a4" />
          {pour && (
            <g fill="#814729" stroke="none">
              {Array.from({ length: 5 }, (_, row) =>
                Array.from({ length: 13 - row * 2 }, (_, n) => (
                  <circle
                    key={row + '-' + n}
                    cx={400 + (n - 6 + row) * 16}
                    cy={173 + row * 16 + (n % 2) * 4}
                    r={1.5 + pour.grind * 0.56}
                  />
                )),
              )}
            </g>
          )}
          {!stage.includes('Rinse') && (
            <ellipse cx="400" cy="147" rx="119" ry="14" fill="#69351a" />
          )}
        </>
      )}
      <path d="M330 254Q400 266 470 254L462 292L472 327Q400 339 328 327L337 292Z" fill="#cb7336" />
      <path
        d="M334 280Q400 292 464 280M334 295Q400 305 464 295"
        stroke="#492f1c"
        fill="none"
        strokeWidth="9"
      />
      <path d="M422 288l40 67 4 42M422 288l64 84" fill="none" />
      <circle cx="467" cy="394" r="13" fill="#e1a359" />
    </g>
  );
}

export function Illustration({
  id,
  stage = '',
  landscape = false,
  simulation,
}: {
  id: string;
  stage?: string;
  landscape?: boolean;
  simulation?: Pour;
}) {
  const pour = /pour|Pour|Rinse|Bloom|Pull/.test(stage);
  const shot = stage === 'Pull the shot';
  const target =
    id === 'french-press'
      ? 241
      : shot
        ? 324
        : [
              'glass-pour-over',
              'v60-pour-over',
              'beginner-drip',
              'aeropress',
              'kopi',
              'iced-phin',
            ].includes(id)
          ? 144
          : 315;
  return (
    <div className={landscape ? 'picture forest' : 'picture'}>
      {landscape && (
        <Image
          src="/woodland.webp"
          alt=""
          fill
          sizes="(max-width: 800px) 100vw, 55vw"
          priority
          unoptimized
        />
      )}
      <svg
        viewBox="0 0 800 550"
        aria-hidden="true"
        strokeLinejoin="round"
        strokeLinecap="round"
        stroke="#34261b"
        strokeWidth="6"
      >
        <ellipse cx="410" cy="463" rx="214" ry="31" fill="#251c1550" stroke="none" />
        <Glass id={id} stage={stage} pour={simulation} />
        {stage.includes('milk') && stage.includes('Steam') && (
          <path d="M515 0v210l-93 126" stroke="#536963" strokeWidth="16" fill="none" />
        )}
        {pour && (
          <path
            className="stream"
            stroke={stage === 'Pour milk' ? '#fffaf0' : shot ? '#823516' : '#fffbdf'}
            strokeWidth={simulation ? 3 + simulation.speed * 1.4 : 10}
            d={shot ? 'M386 210V324M413 210V324' : 'M400 0V' + target}
          />
        )}
        {/Grind|Add grounds|Level/.test(stage) &&
          [0, 1, 2].map((i) => (
            <g key={i} className="bean" style={{ animationDelay: i * 0.28 + 's' }}>
              <ellipse cx={357 + i * 42} cy="63" rx="15" ry="22" fill="#99522c" />
              <path d={'M' + (357 + i * 42) + ' 44q-9 15 0 20t0 18'} fill="none" strokeWidth="4" />
            </g>
          ))}
        {!pour &&
          !['cold-brew', 'iced-phin', 'cold-foam', 'iced-latte'].includes(id) &&
          /Serve|Taste|Share|Stir|Swirl|Steep|drain|steep/.test(stage) && (
            <path
              className="steam"
              d="M352 250q-26-30 0-60t0-60M415 260q-26-30 0-60t0-60"
              stroke="#fff9ee"
              fill="none"
              opacity=".72"
            />
          )}
      </svg>
    </div>
  );
}
