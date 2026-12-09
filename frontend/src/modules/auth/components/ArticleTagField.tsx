'use client';

import { useEffect, useState } from 'react';
import { catalogApi } from '@/modules/education/lib/api-client';
import type { MaterialTag } from '@/modules/education/model/types';

export function ArticleTagField({ value, onChange }: { value: string[]; onChange: (value: string[]) => void }) {
  const [tags, setTags] = useState<MaterialTag[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  useEffect(() => {
    const controller = new AbortController();
    catalogApi.filters(controller.signal).then(result => {
      if (controller.signal.aborted) return;
      setTags(result.tags);
      setStatus('ready');
    }).catch(() => {
      if (!controller.signal.aborted) setStatus('error');
    });
    return () => controller.abort();
  }, []);

  const available = new Map(tags.map(({ slug, name }) => [slug, name]));
  for (const slug of value) {
    if (!available.has(slug)) available.set(slug, slug);
  }

  return <fieldset>
    <legend>Теги статьи</legend>
    {status === 'loading' && <p role="status">Загружаем теги…</p>}
    {status === 'error' && <p role="status">Не удалось загрузить список тегов.</p>}
    {status === 'ready' && available.size === 0 && <p>Доступных тегов пока нет.</p>}
    <div className="staffActions">
      {[...available].map(([slug, name]) => (
        <label className="staffCheckbox" key={slug}>
          <input type="checkbox" checked={value.includes(slug)}
            disabled={!value.includes(slug) && value.length >= 20}
            onChange={event => onChange(event.target.checked ? [...value, slug] : value.filter(tag => tag !== slug))} />
          <span>{name}</span>
        </label>
      ))}
    </div>
  </fieldset>;
}
