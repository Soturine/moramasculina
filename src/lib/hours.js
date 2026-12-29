const DAYS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const short = (time) => `${Number(time.slice(0, 2))}h${time.slice(3) === '00' ? '' : time.slice(3)}`;

/** Se a loja está aberta agora, pelo relógio de Jacareí e não pelo do aparelho. */
export function openNow(hours, now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const today = NAMES.indexOf(parts.weekday);
  const time = `${parts.hour}:${parts.minute}`;
  const slot = hours[today];
  if (slot && time >= slot[0] && time < slot[1]) return { open: true, text: `Aberta agora, até as ${short(slot[1])}` };
  if (slot && time < slot[0]) return { open: false, text: `Abre hoje às ${short(slot[0])}` };
  for (let i = 1; i <= 7; i += 1) {
    const day = (today + i) % 7;
    if (hours[day]) return { open: false, text: `Fechada agora. Abre ${i === 1 ? 'amanhã' : DAYS[day]} às ${short(hours[day][0])}` };
  }
  return { open: false, text: '' };
}

/** Junta dias seguidos com o mesmo horário: "Segunda a sexta, 9h às 18h". */
export function weekLines(hours) {
  const lines = [];
  for (const day of [1, 2, 3, 4, 5, 6, 0]) {
    const text = hours[day] ? `${short(hours[day][0])} às ${short(hours[day][1])}` : 'fechada';
    const last = lines.at(-1);
    if (last?.text === text) last.to = day;
    else lines.push({ from: day, to: day, text });
  }
  return lines.map(({ from, to, text }) => {
    const days = from === to ? DAYS[from] : `${DAYS[from]} a ${DAYS[to]}`;
    return [days[0].toUpperCase() + days.slice(1), text];
  });
}
