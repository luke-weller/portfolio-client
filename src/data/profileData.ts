import type {SocialPlatform} from "../types/portfolio";
export const profileData={
  name:"Luke Weller",
  title:"Product-minded Software Engineer",
  summary:"I turn complex business problems into intuitive, reliable software, bringing together product thinking, UX design and AI-assisted full-stack development.",
  contact:{label:"Connect on LinkedIn",href:"https://www.linkedin.com/in/wellerluke/"},
  socials:[
    {platform:"linkedin",name:"LinkedIn",href:"https://www.linkedin.com/in/wellerluke/"},
    {platform:"github",name:"GitHub",href:"https://github.com/luke-weller"},
  ] satisfies readonly {platform:SocialPlatform;name:string;href:string}[],
};

export const portfolioHomeLink={href:"/",label:"← "+profileData.name};
