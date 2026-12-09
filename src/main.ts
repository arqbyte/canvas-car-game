import { Race } from "./race";
import { User } from "./user";
import { StorageManager } from "./storage-manager";

const canvas = document.getElementById("canvas") as HTMLCanvasElement;

const profilePicture = document.getElementById("profile-picture") as HTMLImageElement;
const nickname = document.getElementById("nickname") as HTMLParagraphElement;

const chosenWinningCar = document.getElementById("winning-car") as HTMLInputElement;
const startRaceButton = document.getElementById("startRaceButton") as HTMLButtonElement;
const resetRaceButton = document.getElementById("resetRaceButton") as HTMLButtonElement;

const resultHistoryButton = document.getElementById("results-history-button") as HTMLButtonElement;
const timer = document.getElementById("timer") as HTMLSpanElement;

const nicknameInput = document.getElementById("nickname") as HTMLInputElement;
const nicknameSave = document.getElementById("nicknameSave") as HTMLButtonElement;

const setPfp = document.getElementById("pfp") as HTMLInputElement;



const userData = StorageManager.getUserSettings();
const name = userData?.nickname ?? "Not Set";

nickname.textContent = `nickname: ${name}`
profilePicture.src = userData?.profilePicture ?? "/default.jpg"

const user = new User(nicknameInput, setPfp, nicknameSave, profilePicture);

const race = new Race(canvas, timer, startRaceButton, resetRaceButton, chosenWinningCar);
race.init();

startRaceButton.addEventListener("click", () => race.startRace());
resetRaceButton.addEventListener("click", () => race.resetRace());
resultHistoryButton.addEventListener("click", () => race.getHistory());
setPfp.addEventListener("change", () => user.uploadPhoto());