export const Style = () => (
  <style jsx global>{`
    @font-face {
      font-family: 'IBM Plex Sans';
      font-weight: 400 700;
      font-display: swap;
      src: url(/fonts/analog/ibm-plex-sans-latin.woff2) format('woff2');
    }
    #theme-analog {
      --an-paper: #fff;
      --an-ink: #141311;
      --an-muted: #605e59;
      --an-line: #d4d3cf;
      --an-card: #f6f5f1;
      --an-accent: #c7271d;
      --an-link: var(--an-accent);
      --an-display:
        'Impression Newsreader', 'Impression Noto Serif SC', 'Songti SC',
        STSong, Georgia, serif;
      --an-sans: 'IBM Plex Sans', 'PingFang SC', 'Microsoft YaHei', sans-serif;
      --an-mono: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
      --an-gutter: clamp(18px, 4vw, 60px);
      min-height: 100vh;
      overflow: clip;
      background: var(--an-paper);
      color: var(--an-ink);
      font: 400 16px/1.6 var(--an-sans);
      -webkit-font-smoothing: antialiased;
    }
    .dark #theme-analog {
      --an-paper: #191918;
      --an-ink: #f6f3ea;
      --an-muted: #c0beb5;
      --an-line: #474743;
      --an-card: #272725;
      --an-accent: #ff7769;
    }
    #theme-analog ::selection {
      background: #f9d7ca;
      color: #161514;
    }
    #theme-analog a {
      color: inherit;
      text-decoration: none;
    }
    #theme-analog :is(button, input) {
      font: inherit;
      color: inherit;
      border: 0;
      background: transparent;
    }
    #theme-analog :is(button, summary) {
      cursor: pointer;
    }
    #theme-analog summary {
      list-style: none;
    }
    #theme-analog summary::-webkit-details-marker {
      display: none;
    }
    #theme-analog :focus-visible {
      outline: 2px solid var(--an-accent);
      outline-offset: 4px;
    }
    #theme-analog :is(h1, h2, h3, p, figure) {
      margin: 0;
    }
    #theme-analog :is(h1, h2, h3) {
      color: var(--an-ink);
      font-family: var(--an-display);
      font-weight: 500;
      line-height: 1.25;
      text-wrap: balance;
      overflow-wrap: anywhere;
    }
    #theme-analog .an-shell {
      width: min(1280px, 100% - 2 * var(--an-gutter));
      margin-inline: auto;
    }
    #theme-analog :is(.an-label, .an-eyebrow, .an-meta) {
      font: 600 12px/1.5 var(--an-mono);
      letter-spacing: 0.07em;
      text-transform: uppercase;
    }
    #theme-analog .an-eyebrow {
      color: var(--an-accent);
      margin-bottom: 14px;
    }
    #theme-analog .an-skip {
      position: fixed;
      left: 16px;
      top: -100px;
      z-index: 100;
      background: var(--an-card);
      padding: 10px 20px;
    }
    #theme-analog .an-skip:focus {
      top: 12px;
    }
    #theme-analog .an-reading-progress {
      position: fixed;
      inset: 0 0 auto;
      height: 3px;
      z-index: 70;
      background: var(--an-accent);
      transform: scaleX(var(--an-progress, 0));
      transform-origin: left;
      pointer-events: none;
    }

    #theme-analog .an-header {
      position: sticky;
      top: 0;
      z-index: 40;
      background: var(--an-paper);
      border-top: 4px solid var(--an-ink);
      border-bottom: 1px solid var(--an-line);
    }
    #theme-analog .an-bar {
      position: relative;
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      height: 64px;
      font-size: 15px;
    }
    #theme-analog .an-masthead .an-bar {
      height: 84px;
    }
    #theme-analog .an-tools {
      display: flex;
      align-items: center;
      gap: 24px;
    }
    #theme-analog .an-tools:last-child {
      justify-self: end;
    }
    #theme-analog .an-tools > :is(button, a) {
      display: grid;
      place-items: center;
      min-height: 40px;
    }
    #theme-analog .an-tools svg {
      stroke-width: 1.5;
    }
    #theme-analog :is(a, button, summary):hover,
    #theme-analog [aria-current='page'] {
      color: var(--an-accent);
    }
    #theme-analog .an-tools .an-about {
      padding: 0 19px;
      background: #ce281e;
      color: white;
      border-radius: 3px;
      font-weight: 500;
    }
    #theme-analog .an-tools .an-about:hover {
      background: #a61e16;
    }
    #theme-analog #an-navigation {
      position: absolute;
      left: 0;
      top: 100%;
      z-index: 1;
      width: min(330px, 100%);
      max-height: calc(100dvh - 105px);
      overflow: auto;
      padding: 12px 24px;
      background: var(--an-paper);
      border: 1px solid var(--an-line);
      border-top: 2px solid var(--an-ink);
      box-shadow: 0 8px 22px #0001;
    }
    #theme-analog #an-navigation :is(a, summary) {
      display: block;
      padding-block: 11px;
    }
    #theme-analog #an-navigation > * + * {
      border-top: 1px solid var(--an-line);
    }
    #theme-analog .an-submenu {
      padding-left: 20px;
    }
    #theme-analog :is(.an-brand, .an-footer-signature) {
      display: flex;
      align-items: center;
      gap: 12px;
      font: italic 500 26px/1 var(--an-display);
    }
    #theme-analog .an-mark {
      width: 44px;
      color: var(--an-accent);
    }
    #theme-analog .an-masthead .an-brand {
      --collapse: var(--an-masthead-collapse, 0);
      width: 132px;
      justify-content: center;
      height: 100%;
    }
    #theme-analog .an-masthead .an-brand::before {
      content: '';
      position: absolute;
      bottom: -1px;
      width: inherit;
      height: 1px;
      background: var(--an-paper);
      transform: scaleX(calc(1 - var(--collapse)));
    }
    #theme-analog .an-masthead .an-mark {
      position: absolute;
      top: 11px;
      width: 100px;
      transform: translateY(calc(-18px * var(--collapse)))
        scale(calc(1 - 0.4 * var(--collapse)));
    }
    #theme-analog .an-nameplate {
      text-align: center;
    }
    #theme-analog .an-nameplate h1 {
      font: italic 500 clamp(30px, 3.1vw, 44px)/1.1 var(--an-display);
      padding: 38px var(--an-gutter) 16px;
    }
    #theme-analog .an-motto {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 26px;
      padding: 5px var(--an-gutter);
      color: #fffaf0;
      background: #36634f;
      font: 400 19px/1.35 var(--an-display);
      text-wrap: balance;
      overflow-wrap: anywhere;
    }
    #theme-analog .an-motto:hover span {
      text-decoration: underline;
      text-underline-offset: 4px;
    }
    #theme-analog .an-bookplate {
      width: 66px;
      flex: none;
      transform: rotate(-10deg);
    }
    #theme-analog .an-bookplate:last-child {
      transform: scaleX(-1) rotate(-10deg);
    }

    #theme-analog .an-journal {
      padding-block: 36px 72px;
      scroll-margin-top: 88px;
    }
    #theme-analog .an-nameplate + .an-journal {
      padding-top: 22px;
    }
    #theme-analog .an-front {
      --gap: clamp(14px, 1.3vw, 20px);
      display: grid;
      grid-template-columns: 1fr 2.2fr 1fr;
      margin-bottom: 36px;
    }
    #theme-analog .an-lead {
      grid-area: 1 / 2;
      padding-inline: var(--gap);
      border-inline: 1px solid var(--an-line);
      text-align: center;
    }
    #theme-analog .an-secondary {
      grid-area: 1 / 1;
      padding-right: var(--gap);
    }
    #theme-analog .an-rail {
      padding-left: var(--gap);
    }
    #theme-analog .an-front:not(:has(.an-rail)) {
      grid-template-columns: 1fr 2fr;
      max-width: 1024px;
      margin-inline: auto;
    }
    #theme-analog .an-front:not(:has(.an-rail)) .an-lead {
      padding-right: 0;
      border-right: none;
    }
    #theme-analog .an-front .an-lead:only-child {
      grid-column: 1 / -1;
      border: none;
      padding: 0;
      max-width: 720px;
      margin: auto;
    }
    #theme-analog .an-post {
      min-width: 0;
      overflow-wrap: anywhere;
    }
    #theme-analog .an-post + .an-post {
      border-top: 1px solid var(--an-line);
      padding-top: 21px;
      margin-top: 21px;
    }
    #theme-analog .an-post-cover {
      display: block;
      aspect-ratio: 3 / 2;
      background: var(--an-card);
      overflow: hidden;
    }
    #theme-analog .an-cover-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }
    #theme-analog .an-post-cover:hover .an-cover-image {
      transform: scale(1.025);
    }
    #theme-analog .an-post h3 {
      font-size: clamp(21px, 1.8vw, 26px);
      font-weight: 450;
      margin-top: 15px;
    }
    #theme-analog .an-lead h3 {
      font-size: clamp(32px, 3vw, 45px);
      line-height: 1.18;
      margin-top: 22px;
    }
    #theme-analog .an-meta {
      display: flex;
      gap: 4px 14px;
      align-items: baseline;
      flex-wrap: wrap;
      margin-top: 12px;
      font-size: 11px;
    }
    #theme-analog .an-meta .an-category {
      color: var(--an-accent);
    }
    #theme-analog .an-category:hover {
      text-decoration: underline;
    }
    #theme-analog :is(.an-lead, .an-article-header) .an-meta {
      justify-content: center;
      font-size: 12px;
    }
    #theme-analog .an-summary {
      font: 400 19px/1.55 var(--an-display);
      margin-top: 12px;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    #theme-analog :is(.an-brief, .an-list) {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 28%;
      gap: 16px;
    }
    #theme-analog :is(.an-brief, .an-list) .an-post-cover {
      grid-area: 1 / 2;
    }
    #theme-analog .an-brief .an-post-cover {
      aspect-ratio: 1;
    }
    #theme-analog .an-brief h3 {
      margin: 0;
      font-size: clamp(18px, 1.45vw, 22px);
      line-height: 1.36;
      text-wrap: pretty;
    }
    #theme-analog .an-brief .an-meta {
      gap: 2px 9px;
      letter-spacing: 0.04em;
    }
    @media (min-width: 1051px) {
      #theme-analog .an-rail .an-brief + .an-brief {
        padding-top: clamp(21px, 2.15vw, 32px);
        margin-top: clamp(21px, 2.15vw, 32px);
      }
      #theme-analog .an-brief .an-post-copy {
        display: flex;
        flex-direction: column;
      }
      #theme-analog .an-brief .an-meta {
        display: contents;
      }
      #theme-analog .an-brief .an-category {
        order: -1;
        align-self: start;
        margin-bottom: 7px;
      }
      #theme-analog .an-brief .an-meta > span {
        margin-top: 11px;
      }
    }
    #theme-analog .an-notice {
      border-top: 1px solid var(--an-line);
      padding-block: 16px;
      font-size: 14px;
    }
    #theme-analog .an-notice > details > summary,
    #theme-analog .an-section-heading,
    #theme-analog .an-pagination {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
    }
    #theme-analog .an-notice #notion-article {
      margin-top: 20px;
    }
    #theme-analog .an-section-heading {
      border-top: 3px solid var(--an-ink);
      padding-block: 20px 12px;
    }
    #theme-analog .an-section-heading h2 {
      font-size: clamp(28px, 3vw, 42px);
    }
    #theme-analog .an-text-link {
      font-size: 14px;
      flex-shrink: 0;
    }
    #theme-analog .an-categories,
    #theme-analog .an-tags {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 10px 22px;
      padding-bottom: 14px;
      font-size: 14px;
    }
    #theme-analog .an-categories small {
      margin-left: 5px;
      color: var(--an-muted);
    }
    #theme-analog .an-tags {
      margin-top: 12px;
      padding: 0;
      gap: 6px 14px;
      font: 12px/1.5 var(--an-sans);
      color: var(--an-muted);
    }
    #theme-analog .an-tags a::before {
      content: '#';
    }
    #theme-analog .an-list {
      grid-template-columns: minmax(0, 1fr) min(26%, 260px);
      align-items: center;
      gap: 5%;
      padding-top: 24px;
      border-top: 1px solid var(--an-line);
    }
    #theme-analog .an-list h3 {
      margin: 0;
      font-size: clamp(24px, 2.4vw, 34px);
    }
    #theme-analog .an-pagination {
      margin-top: 36px;
      border-top: 1px solid var(--an-ink);
      padding-top: 22px;
      font-size: 14px;
    }
    #theme-analog .an-load-more {
      display: block;
      margin: 36px auto 0;
      padding: 11px 26px;
      border: 1px solid currentColor;
    }
    #theme-analog .an-empty {
      padding-block: 80px;
      text-align: center;
    }
    #theme-analog .an-empty-flower {
      width: 64px;
      margin: 0 auto 24px;
      color: var(--an-accent);
    }

    #theme-analog :is(.an-search, .an-archive, .an-taxonomy, .an-article) {
      padding-block: clamp(36px, 5vw, 68px) 72px;
      max-width: 1080px;
    }
    #theme-analog :is(.an-search, .an-archive, .an-taxonomy, .an-empty) h1 {
      font-size: clamp(36px, 4vw, 54px);
      margin-bottom: 36px;
    }
    #theme-analog .an-search {
      padding-bottom: 12px;
      max-width: 780px;
    }
    #theme-analog .an-search form {
      display: flex;
      border-bottom: 1px solid var(--an-ink);
    }
    #theme-analog .an-search input {
      flex: 1;
      min-width: 0;
      padding: 16px 6px;
    }
    #theme-analog .an-search button {
      padding: 14px;
      color: var(--an-accent);
    }
    #theme-analog .an-archive-group {
      display: grid;
      grid-template-columns: 180px minmax(0, 1fr);
      gap: 30px;
      padding-block: 28px;
      border-top: 1px solid var(--an-line);
    }
    #theme-analog .an-archive-group h2 {
      font-size: 34px;
    }
    #theme-analog .an-archive-group small {
      display: block;
      margin-top: 8px;
      color: var(--an-muted);
      font: 12px var(--an-sans);
    }
    #theme-analog .an-archive-group a {
      display: flex;
      align-items: baseline;
      gap: 18px;
      padding-block: 12px;
      font: 20px/1.4 var(--an-display);
    }
    #theme-analog .an-archive-group a span:nth-child(2) {
      flex: 1;
      overflow-wrap: anywhere;
    }
    #theme-analog .an-archive-group time,
    #theme-analog .an-taxonomy-number {
      color: var(--an-accent);
      font: 12px var(--an-mono);
      flex-shrink: 0;
    }
    #theme-analog .an-taxonomy-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0 48px;
    }
    #theme-analog .an-taxonomy-grid a {
      border-top: 1px solid var(--an-line);
      padding: 24px 0;
      font-size: 13px;
    }
    #theme-analog .an-taxonomy-grid h2 {
      margin-block: 12px 16px;
      color: inherit;
      font-size: 28px;
    }
    #theme-analog .an-article:not(.an-page) {
      max-width: 800px;
    }
    #theme-analog .an-article.an-article-wide {
      max-width: 1280px;
    }
    #theme-analog
      .an-article-wide:not(.an-page)
      .notion-page
      > :is(
        .notion-table-of-contents,
        .notion-text,
        .notion-list,
        .notion-h,
        .notion-quote,
        .notion-callout,
        .notion-page-link,
        .notion-bookmark,
        .notion-hr
      ) {
      width: min(800px, 100%);
      align-self: center;
    }
    #theme-analog
      .an-article:not(.an-page)
      :is(.notion-text, .notion-list li, .notion-quote, .notion-callout-text) {
      text-align: justify;
    }
    #theme-analog .an-article-header {
      text-align: center;
      border-bottom: 1px solid var(--an-line);
      padding-bottom: 32px;
      margin-bottom: 38px;
    }
    #theme-analog .an-back {
      display: inline-block;
      font: 13px var(--an-sans);
      color: var(--an-muted);
      margin-bottom: 18px;
    }
    #theme-analog .an-article-header h1 {
      font-size: clamp(32px, 4.2vw, 58px);
      margin-block: 20px;
    }
    #theme-analog .an-article-header > p {
      color: var(--an-muted);
      font: 20px/1.6 var(--an-display);
    }
    #theme-analog .an-article-header .an-tags {
      justify-content: center;
    }
    #theme-analog #notion-article {
      overflow: visible;
    }
    #theme-analog .notion {
      font-family: var(--an-display) !important;
      font-size: 19px;
      line-height: 1.8;
      font-weight: 400;
      color: var(--an-ink);
      --fg-color: var(--an-ink);
      --fg-color-0: var(--an-ink);
      --fg-color-1: var(--an-line);
      --fg-color-2: var(--an-muted);
      --fg-color-3: var(--an-muted);
      --bg-color: var(--an-paper);
      --bg-color-0: var(--an-card);
    }
    #theme-analog .notion-page {
      padding: 0;
      max-width: none;
      margin: 0;
    }
    #theme-analog .notion-text {
      font: inherit;
      line-height: 1.8 !important;
      padding-block: 0;
      margin-block: 0 16px;
      overflow-wrap: anywhere;
    }
    #theme-analog .notion :is(b, strong) {
      font-weight: 650;
    }
    #theme-analog .notion-h {
      font-family: var(--an-display);
      margin: 42px 0 18px;
      line-height: 1.3;
      scroll-margin-top: 100px;
    }
    #theme-analog .notion-h-title {
      margin: 0;
      line-height: inherit;
    }
    #theme-analog .notion-h1 {
      font-size: 1.65em;
    }
    #theme-analog .notion-h2 {
      font-size: 1.4em;
    }
    #theme-analog .notion-h3 {
      font-size: 1.2em;
    }
    #theme-analog .notion-gray {
      color: var(--an-muted);
    }
    #theme-analog .notion-link {
      color: var(--an-link);
      opacity: 1;
      border-bottom: 0 !important;
      transition: color 0.2s;
    }
    #theme-analog .notion-link:hover {
      color: var(--an-ink);
    }
    #theme-analog a .notion-inline-underscore,
    #theme-analog .notion-inline-underscore:has(a) {
      text-decoration: none;
    }
    #theme-analog
      a
      :is(
        .notion-page-text,
        .notion-page-title-text,
        .notion-table-of-contents-item-body,
        .notion-external-title
      ) {
      border-bottom: 0;
    }
    #theme-analog .notion-page-link {
      border: 0;
      min-height: 46px;
      height: auto;
      padding: 10px 12px;
      margin-block: 6px;
    }
    #theme-analog .notion-page-link:hover,
    #theme-analog .notion-bookmark:hover {
      background: var(--an-card);
    }
    #theme-analog .notion-list {
      margin-block: 14px;
      line-height: 1.8;
    }
    #theme-analog .notion-list li {
      padding-block: 3px;
    }
    #theme-analog .notion-row {
      overflow: visible;
    }
    #theme-analog .notion-quote {
      margin-block: 24px;
      padding: 6px 24px;
      border: 0;
      border-left: 3px solid var(--an-accent);
      font-size: 1.12em;
    }
    #theme-analog .notion-callout {
      border: 0;
      border-radius: 0;
      background: var(--an-card);
      padding: 20px;
      margin-block: 20px;
      color: var(--an-ink);
    }
    #theme-analog .notion-callout-text {
      font: inherit;
      color: inherit;
      width: 100%;
      min-width: 0;
    }
    #theme-analog .notion-callout-text .notion-text:last-child {
      margin-bottom: 0;
    }
    #theme-analog :is(.notion-code, .notion-inline-code) {
      font-family: var(--an-mono);
    }
    #theme-analog .notion-asset-wrapper {
      margin-block: 26px;
    }
    #theme-analog .notion-asset-wrapper-image > div {
      background: #fff;
    }
    #theme-analog .notion-asset-caption,
    #theme-analog .notion-asset-wrapper figcaption {
      margin-top: 10px;
      color: var(--an-muted);
      font: 13px/1.6 var(--an-sans);
    }
    #theme-analog .notion-bookmark {
      border: 1px solid var(--an-line);
      border-radius: 0;
      margin-block: 8px;
      background: transparent;
    }
    #theme-analog .notion-bookmark > div:first-child {
      min-width: 0;
      padding: 18px;
      color: var(--an-ink);
    }
    #theme-analog .notion-bookmark-title {
      font-size: 21px;
      line-height: 1.3;
      white-space: normal;
      font-weight: 600;
      margin-bottom: 8px;
      color: var(--an-ink);
    }
    #theme-analog .notion-bookmark-description {
      font: 15px/1.6 var(--an-sans);
      height: auto;
      max-height: 3.2em;
      color: var(--an-muted);
      opacity: 1;
    }
    #theme-analog .notion-bookmark-link {
      width: 100%;
      align-items: center;
      margin-top: 18px;
    }
    #theme-analog .notion-bookmark-link > .notion-bookmark-link-text {
      min-width: 0;
      color: var(--an-accent);
      font: 11px/1.5 var(--an-mono);
    }
    #theme-analog .an-adjacent {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 28px;
      border-top: 1px solid var(--an-line);
      padding-top: 28px;
      margin-block: 52px;
      font: 20px/1.45 var(--an-display);
      overflow-wrap: anywhere;
    }
    #theme-analog .an-adjacent > div:last-child {
      text-align: right;
    }
    #theme-analog .an-adjacent small {
      display: block;
      font: 12px var(--an-sans);
      color: var(--an-muted);
      margin-bottom: 12px;
    }
    #theme-analog .an-recommend {
      margin-block: 64px;
    }
    #theme-analog .an-recommend > h2 {
      font-size: 30px;
      margin-bottom: 24px;
    }
    #theme-analog .an-footer {
      border-top: 3px solid var(--an-ink);
      padding-block: 28px;
    }
    #theme-analog .an-footer-signature {
      width: fit-content;
      margin: 0 auto 24px;
    }
    #theme-analog .an-footer-bottom {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      border-top: 1px solid var(--an-line);
      padding-top: 22px;
      color: var(--an-muted);
      font-size: 13px;
    }
    #theme-analog .an-footer-bottom > div {
      display: flex;
      gap: 24px;
    }
    #theme-analog .an-stats {
      margin-top: 18px;
    }
    @media (min-width: 761px) and (max-width: 1050px) {
      #theme-analog .an-front:has(.an-rail) {
        grid-template-columns: 1.6fr 1fr;
      }
      #theme-analog .an-front:has(.an-rail) .an-lead {
        grid-column: 1;
        padding-left: 0;
        border-left: none;
      }
      #theme-analog .an-front:has(.an-rail) .an-secondary {
        grid-area: 2 / 1 / auto / -1;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 24px;
        margin-top: 24px;
        border-top: 1px solid var(--an-line);
        padding: 24px 0 0;
      }
      #theme-analog .an-secondary .an-feature + .an-feature {
        margin: 0;
        padding: 0;
        border: 0;
      }
    }
    @media (max-width: 760px) {
      #theme-analog .an-tools {
        gap: 12px;
      }
      #theme-analog .an-tools .an-shortcut,
      #theme-analog .an-brand span {
        display: none;
      }
      #theme-analog .an-tools .an-about {
        padding: 0 10px;
        font-size: 13px;
        min-height: 34px;
      }
      #theme-analog .an-masthead .an-bar {
        height: 62px;
      }
      #theme-analog .an-masthead .an-brand {
        width: 84px;
      }
      #theme-analog .an-masthead .an-mark {
        width: 68px;
        top: 10px;
        transform: translateY(calc(-12px * var(--collapse)))
          scale(calc(1 - 0.32 * var(--collapse)));
      }
      #theme-analog .an-nameplate h1 {
        padding-block: 26px 12px;
      }
      #theme-analog .an-motto {
        padding-block: 9px;
        font-size: 16px;
        gap: 10px;
      }
      #theme-analog .an-bookplate {
        width: 40px;
      }
      #theme-analog .an-front {
        display: block;
      }
      #theme-analog .an-front .an-lead {
        border: 0;
        padding: 0;
      }
      #theme-analog :is(.an-secondary, .an-rail) {
        padding: 22px 0 0;
        margin-top: 22px;
        border-top: 1px solid var(--an-line);
      }
      #theme-analog :is(.an-list, .an-feature, .an-brief) {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 27%;
        gap: 14px;
        align-items: start;
      }
      #theme-analog :is(.an-list, .an-feature) .an-post-cover {
        grid-area: 1 / 2;
        aspect-ratio: 1;
      }
      #theme-analog .an-post:not(.an-lead) h3 {
        margin: 0;
        font-size: 21px;
        text-wrap: pretty;
      }
      #theme-analog .an-summary {
        font-size: 16px;
      }
      #theme-analog .an-meta {
        margin-top: 9px;
      }
      #theme-analog .an-notice {
        padding-block: 12px;
      }
      #theme-analog .an-archive-group {
        display: block;
      }
      #theme-analog .an-archive-group small {
        display: inline;
        margin-left: 14px;
      }
      #theme-analog .an-archive-group a {
        gap: 12px;
        font-size: 17px;
      }
      #theme-analog .an-archive-group time {
        font-size: 10px;
      }
      #theme-analog .an-taxonomy-grid {
        grid-template-columns: 1fr;
      }
      #theme-analog .notion {
        font-size: 17px;
      }
      #theme-analog .an-footer-bottom {
        flex-direction: column;
        align-items: center;
      }
    }
    @media (max-width: 360px) {
      #theme-analog .an-tools .an-about {
        padding: 0 5px;
        font-size: 12px;
      }
      #theme-analog .an-tools {
        gap: 8px;
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      #theme-analog .an-reveal.an-in-view {
        animation: an-enter 0.4s ease-out backwards;
      }
      @keyframes an-enter {
        from {
          opacity: 0.45;
          transform: translateY(8px);
        }
      }
    }
    @media (prefers-reduced-motion: reduce) {
      #theme-analog *,
      #theme-analog *::before,
      #theme-analog *::after {
        animation: none !important;
        transition: none !important;
        scroll-behavior: auto !important;
      }
      #theme-analog .an-post-cover:hover .an-cover-image {
        transform: none;
      }
    }
  `}</style>
)
