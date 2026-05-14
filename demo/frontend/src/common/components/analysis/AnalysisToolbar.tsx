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
import {
  buildAnalysisSummary,
  buildTrackletAnalysisRows,
} from '@/common/components/analysis/AnalysisUtils';
import PrimaryCTAButton from '@/common/components/button/PrimaryCTAButton';
import RestartSessionButton from '@/common/components/session/RestartSessionButton';
import ToolbarBottomActionsWrapper from '@/common/components/toolbar/ToolbarBottomActionsWrapper';
import ToolbarHeaderWrapper from '@/common/components/toolbar/ToolbarHeaderWrapper';
import {
  EFFECT_TOOLBAR_INDEX,
  OBJECT_TOOLBAR_INDEX,
} from '@/common/components/toolbar/ToolbarConfig';
import {
  frameIndexAtom,
  inputVideoAtom,
  streamingStateAtom,
  trackletMetadataAtom,
  trackletObjectsAtom,
} from '@/demo/atoms';
import {ChevronRight} from '@carbon/icons-react';
import {useAtomValue} from 'jotai';
import {useMemo} from 'react';
import {Button} from 'react-daisyui';

type Props = {
  onTabChange: (newIndex: number) => void;
};

function SummaryCard({label, value}: {label: string; value: string | number}) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/30 px-4 py-3">
      <div className="text-xs text-gray-400">{label}</div>
      <div className="mt-1 text-lg font-semibold text-white">{value}</div>
    </div>
  );
}

export default function AnalysisToolbar({onTabChange}: Props) {
  const tracklets = useAtomValue(trackletObjectsAtom);
  const metadataMap = useAtomValue(trackletMetadataAtom);
  const video = useAtomValue(inputVideoAtom);
  const frameIndex = useAtomValue(frameIndexAtom);
  const streamingState = useAtomValue(streamingStateAtom);

  const rows = useMemo(
    () => buildTrackletAnalysisRows(tracklets, metadataMap),
    [metadataMap, tracklets],
  );
  const summary = useMemo(
    () => buildAnalysisSummary(rows, video, frameIndex, streamingState),
    [frameIndex, rows, streamingState, video],
  );

  return (
    <div className="flex h-full flex-col">
      <ToolbarHeaderWrapper
        title="统计分析"
        description="查看当前视频中的目标标注、跟踪状态和近似覆盖面积。"
        className="mb-0"
      />
      <div className="grow overflow-y-auto px-6 py-5">
        <div className="grid grid-cols-2 gap-3">
          <SummaryCard label="目标数量" value={summary.targetCount} />
          <SummaryCard label="已分类" value={summary.categorizedTargetCount} />
          <SummaryCard label="当前帧" value={summary.currentFrameIndex + 1} />
          <SummaryCard label="跟踪状态" value={summary.streamingStateLabel} />
        </div>
        <div className="mt-3 rounded-lg border border-white/10 bg-black/30 px-4 py-3">
          <div className="text-xs text-gray-400">视频分辨率</div>
          <div className="mt-1 text-sm font-medium text-white">
            {summary.videoSize}
          </div>
        </div>

        {rows.length === 0 ? (
          <div className="mt-6 rounded-lg border border-dashed border-white/15 px-4 py-8 text-center text-sm leading-6 text-gray-400">
            暂无可统计目标。请先在视频画面中点击目标并生成分割结果。
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {rows.map(row => (
              <div
                key={row.id}
                className="rounded-lg border border-white/10 bg-[#111418] p-4">
                <div className="flex items-center gap-3">
                  <span
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{backgroundColor: row.color}}
                  />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-white">
                      {row.name}
                    </div>
                    <div className="text-xs text-gray-400">{row.category}</div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  <div className="text-gray-400">点击帧数</div>
                  <div className="text-right text-white">
                    {row.pointFrameCount}
                  </div>
                  <div className="text-gray-400">已生成 mask 帧</div>
                  <div className="text-right text-white">
                    {row.maskFrameCount}
                  </div>
                  <div className="text-gray-400">有效出现帧</div>
                  <div className="text-right text-white">
                    {row.visibleFrameCount}
                  </div>
                  <div className="text-gray-400">空 mask 帧</div>
                  <div className="text-right text-white">
                    {row.emptyMaskFrameCount}
                  </div>
                  <div className="text-gray-400">近似覆盖面积</div>
                  <div className="text-right text-white">
                    {row.approximateArea.toLocaleString()} px
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <ToolbarBottomActionsWrapper>
        <Button
          color="ghost"
          onClick={() => onTabChange(OBJECT_TOOLBAR_INDEX)}
          className="!rounded-full !px-4 font-medium text-white hover:bg-black">
          编辑目标
        </Button>
        <div className="flex items-center gap-3">
          <RestartSessionButton
            onRestartSession={() => onTabChange(OBJECT_TOOLBAR_INDEX)}
          />
          <PrimaryCTAButton
            onClick={() => onTabChange(EFFECT_TOOLBAR_INDEX)}
            endIcon={<ChevronRight />}>
            下一步
          </PrimaryCTAButton>
        </div>
      </ToolbarBottomActionsWrapper>
    </div>
  );
}
