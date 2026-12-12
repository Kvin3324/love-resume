export type ShareResult = 'shared' | 'cancelled' | 'copied' | 'failed';

export type ShareNavigator = Partial<Pick<Navigator, 'share' | 'canShare' | 'clipboard'>>;

/**
 * Partage le PDF, sinon le texte seul, sinon copie le texte.
 * À appeler directement depuis un clic : les navigateurs exigent une action utilisateur récente.
 */
export const sharePdf = async (
  file: File | null,
  text: string,
  nav: ShareNavigator = navigator
): Promise<ShareResult> => {
  if (nav.share) {
    const files = file ? [file] : [];
    try {
      await nav.share(files.length && nav.canShare?.({ files }) ? { files, text } : { text });
      return 'shared';
    } catch (error) {
      if ((error as Error | undefined)?.name === 'AbortError') return 'cancelled';
    }
  }

  try {
    if (!nav.clipboard) return 'failed';
    await nav.clipboard.writeText(text);
    return 'copied';
  } catch {
    return 'failed';
  }
};
