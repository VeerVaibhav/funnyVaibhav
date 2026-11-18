export const defaults = {
 name:'Vaibhav', handle:'@vaibhav', bio:'A little curious. A little creative.\nWelcome to my corner of the internet.', tagline:'Somewhere between dreams & everyday life.', avatar:'', accent:'#b8a3e8', theme:'dusk', petals:true, intensity:55, status:'Taking it one day at a time', footer:'Stay a little. Find something you love.',
 links:[
 {id:'1',title:'My creative world',subtitle:'Things I make, ideas I chase',url:'https://github.com/',icon:'sparkles',featured:true,visible:true},
 {id:'2',title:'Instagram',subtitle:'Little moments, collected',url:'https://instagram.com/',icon:'instagram',featured:false,visible:true},
 {id:'3',title:'GitHub',subtitle:'Building things, one commit at a time',url:'https://github.com/',icon:'github',featured:false,visible:true},
 {id:'4',title:'My on-repeat playlist',subtitle:'A soundtrack for slow evenings',url:'https://open.spotify.com/',icon:'music',featured:false,visible:true},
 {id:'5',title:'Let’s say hello',subtitle:'Good conversations start somewhere',url:'mailto:hello@example.com',icon:'mail',featured:false,visible:true}]
};
export type Config = typeof defaults;
