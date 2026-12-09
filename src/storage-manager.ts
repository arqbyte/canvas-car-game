import { UserSettings, RaceResults } from "./types";

export class StorageManager {
  private static readonly USER_SETTINGS_KEY = "userSettings";
  private static readonly RACE_RESULTS_KEY = "raceResults";

  static saveUserSettings(settings: UserSettings): void {
    localStorage.setItem(this.USER_SETTINGS_KEY, JSON.stringify(settings));
  }

  static saveRaceResults(results: RaceResults): void {
    const existingResults = this.getRaceResults() || [];

    existingResults.unshift(results);

    const updatedResults = existingResults.slice(0, 3);

    localStorage.setItem(this.RACE_RESULTS_KEY, JSON.stringify(updatedResults));
  }

  static getUserSettings(): UserSettings | null {
    const settings = localStorage.getItem(this.USER_SETTINGS_KEY);

    if (!settings) {
      return null;
    }

    try {
      return JSON.parse(settings) as UserSettings;
    } catch {
      return null;
    }
  }

  static getRaceResults(): RaceResults[] | null {
    const results = localStorage.getItem(this.RACE_RESULTS_KEY);

    if (!results) {
      return null;
    } else {
      return JSON.parse(results);
    }
  }

  static reset(): void {
    localStorage.removeItem(this.USER_SETTINGS_KEY);
    localStorage.removeItem(this.RACE_RESULTS_KEY);
  }
}
