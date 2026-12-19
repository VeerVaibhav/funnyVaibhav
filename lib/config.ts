export const themes = ['dusk', 'midnight', 'forest', 'terminal', 'cyber', 'beach', 'cosmos', 'cartoon', 'trainer', 'gadget', 'bricks', 'clay', 'popart', 'matsuri', 'sakura', 'pixel', 'manga', 'color-manga'] as const;
export type Theme = (typeof themes)[number];
export type ThemeWeights = Record<Theme, number>;
export type ThemeEnabled = Record<Theme, boolean>;
export const defaults = {
 name:'Vaibhav Raj Singh', handle:'', bio:'A little curious. A little creative.\nWelcome to my corner of the internet.', tagline:'Somewhere between dreams & everyday life.', avatar:'https://www.vaibhav.ooguy.com/ghibli/ProfilePic.webp', accent:'#b8a3e8', theme:'dusk' as Theme, themeShuffle:false, themeShuffleEqual:true, themeWeights:{dusk:6,midnight:6,forest:6,terminal:6,cyber:6,beach:6,cosmos:6,cartoon:6,trainer:6,gadget:6,bricks:5,clay:5,popart:5,matsuri:5,sakura:5,pixel:5,manga:5,'color-manga':5} as ThemeWeights, themeEnabled:{dusk:true,midnight:true,forest:true,terminal:true,cyber:true,beach:true,cosmos:true,cartoon:true,trainer:true,gadget:true,bricks:true,clay:true,popart:true,matsuri:true,sakura:true,pixel:true,manga:true,'color-manga':true} as ThemeEnabled, petals:true, intensity:55, status:'Taking it one day at a time', footer:'Stay a little. Find something you love.',
 links:[
 {id:'linkedin',title:'LinkedIn',subtitle:'Let’s connect and build something meaningful',url:'https://www.linkedin.com/in/vaibhav-raj-singh-programmer/',icon:'linkedin',featured:true,visible:true},
 {id:'portfolio',title:'My portfolio',subtitle:'Projects, ideas, and the things I create',url:'https://www.vaibhav.ooguy.com/',icon:'globe',featured:false,visible:true},
 {id:'github',title:'GitHub',subtitle:'Explore my code and what I’m building',url:'https://github.com/VeerVaibhav',icon:'github',featured:false,visible:true},
 {id:'instagram',title:'Instagram',subtitle:'A little humor, a little everyday life',url:'https://www.instagram.com/vaibhav.got.humor/',icon:'instagram',featured:false,visible:true},
 {id:'kryfo',title:'Chat with me on Kryfo',subtitle:'Drop by and say hello',url:'https://relay.kryfo.app/@lemon',icon:'chat',featured:false,visible:true}]
};
export type Config = typeof defaults;
// Apply the requested links once to profiles saved before this revision.
// Later admin saves retain their own links, including an intentionally empty list.
export function currentConfig(stored: (Partial<Config> & {linksRevision?:number;profileRevision?:number}) | null): Config {
 if (!stored) return defaults;
 return {...defaults, ...stored, themeWeights:{...defaults.themeWeights,...(stored.themeWeights??{})}, themeEnabled:{...defaults.themeEnabled,...(stored.themeEnabled??{})}, ...(stored.profileRevision === 3 ? {} : {name:defaults.name,handle:defaults.handle,avatar:defaults.avatar}), links: stored.linksRevision === 2 && stored.links ? stored.links : defaults.links};
}
export function pickTheme(config: Pick<Config, 'theme' | 'themeShuffle' | 'themeShuffleEqual' | 'themeWeights' | 'themeEnabled'>): Theme {
 if (!config.themeShuffle) return config.theme;
 const active = themes.filter((t) => config.themeEnabled?.[t] !== false);
 const pool = active.length ? active : [config.theme];
 if (config.themeShuffleEqual) return pool[Math.floor(Math.random() * pool.length)];
 const entries = pool.map((t) => [t, Math.max(0, Number(config.themeWeights?.[t]) || 0)] as const);
 const total = entries.reduce((sum, [, w]) => sum + w, 0);
 if (total <= 0) return pool[Math.floor(Math.random() * pool.length)];
 let r = Math.random() * total;
 for (const [theme, weight] of entries) {
  if (weight <= 0) continue;
  if (r < weight) return theme;
  r -= weight;
 }
 return entries.find(([, w]) => w > 0)?.[0] ?? pool[0];
}
