import type {SocialPlatform,ParagraphContent} from "../types/portfolio";
export const profileData={
  name:"Luke Weller",
  title:"Product-minded Software Engineer",
  summary:"I turn complex business problems into intuitive, reliable software.",
  about: [
    [
      "My career didn't start in software. I spent my early working years ",
      {
        "label": "helping customers, teaching and managing teams",
        "href": "/experience/earlier-career"
      },
      ". I then moved into ",
      {
        "label": "corporate travel",
        "href": "/experience/flight-centre-corporate-account-manager"
      },
      ", where I worked directly with businesses, before moving into ",
      {
        "label": "UX design",
        "href": "/experience/flight-centre-ux-designer"
      },
      " and eventually ",
      {
        "label": "software engineering",
        "href": "/experience/netcompany-software-developer-consultant"
      },
      "."
    ],
    [
      "Today, I build healthcare products at ",
      {
        "label": "Levrx",
        "href": "/experience/levrx-full-stack-engineer"
      },
      ". What I enjoy most is working close to the business: understanding the problem, working out what the experience should be, and then being able to build it. It's why product engineering feels like a natural fit for me."
    ],
    "Outside work, I love being a dad, travelling and picking up the guitar."
  ] satisfies readonly ParagraphContent[],
  contact:{label:"Connect on LinkedIn",href:"https://www.linkedin.com/in/wellerluke/"},
  socials:[
    {platform:"linkedin",name:"LinkedIn",href:"https://www.linkedin.com/in/wellerluke/"},
    {platform:"github",name:"GitHub",href:"https://github.com/luke-weller"},
  ] satisfies readonly {platform:SocialPlatform;name:string;href:string}[],
};
