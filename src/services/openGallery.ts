import * as IntentLauncher from "expo-intent-launcher";

const NEW_TASK = 268435456;

export async function openGallery(): Promise<void> {
  try {
    await IntentLauncher.startActivityAsync("android.intent.action.MAIN", {
      category: "android.intent.category.APP_GALLERY",
      flags: NEW_TASK
    });
  } catch {
    await IntentLauncher.startActivityAsync("android.intent.action.VIEW", {
      data: "content://media/external/images/media",
      type: "image/*"
    });
  }
}
