import { storage } from "../server/storage";
import { INSTITUTIONS, VOTE_STATUS } from "../shared/schema";

async function runSeed() {
  console.log("Seeding data...");
  
  const stats = await storage.getVoteStats();
  if (stats.length > 0) {
    console.log("Data already exists, skipping seed.");
    return;
  }

  const sampleVotes = [
    { ageVerified: true, institution: "Frisco High School", voteStatus: "Early Voting (Jan 14-27)" },
    { ageVerified: true, institution: "Frisco High School", voteStatus: "Election Day (Jan 31)" },
    { ageVerified: true, institution: "Frisco High School", voteStatus: "Haven't Voted Yet" },
    { ageVerified: true, institution: "Wakeland High School", voteStatus: "Early Voting (Jan 14-27)" },
    { ageVerified: true, institution: "Wakeland High School", voteStatus: "Early Voting (Jan 14-27)" },
    { ageVerified: true, institution: "Wakeland High School", voteStatus: "Election Day (Jan 31)" },
    { ageVerified: true, institution: "Collin College", voteStatus: "Haven't Voted Yet" },
    { ageVerified: true, institution: "Collin College", voteStatus: "Haven't Voted Yet" },
    { ageVerified: true, institution: "Collin College", voteStatus: "Early Voting (Jan 14-27)" },
    { ageVerified: true, institution: "UNT Frisco", voteStatus: "Election Day (Jan 31)" },
    { ageVerified: true, institution: "Independence High School", voteStatus: "Early Voting (Jan 14-27)" },
    { ageVerified: true, institution: "Lone Star High School", voteStatus: "Haven't Voted Yet" },
  ];

  for (const vote of sampleVotes) {
    await storage.createVote(vote);
  }

  console.log("Seeding complete!");
}

runSeed().catch(console.error).finally(() => process.exit(0));
