/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import {getTrackletMetadata} from '@/common/components/annotations/TrackletMetadataUtils';
import {
  TRACKLET_CATEGORY_OPTIONS,
  TrackletMetadata,
  trackletMetadataAtom,
} from '@/demo/atoms';
import {useAtom} from 'jotai';
import {ChangeEvent} from 'react';

type Props = {
  objectId: number;
};

export default function TrackletMetadataEditor({objectId}: Props) {
  const [metadataMap, setMetadataMap] = useAtom(trackletMetadataAtom);
  const metadata = getTrackletMetadata(metadataMap, objectId);

  function updateMetadata(patch: Partial<TrackletMetadata>) {
    setMetadataMap(prev => ({
      ...prev,
      [objectId]: {
        ...getTrackletMetadata(prev, objectId),
        ...patch,
      },
    }));
  }

  function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
    updateMetadata({name: event.target.value});
  }

  function handleCategoryChange(event: ChangeEvent<HTMLSelectElement>) {
    updateMetadata({category: event.target.value});
  }

  function handleNoteChange(event: ChangeEvent<HTMLInputElement>) {
    updateMetadata({note: event.target.value});
  }

  return (
    <div
      className="mt-3 grid gap-2"
      onClick={event => event.stopPropagation()}>
      <input
        className="h-9 rounded-md border border-white/10 bg-black/40 px-3 text-sm text-white outline-none focus:border-blue-400"
        value={metadata.name}
        placeholder="目标名称"
        onChange={handleNameChange}
      />
      <select
        className="h-9 rounded-md border border-white/10 bg-black/40 px-3 text-sm text-white outline-none focus:border-blue-400"
        value={metadata.category}
        onChange={handleCategoryChange}>
        {TRACKLET_CATEGORY_OPTIONS.map(category => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
      <input
        className="h-9 rounded-md border border-white/10 bg-black/40 px-3 text-sm text-white outline-none focus:border-blue-400"
        value={metadata.note}
        placeholder="备注，可选"
        onChange={handleNoteChange}
      />
    </div>
  );
}
