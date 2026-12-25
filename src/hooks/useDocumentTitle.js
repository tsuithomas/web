import { useEffect } from 'react';
import { profile } from '../data/profile';

export function useDocumentTitle(pageTitle) {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} — ${profile.fullName}`
      : `${profile.fullName} — Personal Website`;
  }, [pageTitle]);
}
