export type UserSettings = {
  nickname: string | null;
  profilePicture: string | null;
};

export type RaceResults = {
  winningCar: number;
  raceTime: string;
  userWon: boolean;
};