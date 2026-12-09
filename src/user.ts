import { StorageManager } from "./storage-manager";

export class User {
  nicknameInput: HTMLInputElement;
  setPfp: HTMLInputElement;
  nicknameSave: HTMLButtonElement;
  profilePicture: HTMLImageElement;

  constructor(
    nicknameInput: HTMLInputElement,
    setPfp: HTMLInputElement,
    nicknameSave: HTMLButtonElement,
    profilePicture: HTMLImageElement,
  ) {
    this.nicknameInput = nicknameInput;
    this.setPfp = setPfp;
    this.nicknameSave = nicknameSave;
    this.profilePicture = profilePicture;
  }

  updateUser() {
    const existing = StorageManager.getUserSettings();

    const file = this.setPfp.files?.[0];
    const nickname =
      this.nicknameInput.value.trim() || existing?.nickname || "";

    const save = (profilePicture: string | null) => {
      StorageManager.saveUserSettings({
        nickname,
        profilePicture,
      });

      if (profilePicture) {
        this.profilePicture.src = profilePicture;
      }
    };

    if (file) {
      const reader = new FileReader();

      reader.addEventListener("load", () => {
        save(reader.result as string);
      });

      reader.readAsDataURL(file);
    } else {
      save(existing?.profilePicture ?? null);
    }
  }

  reset() {
    StorageManager.reset();
  }
}
