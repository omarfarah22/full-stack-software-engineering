interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Omar Farah",
  location: "Garissa, Kenya",
  goals: [
    "Learn full-stack software engineering",
    "Build a full stack system at the end of the learning period",
    "Become a professional developer"
  ],
  githubUrl: "https://github.com/omarfarah22",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}. My goals are ${member.goals.join(", ")}.`;
}

console.log(introduce(member));