// The film (2:59, 19 scenes): its chapters and its script, for the theater player.
// Every word carries the second it is really said in the film, so the script can light up as it is spoken.
// `w` is one word: [text, the second it is said, 1 if the voice leans on it].
export type FilmWord = [string, number, 0 | 1];
export type FilmLine = { t: number; e: number; scene: number; text: string; w: FilmWord[] };
export type FilmScene = { t: number; title: string; bn?: string };

export const FILM_LENGTH = 179.5;

export const FILM_CHAPTERS: { t: number; title: string }[] = [
  { t: 0, title: "the problem" },
  { t: 39.5, title: "team and product" },
  { t: 64, title: "how it works" },
  { t: 112, title: "the tech" },
  { t: 140, title: "why now" },
  { t: 151, title: "sdg target 9.3" },
  { t: 160, title: "what's next" },
];

export const FILM_SCENES: FilmScene[] = [
  { t: 0, title: "the classroom" },
  { t: 6.5, title: "a whole country" },
  { t: 13.5, title: "who's in the class" },
  { t: 22.5, title: "the punishment" },
  { t: 33.5, title: "the twist" },
  { t: 39.5, title: "the name" },
  { t: 47, title: "every order, a gamble" },
  { t: 57, title: "so they play safe" },
  { t: 64, title: "gamble → plan" },
  { t: 69, title: "see any factory" },
  { t: 83, title: "bring your factories" },
  { t: 95, title: "your factory hears first", bn: "গ্যাস কম। আপনার প্ল্যান জানান।" },
  { t: 103, title: "move the work, not the country" },
  { t: 112, title: "why you can trust it" },
  { t: 125, title: "good work stands out" },
  { t: 135, title: "no more gamble" },
  { t: 140, title: "the stakes" },
  { t: 151, title: "sdg 9.3" },
  { t: 160, title: "where it goes" },
];

// one entry per breath of the voice
export const FILM_LINES: FilmLine[] = [
  { t: 0.88, e: 3.2, scene: 0, text: "one kid throws a paper ball.", w: [["one", 0.88, 0], ["kid", 1.12, 0], ["throws", 1.4, 0], ["a", 1.88, 0], ["paper", 2.08, 1], ["ball.", 2.3, 1]] },
  { t: 3.2, e: 4.3, scene: 0, text: "nobody saw who.", w: [["nobody", 3.2, 0], ["saw", 3.42, 0], ["who.", 3.78, 1]] },
  { t: 4.3, e: 6.42, scene: 0, text: "so the whole class gets punished.", w: [["so", 4.3, 0], ["the", 4.58, 0], ["whole", 4.7, 1], ["class", 4.96, 1], ["gets", 5.26, 0], ["punished.", 5.52, 0]] },
  { t: 7.46, e: 9.06, scene: 1, text: "this november,", w: [["this", 7.46, 0], ["november,", 7.72, 0]] },
  { t: 9.06, e: 12.94, scene: 1, text: "that happened to a whole country.", w: [["that", 9.06, 0], ["happened", 9.56, 0], ["to", 10.02, 0], ["a", 11.54, 0], ["whole", 11.72, 1], ["country.", 12.04, 1]] },
  { t: 14.09, e: 15.85, scene: 2, text: "bangladesh sews for the world:", w: [["bangladesh", 14.09, 0], ["sews", 14.59, 0], ["for", 15.19, 0], ["the", 15.41, 0], ["world:", 15.55, 0]] },
  { t: 15.85, e: 18.37, scene: 2, text: "four million workers, mostly women,", w: [["four", 15.85, 1], ["million", 16.59, 1], ["workers,", 16.85, 0], ["mostly", 17.89, 0], ["women,", 18.07, 0]] },
  { t: 18.37, e: 20.57, scene: 2, text: "and the families who depend on them.", w: [["and", 18.37, 0], ["the", 18.89, 0], ["families", 19.05, 0], ["who", 19.41, 0], ["depend", 19.87, 0], ["on", 20.13, 0], ["them.", 20.33, 0]] },
  { t: 20.57, e: 23.09, scene: 2, text: "eight in ten export dollars.", w: [["eight", 20.57, 1], ["in", 21.23, 1], ["ten", 21.55, 1], ["export", 21.77, 0], ["dollars.", 22.19, 0]] },
  { t: 23.23, e: 25.27, scene: 3, text: "then wage protests broke out.", w: [["then", 23.23, 0], ["wage", 23.43, 0], ["protests", 23.71, 0], ["broke", 24.23, 0], ["out.", 24.65, 0]] },
  { t: 25.27, e: 25.91, scene: 3, text: "in 18 days,", w: [["in", 25.27, 0], ["18", 25.33, 1], ["days,", 25.65, 1]] },
  { t: 25.91, e: 29.55, scene: 3, text: "$254 million of orders left,", w: [["$254", 25.91, 1], ["million", 26.87, 1], ["of", 28.27, 0], ["orders", 28.73, 0], ["left,", 29.13, 0]] },
  { t: 29.55, e: 30.85, scene: 3, text: "mostly for india.", w: [["mostly", 29.55, 0], ["for", 29.71, 0], ["india.", 30.25, 0]] },
  { t: 30.85, e: 34.15, scene: 3, text: "all year, bangladesh had already been losing ground to vietnam.", w: [["all", 30.85, 0], ["year,", 30.95, 0], ["bangladesh", 31.47, 0], ["had", 31.63, 0], ["already", 31.91, 0], ["been", 32.21, 0], ["losing", 32.41, 0], ["ground", 32.63, 0], ["to", 32.97, 0], ["vietnam.", 33.25, 0]] },
  { t: 34.25, e: 37.75, scene: 4, text: "but three out of four factories were still working.", w: [["but", 34.25, 1], ["three", 34.47, 0], ["out", 34.99, 0], ["of", 35.25, 0], ["four", 35.41, 0], ["factories", 35.65, 0], ["were", 36.05, 0], ["still", 36.49, 1], ["working.", 36.77, 1]] },
  { t: 37.75, e: 40.09, scene: 4, text: "nobody could show the brands which.", w: [["nobody", 37.75, 0], ["could", 37.91, 0], ["show", 38.21, 0], ["the", 38.57, 0], ["brands", 38.81, 0], ["which.", 39.19, 1]] },
  { t: 40.42, e: 42.28, scene: 5, text: "we're speedwagon foundation.", w: [["we're", 40.42, 0], ["speedwagon", 40.7, 1], ["foundation.", 41.16, 1]] },
  { t: 42.28, e: 43.7, scene: 5, text: "this is poneglyph:", w: [["this", 42.28, 0], ["is", 42.46, 0], ["poneglyph:", 42.74, 1]] },
  { t: 43.7, e: 45.16, scene: 5, text: "see what's really going on,", w: [["see", 43.7, 0], ["what's", 43.88, 0], ["really", 44.18, 0], ["going", 44.38, 0], ["on,", 44.68, 0]] },
  { t: 45.16, e: 47.08, scene: 5, text: "factory by factory.", w: [["factory", 45.16, 0], ["by", 45.92, 0], ["factory.", 46.18, 0]] },
  { t: 47.86, e: 48.72, scene: 6, text: "why?", w: [["why?", 47.86, 1]] },
  { t: 48.72, e: 52.3, scene: 6, text: "from far away, nobody knows what's really going on.", w: [["from", 48.72, 0], ["far", 48.88, 0], ["away,", 49.14, 0], ["nobody", 49.74, 0], ["knows", 49.94, 0], ["what's", 50.32, 0], ["really", 50.82, 0], ["going", 51.06, 0], ["on.", 51.4, 0]] },
  { t: 52.3, e: 54.66, scene: 6, text: "every order feels like a gamble:", w: [["every", 52.3, 0], ["order", 52.52, 0], ["feels", 52.88, 0], ["like", 53.4, 0], ["a", 53.66, 0], ["gamble:", 53.82, 1]] },
  { t: 54.66, e: 55.72, scene: 6, text: "will it ship on time,", w: [["will", 54.66, 0], ["it", 54.88, 0], ["ship", 55.04, 0], ["on", 55.2, 0], ["time,", 55.4, 0]] },
  { t: 55.72, e: 57.42, scene: 6, text: "or get stuck?", w: [["or", 55.72, 0], ["get", 56.3, 0], ["stuck?", 56.52, 0]] },
  { t: 57.67, e: 60.11, scene: 7, text: "and brands with deadlines don't gamble.", w: [["and", 57.67, 0], ["brands", 57.79, 0], ["with", 58.09, 0], ["deadlines", 58.37, 0], ["don't", 58.75, 1], ["gamble.", 59.33, 1]] },
  { t: 60.11, e: 63.15, scene: 7, text: "they move the order somewhere that feels safer.", w: [["they", 60.11, 0], ["move", 60.25, 0], ["the", 60.45, 0], ["order", 60.69, 0], ["somewhere", 60.95, 0], ["that", 61.43, 0], ["feels", 61.75, 0], ["safer.", 62.05, 0]] },
  { t: 63.15, e: 64.45, scene: 7, text: "price comes second.", w: [["price", 63.15, 1], ["comes", 63.17, 1], ["second.", 63.55, 1]] },
  { t: 64.92, e: 66.92, scene: 8, text: "poneglyph turns that gamble", w: [["poneglyph", 64.92, 0], ["turns", 65.5, 0], ["that", 65.74, 0], ["gamble", 66.18, 0]] },
  { t: 66.92, e: 69.04, scene: 8, text: "into a plan.", w: [["into", 66.92, 0], ["a", 67.72, 0], ["plan.", 68.14, 1]] },
  { t: 69.89, e: 71.43, scene: 9, text: "pick any factory in bangladesh", w: [["pick", 69.89, 0], ["any", 70.05, 1], ["factory", 70.39, 1], ["in", 70.77, 0], ["bangladesh", 71.09, 0]] },
  { t: 71.43, e: 73.95, scene: 9, text: "and see it in 3d:", w: [["and", 71.43, 0], ["see", 71.93, 0], ["it", 72.27, 0], ["in", 72.59, 0], ["3d:", 72.83, 1]] },
  { t: 73.95, e: 76.37, scene: 9, text: "what's happening around it right now,", w: [["what's", 73.95, 0], ["happening", 74.23, 0], ["around", 74.57, 0], ["it", 75.09, 0], ["right", 75.43, 0], ["now,", 75.65, 0]] },
  { t: 76.37, e: 79.05, scene: 9, text: "how it grew from 2014 to today,", w: [["how", 76.37, 0], ["it", 76.65, 0], ["grew", 76.91, 0], ["from", 77.19, 0], ["2014", 77.57, 1], ["to", 78.25, 0], ["today,", 78.71, 0]] },
  { t: 79.05, e: 81.07, scene: 9, text: "and its report card,", w: [["and", 79.05, 0], ["its", 79.85, 0], ["report", 80.19, 1], ["card,", 80.51, 1]] },
  { t: 81.07, e: 83.47, scene: 9, text: "every shock and how it answered.", w: [["every", 81.07, 0], ["shock", 81.41, 0], ["and", 81.73, 0], ["how", 82.01, 0], ["it", 82.29, 0], ["answered.", 82.57, 0]] },
  { t: 83.92, e: 85.88, scene: 10, text: "bring your own factories.", w: [["bring", 83.92, 0], ["your", 84.2, 1], ["own", 84.54, 1], ["factories.", 84.82, 0]] },
  { t: 85.88, e: 89.18, scene: 10, text: "every outage, every blocked road, every jam,", w: [["every", 85.88, 0], ["outage,", 86.06, 0], ["every", 86.86, 0], ["blocked", 87.02, 0], ["road,", 87.32, 0], ["every", 88.16, 0], ["jam,", 88.42, 0]] },
  { t: 89.18, e: 90.7, scene: 10, text: "here or across the world,", w: [["here", 89.18, 0], ["or", 89.3, 0], ["across", 89.54, 0], ["the", 89.92, 0], ["world,", 90.12, 0]] },
  { t: 90.7, e: 92.74, scene: 10, text: "we trace it down to your order,", w: [["we", 90.7, 0], ["trace", 90.96, 0], ["it", 91.3, 0], ["down", 91.58, 0], ["to", 91.84, 0], ["your", 92.12, 1], ["order,", 92.34, 1]] },
  { t: 92.74, e: 95.4, scene: 10, text: "and tell you what happens next.", w: [["and", 92.74, 0], ["tell", 93.24, 0], ["you", 93.44, 0], ["what", 93.7, 0], ["happens", 94.16, 0], ["next.", 94.5, 0]] },
  { t: 95.88, e: 98.5, scene: 11, text: "your factory hears it first,", w: [["your", 95.88, 1], ["factory", 96.12, 1], ["hears", 96.6, 0], ["it", 97.16, 0], ["first,", 97.84, 0]] },
  { t: 98.5, e: 99.72, scene: 11, text: "in bangla,", w: [["in", 98.5, 0], ["bangla,", 99.16, 0]] },
  { t: 99.72, e: 102.74, scene: 11, text: "and answers with a plan.", w: [["and", 99.72, 0], ["answers", 100.6, 0], ["with", 101.02, 0], ["a", 101.58, 0], ["plan.", 101.84, 1]] },
  { t: 103.9, e: 106.24, scene: 12, text: "and if it can't make it,", w: [["and", 103.9, 0], ["if", 104.06, 0], ["it", 104.26, 0], ["can't", 104.4, 1], ["make", 104.82, 0], ["it,", 105.08, 0]] },
  { t: 106.24, e: 109.22, scene: 12, text: "poneglyph finds a factory nearby that can.", w: [["poneglyph", 106.24, 0], ["finds", 106.66, 0], ["a", 107.18, 0], ["factory", 107.52, 0], ["nearby", 107.88, 0], ["that", 108.38, 0], ["can.", 108.9, 1]] },
  { t: 109.22, e: 110.88, scene: 12, text: "move the work,", w: [["move", 109.22, 0], ["the", 109.9, 0], ["work,", 110.18, 1]] },
  { t: 110.88, e: 112.22, scene: 12, text: "not the country.", w: [["not", 110.88, 0], ["the", 110.98, 0], ["country.", 111.32, 1]] },
  { t: 112.61, e: 113.83, scene: 13, text: "why trust it?", w: [["why", 112.61, 1], ["trust", 112.85, 1], ["it?", 113.17, 1]] },
  { t: 113.83, e: 116.83, scene: 13, text: "a shipment only counts when the buyer confirms it,", w: [["a", 113.83, 0], ["shipment", 113.83, 0], ["only", 114.07, 0], ["counts", 114.57, 0], ["when", 114.87, 0], ["the", 115.29, 0], ["buyer", 115.51, 1], ["confirms", 115.91, 1], ["it,", 116.41, 1]] },
  { t: 116.83, e: 119.23, scene: 13, text: "and ai agents check every line", w: [["and", 116.83, 0], ["ai", 117.21, 0], ["agents", 117.67, 0], ["check", 118.11, 0], ["every", 118.45, 0], ["line", 118.91, 0]] },
  { t: 119.23, e: 121.23, scene: 13, text: "against hundreds of public sources,", w: [["against", 119.23, 0], ["hundreds", 119.65, 1], ["of", 120.09, 0], ["public", 120.47, 0], ["sources,", 120.81, 0]] },
  { t: 121.23, e: 123.41, scene: 13, text: "in bangla and english.", w: [["in", 121.23, 0], ["bangla", 121.75, 0], ["and", 122.19, 0], ["english.", 122.53, 0]] },
  { t: 123.41, e: 125.41, scene: 13, text: "nothing can be edited later.", w: [["nothing", 123.41, 1], ["can", 123.59, 0], ["be", 123.97, 0], ["edited", 124.17, 0], ["later.", 124.51, 0]] },
  { t: 125.79, e: 129.03, scene: 14, text: "so nobody pays for one paper ball anymore.", w: [["so", 125.79, 0], ["nobody", 126.19, 0], ["pays", 126.21, 0], ["for", 126.59, 0], ["one", 126.99, 0], ["paper", 127.29, 0], ["ball", 127.63, 0], ["anymore.", 127.99, 0]] },
  { t: 129.03, e: 131.11, scene: 14, text: "factories that deliver climb.", w: [["factories", 129.03, 0], ["that", 129.33, 0], ["deliver", 129.59, 0], ["climb.", 129.95, 1]] },
  { t: 131.11, e: 133.23, scene: 14, text: "factories that go quiet drop.", w: [["factories", 131.11, 0], ["that", 131.41, 0], ["go", 131.73, 0], ["quiet", 131.99, 0], ["drop.", 132.45, 1]] },
  { t: 133.23, e: 135.49, scene: 14, text: "good work finally stands out.", w: [["good", 133.23, 1], ["work", 133.47, 1], ["finally", 133.73, 0], ["stands", 134.13, 0], ["out.", 134.59, 0]] },
  { t: 135.9, e: 137.36, scene: 15, text: "no more gamble.", w: [["no", 135.9, 1], ["more", 136.1, 1], ["gamble.", 136.3, 1]] },
  { t: 137.36, e: 140.28, scene: 15, text: "a record you can trust with your money.", w: [["a", 137.36, 0], ["record", 137.36, 0], ["you", 137.58, 0], ["can", 137.98, 0], ["trust", 138.18, 0], ["with", 138.6, 0], ["your", 139.02, 0], ["money.", 139.38, 1]] },
  { t: 140.73, e: 142.09, scene: 16, text: "in 2029,", w: [["in", 140.73, 0], ["2029,", 140.87, 1]] },
  { t: 142.09, e: 144.51, scene: 16, text: "bangladesh's duty-free deal with europe changes,", w: [["bangladesh's", 142.09, 0], ["duty-free", 142.61, 0], ["deal", 143.23, 0], ["with", 143.49, 0], ["europe", 143.79, 0], ["changes,", 144.11, 0]] },
  { t: 144.51, e: 149.07, scene: 16, text: "and $17.5 billion of exports could be at risk.", w: [["and", 144.51, 0], ["$17.5", 144.95, 1], ["billion", 146.07, 1], ["of", 146.45, 0], ["exports", 147.17, 0], ["could", 147.65, 0], ["be", 147.91, 0], ["at", 148.09, 0], ["risk.", 148.29, 0]] },
  { t: 149.07, e: 150.65, scene: 16, text: "after that, cheap isn't enough.", w: [["after", 149.07, 0], ["that,", 149.13, 0], ["cheap", 149.63, 0], ["isn't", 149.67, 0], ["enough.", 150.07, 0]] },
  { t: 150.65, e: 151.59, scene: 16, text: "proof is.", w: [["proof", 150.65, 1], ["is.", 150.69, 1]] },
  { t: 151.64, e: 154, scene: 17, text: "that's sdg 9.3:", w: [["that's", 151.64, 0], ["sdg", 152.1, 1], ["9.3:", 152.66, 1]] },
  { t: 154, e: 156.28, scene: 17, text: "keeping small factories in global supply chains,", w: [["keeping", 154, 0], ["small", 154.18, 0], ["factories", 154.6, 0], ["in", 155.02, 0], ["global", 155.3, 0], ["supply", 155.54, 0], ["chains,", 155.94, 0]] },
  { t: 156.28, e: 158.36, scene: 17, text: "counted in factories with a proven record,", w: [["counted", 156.28, 0], ["in", 156.68, 0], ["factories", 157, 0], ["with", 157.34, 0], ["a", 157.6, 0], ["proven", 157.76, 0], ["record,", 158, 0]] },
  { t: 158.36, e: 160.46, scene: 17, text: "and orders kept in bangladesh.", w: [["and", 158.36, 0], ["orders", 158.66, 0], ["kept", 159.02, 0], ["in", 159.3, 0], ["bangladesh.", 159.56, 0]] },
  { t: 160.76, e: 162.26, scene: 18, text: "we start with one belt.", w: [["we", 160.76, 0], ["start", 160.88, 0], ["with", 161.2, 0], ["one", 161.4, 1], ["belt.", 161.68, 1]] },
  { t: 162.26, e: 165.56, scene: 18, text: "then every factory in bangladesh, open to every brand,", w: [["then", 162.26, 0], ["every", 162.5, 1], ["factory", 162.94, 1], ["in", 163.28, 0], ["bangladesh,", 163.58, 0], ["open", 163.94, 0], ["to", 164.56, 0], ["every", 164.92, 0], ["brand,", 165.3, 0]] },
  { t: 165.56, e: 168.6, scene: 18, text: "and the best report cards get found first.", w: [["and", 165.56, 0], ["the", 165.9, 0], ["best", 166.06, 0], ["report", 166.3, 0], ["cards", 166.7, 0], ["get", 167.14, 0], ["found", 167.54, 0], ["first.", 167.88, 0]] },
  { t: 168.6, e: 172.4, scene: 18, text: "because bangladesh doesn't lose orders for lack of factories.", w: [["because", 168.6, 0], ["bangladesh", 168.82, 0], ["doesn't", 169.22, 0], ["lose", 169.9, 0], ["orders", 170.1, 0], ["for", 170.5, 0], ["lack", 170.92, 0], ["of", 171.22, 0], ["factories.", 171.44, 1]] },
  { t: 172.4, e: 174.56, scene: 18, text: "it loses them for lack of proof.", w: [["it", 172.4, 0], ["loses", 172.42, 0], ["them", 172.66, 0], ["for", 172.94, 0], ["lack", 173.14, 0], ["of", 173.42, 0], ["proof.", 173.66, 1]] },
];

const lastAt = (list: { t: number }[], t: number) => {
  let i = 0;
  while (i < list.length - 1 && t >= list[i + 1].t) i++;
  return i;
};
export const chapterAt = (t: number) => lastAt(FILM_CHAPTERS, t);
/** the last breath that has started by t */
export const lineAt = (t: number) => lastAt(FILM_LINES, t);
