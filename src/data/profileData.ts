import type {SocialPlatform,ParagraphContent} from "../types/portfolio";
export const profileData={
  name:"Luke Weller",
  title:"Product-minded Software Engineer",
  summary:"I build intuitive, reliable software, using AI to spend more time solving the right problems.",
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
    "I use AI for the heavy lifting in development, so I can spend more time talking to the business and working out what is worth building. I like being able to spot an opportunity, prototype it and show people what could be better before it ever becomes a ticket. I still own the decisions, testing and quality of the software.",
    "Outside work, I love being a dad, travelling and picking up the guitar."
  ] satisfies readonly ParagraphContent[],
  credits: [
    "Created by yours truly with ", {label:"React",href:"https://react.dev/"},
    ", ", {label:"TypeScript",href:"https://www.typescriptlang.org/"},
    ", custom ", {label:"CSS",href:"https://developer.mozilla.org/en-US/docs/Web/CSS"},
    ". Built with ", {label:"Codex",href:"https://openai.com/codex/"},
    " and ", {label:"Visual Studio Code",href:"https://code.visualstudio.com/"},
    ". Notable mention to ", {label:"Brittany Chiang",href:"https://v4.brittanychiang.com/"},
    " for design inspiration. Find me on ", {label:"Instagram",href:"https://www.instagram.com/lukedweller/"},
    "."
  ] satisfies ParagraphContent,
  contact:{label:"Connect on LinkedIn",href:"https://www.linkedin.com/in/wellerluke/"},
  socials:[
    {platform:"linkedin",name:"LinkedIn",href:"https://www.linkedin.com/in/wellerluke/"},
    {platform:"github",name:"GitHub",href:"https://github.com/luke-weller"},
  ] satisfies readonly {platform:SocialPlatform;name:string;href:string}[],
};
