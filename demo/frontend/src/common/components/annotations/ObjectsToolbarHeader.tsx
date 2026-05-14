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
import ToolbarHeaderWrapper from '@/common/components/toolbar/ToolbarHeaderWrapper';
import {isStreamingAtom, streamingStateAtom} from '@/demo/atoms';
import {useAtomValue} from 'jotai';

export default function ObjectsToolbarHeader() {
  const isStreaming = useAtomValue(isStreamingAtom);
  const streamingState = useAtomValue(streamingStateAtom);

  return (
    <ToolbarHeaderWrapper
      title={
        streamingState === 'full'
          ? '检查跟踪结果'
          : isStreaming
            ? '正在跟踪对象'
            : '选择对象'
      }
      description={
        streamingState === 'full'
          ? '查看对象在整段视频中的跟踪效果。如有偏差，可以继续增减区域；确认无误后点击“确认完成”。'
          : isStreaming
            ? '请观察视频中的跟踪结果。如果对象边缘不准确，可以停止跟踪后继续编辑。'
            : '点击视频中的目标开始标注，必要时继续添加对象。完成后点击“开始跟踪”。'
      }
      className="mb-5"
    />
  );
}
