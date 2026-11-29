import React from 'react';
/** Render editorial markdown links and the older bare-URL article format safely. */
export function ArticleText({value}:{value:string}){
 const nodes:React.ReactNode[]=[];const pattern=/\[([^\]]+)\]\(((?:https?:\/\/|\/|#)[^\s)]+)\)|(https?:\/\/[^\s)]+|(?<![\w/])(?:loptypascal|nehajakhar)\.com\/?)/g;let end=0;
 for(const match of value.matchAll(pattern)){if(match.index!>end)nodes.push(value.slice(end,match.index));const href=match[2]||(match[3].startsWith('http')?match[3]:'https://'+match[3]);nodes.push(<a key={match.index} href={href} {...(/^https?:/.test(href)?{rel:'noopener noreferrer'}:{})}>{match[1]||match[3]}</a>);end=match.index!+match[0].length;}
 if(end<value.length)nodes.push(value.slice(end));return <>{nodes}</>;
}
