import Mission from "../models/mission.model";

export const seedMissions = async () => {
  const missions = [
    {
      name: "Send 3 DMs",
      description: "Send 3 direct messages to complete this mission.",
      totalSteps: 3,
      xpPerStep: 10,
      totalXP: 30,
    },
    {
      name: "Share with friends",
      description: "share this with 5 people",
      totalSteps: 5,
      xpPerStep: 15,
      totalXP: 75,
    },
    {
      name: "Regular Customer",
      description: "login 3 times to complete this mission.",
      totalSteps: 3,
      xpPerStep: 20,
      totalXP: 60,
    },
  ];

  for (const mission of missions) {
    const exists = await Mission.findOne({ name: mission.name });
    if (!exists) {
      await Mission.create(mission);
    }
  }
};
