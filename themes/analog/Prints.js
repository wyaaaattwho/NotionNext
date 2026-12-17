export function Emblem({ className }) {
  return (
    <svg
      className={className}
      viewBox='0 0 100 98'
      fill='currentColor'
      aria-hidden='true'
    >
      <path d='M3 26h31v3l-8 1 13 44 9-29-5-15-6-1v-3h30v3l-8 1 13 44 12-42-9-3v-3h22v3l-8 3-19 61h-6L50 52 37 93h-6L10 30l-7-1Z' />
      <path
        fill='none'
        stroke='currentColor'
        strokeWidth='1.2'
        d='M8 33 27 92M40 32l4 13-11 35m25-48 12 40m-18-9 9 29M92 33 73 92M2 23h24m49 0h17'
      />
      <path
        fill='none'
        stroke='var(--an-paper)'
        strokeWidth='1.3'
        d='m16 34 8 3-6 2 8 3-6 2 8 3-6 2 8 3-7 2 8 3-6 2 8 3-7 2 8 3-6 2 8 3-6 2 7 3m12-43 8 3-6 2 8 3-6 2 8 3-6 2 8 3-7 2 8 3-6 2 8 3-7 2 8 3-6 2 8 3-6 2 7 3'
      />
      <path d='M21 19c12-2 16-8 28-9 6 0 6-8 13-7 3 0 5 2 6 4l8 3-9 1c-3 1-2 9-12 10l2 4h-2l-3-4h-4l-3 4h-2l3-5-6-3-21 6 8-4Z' />
      <path fill='var(--an-paper)' d='M38 16q9-6 18-4-7 6-18 4' />
      <circle cx='63' cy='7' r='1.1' fill='var(--an-paper)' />
    </svg>
  )
}

export function Bookplate() {
  return (
    <svg viewBox='0 0 84 52' aria-hidden='true' className='an-bookplate'>
      <g stroke='#171b1a' strokeLinejoin='round' strokeWidth='1.3'>
        <path fill='#171b1a' d='M6 14 40 21 74 9l5 29-34 11L9 42Z' />
        <path
          fill='#fff4d7'
          d='M4 11q20-3 36 8Q54 6 73 5l4 29Q60 35 44 46 28 36 9 38Z'
        />
        <path
          fill='#fff4d7'
          d='M8 7q17-2 32 12l4 27Q30 34 12 34Zm32 12Q51 6 69 2l4 28Q57 34 44 46Z'
        />
        <path
          fill='none'
          strokeWidth='.9'
          d='M14 13q10 0 21 8m-20-4q11 1 21 8m-20-4q11 1 20 8m-19-4q10 1 20 8m-19-4 10 3m19-11q7-7 18-11m-18 15q9-8 19-11M48 29q10-8 19-11M49 33q9-7 18-10'
        />
        <path fill='#ec3826' d='m52 15 5-3 4 33-4-3-3 5Z' />
      </g>
    </svg>
  )
}
