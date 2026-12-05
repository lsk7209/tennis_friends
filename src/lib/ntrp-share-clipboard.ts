/** Leave public payload construction to the result contract. */
export async function copyNtrpSharePayload(
  payload: string,
  clipboard?: Pick<Clipboard, 'writeText'>,
): Promise<boolean> {
  try {
    if (typeof clipboard?.writeText !== 'function') return false;
    await clipboard.writeText(payload);
    return true;
  } catch {
    return false;
  }
}
