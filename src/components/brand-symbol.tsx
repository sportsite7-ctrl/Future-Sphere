import { useId } from "react";

export function BrandSymbol({ large = false }: { large?: boolean }) {
  const gradientId = useId().replace(/:/g, "");
  const orbit = `url(#${gradientId}-orbit)`;
  const blue = `url(#${gradientId}-blue)`;
  const cyan = `url(#${gradientId}-cyan)`;

  return (
    <span className={large ? "brand-symbol brand-symbol-large" : "brand-symbol"} aria-hidden="true">
      <svg viewBox="0 0 512 512" role="presentation" focusable="false">
        <defs>
          <linearGradient id={`${gradientId}-blue`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1646c8" />
            <stop offset="1" stopColor="#0878e8" />
          </linearGradient>
          <linearGradient id={`${gradientId}-cyan`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#344cff" />
            <stop offset=".52" stopColor="#087df0" />
            <stop offset="1" stopColor="#19c9ef" />
          </linearGradient>
          <linearGradient id={`${gradientId}-orbit`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#7545ee" />
            <stop offset=".48" stopColor="#234cff" />
            <stop offset="1" stopColor="#00b9f5" />
          </linearGradient>
        </defs>
        <path d="M74 326 C89 278 125 234 177 203" fill="none" stroke={orbit} strokeWidth="11" strokeLinecap="round" />
        <path d="M90 352 C155 335 220 300 273 249 C315 209 354 158 414 137" fill="none" stroke={orbit} strokeWidth="13" strokeLinecap="round" />
        <path d="M143 190 L300 190 L271 222 L157 222 L151 244 L257 244 L225 276 L143 276 L137 337 L101 370 L101 228 Z" fill={blue} />
        <path d="M286 247 C266 247 251 259 243 276 C236 293 244 312 262 312 L350 312 C359 312 362 324 353 330 L260 330 L229 361 L356 361 C386 361 405 340 405 315 C405 291 387 275 361 275 L285 275 C276 275 277 263 288 263 L394 263 L423 234 L286 234 Z" fill={cyan} />
        <path className="symbol-spark" d="M426 99 L436 127 L465 137 L436 147 L426 176 L416 147 L387 137 L416 127 Z" fill="#079ff1" />
      </svg>
    </span>
  );
}
