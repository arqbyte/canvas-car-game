import { User } from "./user";
import { StorageManager } from "./storage-manager";

const profilePicture = document.getElementById("profile-picture") as HTMLImageElement;
const nicknameInput = document.getElementById("nickname") as HTMLInputElement;
const saveButton = document.getElementById("saveButton") as HTMLButtonElement;
const setPfp = document.getElementById("pfp") as HTMLInputElement;
const resetButton = document.getElementById("resetButton") as HTMLInputElement;

const user = new User(nicknameInput, setPfp, saveButton, profilePicture);

const userData = StorageManager.getUserSettings();
const name = userData?.nickname ?? "Not Set";

nicknameInput.placeholder = name;
profilePicture.src = userData?.profilePicture ?? "/default.jpg"


saveButton.addEventListener("click", () => {
    user.updateUser();
    window.location.reload();
})

resetButton.addEventListener("click", () => {
    user.reset();
    window.location.reload();
});