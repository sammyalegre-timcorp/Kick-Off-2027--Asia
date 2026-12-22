import { createContext, useContext, type ReactNode } from 'react';
import { createDefaultDeckContent, type DeckContent } from '../data/deckContent';

const DEFAULT_CONTENT = createDefaultDeckContent();

const DeckContentContext = createContext<DeckContent>(DEFAULT_CONTENT);

export function DeckContentProvider({
  value,
  children,
}: {
  value: DeckContent;
  children?: ReactNode;
}) {
  return <DeckContentContext.Provider value={value}>{children}</DeckContentContext.Provider>;
}

export function useDeckContent(): DeckContent {
  return useContext(DeckContentContext);
}
