'use client';
import { createContext, useContext } from 'react';
export type View = 'investor' | 'management';
export const ViewCtx = createContext<{ view: View; setView: (v: View) => void }>({ view: 'investor', setView: () => {} });
export const useView = () => useContext(ViewCtx);
