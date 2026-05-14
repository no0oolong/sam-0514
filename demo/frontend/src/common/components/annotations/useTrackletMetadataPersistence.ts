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
import {getTrackletStorageKey} from '@/common/components/annotations/TrackletMetadataUtils';
import {
  TrackletMetadataMap,
  trackletMetadataAtom,
  trackletObjectsAtom,
} from '@/demo/atoms';
import {useAtom, useAtomValue} from 'jotai';
import {useEffect, useMemo, useRef} from 'react';

function readMetadata(storageKey: string): TrackletMetadataMap {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (raw == null) {
      return {};
    }
    return JSON.parse(raw) as TrackletMetadataMap;
  } catch {
    return {};
  }
}

export default function useTrackletMetadataPersistence(videoPath?: string) {
  const [metadata, setMetadata] = useAtom(trackletMetadataAtom);
  const tracklets = useAtomValue(trackletObjectsAtom);
  const storageKey = useMemo(
    () => (videoPath == null ? null : getTrackletStorageKey(videoPath)),
    [videoPath],
  );
  const activeStorageKey = useRef<string | null>(null);
  const hasLoadedCurrentVideo = useRef(false);
  const hasSeenTracklets = useRef(false);
  const skipNextSave = useRef(false);

  useEffect(() => {
    if (storageKey == null) {
      setMetadata({});
      activeStorageKey.current = null;
      hasLoadedCurrentVideo.current = false;
      return;
    }

    activeStorageKey.current = storageKey;
    hasLoadedCurrentVideo.current = false;
    hasSeenTracklets.current = false;
    skipNextSave.current = true;
    setMetadata(readMetadata(storageKey));
    hasLoadedCurrentVideo.current = true;
  }, [setMetadata, storageKey]);

  useEffect(() => {
    if (storageKey == null || activeStorageKey.current !== storageKey) {
      return;
    }

    if (tracklets.length === 0 && !hasSeenTracklets.current) {
      return;
    }
    if (tracklets.length > 0) {
      hasSeenTracklets.current = true;
    }

    const trackletIds = new Set(tracklets.map(tracklet => tracklet.id));
    setMetadata(prev => {
      const filtered: TrackletMetadataMap = {};
      for (const [id, value] of Object.entries(prev)) {
        if (trackletIds.has(Number(id))) {
          filtered[Number(id)] = value;
        }
      }
      return filtered;
    });
  }, [setMetadata, storageKey, tracklets]);

  useEffect(() => {
    if (
      storageKey == null ||
      activeStorageKey.current !== storageKey ||
      !hasLoadedCurrentVideo.current
    ) {
      return;
    }

    if (skipNextSave.current) {
      skipNextSave.current = false;
      return;
    }

    window.localStorage.setItem(storageKey, JSON.stringify(metadata));
  }, [metadata, storageKey]);
}
