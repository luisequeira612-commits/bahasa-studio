import { lstat, realpath } from "node:fs/promises";

export async function resolveRegularJsonInput(path, label = "Input") {
  const info = await lstat(path);
  if (!info.isFile() || info.isSymbolicLink()) {
    throw new Error(label + " must be a regular file, not a symlink");
  }
  return realpath(path);
}
