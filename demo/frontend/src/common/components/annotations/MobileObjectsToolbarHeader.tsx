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
import ToolbarProgressChip from '@/common/components/toolbar/ToolbarProgressChip';
import {isStreamingAtom, streamingStateAtom} from '@/demo/atoms';
import {useAtomValue} from 'jotai';

export default function MobileObjectsToolbarHeader() {
  const isStreaming = useAtomValue(isStreamingAtom);
  const streamingState = useAtomValue(streamingStateAtom);

  return (
    <div className="w-full flex gap-4 items-center px-5 py-5">
      <div className="grow text-sm text-white">
        <ToolbarProgressChip />
        {streamingState === 'full'
          ? '检查整段视频的跟踪结果。如果蒙版漂移，请回到对应帧添加或去除标注点后重新跟踪。'
          : isStreaming
            ? '请留意蒙版不准确的帧。你可以停止跟踪，并继续添加标注点。'
            : '通过添加或去除点击点调整当前对象，然后点击“开始跟踪”。'}
      </div>
    </div>
  );
}
