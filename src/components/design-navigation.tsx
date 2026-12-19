'use client';

import { useEffect, useRef, useState } from 'react';
import { BookOpen, Box, ChevronDown, ChevronUp, Contrast, Grid2X2, Link2, Search, Type, X } from 'lucide-react';
import { Brand } from './ui';

const symbols = [BookOpen, Type, Link2, Contrast, Grid2X2, Box];

export type DesignSearchItem = { id: string; text: string; section: string };

export function DesignNavigation({
  sections,
  items,
}: {
  sections: { id: string; title: string }[];
  items: DesignSearchItem[];
}) {
  const [active, setActive] = useState(sections[0]?.id);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const results = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const headings = sections.map(({ id }) => document.getElementById(id));
    const update = () => {
      const selected = [...headings].reverse().find((element) => element && element.getBoundingClientRect().top <= 155);
      setActive(selected?.id ?? sections[0]?.id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [sections]);

  function openSearch() {
    setQuery('');
    setSelected(0);
    dialog.current?.showModal();
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (!dialog.current?.open) openSearch();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const needle = query.trim().toLowerCase();
  const matches = needle ? items.filter((item) => item.text.toLowerCase().includes(needle)) : [];

  function focusMatch(index: number) {
    const next = (index + matches.length) % matches.length;
    const match = matches[next];
    if (!match) return;
    setSelected(next);
    document.getElementById(match.id)?.scrollIntoView({ block: 'center', behavior: 'instant' });
    const result = results.current?.children[next] as HTMLElement | undefined;
    if (result && results.current) results.current.scrollTop = Math.max(0, result.offsetTop - 80);
  }

  function jumpToMatch(id: string) {
    dialog.current?.close();
    document.getElementById(id)?.scrollIntoView({ block: 'start' });
  }

  return (
    <>
      <header className="design-header">
        <Brand />
        <button className="design-search-button" type="button" onClick={openSearch}><Search size={15} />Search…</button>
      </header>
      <nav className="design-sidebar" aria-label="Design system sections">
        {sections.map(({ id, title }, index) => {
          const Icon = symbols[index];
          return <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}><Icon size={16} />{title}</a>;
        })}
      </nav>
      <dialog className={`design-search-dialog ${needle ? 'design-search-dialog--filled' : ''}`} aria-label="Search design system" ref={dialog} onClick={(event) => {
        if (event.currentTarget === event.target) dialog.current?.close();
      }}>
        <div>
          <div className="design-search-control">
            <label><Search size={17} /><input autoFocus type="search" placeholder="Search the design-system page…" aria-label="Search" value={query}
              onChange={(event) => { setQuery(event.target.value); setSelected(0); }}
              onKeyDown={(event) => {
                if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                  event.preventDefault();
                  focusMatch(selected + (event.key === 'ArrowDown' ? 1 : -1));
                }
                if (event.key === 'Escape') {
                  event.preventDefault();
                  dialog.current?.close();
                }
                if (event.key === 'Enter' && matches[selected]) jumpToMatch(matches[selected].id);
              }}
            /></label>
            {matches.length > 0 && <output>{selected + 1} of {matches.length}</output>}
            <button type="button" aria-label="Previous result" disabled={!matches.length} onClick={() => focusMatch(selected - 1)}><ChevronUp size={16} /></button>
            <button type="button" aria-label="Next result" disabled={!matches.length} onClick={() => focusMatch(selected + 1)}><ChevronDown size={16} /></button>
            <button type="button" aria-label="Close search" onClick={() => dialog.current?.close()}><X size={15} /></button>
          </div>
          {needle && <div className="design-search-results" ref={results}>
            {matches.map(({ id, text, section }, index) => {
              const start = text.toLowerCase().indexOf(needle);
              return <button className={index === selected ? 'is-current' : undefined} type="button" key={`${id}-${index}`} title={section} onClick={() => jumpToMatch(id)}>
                <span>{index + 1}.</span> <span>{start > 22 ? '…' : ''}{text.slice(Math.max(0, start - 22), start)}<mark>{text.slice(start, start + needle.length)}</mark>{text.slice(start + needle.length, start + needle.length + 44)}{text.length > start + needle.length + 44 ? '…' : ''}</span>
              </button>;
            })}
            {!matches.length && <p>No results found.</p>}
          </div>}
        </div>
      </dialog>
    </>
  );
}

export function DesignCode({ code }: { code: string }) {
  const [status, setStatus] = useState('Copy');
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus('Copied');
    } catch {
      setStatus('Copy unavailable');
    }
  }
  return <div className="design-code"><code>{code}</code><button type="button" title={status} aria-label={status} onClick={copy} onBlur={() => setStatus('Copy')}><CopyGlyph /></button></div>;
}

function CopyGlyph() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M4 16V6a2 2 0 0 1 2-2h10" /></svg>;
}
