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
import {EnqueueOption} from '@/common/components/snackbar/useMessagesSnackbar';

export type MessageOptions = EnqueueOption & {
  repeat?: boolean;
};

type MessageEvent = {
  text: string;
  shown: boolean;
  action?: Element;
  options?: MessageOptions;
};

export interface MessagesEventMap {
  startSession: MessageEvent;
  firstClick: MessageEvent;
  pointClick: MessageEvent;
  addObjectClick: MessageEvent;
  trackAndPlayClick: MessageEvent;
  trackAndPlayComplete: MessageEvent;
  trackAndPlayThrottlingWarning: MessageEvent;
  effectsMessage: MessageEvent;
}

export const defaultMessageMap: MessagesEventMap = {
  startSession: {
    text: '正在启动会话',
    shown: false,
    options: {type: 'loading', showClose: false, repeat: true, duration: 2000},
  },
  firstClick: {
    text: '提示：点击视频中的任意目标即可开始标注。',
    shown: false,
    options: {expire: false, repeat: false},
  },
  pointClick: {
    text: '提示：如果结果不理想，可以多点几次，直到完整选中目标。',
    shown: false,
    options: {expire: false, repeat: false},
  },
  addObjectClick: {
    text: '提示：请在视频中点击新的目标来添加对象。',
    shown: false,
    options: {expire: false, repeat: false},
  },
  trackAndPlayClick: {
    text: '正在跟踪对象，请稍等。下一步可以添加视觉效果；如果跟踪不准确，可以随时停止并调整标注。',
    shown: false,
    options: {expire: false, repeat: false},
  },
  trackAndPlayComplete: {
    text: '提示：如果某些帧跟踪不准确，可以回到对应帧添加或去除标注点后重新跟踪。',
    shown: false,
    options: {expire: false, repeat: false},
  },
  trackAndPlayThrottlingWarning: {
    text: '点击跟踪按钮过于频繁。为了保持运行稳定，按钮已暂时禁用。',
    shown: false,
    options: {repeat: true},
  },
  effectsMessage: {
    text: '提示：如果不确定从哪里开始，可以点击“随机效果”为视频套用一个组合效果。',
    shown: false,
    options: {expire: false, repeat: false},
  },
};
