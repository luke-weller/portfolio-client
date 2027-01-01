import type {SocialPlatform,ParagraphContent,ArticleContent} from "../types/portfolio";
const careerOpening=[
  "My career didn't start in software. I spent my early working years ",
  {label:"helping customers, teaching and managing teams",href:"/experience/earlier-career"},
  "."
] as const;

export const profileData={
  name:"Luke Weller",
  title:"Product-minded Software Engineer",
  summary:"I build intuitive, reliable software, using AI to spend more time solving the right problems.",
  aboutPreview:careerOpening.map(run=>typeof run==="string"?run:run.label).join(""),
  about:[
    {
      heading:"From business to software",
      paragraphs:[[
        ...careerOpening,
        " I then moved into ",
        {label:"corporate travel",href:"/experience/flight-centre-corporate-account-manager"},
        ", where I worked directly with businesses, before moving into ",
        {label:"UX design",href:"/experience/flight-centre-ux-designer"},
        " and eventually ",
        {label:"software engineering",href:"/experience/netcompany-software-developer-consultant"},
        "."
      ]]
    },
    {
      heading:"A new life in America",
      paragraphs:["I studied Business at the University of Kent, and later returned to study Computer Science at master's level. In 2024, I moved from England to upstate New York. It marked a new chapter in both my career and my life, particularly as a dad.",
        "Moving to America was more than a change of address. It meant starting again in a new country, establishing myself professionally and building a home while our family was growing. At one point, my wife and I had three children under the age of two. It was an intense chapter, but I wouldn't trade it for anything.",
        "That experience taught me to adapt quickly, keep my priorities straight and stay dependable when plans change. I bring the same mindset to work: take ownership, make the most of the time available, and look for ways to help the people around me succeed."]
    },
    {
      heading:"What I do now",
      paragraphs:[[
        "Today, I build healthcare products at ",
        {label:"Levrx",href:"/experience/levrx-full-stack-engineer"},
        ". What I enjoy most is working close to the business: understanding the problem, working out what the experience should be, and then being able to build it. It's why product engineering feels like a natural fit for me."
      ]]
    },
    {
      heading:"How I work with AI",
      paragraphs:["I use AI for the heavy lifting in development, so I can spend more time talking to the business and working out what is worth building. I like being able to spot an opportunity, prototype it and show people what could be better before it ever becomes a ticket. I still own the decisions, testing and quality of the software."]
    },
    {
      heading:"Outside work",
      paragraphs:["Outside work, I love being a dad, travelling and picking up the guitar."]
    }
  ] satisfies readonly ArticleContent[],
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
