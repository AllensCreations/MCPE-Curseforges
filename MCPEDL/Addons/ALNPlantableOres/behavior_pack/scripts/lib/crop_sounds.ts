import type { Dimension, Vector3 } from "@minecraft/server";

export const SOUND_PLANT = "aln.crop.plant";
export const SOUND_GROWTH = "aln.crop.growth";
export const SOUND_HARVEST = "aln.crop.harvest";

export function playCropSound(dimension: Dimension, location: Vector3, soundId: string, volume = 1, pitch = 1): void {
  try {
    dimension.runCommand(`playsound ${soundId} @a ${location.x} ${location.y} ${location.z} ${volume} ${pitch}`);
  } catch {
    return;
  }
}
