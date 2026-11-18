export const defaults = {
 name:'Vaibhav Raj Singh', handle:'', bio:'A little curious. A little creative.\nWelcome to my corner of the internet.', tagline:'Somewhere between dreams & everyday life.', avatar:'https://www.vaibhav.ooguy.com/ghibli/ProfilePic.webp', accent:'#b8a3e8', theme:'dusk', petals:true, intensity:55, status:'Taking it one day at a time', footer:'Stay a little. Find something you love.',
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
export function currentConfig(stored: (Config & {linksRevision?:number;profileRevision?:number}) | null): Config {
 if (!stored) return defaults;
 return {...stored, ...(stored.profileRevision === 3 ? {} : {name:defaults.name,handle:defaults.handle,avatar:defaults.avatar}), links: stored.linksRevision === 2 ? stored.links : defaults.links};
}
