export const ProfileStyle = () => (
  <style jsx global>{`
    #theme-analog .an-profile-custom {
      --profile-gap: clamp(26px, 3.5vw, 48px);
      max-width: 1140px;
      padding-block: var(--profile-gap) 68px;
      font: 400 18px/1.55 var(--an-display);
    }
    #theme-analog .an-profile-text {
      overflow-wrap: anywhere;
    }
    #theme-analog .an-profile-text-children {
      margin-left: 1.2em;
    }
    #theme-analog .an-profile-custom :is(b, strong) {
      font-weight: 600;
    }
    #theme-analog .an-profile-custom :is(h2, h3) :is(b, strong) {
      font-weight: inherit;
    }
    #theme-analog .an-profile-custom .notion-gray {
      color: var(--an-muted);
    }
    #theme-analog .an-profile-custom .notion-blue {
      color: inherit;
    }
    #theme-analog .an-profile-figure-link {
      display: block;
      cursor: zoom-in;
    }
    #theme-analog .an-profile-figure img {
      display: block;
      width: 100%;
      height: auto;
    }
    #theme-analog .an-profile-figure + .an-profile-figure {
      margin-top: 14px;
    }
    #theme-analog .an-profile-figure figcaption {
      color: var(--an-muted);
      font: 13px/1.5 var(--an-sans);
      margin-top: 8px;
    }
    #theme-analog .an-profile-custom .notion-asset-wrapper-image > div {
      background: transparent;
    }

    #theme-analog .an-profile-header {
      display: grid;
      grid-auto-flow: dense;
      grid-template-columns: minmax(0, 1fr) 26%;
      column-gap: 7%;
      row-gap: 22px;
      align-items: center;
      padding-bottom: var(--profile-gap);
    }
    #theme-analog .an-profile-title {
      align-self: end;
    }
    #theme-analog .an-profile-title:only-child {
      grid-column: 1 / -1;
    }
    #theme-analog .an-profile-title h1 {
      font: italic 500 clamp(42px, 5.1vw, 72px)/1.06 var(--an-display);
      letter-spacing: -0.02em;
    }
    #theme-analog .an-profile-portrait {
      grid-column: 2;
    }
    #theme-analog .an-profile-title + .an-profile-portrait {
      grid-row: 1 / 3;
    }
    #theme-analog .an-profile-bio {
      grid-column: 1;
      align-self: start;
    }
    #theme-analog .an-profile-bio h2 {
      font: 600 13px/1.5 var(--an-mono);
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--an-accent);
    }
    #theme-analog .an-profile-bio > p:first-of-type {
      font-size: clamp(21px, 1.85vw, 26px);
      line-height: 1.35;
      margin-block: 10px 18px;
      text-wrap: pretty;
    }
    #theme-analog .an-profile-bio > p + p {
      margin-top: 5px;
    }
    #theme-analog .an-profile-nav {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 8px 2.5vw;
      padding-block: 16px;
      border-block: 1px solid var(--an-ink);
      font: 500 15px/1.5 var(--an-sans);
    }
    #theme-analog .an-profile-section {
      margin-top: var(--profile-gap);
      scroll-margin-top: 90px;
    }
    #theme-analog .an-profile-section + .an-profile-section {
      border-top: 1px solid var(--an-line);
      padding-top: var(--profile-gap);
    }
    #theme-analog .an-profile-section-header {
      display: flex;
      gap: 14px;
      align-items: baseline;
    }
    #theme-analog .an-profile-section-number {
      color: var(--an-accent);
      font: 600 13px/1.5 var(--an-mono);
    }
    #theme-analog .an-profile-section-header h2 {
      font: 500 clamp(31px, 3vw, 40px)/1.12 var(--an-display);
      letter-spacing: -0.015em;
    }
    #theme-analog .an-profile-entries {
      min-width: 0;
    }
    #theme-analog .an-profile-entries-text,
    #theme-analog .an-profile-entries-content {
      font-size: 20px;
      line-height: 1.55;
    }
    #theme-analog .an-profile-fallback + .an-profile-fallback,
    #theme-analog .an-project-body > .an-profile-text + .an-profile-text {
      margin-top: 14px;
    }
    #theme-analog .an-career-card {
      display: grid;
      grid-template-columns: 76px minmax(0, 1fr);
      gap: 7px 26px;
    }
    #theme-analog .an-career-card + .an-career-card {
      margin-top: 26px;
      border-top: 1px solid var(--an-line);
      padding-top: 26px;
    }
    #theme-analog .an-career-logos {
      grid-row: 1 / 3;
      align-self: center;
    }
    #theme-analog .an-career-logos .an-profile-figure + .an-profile-figure {
      margin-top: 8px;
    }
    #theme-analog .an-career-logos img {
      max-height: 30px;
      object-fit: contain;
    }
    #theme-analog .an-career-logos .an-profile-figure:first-child img {
      max-height: 60px;
    }
    #theme-analog .an-career-period {
      grid-column: 2;
      grid-row: 1;
      color: var(--an-muted);
      font: 12px/1.5 var(--an-mono);
    }
    #theme-analog .an-career-title {
      font-size: clamp(22px, 2vw, 26px);
      line-height: 1.22;
      text-wrap: pretty;
      margin-bottom: 9px;
    }
    #theme-analog .an-career-details {
      color: var(--an-muted);
      font-size: 17px;
    }

    #theme-analog
      .an-profile-custom
      :is(.an-profile-section-publications, .an-profile-section-projects) {
      border-top: 3px solid var(--an-ink);
      padding-top: 24px;
    }
    #theme-analog
      :is(.an-profile-section-publications, .an-profile-section-projects)
      .an-profile-section-header {
      margin-bottom: 26px;
    }
    #theme-analog
      :is(.an-profile-section-publications, .an-profile-section-projects)
      .an-profile-section-header
      h2 {
      font-size: clamp(36px, 4vw, 52px);
    }
    #theme-analog .an-profile-entries-publications {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--profile-gap);
      align-items: start;
    }
    #theme-analog .an-paper-card {
      min-width: 0;
    }
    #theme-analog .an-paper-art:not(:empty) {
      margin-bottom: 22px;
    }
    #theme-analog :is(.an-paper-body, .an-project-heading) .an-label {
      color: var(--an-accent);
      margin-bottom: 10px;
    }
    #theme-analog .an-paper-title,
    #theme-analog .an-project-heading h3 {
      font: 500 clamp(25px, 2.15vw, 31px)/1.2 var(--an-display);
      letter-spacing: -0.015em;
      text-wrap: pretty;
    }
    #theme-analog .an-paper-authors {
      margin-top: 12px;
      font-size: 17px;
      line-height: 1.5;
    }
    #theme-analog .an-paper-metadata {
      margin-top: 8px;
      color: var(--an-muted);
      font: 14px/1.55 var(--an-sans);
    }
    #theme-analog .an-paper-abstract {
      margin-top: 16px;
      border-top: 1px solid var(--an-line);
    }
    #theme-analog .an-paper-abstract > summary {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-block: 10px;
      font: 500 15px/1.5 var(--an-sans);
    }
    #theme-analog .an-paper-abstract > summary span {
      color: var(--an-accent);
      font-size: 19px;
      transition: transform 0.25s;
    }
    #theme-analog .an-paper-abstract[open] > summary span {
      transform: rotate(45deg);
    }
    #theme-analog .an-paper-abstract-text {
      font-size: 17px;
      line-height: 1.6;
      text-align: justify;
    }
    #theme-analog
      .an-paper-abstract-text
      > .an-profile-text
      + .an-profile-text {
      margin-top: 12px;
    }
    #theme-analog .an-project-card {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
      gap: 14px var(--profile-gap);
    }
    #theme-analog .an-project-card + .an-project-card {
      margin-top: var(--profile-gap);
      padding-top: var(--profile-gap);
      border-top: 1px solid var(--an-line);
    }
    #theme-analog .an-project-heading {
      align-self: end;
    }
    #theme-analog .an-project-art {
      grid-area: 1 / 2 / 3;
      align-self: center;
    }
    #theme-analog .an-project-body {
      color: var(--an-muted);
    }
    #theme-analog .an-profile-comments {
      margin-bottom: 60px;
    }
    @media (min-width: 901px) {
      #theme-analog
        .an-profile-section:has(> .an-profile-section-header):is(
          .an-profile-section-text,
          .an-profile-section-content,
          .an-profile-section-experience
        ) {
        display: grid;
        grid-template-columns: 28% minmax(0, 1fr);
        gap: var(--profile-gap);
        align-items: start;
      }
    }
    @media (min-width: 701px) {
      #theme-analog .an-paper-card:first-child:nth-last-child(odd) {
        grid-column: 1 / -1;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--profile-gap);
        align-items: start;
        padding-bottom: var(--profile-gap);
        border-bottom: 1px solid var(--an-line);
      }
      #theme-analog
        .an-paper-card:first-child:nth-last-child(odd)
        .an-paper-art {
        margin-bottom: 0;
      }
      #theme-analog
        .an-paper-card:first-child:nth-last-child(odd)
        .an-paper-title {
        font-size: clamp(26px, 2.7vw, 39px);
      }
    }
    @media (max-width: 900px) {
      #theme-analog .an-profile-section-header {
        margin-bottom: 22px;
      }
      #theme-analog .an-profile-header {
        grid-template-columns: minmax(0, 1fr) 30%;
        column-gap: 5%;
      }
      #theme-analog .an-profile-nav {
        font-size: 14px;
        column-gap: 12px;
      }
      #theme-analog .an-project-card {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      #theme-analog .an-project-heading {
        grid-column: 1 / -1;
      }
      #theme-analog .an-project-art {
        grid-area: 2 / 2;
        align-self: start;
      }
    }
    @media (max-width: 700px) {
      #theme-analog .an-profile-custom {
        padding-bottom: 44px;
        font-size: 17px;
      }
      #theme-analog .an-profile-header {
        grid-template-columns: minmax(0, 1fr) 28%;
        row-gap: 18px;
      }
      #theme-analog .an-profile-title h1 {
        font-size: clamp(33px, 8.8vw, 46px);
      }
      #theme-analog .an-profile-title .an-back {
        margin-bottom: 12px;
      }
      #theme-analog .an-profile-title + .an-profile-portrait {
        grid-row: 1;
      }
      #theme-analog .an-profile-bio {
        grid-column: 1 / -1;
      }
      #theme-analog .an-profile-bio > p:first-of-type {
        font-size: 20px;
        margin-bottom: 12px;
      }
      #theme-analog .an-profile-nav {
        justify-content: start;
        gap: 10px 18px;
      }
      #theme-analog .an-profile-section-header {
        gap: 10px;
        margin-bottom: 16px;
      }
      #theme-analog .an-profile-entries-text,
      #theme-analog .an-profile-entries-content {
        font-size: 18px;
      }
      #theme-analog .an-career-card {
        grid-template-columns: 46px minmax(0, 1fr);
        column-gap: 16px;
      }
      #theme-analog .an-career-logos {
        align-self: start;
      }
      #theme-analog .an-career-title {
        font-size: 21px;
      }
      #theme-analog .an-career-details {
        font-size: 16px;
      }
      #theme-analog .an-profile-entries-publications,
      #theme-analog .an-project-card {
        grid-template-columns: minmax(0, 1fr);
      }
      #theme-analog .an-project-art {
        grid-area: auto;
      }
      #theme-analog .an-paper-art:not(:empty) {
        margin-bottom: 16px;
      }
    }
  `}</style>
)
