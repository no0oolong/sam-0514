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
import {BaseTracklet} from '@/common/tracker/Tracker';
import {
  DEFAULT_TRACKLET_CATEGORY,
  TrackletMetadataMap,
  VideoData,
} from '@/demo/atoms';

export type TrackletAnalysisRow = {
  id: number;
  name: string;
  category: string;
  color: string;
  pointFrameCount: number;
  maskFrameCount: number;
  visibleFrameCount: number;
  emptyMaskFrameCount: number;
  approximateArea: number;
};

export type AnalysisSummary = {
  targetCount: number;
  categorizedTargetCount: number;
  currentFrameIndex: number;
  videoSize: string;
  streamingStateLabel: string;
};

const STREAMING_STATE_LABELS = {
  none: '未开始',
  required: '待跟踪',
  requesting: '请求中',
  aborting: '停止中',
  aborted: '已停止',
  partial: '部分完成',
  full: '已完成',
};

function getApproximateMaskArea(mask: BaseTracklet['masks'][number]): number {
  if (mask == null || mask.isEmpty) {
    return 0;
  }

  const [[x1, y1], [x2, y2]] = mask.bounds;
  return Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
}

export function buildTrackletAnalysisRows(
  tracklets: BaseTracklet[],
  metadataMap: TrackletMetadataMap,
): TrackletAnalysisRow[] {
  return tracklets
    .filter(tracklet => tracklet.isInitialized)
    .map(tracklet => {
      const metadata = getTrackletMetadata(metadataMap, tracklet.id);
      const masks = tracklet.masks.filter(mask => mask != null);
      const visibleMasks = masks.filter(mask => !mask.isEmpty);

      return {
        id: tracklet.id,
        name: metadata.name,
        category: metadata.category,
        color: tracklet.color,
        pointFrameCount: tracklet.points.filter(
          points => points != null && points.length > 0,
        ).length,
        maskFrameCount: masks.length,
        visibleFrameCount: visibleMasks.length,
        emptyMaskFrameCount: masks.filter(mask => mask.isEmpty).length,
        approximateArea: Math.round(
          visibleMasks.reduce(
            (sum, mask) => sum + getApproximateMaskArea(mask),
            0,
          ),
        ),
      };
    });
}

export function buildAnalysisSummary(
  rows: TrackletAnalysisRow[],
  video: VideoData | null,
  currentFrameIndex: number,
  streamingState: keyof typeof STREAMING_STATE_LABELS,
): AnalysisSummary {
  return {
    targetCount: rows.length,
    categorizedTargetCount: rows.filter(
      row => row.category !== DEFAULT_TRACKLET_CATEGORY,
    ).length,
    currentFrameIndex,
    videoSize: video == null ? '未知' : `${video.width} x ${video.height}`,
    streamingStateLabel: STREAMING_STATE_LABELS[streamingState],
  };
}
