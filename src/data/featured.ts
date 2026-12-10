// Matches in the home carousel. The latest championship opens it while it is news; then the classics, most important first.
import type { Localized } from '../i18n/ui';

export interface FeaturedMatch {
  id: string;
  title: Localized;
  text: Localized;
}

export const FEATURED_MATCHES: FeaturedMatch[] = [
  {
    id: '2026-gukesh-sindarov',
    title: { es: 'Ginebra, 2026', en: 'Geneva, 2026' },
    text: {
      es: 'Sindarov, de Uzbekistán, le ganó a Gukesh 7½–5½ y es el 19.º campeón del mundo. Le sobró una partida: el título fue suyo dos días después de cumplir 21 años.',
      en: 'Uzbekistan’s Sindarov beat Gukesh 7½–5½ to become the 19th world champion. He had a game to spare: the title was his two days after he turned 21.',
    },
  },
  {
    id: '1972-fischer-spassky',
    title: { es: 'Reikiavik, 1972', en: 'Reykjavík, 1972' },
    text: {
      es: 'En plena Guerra Fría, Fischer perdió la primera partida y no se presentó a la segunda. Después ganó siete y terminó con 24 años de dominio soviético del título.',
      en: 'At the height of the Cold War, Fischer lost the first game and did not show up for the second. He then won seven and ended 24 years of Soviet rule over the title.',
    },
  },
  {
    id: '1985-kasparov-karpov',
    title: { es: 'Moscú, 1985', en: 'Moscow, 1985' },
    text: {
      es: 'Su primer match se suspendió tras 48 partidas y cinco meses sin ganador. En la revancha, Kasparov ganó 13–11 y a los 22 años fue el campeón más joven de la historia.',
      en: 'Their first match was stopped after 48 games and five months with no winner. In the rematch Kasparov won 13–11 and, at 22, became the youngest champion ever.',
    },
  },
  {
    id: '1927-alekhine-capablanca',
    title: { es: 'Buenos Aires, 1927', en: 'Buenos Aires, 1927' },
    text: {
      es: 'Alekhine nunca le había ganado a Capablanca. En Buenos Aires lo hizo seis veces en 34 partidas, el match más largo hasta 1984, y nunca le dio la revancha.',
      en: 'Alekhine had never beaten Capablanca. In Buenos Aires he did it six times in 34 games, the longest match until 1984, and never gave him a rematch.',
    },
  },
  {
    id: '2013-carlsen-anand',
    title: { es: 'Chennai, 2013', en: 'Chennai, 2013' },
    text: {
      es: 'Carlsen, de 22 años, fue a la ciudad de Anand y le ganó 6½–3½ sin perder una partida. Ahí empezó una década de dominio.',
      en: 'Carlsen, 22, went to Anand’s home city and beat him 6½–3½ without losing a game. It was the start of a decade on top.',
    },
  },
  {
    id: '1960-tal-botvinnik',
    title: { es: 'Moscú, 1960', en: 'Moscow, 1960' },
    text: {
      es: 'Tal tenía 23 años y sacrificaba piezas que nadie más se atrevía a dar. Le ganó a Botvinnik 12½–8½, pero perdió la revancha un año después.',
      en: 'Tal was 23 and made sacrifices nobody else dared to make. He beat Botvinnik 12½–8½, then lost the rematch a year later.',
    },
  },
  {
    id: '2000-kramnik-kasparov',
    title: { es: 'Londres, 2000', en: 'London, 2000' },
    text: {
      es: 'Kasparov llevaba quince años de campeón. Kramnik lo frenó con la defensa berlinesa, no perdió ninguna partida y ganó 8½–6½.',
      en: 'Kasparov had been champion for fifteen years. Kramnik shut him down with the Berlin Defence, lost no games and won 8½–6½.',
    },
  },
  {
    id: '1921-capablanca-lasker',
    title: { es: 'La Habana, 1921', en: 'Havana, 1921' },
    text: {
      es: 'Lasker llevaba 27 años de campeón. Capablanca se lo quitó en su ciudad sin perder una partida: cuatro victorias y diez tablas.',
      en: 'Lasker had been champion for 27 years. Capablanca took the title from him in his home city without losing a game: four wins and ten draws.',
    },
  },
  {
    id: '1978-karpov-korchnoi',
    title: { es: 'Baguio, 1978', en: 'Baguio, 1978' },
    text: {
      es: 'Korchnoi había huido de la URSS. Entre yogures sospechosos, un parapsicólogo en el público y gafas de espejo, pasó de perder 5–2 a empatar 5–5 en victorias, pero Karpov ganó la partida 32.',
      en: 'Korchnoi had defected from the Soviet Union. Amid suspicious yogurts, a parapsychologist in the audience and mirrored glasses, he came back from 5–2 to 5–5 in wins, but Karpov won game 32.',
    },
  },
  {
    id: '1886-steinitz-zukertort',
    title: { es: 'Estados Unidos, 1886', en: 'United States, 1886' },
    text: {
      es: 'El primer match por el título mundial se jugó en tres ciudades. Zukertort ganó cuatro de las cinco primeras partidas, pero Steinitz remontó y se impuso 12½–7½.',
      en: 'The first match for the world title was played in three cities. Zukertort won four of the first five games, but Steinitz came back and won 12½–7½.',
    },
  },
  {
    id: '1935-euwe-alekhine',
    title: { es: 'Países Bajos, 1935', en: 'The Netherlands, 1935' },
    text: {
      es: 'Euwe, profesor de matemáticas y aficionado, le ganó a Alekhine 15½–14½ en trece ciudades de su país. Dos años después perdió la revancha.',
      en: 'Euwe, a maths teacher and an amateur, beat Alekhine 15½–14½ across thirteen Dutch cities. Two years later he lost the rematch.',
    },
  },
  {
    id: '2006-kramnik-topalov',
    title: { es: 'Elistá, 2006', en: 'Elista, 2006' },
    text: {
      es: 'Tras trece años con dos campeones, Kramnik y Topalov unificaron el título. Entre quejas por las idas al baño y una partida perdida por no presentarse, empataron 6–6 y Kramnik ganó las rápidas.',
      en: 'After thirteen years with two champions, Kramnik and Topalov reunited the title. Amid complaints about bathroom visits and a forfeited game, they tied 6–6 and Kramnik won the rapid playoff.',
    },
  },
  {
    id: '2024-gukesh-ding',
    title: { es: 'Singapur, 2024', en: 'Singapore, 2024' },
    text: {
      es: 'Gukesh, de 18 años, fue el campeón más joven de la historia. Lo definió en la última partida, cuando Ding se equivocó en un final que parecía tablas.',
      en: 'Gukesh, 18, became the youngest champion in history. It came down to the last game, when Ding went wrong in an endgame that looked drawn.',
    },
  },
];
